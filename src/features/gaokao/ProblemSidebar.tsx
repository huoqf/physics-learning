/**
 * @file src/features/gaokao/ProblemSidebar.tsx
 * @description 左侧高考真题库三维度分类索引（按省份[湖北最高优先] / 按年份 / 按知识点），支持组合筛选与卷库进度折叠。
 */

import { useEffect, useMemo, useState } from 'react'
import { ChevronDown, ChevronUp, FileText, X } from 'lucide-react'
import { PDF_ARCHIVE_CATALOG } from '@/data/gaokao'
import { getKnowledgeNode } from '@/data/knowledgeTree'
import {
  filterGaokaoProblems,
  getAvailableYears,
  getCategoryCounts,
  getProvinceSummaries,
  getQuestionFormatMeta,
  getTopicSummaries,
  groupProblemsByProvince,
  groupProblemsByTopic,
  groupProblemsByYear,
  HUBEI_PRIORITY_BADGE,
  type SidebarCategoryFilter,
  type SidebarIndexMode,
  type SidebarStatusFilter,
} from '@/utils/gaokao/gaokaoIndex'
import type { GaokaoProblem, GaokaoProvince, PhysicsTopic } from '@/types/gaokao'

interface ProblemSidebarProps {
  readonly problems: readonly GaokaoProblem[]
  readonly selectedProblemId: string
  readonly bookmarkedIds: readonly string[]
  readonly masteredIds: readonly string[]
  readonly knowledgeFilter?: string | null
  readonly onClearKnowledgeFilter?: () => void
  readonly onSelect: (problemId: string) => void
}

const STATUS_FILTERS: readonly {
  readonly id: SidebarStatusFilter
  readonly label: string
}[] = [
  { id: 'all', label: '全部' },
  { id: 'unmastered', label: '未掌握' },
  { id: 'bookmarked', label: '已收藏' },
]

export function ProblemSidebar({
  problems,
  selectedProblemId,
  bookmarkedIds,
  masteredIds,
  knowledgeFilter = null,
  onClearKnowledgeFilter,
  onSelect,
}: ProblemSidebarProps) {
  const [indexMode, setIndexMode] = useState<SidebarIndexMode>('province')
  const [categoryFilter, setCategoryFilter] =
    useState<SidebarCategoryFilter>('all')
  const [provinceFilter, setProvinceFilter] = useState<GaokaoProvince | 'all'>('all')
  const [yearFilter, setYearFilter] = useState<number | 'all'>('all')
  const [topicFilter, setTopicFilter] = useState<PhysicsTopic | 'all'>('all')
  const [statusFilter, setStatusFilter] = useState<SidebarStatusFilter>('all')
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({})
  const [archiveExpanded, setArchiveExpanded] = useState(false)

  const knowledgeNode = useMemo(
    () => (knowledgeFilter ? getKnowledgeNode(knowledgeFilter) : undefined),
    [knowledgeFilter],
  )

  const availableYears = useMemo(() => getAvailableYears(problems), [problems])
  const provinceSummaries = useMemo(() => getProvinceSummaries(problems), [problems])
  const topicSummaries = useMemo(() => getTopicSummaries(problems), [problems])
  const categoryCounts = useMemo(() => getCategoryCounts(problems), [problems])

  const yearCountMap = useMemo(() => {
    const map = new Map<number, number>()
    for (const p of problems) {
      map.set(p.year, (map.get(p.year) ?? 0) + 1)
    }
    return map
  }, [problems])

  const filteredProblems = useMemo(
    () =>
      filterGaokaoProblems(problems, {
        statusFilter,
        categoryFilter,
        provinceFilter: indexMode === 'province' ? provinceFilter : 'all',
        yearFilter: indexMode === 'year' ? yearFilter : 'all',
        topicFilter: indexMode === 'topic' ? topicFilter : 'all',
        knowledgeFilter,
        knowledgeNodeProblemIds: knowledgeNode?.problemIds ?? [],
        bookmarkedIds,
        masteredIds,
      }),
    [
      problems,
      statusFilter,
      categoryFilter,
      indexMode,
      provinceFilter,
      yearFilter,
      topicFilter,
      knowledgeFilter,
      knowledgeNode,
      bookmarkedIds,
      masteredIds,
    ],
  )

  const groups = useMemo(() => {
    if (indexMode === 'province') return groupProblemsByProvince(filteredProblems)
    if (indexMode === 'year') return groupProblemsByYear(filteredProblems)
    return groupProblemsByTopic(filteredProblems)
  }, [indexMode, filteredProblems])

  useEffect(() => {
    if (
      filteredProblems.length > 0 &&
      !filteredProblems.some((p) => p.id === selectedProblemId)
    ) {
      onSelect(filteredProblems[0].id)
    }
  }, [filteredProblems, selectedProblemId, onSelect])

  useEffect(() => {
    const activeGroup = groups.find((g) =>
      g.problems.some((p) => p.id === selectedProblemId),
    )
    if (!activeGroup) return
    setCollapsedGroups((prev) =>
      prev[activeGroup.key] ? { ...prev, [activeGroup.key]: false } : prev,
    )
  }, [selectedProblemId, groups])

  const masteredCount = useMemo(
    () => problems.filter((p) => masteredIds.includes(p.id)).length,
    [problems, masteredIds],
  )

  function toggleGroup(key: string) {
    setCollapsedGroups((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <aside className="flex w-full flex-col gap-4 border-b border-neutral-200 bg-white p-4 lg:h-full lg:w-[350px] lg:shrink-0 lg:overflow-y-auto lg:border-b-0 lg:border-r xl:w-[370px] panel-scrollbar">
      <div className="space-y-3">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="text-[15px] font-bold tracking-tight text-neutral-800">
            高考物理真题库
          </h2>
          <span className="text-[13px] font-medium text-neutral-500">
            已录 {problems.length} 题 · 已掌握 {masteredCount} 题
          </span>
        </div>

        {/* 知识树跳转筛选提示条 */}
        {knowledgeFilter && (
          <div className="flex items-center justify-between gap-2 rounded-lg border border-accent-200 bg-accent-50 px-3 py-2 text-[13px] text-accent-800">
            <span className="truncate font-medium">
              知识点：{knowledgeNode?.title ?? knowledgeFilter}
            </span>
            {onClearKnowledgeFilter && (
              <button
                type="button"
                onClick={onClearKnowledgeFilter}
                className="shrink-0 rounded p-0.5 hover:bg-accent-100"
                aria-label="清除知识点筛选"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        )}

        {/* 一级分类切换：按省份 / 按年份 / 按知识点 */}
        <div className="grid grid-cols-3 gap-1 rounded-xl border border-neutral-200 bg-neutral-100 p-1">
          <button
            type="button"
            onClick={() => setIndexMode('province')}
            className={`rounded-lg px-2 py-1.5 text-sm font-semibold transition ${
              indexMode === 'province'
                ? 'bg-white text-primary-700 shadow-sm'
                : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            按省份
          </button>
          <button
            type="button"
            onClick={() => setIndexMode('year')}
            className={`rounded-lg px-2 py-1.5 text-sm font-semibold transition ${
              indexMode === 'year'
                ? 'bg-white text-primary-700 shadow-sm'
                : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            按年份
          </button>
          <button
            type="button"
            onClick={() => setIndexMode('topic')}
            className={`rounded-lg px-2 py-1.5 text-sm font-semibold transition ${
              indexMode === 'topic'
                ? 'bg-white text-primary-700 shadow-sm'
                : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            按知识点
          </button>
        </div>

        {/* 二级快速筛选胶囊 */}
        {indexMode === 'province' && (
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setProvinceFilter('all')}
              className={`rounded-full px-3 py-1 text-[13px] font-medium transition ${
                provinceFilter === 'all'
                  ? 'bg-primary-600 text-white'
                  : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
              }`}
            >
              全部 ({problems.length})
            </button>
            {provinceSummaries.map((item) => {
              const active = provinceFilter === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setProvinceFilter(item.id)}
                  className={`rounded-full px-3 py-1 text-[13px] font-medium transition ${
                    active
                      ? 'bg-primary-600 text-white'
                      : item.isPriority
                        ? 'border border-primary-200 bg-primary-50 text-primary-700 hover:bg-primary-100'
                        : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                  }`}
                >
                  {item.id} ({item.count})
                </button>
              )
            })}
          </div>
        )}

        {indexMode === 'year' && (
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setYearFilter('all')}
              className={`rounded-full px-3 py-1 text-[13px] font-medium transition ${
                yearFilter === 'all'
                  ? 'bg-primary-600 text-white'
                  : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
              }`}
            >
              全部 ({problems.length})
            </button>
            {availableYears.map((year) => (
              <button
                key={year}
                type="button"
                onClick={() => setYearFilter(year)}
                className={`rounded-full px-3 py-1 text-[13px] font-medium transition ${
                  yearFilter === year
                    ? 'bg-primary-600 text-white'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                }`}
              >
                {year} ({yearCountMap.get(year) ?? 0})
              </button>
            ))}
          </div>
        )}

        {indexMode === 'topic' && (
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setTopicFilter('all')}
              className={`rounded-full px-3 py-1 text-[13px] font-medium transition ${
                topicFilter === 'all'
                  ? 'bg-primary-600 text-white'
                  : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
              }`}
            >
              全部 ({problems.length})
            </button>
            {topicSummaries.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTopicFilter(item.id)}
                className={`rounded-full px-3 py-1 text-[13px] font-medium transition ${
                  topicFilter === item.id
                    ? 'bg-primary-600 text-white'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                }`}
              >
                {item.label} ({item.count})
              </button>
            ))}
          </div>
        )}

        {/* 题型筛选 */}
        <div className="flex flex-wrap items-center gap-1.5 border-t border-neutral-100 pt-2">
          <span className="text-[13px] text-neutral-500">题型：</span>
          <button
            type="button"
            onClick={() => setCategoryFilter('all')}
            className={`rounded-md px-2.5 py-1 text-[13px] font-medium transition ${
              categoryFilter === 'all'
                ? 'bg-primary-600 text-white'
                : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
            }`}
          >
            全部 ({categoryCounts.total})
          </button>
          <button
            type="button"
            onClick={() => setCategoryFilter('free-response')}
            className={`rounded-md px-2.5 py-1 text-[13px] font-medium transition ${
              categoryFilter === 'free-response'
                ? 'bg-primary-600 text-white'
                : 'bg-primary-50 text-primary-700 hover:bg-primary-100'
            }`}
          >
            大题 ({categoryCounts.freeResponse})
          </button>
          <button
            type="button"
            onClick={() => setCategoryFilter('objective-finale')}
            className={`rounded-md px-2.5 py-1 text-[13px] font-medium transition ${
              categoryFilter === 'objective-finale'
                ? 'bg-accent-600 text-white'
                : 'bg-accent-50 text-accent-800 hover:bg-accent-100'
            }`}
          >
            选填 ({categoryCounts.objectiveFinale})
          </button>
          {categoryCounts.experiment > 0 && (
            <button
              type="button"
              onClick={() => setCategoryFilter('experiment')}
              className={`rounded-md px-2.5 py-1 text-[13px] font-medium transition ${
                categoryFilter === 'experiment'
                  ? 'bg-secondary-600 text-white'
                  : 'bg-secondary-50 text-secondary-800 hover:bg-secondary-100'
              }`}
            >
              实验 ({categoryCounts.experiment})
            </button>
          )}
        </div>

        {/* 状态筛选 */}
        <div className="flex items-center gap-1.5 pt-0.5">
          <span className="text-[13px] text-neutral-500">状态：</span>
          {STATUS_FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setStatusFilter(item.id)}
              className={`rounded-md px-2.5 py-1 text-[13px] font-medium transition ${
                statusFilter === item.id
                  ? 'bg-neutral-800 text-white'
                  : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* 可折叠分组题目列表 */}
      {groups.length === 0 ? (
        <div className="rounded-xl border border-dashed border-neutral-300 bg-neutral-50 p-5 text-center text-sm text-neutral-500">
          当前筛选条件下暂无真题
        </div>
      ) : (
        <div className="space-y-3">
          {groups.map((group) => {
            const isCollapsed = Boolean(collapsedGroups[group.key])
            return (
              <div
                key={group.key}
                className="overflow-hidden rounded-xl border border-neutral-200 bg-neutral-50/40"
              >
                <button
                  type="button"
                  onClick={() => toggleGroup(group.key)}
                  className="flex w-full items-center justify-between bg-neutral-100/80 px-3.5 py-2.5 text-left transition hover:bg-neutral-100"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-neutral-800">
                      {group.title}
                    </span>
                    {group.subtitle && (
                      <span className="rounded-full border border-neutral-200 bg-white px-2 py-0.5 text-[13px] font-medium text-neutral-600">
                        {group.subtitle}
                      </span>
                    )}
                    {group.badgeLabel && (
                      <span
                        className={`rounded-full border px-2 py-0.5 text-[13px] font-medium ${group.badgeClass ?? HUBEI_PRIORITY_BADGE.badgeClass}`}
                      >
                        {group.badgeLabel}
                      </span>
                    )}
                  </div>
                  {isCollapsed ? (
                    <ChevronDown className="h-4 w-4 text-neutral-500" />
                  ) : (
                    <ChevronUp className="h-4 w-4 text-neutral-500" />
                  )}
                </button>

                {!isCollapsed && (
                  <div className="space-y-2 p-2.5">
                    {group.problems.map((problem) => {
                      const isSelected = problem.id === selectedProblemId
                      const isBookmarked = bookmarkedIds.includes(problem.id)
                      const isMastered = masteredIds.includes(problem.id)
                      const formatMeta = getQuestionFormatMeta(problem.questionFormat)

                      return (
                        <button
                          key={problem.id}
                          type="button"
                          onClick={() => onSelect(problem.id)}
                          className={`w-full rounded-xl border p-3.5 text-left transition ${
                            isSelected
                              ? 'border-primary-400 bg-primary-50/70 shadow-sm'
                              : 'border-neutral-200 bg-white hover:border-primary-200 hover:bg-primary-50/20'
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-1.5 text-[13px]">
                            <span className="font-semibold text-primary-700">
                              {problem.year} {problem.paper} · 第 {problem.questionNumber} 题
                            </span>
                            <div className="flex items-center gap-1.5">
                              <span
                                className={`rounded border px-2 py-0.5 text-[13px] font-semibold ${formatMeta.badgeClass}`}
                              >
                                {formatMeta.shortLabel}
                              </span>
                              <span className="rounded border border-neutral-200 bg-neutral-50 px-2 py-0.5 text-[13px] font-medium text-neutral-700">
                                {problem.totalScore} 分
                              </span>
                            </div>
                          </div>
                          <div className="mt-1.5 text-[15px] font-semibold leading-snug text-neutral-900">
                            {problem.title}
                          </div>
                          <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[13px]">
                            <span className="rounded bg-neutral-100 px-2 py-0.5 text-neutral-700">
                              {problem.topicLabel}
                            </span>
                            {problem.province === '湖北' && (
                              <span
                                className={`rounded border px-2 py-0.5 font-medium ${HUBEI_PRIORITY_BADGE.badgeClass}`}
                              >
                                {HUBEI_PRIORITY_BADGE.label}
                              </span>
                            )}
                            {isBookmarked && (
                              <span className="rounded bg-accent-100 px-2 py-0.5 font-medium text-accent-800">
                                已收藏
                              </span>
                            )}
                            {isMastered && (
                              <span className="rounded bg-success-100 px-2 py-0.5 font-medium text-success-800">
                                已掌握
                              </span>
                            )}
                          </div>
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}

      {/* 本地 高考真题/ PDF 存档进度 */}
      <div className="mt-auto rounded-xl border border-neutral-200 bg-neutral-50 p-3.5">
        <button
          type="button"
          onClick={() => setArchiveExpanded((prev) => !prev)}
          className="flex w-full items-center justify-between text-left text-sm font-semibold text-neutral-700"
        >
          <span className="inline-flex items-center gap-1.5">
            <FileText className="h-4 w-4 text-neutral-500" />
            本地真题 PDF 卷库（{PDF_ARCHIVE_CATALOG.length} 份）
          </span>
          {archiveExpanded ? (
            <ChevronUp className="h-4 w-4 text-neutral-500" />
          ) : (
            <ChevronDown className="h-4 w-4 text-neutral-500" />
          )}
        </button>
        {archiveExpanded && (
          <ul className="mt-3 space-y-2 text-[13px]">
            {PDF_ARCHIVE_CATALOG.map((item) => (
              <li
                key={item.filename}
                className="rounded-lg border border-neutral-200 bg-white p-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-semibold text-neutral-800">
                      {item.year} {item.paper}
                    </span>
                    {item.priority === 'primary' && (
                      <span
                        className={`rounded border px-2 py-0.5 text-[13px] font-medium ${HUBEI_PRIORITY_BADGE.badgeClass}`}
                      >
                        优先
                      </span>
                    )}
                  </div>
                  <span
                    className={`rounded px-2 py-0.5 text-[13px] font-medium ${
                      item.status === 'partial'
                        ? 'bg-primary-100 text-primary-700'
                        : item.status === 'complete'
                          ? 'bg-success-100 text-success-700'
                          : 'bg-neutral-100 text-neutral-600'
                    }`}
                  >
                    {item.status === 'partial'
                      ? `已录 ${item.ingestedProblemIds.length} 题`
                      : item.status === 'complete'
                        ? '已完成'
                        : '待录入'}
                  </span>
                </div>
                <p className="mt-1 leading-relaxed text-neutral-600">
                  {item.note}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  )
}
