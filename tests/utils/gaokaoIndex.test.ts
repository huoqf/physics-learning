import { describe, expect, it } from 'vitest'
import { GAOKAO_PROBLEMS } from '@/data/gaokao'
import {
  filterGaokaoProblems,
  groupProblemsByProvince,
  groupProblemsByTopic,
  groupProblemsByYear,
} from '@/utils/gaokao/gaokaoIndex'

describe('高考真题三维度索引与湖北最高优先级排序', () => {
  it('按省份分组时湖北卷永远置顶，且组内按年份倒序、题号升序', () => {
    const groups = groupProblemsByProvince(GAOKAO_PROBLEMS)
    expect(groups.length).toBeGreaterThanOrEqual(2)
    expect(groups[0].title).toBe('湖北卷')
    expect(groups[0].badgeLabel).toBe('湖北优先')
    expect(groups[0].problems[0].year).toBe(2026)
  })

  it('按年份分组时年份倒序，同年份内按省份优先级湖北→广东→湖南→山东→江苏排列', () => {
    const groups = groupProblemsByYear(GAOKAO_PROBLEMS)
    const y2026 = groups.find((g) => g.key === 'year-2026')
    expect(y2026).toBeDefined()
    const provinces = y2026!.problems.map((p) => p.province)
    expect(provinces[0]).toBe('湖北')
    expect(provinces.lastIndexOf('湖北')).toBeLessThan(provinces.indexOf('广东'))
    expect(provinces.lastIndexOf('广东')).toBeLessThan(provinces.indexOf('湖南'))
    expect(provinces.lastIndexOf('湖南')).toBeLessThan(provinces.indexOf('山东'))
    expect(provinces.lastIndexOf('山东')).toBeLessThan(provinces.indexOf('江苏'))
  })

  it('同年同省双卷按卷别倒序（6月→1月），卷内题号升序', () => {
    const groups = groupProblemsByYear(GAOKAO_PROBLEMS)
    const y2025 = groups.find((g) => g.key === 'year-2025')
    expect(y2025).toBeDefined()
    const zhejiang = y2025!.problems.filter((p) => p.province === '浙江')
    expect(zhejiang).toHaveLength(38)
    const papers = zhejiang.map((p) => p.paper)
    expect(papers.lastIndexOf('浙江卷（6月）')).toBeLessThan(papers.indexOf('浙江卷（1月）'))
    for (const paper of ['浙江卷（6月）', '浙江卷（1月）']) {
      const nums = zhejiang.filter((p) => p.paper === paper).map((p) => p.questionNumber)
      expect(nums).toEqual([...nums].sort((a, b) => a - b))
    }
  })

  it('按知识点专题分组并支持按省份/题型/知识点组合筛选', () => {
    const groups = groupProblemsByTopic(GAOKAO_PROBLEMS)
    expect(groups.length).toBeGreaterThanOrEqual(3)

    const hubeiFree = filterGaokaoProblems(GAOKAO_PROBLEMS, {
      provinceFilter: '湖北',
      categoryFilter: 'free-response',
    })
    expect(hubeiFree.length).toBeGreaterThanOrEqual(4)
    expect(hubeiFree.every((p) => p.province === '湖北' && p.category === 'free-response')).toBe(true)

    const byKnowledge = filterGaokaoProblems(GAOKAO_PROBLEMS, {
      knowledgeFilter: 'electricity-4-6',
    })
    expect(byKnowledge.some((p) => p.id === 'prob-2024-hubei-15')).toBe(true)
  })
})
