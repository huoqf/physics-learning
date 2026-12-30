/**
 * @file src/utils/gaokao/gaokaoIndex.ts
 * @description 高考物理真题库三维度分类索引纯函数（按省份[湖北最高优先] / 按年份 / 按知识点），零 React/DOM 依赖。
 */

import {
  PROVINCE_PRIORITY,
  type GaokaoProblem,
  type GaokaoProvince,
  type PhysicsTopic,
  type QuestionCategory,
  type QuestionFormat,
} from '@/types/gaokao'

export type SidebarIndexMode = 'province' | 'year' | 'topic'

export type SidebarStatusFilter = 'all' | 'unmastered' | 'bookmarked'

export type SidebarCategoryFilter = 'all' | QuestionCategory

export interface ProvinceCatalogItem {
  readonly id: GaokaoProvince
  readonly label: string
  readonly isPriority?: boolean
}

export const PROVINCE_CATALOG: readonly ProvinceCatalogItem[] = [
  { id: '湖北', label: '湖北卷（最高优先）', isPriority: true },
  { id: '广东', label: '广东卷' },
  { id: '湖南', label: '湖南卷' },
  { id: '山东', label: '山东卷' },
  { id: '江苏', label: '江苏卷' },
  { id: '浙江', label: '浙江卷' },
  { id: '全国', label: '全国卷' },
]

export const HUBEI_PRIORITY_BADGE = {
  label: '湖北优先',
  badgeClass: 'border-primary-300 bg-primary-50 text-primary-700',
} as const

export interface TopicCatalogItem {
  readonly id: PhysicsTopic
  readonly label: string
}

export interface TopicSummary extends TopicCatalogItem {
  readonly count: number
}

export const PHYSICS_TOPIC_CATALOG: readonly TopicCatalogItem[] = [
  { id: 'kinematics-dynamics', label: '运动与力学' },
  { id: 'energy-momentum', label: '功、能与动量' },
  { id: 'circular-gravitation', label: '圆周与天体' },
  { id: 'electrostatics-circuits', label: '电场与电路' },
  { id: 'magnetism-fields', label: '磁场与组合场' },
  { id: 'electromagnetic-induction', label: '电磁感应' },
  { id: 'thermodynamics-optics', label: '热学与光学' },
  { id: 'vibration-modern-experiment', label: '振动·近代·实验' },
]

const TOPIC_LABEL_MAP = new Map<PhysicsTopic, string>(
  PHYSICS_TOPIC_CATALOG.map((item) => [item.id, item.label]),
)

const TOPIC_ORDER_MAP = new Map<PhysicsTopic, number>(
  PHYSICS_TOPIC_CATALOG.map((item, idx) => [item.id, idx]),
)

export interface QuestionFormatMeta {
  readonly label: string
  readonly shortLabel: string
  readonly badgeClass: string
}

export const QUESTION_FORMAT_META: Readonly<
  Record<QuestionFormat, QuestionFormatMeta>
> = {
  'free-response': {
    label: '计算解答题',
    shortLabel: '大题',
    badgeClass: 'border-primary-200 bg-primary-50 text-primary-700',
  },
  'single-choice': {
    label: '单项选择题',
    shortLabel: '单选',
    badgeClass: 'border-accent-200 bg-accent-50 text-accent-800',
  },
  'multi-choice': {
    label: '多项选择题',
    shortLabel: '多选',
    badgeClass: 'border-warning-200 bg-warning-50 text-warning-800',
  },
  experiment: {
    label: '实验探究题',
    shortLabel: '实验',
    badgeClass: 'border-secondary-200 bg-secondary-50 text-secondary-800',
  },
}

export function getQuestionFormatMeta(format: QuestionFormat): QuestionFormatMeta {
  return QUESTION_FORMAT_META[format]
}

export interface CategoryCounts {
  readonly total: number
  readonly freeResponse: number
  readonly objectiveFinale: number
  readonly experiment: number
}

export function getCategoryCounts(
  problems: readonly GaokaoProblem[],
): CategoryCounts {
  let freeResponse = 0
  let objectiveFinale = 0
  let experiment = 0
  for (const p of problems) {
    if (p.category === 'free-response') freeResponse += 1
    else if (p.category === 'experiment') experiment += 1
    else objectiveFinale += 1
  }
  return { total: problems.length, freeResponse, objectiveFinale, experiment }
}

export interface ProvinceSummary extends ProvinceCatalogItem {
  readonly count: number
}

export interface ProblemGroup {
  readonly key: string
  readonly title: string
  readonly subtitle?: string
  readonly badgeLabel?: string
  readonly badgeClass?: string
  readonly problems: readonly GaokaoProblem[]
}

export interface ProblemFilterOptions {
  readonly statusFilter?: SidebarStatusFilter
  readonly categoryFilter?: SidebarCategoryFilter
  readonly yearFilter?: number | 'all'
  readonly provinceFilter?: GaokaoProvince | 'all'
  readonly topicFilter?: PhysicsTopic | 'all'
  readonly knowledgeFilter?: string | null
  readonly knowledgeNodeProblemIds?: readonly string[]
  readonly bookmarkedIds?: readonly string[]
  readonly masteredIds?: readonly string[]
}

export function getAvailableYears(
  problems: readonly GaokaoProblem[],
): readonly number[] {
  return Array.from(new Set(problems.map((p) => p.year))).sort((a, b) => b - a)
}

export function getProvinceSummaries(
  problems: readonly GaokaoProblem[],
): readonly ProvinceSummary[] {
  const counts = new Map<GaokaoProvince, number>()
  for (const p of problems) {
    counts.set(p.province, (counts.get(p.province) ?? 0) + 1)
  }
  return PROVINCE_CATALOG.map((item) => ({
    ...item,
    count: counts.get(item.id) ?? 0,
  })).filter((item) => item.count > 0)
}

export function getTopicSummaries(
  problems: readonly GaokaoProblem[],
): readonly TopicSummary[] {
  const counts = new Map<PhysicsTopic, number>()
  for (const p of problems) {
    counts.set(p.topic, (counts.get(p.topic) ?? 0) + 1)
  }
  return PHYSICS_TOPIC_CATALOG.map((item) => ({
    ...item,
    count: counts.get(item.id) ?? 0,
  })).filter((item) => item.count > 0)
}

/** 通用排序：湖北永远置顶 → 年份倒序 → 同年双卷倒序（如 6月 → 1月） → 题号升序 */
export function sortWithHubeiFirst(a: GaokaoProblem, b: GaokaoProblem): number {
  const provDiff = PROVINCE_PRIORITY[a.province] - PROVINCE_PRIORITY[b.province]
  if (provDiff !== 0) return provDiff
  if (a.year !== b.year) return b.year - a.year
  if (a.paper !== b.paper) return b.paper.localeCompare(a.paper, 'zh-CN')
  return a.questionNumber - b.questionNumber
}

export function filterGaokaoProblems(
  problems: readonly GaokaoProblem[],
  options: ProblemFilterOptions,
): readonly GaokaoProblem[] {
  const {
    statusFilter = 'all',
    categoryFilter = 'all',
    yearFilter = 'all',
    provinceFilter = 'all',
    topicFilter = 'all',
    knowledgeFilter = null,
    knowledgeNodeProblemIds = [],
    bookmarkedIds = [],
    masteredIds = [],
  } = options

  return problems.filter((problem) => {
    if (knowledgeFilter) {
      const hitDirect = problem.knowledgeIds.includes(knowledgeFilter)
      const hitNode = knowledgeNodeProblemIds.includes(problem.id)
      if (!hitDirect && !hitNode) return false
    }
    if (categoryFilter !== 'all' && problem.category !== categoryFilter) {
      return false
    }
    if (yearFilter !== 'all' && problem.year !== yearFilter) return false
    if (provinceFilter !== 'all' && problem.province !== provinceFilter) {
      return false
    }
    if (topicFilter !== 'all' && problem.topic !== topicFilter) return false
    if (statusFilter === 'bookmarked' && !bookmarkedIds.includes(problem.id)) {
      return false
    }
    if (statusFilter === 'unmastered' && masteredIds.includes(problem.id)) {
      return false
    }
    return true
  })
}

/** 按省份分组（湖北组永远置顶，组内按年份倒序、题号升序） */
export function groupProblemsByProvince(
  problems: readonly GaokaoProblem[],
): readonly ProblemGroup[] {
  const sorted = [...problems].sort(sortWithHubeiFirst)
  const groupMap = new Map<GaokaoProvince, GaokaoProblem[]>()
  for (const problem of sorted) {
    const list = groupMap.get(problem.province)
    if (list) list.push(problem)
    else groupMap.set(problem.province, [problem])
  }

  return Array.from(groupMap.entries()).map(([province, items]) => ({
    key: `province-${province}`,
    title: `${province}卷`,
    subtitle: `${items.length} 题`,
    ...(province === '湖北'
      ? {
          badgeLabel: HUBEI_PRIORITY_BADGE.label,
          badgeClass: HUBEI_PRIORITY_BADGE.badgeClass,
        }
      : {}),
    problems: items,
  }))
}

/** 按年份分组（年份倒序，组内湖北优先 → 其余省份 → 题号升序） */
export function groupProblemsByYear(
  problems: readonly GaokaoProblem[],
): readonly ProblemGroup[] {
  const sorted = [...problems].sort((a, b) => {
    if (a.year !== b.year) return b.year - a.year
    return sortWithHubeiFirst(a, b)
  })
  const groupMap = new Map<number, GaokaoProblem[]>()
  for (const problem of sorted) {
    const list = groupMap.get(problem.year)
    if (list) list.push(problem)
    else groupMap.set(problem.year, [problem])
  }

  return Array.from(groupMap.entries()).map(([year, items]) => ({
    key: `year-${year}`,
    title: `${year} 年真题`,
    subtitle: `${items.length} 题`,
    problems: items,
  }))
}

/** 按知识点专题分组（专题序 → 湖北优先 → 年份倒序 → 题号升序） */
export function groupProblemsByTopic(
  problems: readonly GaokaoProblem[],
): readonly ProblemGroup[] {
  const sorted = [...problems].sort((a, b) => {
    const orderA = TOPIC_ORDER_MAP.get(a.topic) ?? 99
    const orderB = TOPIC_ORDER_MAP.get(b.topic) ?? 99
    if (orderA !== orderB) return orderA - orderB
    return sortWithHubeiFirst(a, b)
  })
  const groupMap = new Map<PhysicsTopic, GaokaoProblem[]>()
  for (const problem of sorted) {
    const list = groupMap.get(problem.topic)
    if (list) list.push(problem)
    else groupMap.set(problem.topic, [problem])
  }

  return Array.from(groupMap.entries()).map(([topic, items]) => ({
    key: `topic-${topic}`,
    title: TOPIC_LABEL_MAP.get(topic) ?? topic,
    subtitle: `${items.length} 题`,
    problems: items,
  }))
}

/** 生成跳往物理交互动画的深链（与 animationDeepLink 协议一致） */
export function buildAnimationUrl(
  animId: string,
  params?: Record<string, number>,
  criticalT?: number,
): string {
  const sp = new URLSearchParams()
  if (params && Object.keys(params).length > 0) {
    sp.set('params', JSON.stringify(params))
  }
  if (criticalT != null && Number.isFinite(criticalT)) {
    sp.set('t', String(criticalT))
  }
  const qs = sp.toString()
  return `/animation/${animId}${qs ? `?${qs}` : ''}`
}
