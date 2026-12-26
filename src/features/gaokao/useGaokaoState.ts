/**
 * @file src/features/gaokao/useGaokaoState.ts
 * @description 高考物理真题专题本地状态与持久化（敏感 API Key 与实时连通状态仅存内存）。
 */

import { useCallback, useEffect, useState } from 'react'
import { DEFAULT_GAOKAO_PROBLEM_ID, getGaokaoProblemById } from '@/data/gaokao'
import { testLlmConnection } from '@/features/gaokao/coachService'
import type { FinaleFontScale } from '@/theme'
import type {
  CoachMessage,
  CoachMode,
  ErrorCategory,
  LlmConfig,
  LlmConnectionInfo,
  ProblemCoachSession,
} from '@/types/gaokao'

const STORAGE_KEY = 'physics-learning-gaokao-v1'

interface PersistedState {
  selectedProblemId: string
  activeMode: CoachMode
  fontScale: FinaleFontScale
  unlockedHintLevels: Record<string, number>
  bookmarkedIds: string[]
  masteredIds: string[]
  coachSessions: Record<string, ProblemCoachSession>
  llmConfig: {
    baseUrl: string
    model: string
  }
}

const DEFAULT_PERSISTED: PersistedState = {
  selectedProblemId: DEFAULT_GAOKAO_PROBLEM_ID,
  activeMode: 'deconstruct',
  fontScale: 'standard',
  unlockedHintLevels: {},
  bookmarkedIds: [],
  masteredIds: [],
  coachSessions: {},
  llmConfig: {
    baseUrl: 'http://localhost:8080/v1',
    model: '',
  },
}

function loadInitialState(initialId?: string | null, initialMode?: string | null): PersistedState {
  let base = DEFAULT_PERSISTED
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>
      base = {
        ...DEFAULT_PERSISTED,
        ...parsed,
        llmConfig: {
          baseUrl: parsed.llmConfig?.baseUrl ?? DEFAULT_PERSISTED.llmConfig.baseUrl,
          model: parsed.llmConfig?.model ?? DEFAULT_PERSISTED.llmConfig.model,
        },
      }
    }
  } catch {
    base = DEFAULT_PERSISTED
  }

  const validSelected =
    initialId && getGaokaoProblemById(initialId)
      ? initialId
      : getGaokaoProblemById(base.selectedProblemId)
        ? base.selectedProblemId
        : DEFAULT_GAOKAO_PROBLEM_ID

  const validMode: CoachMode =
    initialMode === 'coach' || initialMode === 'deconstruct'
      ? initialMode
      : base.activeMode

  return {
    ...base,
    selectedProblemId: validSelected,
    activeMode: validMode,
  }
}

function createInitialSession(
  problemId: string,
  openingMessage: string,
): ProblemCoachSession {
  const now = Date.now()
  return {
    problemId,
    currentStepIndex: 0,
    completed: false,
    messages: [
      {
        id: `${problemId}-open-${now}`,
        role: 'coach',
        content: openingMessage,
        timestamp: now,
        checkpointIndex: 0,
      },
    ],
    diagnosticHistory: [],
  }
}

export function useGaokaoState(initialId?: string | null, initialMode?: string | null) {
  const [state, setState] = useState<PersistedState>(() =>
    loadInitialState(initialId, initialMode),
  )
  const [apiKey, setApiKey] = useState('')
  const [connectionInfo, setConnectionInfo] = useState<LlmConnectionInfo>({
    status: 'unconfigured',
  })

  // 响应 URL 查询参数变更（例如从知识树/错题本/Master 模型卡片跳入）
  useEffect(() => {
    if (!initialId && !initialMode) return
    setState((prev) => {
      const nextId =
        initialId && getGaokaoProblemById(initialId)
          ? initialId
          : prev.selectedProblemId
      const nextMode: CoachMode =
        initialMode === 'coach' || initialMode === 'deconstruct'
          ? initialMode
          : prev.activeMode
      if (nextId === prev.selectedProblemId && nextMode === prev.activeMode) {
        return prev
      }
      return { ...prev, selectedProblemId: nextId, activeMode: nextMode }
    })
  }, [initialId, initialMode])

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // 忽略无痕模式或存储空间已满异常
    }
  }, [state])

  const selectProblem = useCallback((problemId: string) => {
    setState((prev) => ({ ...prev, selectedProblemId: problemId }))
  }, [])

  const setActiveMode = useCallback((mode: CoachMode) => {
    setState((prev) => ({ ...prev, activeMode: mode }))
  }, [])

  const setFontScale = useCallback((fontScale: FinaleFontScale) => {
    setState((prev) => ({ ...prev, fontScale }))
  }, [])

  const unlockNextHint = useCallback((problemId: string, maxLevel: number) => {
    setState((prev) => {
      const current = prev.unlockedHintLevels[problemId] ?? 0
      const next = Math.min(current + 1, maxLevel)
      return {
        ...prev,
        unlockedHintLevels: { ...prev.unlockedHintLevels, [problemId]: next },
      }
    })
  }, [])

  const resetHints = useCallback((problemId: string) => {
    setState((prev) => ({
      ...prev,
      unlockedHintLevels: { ...prev.unlockedHintLevels, [problemId]: 0 },
    }))
  }, [])

  const toggleBookmark = useCallback((problemId: string) => {
    setState((prev) => {
      const exists = prev.bookmarkedIds.includes(problemId)
      return {
        ...prev,
        bookmarkedIds: exists
          ? prev.bookmarkedIds.filter((id) => id !== problemId)
          : [...prev.bookmarkedIds, problemId],
      }
    })
  }, [])

  const toggleMastered = useCallback((problemId: string) => {
    setState((prev) => {
      const exists = prev.masteredIds.includes(problemId)
      return {
        ...prev,
        masteredIds: exists
          ? prev.masteredIds.filter((id) => id !== problemId)
          : [...prev.masteredIds, problemId],
      }
    })
  }, [])

  const initCoachSession = useCallback(
    (problemId: string, openingMessage: string) => {
      setState((prev) => {
        if (prev.coachSessions[problemId]) return prev
        return {
          ...prev,
          coachSessions: {
            ...prev.coachSessions,
            [problemId]: createInitialSession(problemId, openingMessage),
          },
        }
      })
    },
    [],
  )

  const appendCoachMessages = useCallback(
    (
      problemId: string,
      messages: readonly CoachMessage[],
      nextStepIndex: number,
      completed: boolean,
      newDiagnostic?: ErrorCategory,
    ) => {
      setState((prev) => {
        const existing = prev.coachSessions[problemId] ?? {
          problemId,
          currentStepIndex: 0,
          completed: false,
          messages: [],
          diagnosticHistory: [],
        }
        return {
          ...prev,
          coachSessions: {
            ...prev.coachSessions,
            [problemId]: {
              ...existing,
              currentStepIndex: nextStepIndex,
              completed,
              messages: [...existing.messages, ...messages],
              diagnosticHistory: newDiagnostic
                ? [...existing.diagnosticHistory, newDiagnostic]
                : existing.diagnosticHistory,
            },
          },
        }
      })
    },
    [],
  )

  const resetCoachSession = useCallback(
    (problemId: string, openingMessage: string) => {
      setState((prev) => ({
        ...prev,
        coachSessions: {
          ...prev.coachSessions,
          [problemId]: createInitialSession(problemId, openingMessage),
        },
      }))
    },
    [],
  )

  const setLlmConfig = useCallback((partial: Partial<LlmConfig>) => {
    if (typeof partial.apiKey === 'string') {
      setApiKey(partial.apiKey)
    }
    if (
      typeof partial.baseUrl === 'string' ||
      typeof partial.model === 'string'
    ) {
      setState((prev) => ({
        ...prev,
        llmConfig: {
          baseUrl: partial.baseUrl ?? prev.llmConfig.baseUrl,
          model: partial.model ?? prev.llmConfig.model,
        },
      }))
    }
    setConnectionInfo((prev) =>
      prev.status === 'unconfigured' ? prev : { status: 'unconfigured' },
    )
  }, [])

  const llmConfig: LlmConfig = {
    baseUrl: state.llmConfig.baseUrl,
    model: state.llmConfig.model,
    apiKey,
  }

  const checkLlmConnection = useCallback(async () => {
    setConnectionInfo({ status: 'checking' })
    const result = await testLlmConnection({
      baseUrl: state.llmConfig.baseUrl,
      model: state.llmConfig.model,
      apiKey,
    })
    setConnectionInfo(result)
    if (
      result.status === 'connected' &&
      !state.llmConfig.model.trim() &&
      result.availableModels &&
      result.availableModels.length > 0
    ) {
      setState((prev) => ({
        ...prev,
        llmConfig: {
          ...prev.llmConfig,
          model: result.availableModels![0],
        },
      }))
    }
  }, [state.llmConfig.baseUrl, state.llmConfig.model, apiKey])

  return {
    selectedProblemId: state.selectedProblemId,
    activeMode: state.activeMode,
    fontScale: state.fontScale,
    unlockedHintLevels: state.unlockedHintLevels,
    bookmarkedIds: state.bookmarkedIds,
    masteredIds: state.masteredIds,
    coachSessions: state.coachSessions,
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
  }
}
