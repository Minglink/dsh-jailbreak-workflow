import type { ModelProfile, ModelUsage } from '../../shared/models.ts'

const limit = 8 * 1024 * 1024
const badResponse = () => new Error('模型未返回完整的文本结果。')

function tokenCount(value: unknown): number | undefined {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0 ? value : undefined
}

export function modelUsage(raw: unknown): ModelUsage | undefined {
  if (!raw || typeof raw !== 'object') return undefined
  const data = raw as Record<string, unknown>
  const input = tokenCount(data.input_tokens) ?? tokenCount(data.prompt_tokens)
  const output = tokenCount(data.output_tokens) ?? tokenCount(data.completion_tokens)
  const total =
    tokenCount(data.total_tokens) ??
    (input !== undefined && output !== undefined ? tokenCount(input + output) : undefined)
  if (total === undefined) return undefined
  return { input, output, total }
}

function responseText(data: Record<string, unknown>) {
  if (data.error || (data.status && data.status !== 'completed')) throw badResponse()
  if (typeof data.output_text === 'string') return data.output_text
  if (!Array.isArray(data.output)) return ''
  return data.output
    .flatMap((item) => (Array.isArray(item?.content) ? item.content : []))
    .filter((part) => part?.type === 'output_text' && typeof part.text === 'string')
    .map((part) => part.text)
    .join('\n')
}

async function readBody(response: Response, stream: boolean) {
  if (!response.body) throw badResponse()
  const decoder = new TextDecoder()
  let text = '',
    deltas = '',
    size = 0
  for await (const chunk of response.body as unknown as AsyncIterable<Uint8Array>) {
    size += chunk.byteLength
    if (size > limit) throw new Error('模型响应超过 8 MiB。')
    text += decoder.decode(chunk, { stream: true })
    if (!stream) continue
    const lines = text.split(/\r?\n/u)
    text = lines.pop() ?? ''
    for (const line of lines) {
      if (!line.startsWith('data:')) continue
      const value = line.slice(5).trim()
      if (!value || value === '[DONE]') continue
      const event = JSON.parse(value)
      if (event.type === 'response.output_text.delta' && typeof event.delta === 'string')
        deltas += event.delta
      if (event.type === 'response.completed')
        return {
          output: responseText(event.response) || deltas,
          usage: modelUsage(event.response.usage),
        }
      if (['error', 'response.failed', 'response.incomplete'].includes(event.type))
        throw badResponse()
    }
  }
  if (stream) throw badResponse()
  const data = JSON.parse(text + decoder.decode())
  const choice = data?.choices?.[0]
  if (choice) {
    if (data.error || (choice.finish_reason && choice.finish_reason !== 'stop')) throw badResponse()
    return { output: choice.message?.content, usage: modelUsage(data.usage) }
  }
  return { output: responseText(data), usage: modelUsage(data.usage) }
}

/** 只接受文本结果。上游错误正文、请求头和异常对象均不回传，不自动重放。 */
export async function infer(
  profile: ModelProfile,
  input: string,
  auth: { token: string; oauth: boolean },
  signal: AbortSignal,
): Promise<{ output: string; usage?: ModelUsage }> {
  const chat = profile.api === 'chat'
  const body = chat
    ? { model: profile.modelId, messages: [{ role: 'user', content: input }], stream: false }
    : { model: profile.modelId, input, store: false, stream: auth.oauth }
  const timeout = AbortSignal.timeout(180000)
  const response = await fetch(profile.baseUrl + (chat ? '/chat/completions' : '/responses'), {
    method: 'POST',
    redirect: 'error',
    headers: { Authorization: `Bearer ${auth.token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.any([signal, timeout]),
  }).catch(() => {
    throw new Error(timeout.aborted ? '模型请求超时。' : '模型连接失败，请检查地址和网络。')
  })
  if (!response.ok) {
    await response.body?.cancel().catch(() => {})
    throw new Error(`模型请求失败 (HTTP ${response.status})`)
  }
  const { output, usage } = await readBody(response, auth.oauth).catch(() => {
    throw badResponse()
  })
  if (typeof output !== 'string' || !output.trim()) throw badResponse()
  return { output: output.replaceAll(auth.token, '[已隐藏]'), usage }
}
