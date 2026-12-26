/**
 * @file src/features/gaokao/DeconstructionView.tsx
 * @description 模式 A：双向深度拆解视图（五模块 + 站内物理仿真动画联动 + 红线自检 + 错题本归因）。
 */

import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ExternalLink,
  Play,
  ShieldCheck,
  Tag,
} from 'lucide-react'
import { ConditionTable } from '@/features/gaokao/shared/ConditionTable'
import { ExtensionBlock } from '@/features/gaokao/shared/ExtensionBlock'
import { FinaleMathText } from '@/features/gaokao/shared/FinaleMathText'
import { ProgressiveHintDeck } from '@/features/gaokao/shared/ProgressiveHintDeck'
import { ReasonPickerModal } from '@/features/wrongbook'
import { getProblemDiagram } from '@/components/Physics/ProblemDiagrams'
import { useWrongStore } from '@/stores'
import type { WrongReasonId } from '@/data/wrongReasons'
import {
  buildAnimationUrl,
  getQuestionFormatMeta,
  HUBEI_PRIORITY_BADGE,
} from '@/utils/gaokao/gaokaoIndex'
import { validateGaokaoProblemRedlines } from '@/utils/gaokao/gaokaoValidator'
import type { GaokaoProblem } from '@/types/gaokao'

interface DeconstructionViewProps {
  readonly problem: GaokaoProblem
  readonly unlockedHintLevel: number
  readonly isBookmarked: boolean
  readonly isMastered: boolean
  readonly onUnlockNextHint: () => void
  readonly onResetHints: () => void
  readonly onToggleBookmark: () => void
  readonly onToggleMastered: () => void
  readonly onSwitchToCoach: () => void
}

export function DeconstructionView({
  problem,
  unlockedHintLevel,
  isBookmarked,
  isMastered,
  onUnlockNextHint,
  onResetHints,
  onToggleBookmark,
  onToggleMastered,
  onSwitchToCoach,
}: DeconstructionViewProps) {
  const [showOfficialAnswer, setShowOfficialAnswer] = useState(false)
  const [showVariantRef, setShowVariantRef] = useState(false)
  const [showReasonPicker, setShowReasonPicker] = useState(false)

  const wrongRecord = useWrongStore((s) =>
    s.records.find((r) => r.problemId === problem.id),
  )
  const addWrong = useWrongStore((s) => s.addWrong)
  const setReasons = useWrongStore((s) => s.setReasons)

  const report = useMemo(() => validateGaokaoProblemRedlines(problem), [problem])
  const formatMeta = getQuestionFormatMeta(problem.questionFormat)
  const DiagramComp = getProblemDiagram(problem.diagramId ?? problem.id)

  const anchorBadge =
    problem.answerAnchorStatus === 'official_verified'
      ? {
          label: '官方标准答案已锚定',
          cls: 'border-success-300 bg-success-50 text-success-800',
        }
      : problem.answerAnchorStatus === 'official_with_pdf_typo_fixed'
        ? {
            label: '官方答案已锚定（已修复 PDF 笔误）',
            cls: 'border-secondary-300 bg-secondary-50 text-secondary-800',
          }
        : {
            label: '未提供标准答案，关键数值与临界条件请二次核对',
            cls: 'border-accent-300 bg-accent-50 text-accent-800',
          }

  const { onion, conditionTable, logicSteps, hintCards, microVariant } =
    problem.deconstruction

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-4 md:p-6">
      {/* 题头卡片 */}
      <section className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm md:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="rounded-full border border-primary-200 bg-primary-50 px-3 py-0.5 font-semibold text-primary-700">
                {problem.year} {problem.paper} · 第 {problem.questionNumber} 题
              </span>
              {problem.province === '湖北' && (
                <span
                  className={`rounded-full border px-3 py-0.5 font-semibold ${HUBEI_PRIORITY_BADGE.badgeClass}`}
                >
                  {HUBEI_PRIORITY_BADGE.label}
                </span>
              )}
              <span
                className={`rounded-full border px-3 py-0.5 font-semibold ${formatMeta.badgeClass}`}
              >
                {formatMeta.label}
              </span>
              <span className="rounded-full bg-neutral-100 px-3 py-0.5 text-neutral-700">
                {problem.totalScore} 分
              </span>
              <span className="rounded-full bg-neutral-100 px-3 py-0.5 text-neutral-700">
                {problem.textbookVersion}
              </span>
            </div>
            <h1 className="mt-3 text-2xl font-bold text-neutral-900">
              {problem.title}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onToggleBookmark}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-medium transition ${
                isBookmarked
                  ? 'border-accent-300 bg-accent-50 text-accent-800'
                  : 'border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50'
              }`}
            >
              <Bookmark className="h-4 w-4" />
              {isBookmarked ? '已收藏' : '收藏'}
            </button>
            <button
              type="button"
              onClick={() => {
                if (!wrongRecord) {
                  addWrong(problem.id, [...problem.knowledgeIds])
                }
                setShowReasonPicker(true)
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3.5 py-2 text-sm font-medium text-neutral-700 transition hover:bg-neutral-50"
            >
              <Tag className="h-4 w-4" />
              {wrongRecord ? '标记错因' : '加入错题本'}
            </button>
            <button
              type="button"
              onClick={onToggleMastered}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-medium transition ${
                isMastered
                  ? 'border-success-300 bg-success-50 text-success-800'
                  : 'border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              {isMastered ? '已掌握' : '标记掌握'}
            </button>
            <button
              type="button"
              onClick={onSwitchToCoach}
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-500"
            >
              进入教练模式陪练
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* 锚定与红线状态 */}
        <div className="mt-4 flex flex-wrap items-center gap-2 text-[13px]">
          <span
            className={`rounded-full border px-3 py-1 font-medium ${anchorBadge.cls}`}
          >
            {anchorBadge.label}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-medium ${
              report.passed
                ? 'border-success-300 bg-success-50 text-success-800'
                : 'border-danger-300 bg-danger-50 text-danger-800'
            }`}
          >
            <ShieldCheck className="h-4 w-4" />
            课标红线自检：
            {report.passed ? '通过（0 违规）' : `${report.errors.length} 项待修`}
          </span>
          <span className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-neutral-600">
            胜负手 {report.decisiveMoveCount} 处 · 拓展隔离{' '}
            {report.isolatedExtensionCount} 处
          </span>
        </div>

        {problem.answerAnchorNote && (
          <div className="mt-3.5 rounded-lg border border-secondary-200 bg-secondary-50/70 px-4 py-3 text-[length:var(--finale-sub-size)] leading-relaxed text-secondary-900">
            <span className="font-semibold text-secondary-800">
              校对与锚定说明：
            </span>
            <FinaleMathText text={problem.answerAnchorNote} inline />
          </div>
        )}

        {/* 原题题干 */}
        <div className="mt-5 rounded-xl border border-neutral-200 bg-neutral-50/80 p-5">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-sm font-semibold text-neutral-600">
            <span>
              原题题干（来源：{problem.sourcePdf} · {problem.sourcePages}）
            </span>
            {problem.targetAnimation && (
              <Link
                to={buildAnimationUrl(
                  problem.targetAnimation.animId,
                  problem.targetAnimation.presetParams,
                  problem.targetAnimation.criticalT,
                )}
                className="inline-flex items-center gap-1.5 rounded-lg border border-primary-200 bg-white px-3 py-1 text-[13px] font-medium text-primary-700 transition hover:bg-primary-50"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                打开对应仿真动画
              </Link>
            )}
          </div>
          <FinaleMathText
            text={problem.stem}
            className="space-y-2 text-[length:var(--finale-body-size)] leading-8 text-neutral-900"
          />
          {DiagramComp && (
            <div className="mt-4 rounded-xl border border-neutral-200 bg-white p-4">
              <div className="mb-2 text-xs font-medium text-neutral-500">
                题干示意图（纯净无解析辅助线）
              </div>
              <DiagramComp showAnalysis={false} />
            </div>
          )}
        </div>

        {/* 默认折叠官方答案 */}
        <div className="mt-3.5">
          <button
            type="button"
            onClick={() => setShowOfficialAnswer((prev) => !prev)}
            className="text-sm font-medium text-primary-600 hover:text-primary-700"
          >
            {showOfficialAnswer
              ? '▾ 收起官方标准答案'
              : '▸ 查看官方标准答案（建议先看拆解或提示卡）'}
          </button>
          {showOfficialAnswer && (
            <div className="mt-2.5 rounded-lg border border-success-200 bg-success-50/60 p-4">
              <FinaleMathText
                text={problem.officialAnswer}
                className="space-y-1.5 text-[length:var(--finale-body-size)] leading-relaxed text-success-950"
              />
            </div>
          )}
        </div>
      </section>

      {/* 模块 1：出题人视角——剥洋葱 */}
      <section className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm md:p-6">
        <div>
          <span className="text-sm font-semibold text-primary-600">模块 1</span>
          <h2 className="mt-0.5 text-xl font-bold text-neutral-900">
            出题人视角 —— 剥洋葱（正向包装还原）
          </h2>
        </div>

        <div>
          <h3 className="mb-3 text-base font-semibold text-neutral-800">
            底层母题（点击可直达站内物理交互动画）
          </h3>
          <div className="grid gap-3.5 md:grid-cols-3">
            {onion.baseModels.map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col rounded-xl border border-neutral-200 bg-neutral-50/60 p-4"
              >
                <div className="text-sm font-semibold text-primary-700">
                  母题 {idx + 1} · <FinaleMathText text={item.name} inline />
                </div>
                <div className="mt-1 text-[13px] text-neutral-600">
                  {item.textbookModule}
                </div>
                <FinaleMathText
                  text={item.coreIdea}
                  className="mt-2.5 flex-1 text-[length:var(--finale-sub-size)] text-neutral-800"
                />
                {item.animId && (
                  <Link
                    to={buildAnimationUrl(
                      item.animId,
                      item.animParams,
                      item.animCriticalT,
                    )}
                    className="mt-3.5 inline-flex items-center gap-1.5 self-start rounded-lg border border-primary-200 bg-white px-3 py-1.5 text-[13px] font-medium text-primary-700 transition hover:bg-primary-50"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    {item.animLabel ?? '打开配套动态实验'}
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-secondary-200 bg-secondary-50/40 p-4">
            <h3 className="text-base font-semibold text-secondary-800">
              知识拼接点
            </h3>
            <ul className="mt-2.5 space-y-2.5 text-neutral-800">
              {onion.stitchingPoints.map((pt, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="mt-0.5 text-secondary-600">•</span>
                  <FinaleMathText
                    text={pt}
                    className="flex-1 text-[length:var(--finale-sub-size)] leading-relaxed"
                  />
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-accent-200 bg-accent-50/40 p-4">
            <h3 className="text-base font-semibold text-accent-800">
              外观伪装术
            </h3>
            <ul className="mt-2.5 space-y-2.5 text-neutral-800">
              {onion.disguises.map((item, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="mt-0.5 text-accent-600">•</span>
                  <FinaleMathText
                    text={item}
                    className="flex-1 text-[length:var(--finale-sub-size)] leading-relaxed"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 模块 2：审题人视角——条件翻译表 */}
      <section className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm md:p-6">
        <div>
          <span className="text-sm font-semibold text-primary-600">模块 2</span>
          <h2 className="mt-0.5 text-xl font-bold text-neutral-900">
            审题人视角 —— 条件翻译表（逆向破题地图）
          </h2>
        </div>
        <ConditionTable rows={conditionTable} />
      </section>

      {/* 模块 3：逻辑主线与“胜负手”标注 */}
      <section className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm md:p-6">
        <div>
          <span className="text-sm font-semibold text-primary-600">模块 3</span>
          <h2 className="mt-0.5 text-xl font-bold text-neutral-900">
            逻辑主线与“胜负手”标注
          </h2>
        </div>

        <div className="space-y-4">
          {logicSteps.map((step, idx) => (
            <div
              key={step.id}
              className={`rounded-xl border p-5 md:p-6 ${
                step.isDecisiveMove
                  ? 'border-danger-300 bg-danger-50/40'
                  : 'border-neutral-200 bg-neutral-50/40'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-neutral-800 text-sm font-bold text-white">
                    {idx + 1}
                  </span>
                  <h3 className="text-base font-semibold text-neutral-900">
                    <FinaleMathText text={step.title} inline />
                  </h3>
                  {step.isDecisiveMove && (
                    <span className="rounded-full border border-danger-300 bg-danger-100 px-2.5 py-0.5 text-[13px] font-semibold text-danger-800">
                      破题胜负手
                    </span>
                  )}
                </div>
                {step.scorePoint && (
                  <span className="text-sm font-medium text-neutral-600">
                    {step.scorePoint}
                  </span>
                )}
              </div>

              {step.motivation && (
                <div className="mt-3.5 rounded-lg border border-danger-200 bg-white p-3.5 text-[length:var(--finale-sub-size)] leading-relaxed text-danger-900">
                  <span className="font-semibold text-danger-700">
                    思考动机：
                  </span>
                  <FinaleMathText
                    text={step.motivation}
                    className="mt-1 text-[length:var(--finale-sub-size)]"
                  />
                </div>
              )}

              <FinaleMathText
                text={step.derivation}
                className="mt-3.5 space-y-2 text-[length:var(--finale-body-size)] leading-8 text-neutral-800"
              />

              {step.extensionNote && (
                <ExtensionBlock content={step.extensionNote} />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 模块 4：苏格拉底阶梯提示卡 */}
      <section className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm md:p-6">
        <div>
          <span className="text-sm font-semibold text-primary-600">模块 4</span>
          <h2 className="mt-0.5 text-xl font-bold text-neutral-900">
            苏格拉底阶梯提示卡（供家长/学生自练）
          </h2>
        </div>
        <ProgressiveHintDeck
          cards={hintCards}
          unlockedLevel={unlockedHintLevel}
          onUnlockNext={onUnlockNextHint}
          onReset={onResetHints}
        />
      </section>

      {/* 模块 5：结构脱敏微变式口述题 */}
      <section className="space-y-3 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm md:p-6">
        <div>
          <span className="text-sm font-semibold text-primary-600">模块 5</span>
          <h2 className="mt-0.5 text-xl font-bold text-neutral-900">
            结构脱敏 · <FinaleMathText text={microVariant.title} inline />
          </h2>
        </div>

        <div className="space-y-3.5 rounded-xl border border-neutral-200 bg-neutral-50/70 p-4">
          <FinaleMathText
            text={microVariant.statement}
            className="text-[length:var(--finale-body-size)] text-neutral-900"
          />
          <div className="rounded-lg border border-primary-200 bg-primary-50/70 px-4 py-3 text-[length:var(--finale-sub-size)] text-primary-900">
            <span className="font-semibold text-primary-700">口述要求：</span>
            <FinaleMathText text={microVariant.oralRequirement} inline />
          </div>
          <div>
            <button
              type="button"
              onClick={() => setShowVariantRef((prev) => !prev)}
              className="text-sm font-medium text-success-700 hover:text-success-800"
            >
              {showVariantRef
                ? '▾ 隐藏参考切入方向'
                : '▸ 口述完成后核对切入方向'}
            </button>
            {showVariantRef && (
              <div className="mt-2.5 rounded-lg border border-success-200 bg-success-50/60 p-3.5">
                <FinaleMathText
                  text={microVariant.referenceApproach}
                  className="text-[length:var(--finale-sub-size)] text-success-950"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {showReasonPicker && (
        <ReasonPickerModal
          key={problem.id}
          problemTitle={problem.title}
          initial={(wrongRecord?.reasons ?? []) as WrongReasonId[]}
          onClose={() => setShowReasonPicker(false)}
          onSave={(next) => {
            setReasons(problem.id, next)
            setShowReasonPicker(false)
          }}
        />
      )}
    </div>
  )
}
