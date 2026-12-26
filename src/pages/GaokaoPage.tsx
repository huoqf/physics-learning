/**
 * @file src/pages/GaokaoPage.tsx
 * @description 高考物理真题专题薄壳页面：三维度索引（省份[湖北优先]/年份/知识点）+ 双模式（模式 A 离线拆解 / 模式 B 大模型苏格拉底教练）。
 */

import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AlertCircle, X } from 'lucide-react'
import { GAOKAO_PROBLEMS, getGaokaoProblemById } from '@/data/gaokao'
import { getKnowledgeNode } from '@/data/knowledgeTree'
import { filterGaokaoProblems } from '@/utils/gaokao/gaokaoIndex'
import {
  DeconstructionView,
  ProblemSidebar,
  SocraticCoachView,
  useGaokaoState,
} from '@/features/gaokao'
import { FINALE_FONT_SCALE_OPTIONS } from '@/theme'

export default function GaokaoPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialId = searchParams.get('id')
  const initialMode = searchParams.get('mode')
  const knowledgeFilter = searchParams.get('knowledge')
  const [missingProblemId, setMissingProblemId] = useState<string | null>(null)

  useEffect(() => {
    if (initialId && !getGaokaoProblemById(initialId)) {
      setMissingProblemId(initialId)
    } else {
      setMissingProblemId(null)
    }
  }, [initialId])

  const {
    selectedProblemId,
    activeMode,
    fontScale,
    unlockedHintLevels,
    bookmarkedIds,
    masteredIds,
    coachSessions,
    llmConfig,
    connectionInfo,
    selectProblem,
    setActiveMode,
    setFontScale,
    unlockNextHint,
    resetHints,
    toggleBookmark,
    toggleMastered,
    initCoachSession,
    appendCoachMessages,
    resetCoachSession,
    setLlmConfig,
    checkLlmConnection,
  } = useGaokaoState(initialId, initialMode)

  const currentProblem = useMemo(
    () => getGaokaoProblemById(selectedProblemId) ?? GAOKAO_PROBLEMS[0],
    [selectedProblemId],
  )

  const unlockedLevel = unlockedHintLevels[currentProblem.id] ?? 0
  const isBookmarked = bookmarkedIds.includes(currentProblem.id)
  const isMastered = masteredIds.includes(currentProblem.id)
  const currentSession = coachSessions[currentProblem.id]
  const isLlmConnected = connectionInfo.status === 'connected'

  const knowledgeNode = useMemo(
    () => (knowledgeFilter ? getKnowledgeNode(knowledgeFilter) : undefined),
    [knowledgeFilter],
  )

  // 从知识树带着 ?knowledge= 跳入时，确保右侧当前题与筛选结果一致
  useEffect(() => {
    if (!knowledgeFilter) return
    const matches = filterGaokaoProblems(GAOKAO_PROBLEMS, {
      knowledgeFilter,
      knowledgeNodeProblemIds: knowledgeNode?.problemIds ?? [],
    })
    if (matches.length > 0 && !matches.some((p) => p.id === selectedProblemId)) {
      selectProblem(matches[0].id)
    }
  }, [knowledgeFilter, knowledgeNode, selectedProblemId, selectProblem])

  const handleSelectProblem = (problemId: string) => {
    selectProblem(problemId)
    const next = new URLSearchParams(searchParams)
    next.set('id', problemId)
    setSearchParams(next, { replace: true })
  }

  const clearKnowledgeFilter = () => {
    const next = new URLSearchParams(searchParams)
    next.delete('knowledge')
    setSearchParams(next)
  }

  return (
    <div
      className="finale-reading-scope flex min-h-[calc(100vh-3.5rem)] flex-col bg-neutral-50 lg:h-[calc(100vh-3.5rem)] lg:flex-row lg:overflow-hidden"
      data-finale-font={fontScale}
    >
      <ProblemSidebar
        problems={GAOKAO_PROBLEMS}
        selectedProblemId={currentProblem.id}
        bookmarkedIds={bookmarkedIds}
        masteredIds={masteredIds}
        knowledgeFilter={knowledgeFilter}
        onClearKnowledgeFilter={clearKnowledgeFilter}
        onSelect={handleSelectProblem}
      />

      <div className="flex min-h-0 flex-1 flex-col">
        {/* 二级模式切换栏 + 三档字号开关 */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-neutral-200 bg-white px-4 py-3 md:px-6">
          <div className="text-sm font-medium text-neutral-600">
            2019 人教版新教材新课标 · 湖北最高优先 · 命题拆解与苏格拉底陪练
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-1 rounded-xl border border-neutral-200 bg-neutral-100 p-1">
              <span className="px-2 text-[13px] font-medium text-neutral-500">
                字号
              </span>
              {FINALE_FONT_SCALE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFontScale(opt.id)}
                  className={`rounded-lg px-2.5 py-1 text-[13px] font-semibold transition ${
                    fontScale === opt.id
                      ? 'bg-white text-primary-700 shadow-sm'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1 rounded-xl border border-neutral-200 bg-neutral-100 p-1">
              <button
                type="button"
                onClick={() => setActiveMode('deconstruct')}
                className={`rounded-lg px-3.5 py-1.5 text-sm font-semibold transition ${
                  activeMode === 'deconstruct'
                    ? 'bg-primary-600 text-white shadow-sm'
                    : 'text-neutral-700 hover:text-neutral-900'
                }`}
              >
                模式 A：双向深度拆解
              </button>
              <button
                type="button"
                onClick={() => setActiveMode('coach')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-sm font-semibold transition ${
                  activeMode === 'coach'
                    ? 'bg-success-600 text-white shadow-sm'
                    : 'text-neutral-700 hover:text-neutral-900'
                }`}
              >
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    isLlmConnected
                      ? 'bg-success-300 ring-2 ring-success-500/40'
                      : 'bg-neutral-400'
                  }`}
                  title={isLlmConnected ? '大模型已连通' : '未连接大模型'}
                />
                模式 B：苏格拉底教练（需接入大模型）
              </button>
            </div>
          </div>
        </div>

        {/* 主内容滚动区 */}
        <div className="flex-1 overflow-y-auto panel-scrollbar">
          {missingProblemId && (
            <div className="mx-auto mt-4 flex max-w-5xl items-center justify-between gap-3 rounded-xl border border-accent-300 bg-accent-50 px-4 py-3 text-sm text-accent-900">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0 text-accent-600" />
                <span>
                  请求的题目「<code className="font-mono text-xs">{missingProblemId}</code>」已随旧演练题库下线，已为您切换至当前已核验真题。
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMissingProblemId(null)
                  const next = new URLSearchParams(searchParams)
                  next.delete('id')
                  setSearchParams(next, { replace: true })
                }}
                className="shrink-0 rounded p-1 hover:bg-accent-100"
                aria-label="关闭提示"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}
          {activeMode === 'deconstruct' ? (
            <DeconstructionView
              key={currentProblem.id}
              problem={currentProblem}
              unlockedHintLevel={unlockedLevel}
              isBookmarked={isBookmarked}
              isMastered={isMastered}
              onUnlockNextHint={() =>
                unlockNextHint(
                  currentProblem.id,
                  currentProblem.deconstruction.hintCards.length,
                )
              }
              onResetHints={() => resetHints(currentProblem.id)}
              onToggleBookmark={() => toggleBookmark(currentProblem.id)}
              onToggleMastered={() => toggleMastered(currentProblem.id)}
              onSwitchToCoach={() => setActiveMode('coach')}
            />
          ) : (
            <SocraticCoachView
              key={currentProblem.id}
              problem={currentProblem}
              session={currentSession}
              llmConfig={llmConfig}
              connectionInfo={connectionInfo}
              onInitSession={() =>
                initCoachSession(
                  currentProblem.id,
                  currentProblem.coachScript.openingMessage,
                )
              }
              onAppendMessages={(
                messages,
                nextStepIndex,
                completed,
                newDiagnostic,
              ) =>
                appendCoachMessages(
                  currentProblem.id,
                  messages,
                  nextStepIndex,
                  completed,
                  newDiagnostic,
                )
              }
              onResetSession={() =>
                resetCoachSession(
                  currentProblem.id,
                  currentProblem.coachScript.openingMessage,
                )
              }
              onSetLlmConfig={setLlmConfig}
              onCheckConnection={() => void checkLlmConnection()}
              onSwitchToDeconstruct={() => setActiveMode('deconstruct')}
            />
          )}
        </div>
      </div>
    </div>
  )
}
