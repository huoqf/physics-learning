/**
 * @file src/features/gaokao/shared/ProgressiveHintDeck.tsx
 * @description 3–4 张渐进式苏格拉底提示卡（逐张解锁、防剧透、可重置）。
 */

import { Lock, RotateCcw, Unlock } from 'lucide-react'
import { FinaleMathText } from '@/features/gaokao/shared/FinaleMathText'
import type { SocraticHintCard } from '@/types/gaokao'

interface ProgressiveHintDeckProps {
  readonly cards: readonly SocraticHintCard[]
  readonly unlockedLevel: number
  readonly onUnlockNext: () => void
  readonly onReset: () => void
}

export function ProgressiveHintDeck({
  cards,
  unlockedLevel,
  onUnlockNext,
  onReset,
}: ProgressiveHintDeckProps) {
  const maxLevel = cards.length
  const allUnlocked = unlockedLevel >= maxLevel

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-sm text-neutral-600">
          已解锁{' '}
          <span className="font-semibold text-primary-600">{unlockedLevel}</span>{' '}
          / {maxLevel} 张提示卡（每张只推一步，不剧透下一步）
        </div>
        <div className="flex items-center gap-2">
          {!allUnlocked && (
            <button
              type="button"
              onClick={onUnlockNext}
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary-600 px-3.5 py-2 text-sm font-medium text-white transition hover:bg-primary-500"
            >
              <Unlock className="h-4 w-4" />
              解锁提示卡 {unlockedLevel + 1}
            </button>
          )}
          {unlockedLevel > 0 && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3.5 py-2 text-sm text-neutral-700 transition hover:bg-neutral-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              重置全部
            </button>
          )}
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {cards.map((card, idx) => {
          const isUnlocked = idx < unlockedLevel
          return (
            <div
              key={card.level}
              className={`rounded-xl border p-4 transition ${
                isUnlocked
                  ? 'border-primary-200 bg-primary-50/40'
                  : 'border-neutral-200 bg-neutral-50/70'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-primary-700">
                  提示卡 {card.level} ·{' '}
                  <FinaleMathText text={card.stage} inline />
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[13px] font-medium ${
                    isUnlocked
                      ? 'bg-success-100 text-success-700'
                      : 'bg-neutral-200 text-neutral-600'
                  }`}
                >
                  {isUnlocked ? (
                    <>
                      <Unlock className="h-3.5 w-3.5" /> 已解锁
                    </>
                  ) : (
                    <>
                      <Lock className="h-3.5 w-3.5" /> 已锁定
                    </>
                  )}
                </span>
              </div>

              {isUnlocked ? (
                <FinaleMathText
                  text={card.prompt}
                  className="mt-3 space-y-1.5 text-[length:var(--finale-body-size)] text-neutral-800"
                />
              ) : (
                <div className="mt-3 flex items-center justify-between gap-2 rounded-lg border border-dashed border-neutral-300 bg-white px-3.5 py-3.5 text-sm text-neutral-500">
                  <span>先独立思考这一步，卡住再解锁</span>
                  {idx === unlockedLevel && (
                    <button
                      type="button"
                      onClick={onUnlockNext}
                      className="shrink-0 rounded-md bg-primary-50 px-2.5 py-1 text-[13px] font-semibold text-primary-700 hover:bg-primary-100"
                    >
                      点此解锁
                    </button>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
