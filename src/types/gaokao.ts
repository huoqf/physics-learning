/**
 * @file src/types/gaokao.ts
 * @description 高考物理真题专题类型定义（参考跨学科双模式架构：模式 A 双向深度拆解 + 模式 B 苏格拉底教练）。
 */

export type Subject = 'physics'

/** 真题省份（湖北为最高优先级） */
export type GaokaoProvince =
  | '湖北'
  | '广东'
  | '湖南'
  | '山东'
  | '江苏'
  | '浙江'
  | '全国'

/** 省份展示与排序优先级（数字越小越靠前） */
export const PROVINCE_PRIORITY: Readonly<Record<GaokaoProvince, number>> = {
  湖北: 0,
  广东: 1,
  湖南: 2,
  山东: 3,
  江苏: 4,
  浙江: 5,
  全国: 6,
}

/** 高中物理 8 大专题分类 */
export type PhysicsTopic =
  | 'kinematics-dynamics'
  | 'energy-momentum'
  | 'circular-gravitation'
  | 'electrostatics-circuits'
  | 'magnetism-fields'
  | 'electromagnetic-induction'
  | 'thermodynamics-optics'
  | 'vibration-modern-experiment'

export type QuestionCategory = 'free-response' | 'objective-finale' | 'experiment'

export type QuestionFormat =
  | 'free-response'
  | 'single-choice'
  | 'multi-choice'
  | 'experiment'

export type AnswerAnchorStatus =
  | 'official_verified'
  | 'official_with_pdf_typo_fixed'
  | 'self_verified_unanchored'

export type ErrorCategory =
  | 'missed_condition'
  | 'wrong_model'
  | 'tool_conversion_stuck'
  | 'calculation_slip'

export type CoachMode = 'deconstruct' | 'coach'

export type LlmConnectionStatus =
  | 'unconfigured'
  | 'checking'
  | 'connected'
  | 'error'

export interface LlmConnectionInfo {
  readonly status: LlmConnectionStatus
  readonly latencyMs?: number
  readonly error?: string
  readonly availableModels?: readonly string[]
  readonly checkedAt?: number
}

export interface LlmConfig {
  readonly baseUrl: string
  readonly apiKey: string
  readonly model: string
}

export interface CoachMessage {
  readonly id: string
  readonly role: 'coach' | 'student' | 'system'
  readonly content: string
  readonly timestamp: number
  readonly errorCategory?: ErrorCategory
  readonly checkpointIndex?: number
  readonly charCount?: number
}

export interface ProblemCoachSession {
  readonly problemId: string
  readonly currentStepIndex: number
  readonly completed: boolean
  readonly messages: readonly CoachMessage[]
  readonly diagnosticHistory: readonly ErrorCategory[]
}

export interface BaseModelItem {
  readonly name: string
  readonly textbookModule: string
  readonly coreIdea: string
  /** 可选：关联站内知识节点 ID */
  readonly knowledgeId?: string
  /** 可选：关联站内物理仿真动画 ID（必须存在于 animationRegistry） */
  readonly animId?: string
  /** 可选：跳转动画时预置参数（键名必须存在于目标动画 defaultParams） */
  readonly animParams?: Record<string, number>
  /** 可选：跳转动画时自动定格的临界时刻（秒） */
  readonly animCriticalT?: number
  /** 可选：跳转按钮文案 */
  readonly animLabel?: string
}

export interface OnionDeconstruction {
  readonly baseModels: readonly BaseModelItem[]
  readonly stitchingPoints: readonly string[]
  readonly disguises: readonly string[]
}

export interface ConditionTranslationRow {
  readonly signal: string
  readonly triggeredModel: string
  readonly hiddenTrap: string
  readonly firstAction: string
}

export interface LogicSkeletonStep {
  readonly id: string
  readonly title: string
  readonly scorePoint?: string
  readonly derivation: string
  readonly isDecisiveMove?: boolean
  /** 胜负手或关键转化的动机说明（严禁上帝视角跳跃） */
  readonly motivation?: string
  /** 拓展/验证思路（显式隔离，不可直接写入大题步骤） */
  readonly extensionNote?: string
}

export interface SocraticHintCard {
  readonly level: 1 | 2 | 3 | 4
  readonly stage: string
  readonly prompt: string
}

export interface MicroVariantItem {
  readonly title: string
  readonly statement: string
  readonly oralRequirement: string
  readonly referenceApproach: string
}

export interface CoachCheckpoint {
  readonly id: string
  readonly title: string
  readonly prompt: string
  readonly expectedKeywords: readonly string[]
  readonly successFeedback: string
  readonly diagnostics: Readonly<Record<ErrorCategory, string>>
}

export interface CoachScript {
  readonly openingMessage: string
  readonly checkpoints: readonly CoachCheckpoint[]
  /** 严格 3 句话总结最值钱的破题直觉 */
  readonly closingSummary: readonly [string, string, string]
  readonly variantQuestion: string
}

export interface FinaleDeconstruction {
  readonly onion: OnionDeconstruction
  readonly conditionTable: readonly ConditionTranslationRow[]
  readonly logicSteps: readonly LogicSkeletonStep[]
  readonly hintCards: readonly SocraticHintCard[]
  readonly microVariant: MicroVariantItem
}

export interface TargetAnimationPreset {
  readonly animId: string
  readonly presetParams: Record<string, number>
  readonly presetDescription?: string
  readonly criticalT?: number
}

export interface GaokaoProblem {
  readonly id: string
  readonly subject: Subject
  readonly year: number
  readonly province: GaokaoProvince
  readonly paper: string
  readonly questionNumber: number
  readonly totalScore: number
  readonly category: QuestionCategory
  readonly questionFormat: QuestionFormat
  readonly title: string
  readonly topic: PhysicsTopic
  readonly topicLabel: string
  readonly knowledgeIds: readonly string[]
  readonly masterModelId?: string
  readonly difficulty: 1 | 2 | 3 | 4 | 5
  readonly textbookVersion: '2019人教版新教材'
  readonly sourcePdf: string
  readonly sourcePages: string
  readonly stem: string
  /** 可选：关联 ProblemDiagrams 中的纯净矢量图 ID（showAnalysis={false}） */
  readonly diagramId?: string
  readonly officialAnswer: string
  readonly answerAnchorStatus: AnswerAnchorStatus
  readonly answerAnchorNote?: string
  readonly targetAnimation?: TargetAnimationPreset
  readonly deconstruction: FinaleDeconstruction
  readonly coachScript: CoachScript
}

export interface PdfArchiveItem {
  readonly filename: string
  readonly year: number
  readonly province: GaokaoProvince
  readonly paper: string
  /** primary = 湖北卷（最高优先级），secondary = 其余参考省份 */
  readonly priority: 'primary' | 'secondary'
  readonly status: 'partial' | 'pending' | 'complete'
  readonly ingestedProblemIds: readonly string[]
  readonly note: string
}
