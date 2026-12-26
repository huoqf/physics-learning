/**
 * @file src/features/gaokao/SocraticCoachView.tsx
 * @description 模式 B：苏格拉底教练互动通关视图（需接入 OpenAI 兼容大模型，支持 Electron IPC 免 CORS 代理）。
 */

import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Lock,
  PlugZap,
  RotateCcw,
  Send,
  Settings2,
} from 'lucide-react'
import { getProblemDiagram } from '@/components/Physics/ProblemDiagrams'
import { buildBenchmarkUrl, getWrongReason } from '@/data/wrongReasons'
import {
  LLM_PROVIDER_PRESETS,
  runCoachTurn,
} from '@/features/gaokao/coachService'
import { ErrorDiagnosisBadge } from '@/features/gaokao/shared/ErrorDiagnosisBadge'
import { FinaleMathText } from '@/features/gaokao/shared/FinaleMathText'
import {
  getQuestionFormatMeta,
  HUBEI_PRIORITY_BADGE,
} from '@/utils/gaokao/gaokaoIndex'
import {
  ALL_ERROR_CATEGORIES,
  ERROR_CATEGORY_META,
} from '@/utils/gaokao/socraticCoachEngine'
import type {
  CoachMessage,
  ErrorCategory,
  GaokaoProblem,
  LlmConfig,
  LlmConnectionInfo,
  ProblemCoachSession,
} from '@/types/gaokao'

interface SocraticCoachViewProps {
  readonly problem: GaokaoProblem
  readonly session: ProblemCoachSession | undefined
  readonly llmConfig: LlmConfig
  readonly connectionInfo: LlmConnectionInfo
  readonly onInitSession: () => void
  readonly onAppendMessages: (
    messages: readonly CoachMessage[],
    nextStepIndex: number,
    completed: boolean,
    newDiagnostic?: ErrorCategory,
  ) => void
  readonly onResetSession: () => void
  readonly onSetLlmConfig: (partial: Partial<LlmConfig>) => void
  readonly onCheckConnection: () => void
  readonly onSwitchToDeconstruct: () => void
}

function buildMessage(
  problemId: string,
  role: 'student' | 'coach',
  content: string,
  checkpointIndex: number,
  extra?: { errorCategory?: ErrorCategory; charCount?: number },
): CoachMessage {
  const now = Date.now()
  return {
    id: `${problemId}-${role}-${now}-${Math.random().toString(36).slice(2, 7)}`,
    role,
    content,
    timestamp: now,
    checkpointIndex,
    ...extra,
  }
}

export function SocraticCoachView({
  problem,
  session,
  llmConfig,
  connectionInfo,
  onInitSession,
  onAppendMessages,
  onResetSession,
  onSetLlmConfig,
  onCheckConnection,
  onSwitchToDeconstruct,
}: SocraticCoachViewProps) {
  const [input, setInput] = useState('')
  const [isSending, setIsSending] = useState(false)
  const [chatError, setChatError] = useState<string | null>(null)
  const isConnected = connectionInfo.status === 'connected'
  const isChecking = connectionInfo.status === 'checking'
  const [settingsExpanded, setSettingsExpanded] = useState(!isConnected)
  const scrollEndRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!session) {
      onInitSession()
    }
  }, [session, onInitSession])

  useEffect(() => {
    if (isConnected) {
      setSettingsExpanded(false)
    } else if (connectionInfo.status === 'error') {
      setSettingsExpanded(true)
    }
  }, [isConnected, connectionInfo.status])

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [session?.messages.length])

  const checkpoints = problem.coachScript.checkpoints
  const currentStepIndex = session?.currentStepIndex ?? 0
  const isCompleted = session?.completed ?? false
  const formatMeta = getQuestionFormatMeta(problem.questionFormat)
  const DiagramComp = getProblemDiagram(problem.diagramId ?? problem.id)
  const progressPercent = Math.round(
    (Math.min(currentStepIndex, checkpoints.length) / checkpoints.length) * 100,
  )
  const canChat = isConnected && !isSending && llmConfig.model.trim().length > 0

  async function submitTurn(
    text: string,
    requestedCategory?: ErrorCategory,
  ): Promise<void> {
    const trimmed = text.trim()
    if (!trimmed || !canChat) return

    setIsSending(true)
    setChatError(null)
    setInput('')

    const studentMessage = buildMessage(
      problem.id,
      'student',
      trimmed,
      currentStepIndex,
    )

    const result = await runCoachTurn({
      problem,
      currentStepIndex,
      history: session?.messages ?? [],
      studentInput: trimmed,
      requestedCategory,
      llmConfig,
    })

    if (!result.ok || !result.reply) {
      setChatError(result.error ?? '大模型调用失败，请检查连接设置后重试。')
      setIsSending(false)
      return
    }

    const coachMessage = buildMessage(
      problem.id,
      'coach',
      result.reply,
      result.nextStepIndex,
      {
        errorCategory: result.errorCategory,
        charCount: result.charCount,
      },
    )

    onAppendMessages(
      [studentMessage, coachMessage],
      result.nextStepIndex,
      result.completed,
      result.errorCategory,
    )
    setIsSending(false)
  }

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-4 p-4 md:p-6">
      {/* 顶栏状态与大模型连接门禁 */}
      <section className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-[13px]">
              <span
                className={`inline-flex items-center rounded-full border px-3 py-0.5 font-semibold ${formatMeta.badgeClass}`}
              >
                {formatMeta.label}
              </span>
              {problem.province === '湖北' && (
                <span
                  className={`inline-flex items-center rounded-full border px-3 py-0.5 font-semibold ${HUBEI_PRIORITY_BADGE.badgeClass}`}
                >
                  {HUBEI_PRIORITY_BADGE.label}
                </span>
              )}
              <span className="inline-flex items-center gap-1 rounded-full border border-success-300 bg-success-50 px-3 py-0.5 font-semibold text-success-800">
                <Lock className="h-3.5 w-3.5" />
                答案已锁定 · 防剧透通关
              </span>
              {isConnected ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-success-300 bg-success-50 px-3 py-0.5 font-medium text-success-800">
                  <CheckCircle2 className="h-4 w-4" />
                  已连通 · {llmConfig.model || '未命名模型'}
                  {typeof connectionInfo.latencyMs === 'number'
                    ? ` · ${connectionInfo.latencyMs}ms`
                    : ''}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full border border-accent-300 bg-accent-50 px-3 py-0.5 font-medium text-accent-800">
                  <AlertCircle className="h-4 w-4" />
                  未连接大模型（模式 B 需接入后可用）
                </span>
              )}
            </div>
            <h1 className="mt-2.5 text-xl font-bold text-neutral-900">
              {problem.year} {problem.paper} · 第 {problem.questionNumber} 题：
              {problem.title}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSettingsExpanded((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3.5 py-2 text-sm text-neutral-700 hover:bg-neutral-50"
            >
              <Settings2 className="h-4 w-4" />
              {settingsExpanded ? '收起模型配置' : '模型配置'}
            </button>
            <button
              type="button"
              onClick={() => {
                setChatError(null)
                onResetSession()
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3.5 py-2 text-sm text-neutral-700 hover:bg-neutral-50"
            >
              <RotateCcw className="h-4 w-4" />
              重新开始
            </button>
            <button
              type="button"
              onClick={onSwitchToDeconstruct}
              className="rounded-lg bg-primary-50 px-3.5 py-2 text-sm font-medium text-primary-700 hover:bg-primary-100"
            >
              切回模式 A 拆解
            </button>
          </div>
        </div>

        {/* 未连接门禁提示 */}
        {!isConnected && (
          <div className="mt-3.5 rounded-xl border border-accent-200 bg-accent-50/80 px-4 py-3 text-[length:var(--finale-sub-size)] leading-relaxed text-accent-900">
            <strong>需接入大模型：</strong>
            模式 B 支持开放式输入与四维错因诊断，必须先连接兼容 OpenAI 接口的云端 API 或本机模型（llama.cpp / llama-server）并点击「检测连接」通过后方可使用。
            <span className="ml-1 text-accent-800">
              模式 A（五模块拆解与阶梯提示卡）完全离线可用。
            </span>
          </div>
        )}

        {/* 大模型连接配置面板 */}
        {settingsExpanded && (
          <div className="mt-4 space-y-3.5 rounded-xl border border-neutral-200 bg-neutral-50 p-4 text-sm">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-neutral-700">快速预设：</span>
              {LLM_PROVIDER_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() =>
                    onSetLlmConfig({
                      baseUrl: preset.baseUrl,
                      model: preset.defaultModel,
                    })
                  }
                  className={`rounded-lg border px-3 py-1.5 text-[13px] font-medium transition ${
                    llmConfig.baseUrl === preset.baseUrl
                      ? 'border-primary-400 bg-primary-50 text-primary-700'
                      : 'border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-100'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              <label className="block space-y-1">
                <span className="text-[13px] text-neutral-700">
                  API Base URL
                </span>
                <input
                  type="text"
                  value={llmConfig.baseUrl}
                  onChange={(e) => onSetLlmConfig({ baseUrl: e.target.value })}
                  placeholder="http://localhost:8080/v1"
                  className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 outline-none focus:border-primary-500"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-[13px] text-neutral-700">
                  模型名 (Model)
                </span>
                <input
                  type="text"
                  value={llmConfig.model}
                  onChange={(e) => onSetLlmConfig({ model: e.target.value })}
                  placeholder="如 deepseek-chat / qwen-plus"
                  className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 outline-none focus:border-primary-500"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-[13px] text-neutral-700">
                  API Key（仅存内存）
                </span>
                <input
                  type="password"
                  value={llmConfig.apiKey}
                  onChange={(e) => onSetLlmConfig({ apiKey: e.target.value })}
                  placeholder="本地 llama-server 可留空"
                  className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 outline-none focus:border-primary-500"
                />
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                disabled={isChecking || !llmConfig.baseUrl.trim()}
                onClick={onCheckConnection}
                className="inline-flex items-center gap-1.5 rounded-lg bg-success-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-success-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isChecking ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <PlugZap className="h-4 w-4" />
                )}
                {isChecking ? '检测连接中...' : '检测连接'}
              </button>

              {connectionInfo.status === 'error' && connectionInfo.error && (
                <span className="text-sm text-danger-600">
                  {connectionInfo.error}
                </span>
              )}

              {connectionInfo.availableModels &&
                connectionInfo.availableModels.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[13px] text-neutral-600">
                      检测到模型：
                    </span>
                    {connectionInfo.availableModels.slice(0, 6).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => onSetLlmConfig({ model: m })}
                        className="rounded border border-success-200 bg-success-50 px-2.5 py-0.5 text-[13px] text-success-800 hover:bg-success-100"
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                )}
            </div>
          </div>
        )}

        {/* 进度条 */}
        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between text-sm text-neutral-600">
            <span>
              {isCompleted ? (
                '已独立通关全部核心节点'
              ) : (
                <>
                  当前节点 {currentStepIndex + 1}/{checkpoints.length}：
                  <FinaleMathText
                    text={checkpoints[currentStepIndex]?.title ?? ''}
                    inline
                  />
                </>
              )}
            </span>
            <span className="font-semibold text-primary-600">
              {progressPercent}%
            </span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-neutral-200">
            <div
              className="h-full rounded-full bg-primary-600 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <details className="mt-3.5 rounded-lg border border-neutral-200 bg-neutral-50/70 p-3.5">
          <summary className="cursor-pointer text-sm font-medium text-neutral-700">
            展开查看原题题干
          </summary>
          <FinaleMathText
            text={problem.stem}
            className="mt-2.5 space-y-1.5 text-[length:var(--finale-body-size)] leading-8 text-neutral-900"
          />
          {DiagramComp && (
            <div className="mt-3 rounded-lg border border-neutral-200 bg-white p-3">
              <div className="mb-1.5 text-xs font-medium text-neutral-500">
                题干示意图（纯净无解析辅助线）
              </div>
              <DiagramComp showAnalysis={false} />
            </div>
          )}
        </details>
      </section>

      {chatError && (
        <div className="rounded-xl border border-danger-300 bg-danger-50 px-4 py-3 text-sm text-danger-800">
          {chatError}
        </div>
      )}

      {/* 对话区 */}
      <section className="flex min-h-[260px] flex-col gap-3.5 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
        {(session?.messages ?? []).map((msg) => {
          const isCoach = msg.role === 'coach'
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isCoach ? 'items-start' : 'items-end'}`}
            >
              <div
                className={`max-w-[88%] rounded-2xl px-4 py-3 text-[length:var(--finale-body-size)] leading-relaxed ${
                  isCoach
                    ? 'border border-neutral-200 bg-neutral-50 text-neutral-900'
                    : 'bg-primary-600 text-white'
                }`}
              >
                <div className="mb-1 flex flex-wrap items-center gap-2 text-[12px] opacity-80">
                  <span>{isCoach ? '苏格拉底物理教练' : '学生作答'}</span>
                  {isCoach && msg.errorCategory && (
                    <ErrorDiagnosisBadge category={msg.errorCategory} compact />
                  )}
                  {isCoach && typeof msg.charCount === 'number' && (
                    <span>{msg.charCount} 字</span>
                  )}
                </div>
                {isCoach ? (
                  <>
                    <FinaleMathText text={msg.content} />
                    {msg.errorCategory &&
                      ERROR_CATEGORY_META[msg.errorCategory].relatedWrongReasons.length > 0 && (
                        <div className="mt-2 flex flex-wrap items-center gap-1.5 border-t border-neutral-200 pt-2">
                          {ERROR_CATEGORY_META[msg.errorCategory].relatedWrongReasons
                            .slice(0, 2)
                            .map((rid) => {
                              const reason = getWrongReason(rid)
                              return (
                                <Link
                                  key={rid}
                                  to={buildBenchmarkUrl(reason)}
                                  className="inline-flex items-center gap-1 rounded-md border border-primary-200 bg-white px-2.5 py-1 text-[12px] font-medium text-primary-700 transition hover:bg-primary-50"
                                >
                                  <ExternalLink className="h-3 w-3" />
                                  观看标杆动画：{reason.label}
                                </Link>
                              )
                            })}
                        </div>
                      )}
                  </>
                ) : (
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                )}
              </div>
            </div>
          )
        })}
        <div ref={scrollEndRef} />
      </section>

      {/* 通关复盘 */}
      {isCompleted && (
        <section className="space-y-2.5 rounded-2xl border border-success-300 bg-success-50/70 p-5">
          <h2 className="text-base font-bold text-success-900">
            通关复盘 · 3 句话总结最值钱的破题直觉
          </h2>
          <ol className="list-decimal space-y-1.5 pl-5 text-[length:var(--finale-sub-size)] text-success-950">
            {problem.coachScript.closingSummary.map((line, i) => (
              <li key={i}>
                <FinaleMathText text={line} inline />
              </li>
            ))}
          </ol>
          <div className="mt-2 rounded-lg border border-success-200 bg-white p-3.5 text-[length:var(--finale-sub-size)] text-neutral-800">
            <span className="font-semibold text-success-800">口述微变式：</span>
            <FinaleMathText text={problem.coachScript.variantQuestion} inline />
          </div>
        </section>
      )}

      {/* 四维错因快捷求助与输入框 */}
      <section className="space-y-3 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[13px] font-medium text-neutral-500">
            我卡住了，按类型求助：
          </span>
          {ALL_ERROR_CATEGORIES.map((cat) => {
            const meta = ERROR_CATEGORY_META[cat]
            return (
              <button
                key={cat}
                type="button"
                disabled={!canChat || isCompleted}
                onClick={() =>
                  void submitTurn(`我在「${meta.label}」这里卡住了，请给我一个降级小提示。`, cat)
                }
                className={`rounded-full border px-3 py-1 text-[13px] font-medium transition disabled:cursor-not-allowed disabled:opacity-50 ${meta.badgeClass}`}
              >
                {meta.label}
              </button>
            )
          })}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            void submitTurn(input)
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={!canChat || isCompleted}
            placeholder={
              !isConnected
                ? '请先在上方配置并检测大模型连接...'
                : isCompleted
                  ? '已通关！可点击右上角“重新开始”或切换下一题'
                  : '输入你的第一步思路或公式...'
            }
            className="flex-1 rounded-xl border border-neutral-300 bg-white px-4 py-2.5 text-sm text-neutral-900 outline-none focus:border-primary-500 disabled:bg-neutral-100"
          />
          <button
            type="submit"
            disabled={!canChat || isCompleted || !input.trim()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
            发送
          </button>
        </form>
      </section>
    </div>
  )
}
