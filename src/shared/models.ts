import { isStep } from './model.ts'
import type { WorkflowDocument } from './types.ts'

export function usesStepModels(document: WorkflowDocument | null): boolean {
  return document?.nodes.some((node) => isStep(node) && !!node.data.modelRef) ?? false
}

export const OPENAI_BASE = 'https://api.openai.com/v1'
export interface ModelProfile {
  id: string
  name: string
  provider: string
  modelId: string
  baseUrl: string
  api: 'chat' | 'responses'
  accountId: string
}
export type SaveModel = Omit<ModelProfile, 'id' | 'accountId'> & {
  id?: string
  accountId?: string
  key?: string
  accountName?: string
}
export interface ModelAccount {
  id: string
  name: string
  baseUrl: string
  kind: 'key' | 'chatgpt'
  connected: boolean
  enabled: boolean
}
export interface ModelCatalog {
  profiles: ModelProfile[]
  accounts: ModelAccount[]
  revocationFailed?: boolean
}
export type LoginStatus =
  | { status: 'pending' | 'cancelled' | 'failed' }
  | { status: 'done'; accountId: string }

/** 只保留提供方报告的计数，不按文本长度估算。 */
export interface ModelUsage {
  input?: number
  output?: number
  total: number
}
export interface AccountUsage {
  accountId: string
  calls: number
  reported: number
  tokens: number
}
export interface ModelMetrics {
  startedAt: number
  endedAt?: number
  total: number
  completed: number
  skipped: number
  single: boolean
  accounts: AccountUsage[]
}
export interface AccountBalance {
  available: boolean
  balances: { currency: 'CNY' | 'USD'; amount: string }[]
  checkedAt: number
}

export function supportsBalance(account: ModelAccount) {
  return (
    account.kind === 'key' &&
    account.connected &&
    (account.baseUrl === 'https://api.deepseek.com' ||
      account.baseUrl === 'https://api.deepseek.com/v1')
  )
}
export interface ModelCall {
  startedAt?: number
  endedAt?: number
  usage?: ModelUsage
  step: string
  round?: number
  sources?: { step: string; round: number; index: number }[]
  title: string
  name: string
  provider: string
  modelId: string
  account: string
  api: ModelProfile['api']
  input: string
  output?: string
  error?: string
}
export interface ModelTrace {
  /** 早期实例没有统计信息。 */
  metrics?: ModelMetrics
  revision: number
  status: 'running' | 'done' | 'failed' | 'cancelled'
  steps: string[]
  index: number
  call?: ModelCall
  error?: string
}
