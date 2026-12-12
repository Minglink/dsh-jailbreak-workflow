/**
 * Lightweight Local HTTP + SSE Visual Workflow Studio Server.
 *
 * Serves the interactive Workflow Studio UI and live REST/SSE endpoints so
 * Claude Code, OpenAI Codex, Grok, Cursor, and Antigravity users can view and
 * inspect workflows and live run states in real time.
 *
 * Zero external server dependencies — built directly on `node:http`.
 *
 * @module @minglink/dsh-jailbreak-workflow/universal/studioServer
 */

import { createServer, type IncomingMessage, type Server, type ServerResponse } from 'node:http'
import type { AddressInfo } from 'node:net'
import type { WorkflowToolArgs } from '../host/tool/handler.ts'
import type { StudioChangeEvent, UniversalRuntime } from './runtime.ts'
import { renderStudioHtml } from './studioHtml.ts'

export interface StudioServerOptions {
  host?: string
  port?: number
}

export interface RunningStudioServer {
  readonly url: string
  readonly port: number
  readonly host: string
  close(): Promise<void>
}

function sendJson(res: ServerResponse, status: number, body: unknown): void {
  const payload = JSON.stringify(body)
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Cache-Control': 'no-store',
  })
  res.end(payload)
}

async function readJsonBody(req: IncomingMessage): Promise<unknown> {
  const chunks: Buffer[] = []
  let total = 0
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)
    total += buf.length
    if (total > 4 * 1024 * 1024) throw new Error('Request body too large')
    chunks.push(buf)
  }
  const text = Buffer.concat(chunks).toString('utf8').trim()
  return text === '' ? {} : JSON.parse(text)
}

export async function startStudioServer(
  runtime: UniversalRuntime,
  options: StudioServerOptions = {},
): Promise<RunningStudioServer> {
  await runtime.ensureReady()
  const host = options.host ?? '127.0.0.1'
  const requestedPort = options.port ?? 0
  const sseClients = new Set<ServerResponse>()

  const onChange = (event: StudioChangeEvent) => {
    const frame = `data: ${JSON.stringify(event)}\n\n`
    for (const client of sseClients) {
      try {
        client.write(frame)
      } catch {
        sseClients.delete(client)
      }
    }
  }
  runtime.events.on('change', onChange)

  const server: Server = createServer(async (req, res) => {
    try {
      if (req.method === 'OPTIONS') {
        res.writeHead(204, {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type',
        })
        res.end()
        return
      }

      const url = new URL(req.url ?? '/', `http://${host}`)
      const pathname = url.pathname

      if (req.method === 'GET' && pathname === '/') {
        const initialWorkflow = url.searchParams.get('workflow') ?? undefined
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
        res.end(
          renderStudioHtml({
            mode: 'web',
            ...(initialWorkflow ? { initialWorkflow } : {}),
          }),
        )
        return
      }

      if (req.method === 'GET' && pathname === '/healthz') {
        sendJson(res, 200, { ok: true, dataDir: runtime.dataDir })
        return
      }

      if (req.method === 'GET' && pathname === '/api/events') {
        res.writeHead(200, {
          'Content-Type': 'text/event-stream; charset=utf-8',
          'Cache-Control': 'no-cache, no-transform',
          Connection: 'keep-alive',
          'Access-Control-Allow-Origin': '*',
        })
        res.write(
          `data: ${JSON.stringify({ kind: 'connected', at: new Date().toISOString() })}\n\n`,
        )
        sseClients.add(res)
        req.on('close', () => {
          sseClients.delete(res)
        })
        return
      }

      if (req.method === 'GET' && (pathname === '/api/workflows' || pathname === '/api/wf-list')) {
        const [listed, runs] = await Promise.all([
          runtime.repository.list(),
          runtime.runs.list(undefined, true),
        ])
        const workflows = listed.workflows.map((item) => ({
          ...item,
          edgeCount: item.edgeCount ?? 0,
        }))
        sendJson(res, 200, {
          workflows,
          templates: listed.templates,
          runs,
          dataDir: runtime.dataDir,
        })
        return
      }

      if (req.method === 'GET' && pathname === '/api/wf-get') {
        const workflow = url.searchParams.get('name') ?? ''
        const loaded = await runtime.repository.load(workflow)
        if (!loaded.exists) {
          sendJson(res, 404, {
            error: { code: 'not_found', message: `Workflow ${workflow} not found` },
          })
          return
        }
        sendJson(res, 200, loaded)
        return
      }

      if (req.method === 'GET' && pathname === '/api/wf-plan') {
        const workflow = url.searchParams.get('name') ?? ''
        const compiled = await runtime.callTool({ action: 'compile', workflow, full: true })
        sendJson(res, 200, compiled)
        return
      }

      if (req.method === 'GET' && pathname === '/api/wf-run') {
        const id = url.searchParams.get('id') ?? ''
        const state = await runtime.callTool({ action: 'state', instance: id })
        sendJson(res, 200, state)
        return
      }

      const planMatch = /^\/api\/workflows\/([^/]+)\/plan$/u.exec(pathname)
      if (req.method === 'GET' && planMatch?.[1] !== undefined) {
        const workflow = decodeURIComponent(planMatch[1])
        const compiled = await runtime.callTool({
          action: 'compile',
          workflow,
          full: true,
        })
        sendJson(res, 200, compiled)
        return
      }

      const wfMatch = /^\/api\/workflows\/([^/]+)$/u.exec(pathname)
      if (req.method === 'GET' && wfMatch?.[1] !== undefined) {
        const workflow = decodeURIComponent(wfMatch[1])
        const loaded = await runtime.repository.load(workflow)
        if (!loaded.exists) {
          sendJson(res, 404, {
            error: { code: 'not_found', message: `Workflow ${workflow} not found` },
          })
          return
        }
        sendJson(res, 200, loaded)
        return
      }

      if (req.method === 'GET' && pathname === '/api/runs') {
        const runs = await runtime.runs.list(undefined, true)
        sendJson(res, 200, { runs })
        return
      }

      const runMatch = /^\/api\/runs\/([^/]+)$/u.exec(pathname)
      if (req.method === 'GET' && runMatch?.[1] !== undefined) {
        const id = decodeURIComponent(runMatch[1])
        const state = await runtime.callTool({ action: 'state', instance: id })
        sendJson(res, 200, state)
        return
      }

      if (req.method === 'GET' && pathname === '/api/updates') {
        const forceParam = url.searchParams.get('force')
        const force = forceParam === '1' || forceParam === 'true'
        const status = await runtime.checkUpdates({ force })
        sendJson(res, 200, status)
        return
      }

      if (req.method === 'POST' && pathname === '/api/updates/install') {
        const body = (await readJsonBody(req)) as {
          name?: unknown
          overwriteSkills?: unknown
        }
        const name = typeof body?.name === 'string' ? body.name.trim() : ''
        if (!name) {
          sendJson(res, 400, { error: { code: 'invalid_args', message: 'name is required' } })
          return
        }
        const outcome = await runtime.installOfficialPack({
          name,
          ...(body.overwriteSkills === true ? { overwriteSkills: true } : {}),
        })
        if (!outcome.ok) {
          sendJson(res, outcome.error.code === 'not_found' ? 404 : 400, { error: outcome.error })
          return
        }
        sendJson(res, 200, { ok: true, ...outcome.result })
        return
      }

      if (req.method === 'POST' && pathname === '/api/wf-positions') {
        const body = (await readJsonBody(req)) as {
          workflow?: unknown
          positions?: unknown
        }
        const workflow = typeof body?.workflow === 'string' ? body.workflow : ''
        const positions =
          body?.positions !== null && typeof body?.positions === 'object'
            ? (body.positions as Record<string, { x?: unknown; y?: unknown }>)
            : null
        if (!workflow || positions === null) {
          sendJson(res, 400, {
            error: { code: 'invalid_args', message: 'workflow and positions are required' },
          })
          return
        }
        const loaded = await runtime.repository.load(workflow)
        if (!loaded.exists || !loaded.loadable || loaded.document === null) {
          sendJson(res, 404, {
            error: { code: 'not_found', message: `Workflow ${workflow} not found` },
          })
          return
        }
        const nextNodes = loaded.document.nodes.map((node) => {
          const pos = positions[node.id]
          if (
            pos !== undefined &&
            typeof pos.x === 'number' &&
            Number.isFinite(pos.x) &&
            typeof pos.y === 'number' &&
            Number.isFinite(pos.y)
          ) {
            return { ...node, position: { x: Math.round(pos.x), y: Math.round(pos.y) } }
          }
          return node
        })
        const saved = await runtime.repository.save(
          workflow,
          { ...loaded.document, nodes: nextNodes },
          { baseHash: loaded.hash },
        )
        if (!saved.ok) {
          sendJson(res, 409, { error: saved.error })
          return
        }
        sendJson(res, 200, { ok: true, hash: saved.result.hash })
        return
      }

      if (req.method === 'POST' && pathname === '/api/tool') {
        const body = (await readJsonBody(req)) as WorkflowToolArgs
        if (!body || typeof body !== 'object' || typeof body.action !== 'string') {
          sendJson(res, 400, { error: { code: 'invalid_args', message: 'action is required' } })
          return
        }
        // 旧版 Studio 只提供预览，不能通过跨域工具入口触发账号计费。
        if (body.action === 'compile' && body.full !== true) {
          sendJson(res, 400, {
            error: { code: 'blocked', message: 'Use workflow_canvas or MCP for execution.' },
          })
          return
        }
        const result = await runtime.callTool(body)
        sendJson(res, 200, result)
        return
      }

      sendJson(res, 404, { error: { code: 'not_found', message: `Unknown route: ${pathname}` } })
    } catch (err) {
      sendJson(res, 500, {
        error: {
          code: 'io_error',
          message: err instanceof Error ? err.message : String(err),
        },
      })
    }
  })

  await new Promise<void>((resolveListen, rejectListen) => {
    server.once('error', rejectListen)
    server.listen(requestedPort, host, () => {
      server.off('error', rejectListen)
      resolveListen()
    })
  })

  const addr = server.address() as AddressInfo
  const url = `http://${host}:${addr.port}`

  return {
    url,
    port: addr.port,
    host,
    async close(): Promise<void> {
      runtime.events.off('change', onChange)
      for (const client of sseClients) {
        try {
          client.end()
        } catch {}
      }
      sseClients.clear()
      await new Promise<void>((resolveClose) => {
        server.close(() => resolveClose())
      })
    },
  }
}
