/**
 * @file src/features/gaokao/coachService.ts
 * @description 模式 B 大模型教练服务：优先走 Electron 主进程 IPC 代理（彻底免 CORS），浏览器预览环境自动回退 fetch。
 */

import {
  buildCoachSystemPrompt,
  sanitizeCoachReply,
} from '@/utils/gaokao/socraticCoachEngine'
import type {
  CoachMessage,
  ErrorCategory,
  GaokaoProblem,
  LlmConfig,
  LlmConnectionInfo,
} from '@/types/gaokao'

interface ElectronLlmApi {
  platform?: string
  llmTestConnection?: (payload: {
    baseUrl: string
    apiKey?: string
    model?: string
  }) => Promise<{
    ok: boolean
    latencyMs?: number
    availableModels?: string[]
    error?: string
  }>
  llmChat?: (payload: {
    baseUrl: string
    apiKey?: string
    model: string
    messages: Array<{
      role: 'system' | 'user' | 'assistant'
      content: string
    }>
    temperature?: number
  }) => Promise<{
    ok: boolean
    content?: string
    error?: string
  }>
}

function getElectronLlmApi(): ElectronLlmApi | undefined {
  return (window as unknown as { electronAPI?: ElectronLlmApi }).electronAPI
}

export interface LlmProviderPreset {
  readonly id: string
  readonly label: string
  readonly baseUrl: string
  readonly defaultModel: string
  readonly keyHint: string
}

export const LLM_PROVIDER_PRESETS: readonly LlmProviderPreset[] = [
  {
    id: 'deepseek',
    label: 'DeepSeek API',
    baseUrl: 'https://api.deepseek.com/v1',
    defaultModel: 'deepseek-chat',
    keyHint: '填入 DeepSeek API Key',
  },
  {
    id: 'qwen-dashscope',
    label: '阿里云百炼 Qwen',
    baseUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
    defaultModel: 'qwen-plus',
    keyHint: '填入 DashScope API Key',
  },
  {
    id: 'llamacpp',
    label: '本机 llama.cpp',
    baseUrl: 'http://localhost:8080/v1',
    defaultModel: '',
    keyHint: '本地 llama-server 可留空',
  },
]

interface ModelsResponse {
  readonly data?: ReadonlyArray<{ readonly id?: string }>
}

interface OpenAiChatResponse {
  readonly choices?: ReadonlyArray<{
    readonly message?: { readonly content?: string }
  }>
}

function buildHeaders(apiKey: string): Record<string, string> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' }
  const trimmed = apiKey.trim()
  if (trimmed) {
    headers.Authorization = `Bearer ${trimmed}`
  }
  return headers
}

export async function testLlmConnection(
  llmConfig: LlmConfig,
): Promise<LlmConnectionInfo> {
  const baseUrl = llmConfig.baseUrl.trim().replace(/\/+$/, '')
  const model = llmConfig.model.trim()
  const checkedAt = Date.now()

  if (!baseUrl) {
    return {
      status: 'error',
      error: '请先填写 API Base URL',
      checkedAt,
    }
  }

  const electronApi = getElectronLlmApi()
  if (electronApi?.llmTestConnection) {
    const res = await electronApi.llmTestConnection({
      baseUrl,
      apiKey: llmConfig.apiKey,
      model,
    })
    if (res.ok) {
      return {
        status: 'connected',
        latencyMs: res.latencyMs,
        availableModels: res.availableModels ?? [],
        checkedAt,
      }
    }
    return {
      status: 'error',
      error: res.error ?? '连接失败，请检查地址与网络',
      checkedAt,
    }
  }

  const headers = buildHeaders(llmConfig.apiKey)
  const startedAt = Date.now()
  try {
    const modelsRes = await fetch(`${baseUrl}/models`, {
      method: 'GET',
      headers,
    })
    if (modelsRes.ok) {
      let availableModels: string[] = []
      try {
        const json = (await modelsRes.json()) as ModelsResponse
        availableModels = (json.data ?? [])
          .map((item) => item.id?.trim())
          .filter((id): id is string => Boolean(id))
      } catch {
        // 忽略非标准体
      }
      return {
        status: 'connected',
        latencyMs: Date.now() - startedAt,
        availableModels,
        checkedAt,
      }
    }
    if (!model) {
      return {
        status: 'error',
        error: `GET /models 返回 HTTP ${modelsRes.status}，请填写模型名后重试`,
        checkedAt,
      }
    }
    const pingRes = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        model,
        messages: [{ role: 'user', content: 'ping' }],
        max_tokens: 1,
      }),
    })
    if (!pingRes.ok) {
      return {
        status: 'error',
        error: `接口返回 HTTP ${pingRes.status}，请检查地址、模型名或 API Key`,
        checkedAt,
      }
    }
    return {
      status: 'connected',
      latencyMs: Date.now() - startedAt,
      availableModels: [model],
      checkedAt,
    }
  } catch (err) {
    const reason = err instanceof Error ? err.message : '未知网络错误'
    return {
      status: 'error',
      error: `连接失败（${reason}）。若在浏览器中存在跨域拦截，请在 Electron 桌面端使用`,
      checkedAt,
    }
  }
}

export interface RunCoachTurnInput {
  readonly problem: GaokaoProblem
  readonly currentStepIndex: number
  readonly history: readonly CoachMessage[]
  readonly studentInput: string
  readonly requestedCategory?: ErrorCategory
  readonly llmConfig: LlmConfig
}

export interface RunCoachTurnOutput {
  readonly ok: boolean
  readonly reply?: string
  readonly nextStepIndex: number
  readonly completed: boolean
  readonly errorCategory?: ErrorCategory
  readonly charCount: number
  readonly error?: string
}

export async function runCoachTurn(
  input: RunCoachTurnInput,
): Promise<RunCoachTurnOutput> {
  const baseUrl = input.llmConfig.baseUrl.trim().replace(/\/+$/, '')
  const model = input.llmConfig.model.trim()
  const totalCheckpoints = input.problem.coachScript.checkpoints.length

  if (!baseUrl || !model) {
    return {
      ok: false,
      nextStepIndex: input.currentStepIndex,
      completed: false,
      charCount: 0,
      error: '请先填写 API Base URL 与模型名并完成连接检测。',
    }
  }

  const systemPrompt = buildCoachSystemPrompt(
    input.problem,
    input.currentStepIndex,
  )
  const recentMessages = input.history
    .filter((m) => m.role === 'coach' || m.role === 'student')
    .slice(-12)
    .map((m) => ({
      role: (m.role === 'coach' ? 'assistant' : 'user') as
        | 'assistant'
        | 'user',
      content: m.content,
    }))

  const userContent = input.requestedCategory
    ? `【学生点击了错因求助：${input.requestedCategory}】${input.studentInput}`
    : input.studentInput

  const messages: Array<{
    role: 'system' | 'user' | 'assistant'
    content: string
  }> = [
    { role: 'system', content: systemPrompt },
    ...recentMessages,
    { role: 'user', content: userContent },
  ]

  let rawContent: string | undefined
  let errorMessage: string | undefined

  const electronApi = getElectronLlmApi()
  if (electronApi?.llmChat) {
    const res = await electronApi.llmChat({
      baseUrl,
      apiKey: input.llmConfig.apiKey,
      model,
      messages,
      temperature: 0.35,
    })
    if (res.ok) {
      rawContent = res.content
    } else {
      errorMessage = res.error ?? '大模型调用失败'
    }
  } else {
    try {
      const response = await fetch(`${baseUrl}/chat/completions`, {
        method: 'POST',
        headers: buildHeaders(input.llmConfig.apiKey),
        body: JSON.stringify({
          model,
          temperature: 0.35,
          messages,
        }),
      })
      if (!response.ok) {
        errorMessage = `接口返回 HTTP ${response.status}`
      } else {
        const data = (await response.json()) as OpenAiChatResponse
        rawContent = data.choices?.[0]?.message?.content?.trim()
        if (!rawContent) {
          errorMessage = '大模型返回内容为空'
        }
      }
    } catch (err) {
      errorMessage = err instanceof Error ? err.message : '未知网络错误'
    }
  }

  if (!rawContent) {
    return {
      ok: false,
      nextStepIndex: input.currentStepIndex,
      completed: false,
      charCount: 0,
      error: errorMessage ?? '大模型调用失败，请检查连接后重试。',
    }
  }

  const sanitized = sanitizeCoachReply(rawContent)
  const nextStepIndex = sanitized.completed
    ? totalCheckpoints
    : sanitized.advance
      ? Math.min(input.currentStepIndex + 1, totalCheckpoints)
      : input.currentStepIndex
  const completed = sanitized.completed || nextStepIndex >= totalCheckpoints

  return {
    ok: true,
    reply: sanitized.displayContent,
    nextStepIndex,
    completed,
    errorCategory: sanitized.errorCategory ?? input.requestedCategory,
    charCount: sanitized.charCount,
  }
}
