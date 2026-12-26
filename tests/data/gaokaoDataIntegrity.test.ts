import { describe, expect, it } from 'vitest'
import {
  GAOKAO_PROBLEMS,
  PDF_ARCHIVE_CATALOG,
  gaokaoProblemIndex,
} from '@/data/gaokao'
import { knowledgeIndex } from '@/data/knowledgeTree'
import { masterModels } from '@/data/masterModels'
import { getProblemDiagram } from '@/components/Physics/ProblemDiagrams'
import {
  ensureExtendedRegistry,
  getAnimationConfigAsync,
} from '@/data/animationRegistry'
import { validateGaokaoProblemRedlines } from '@/utils/gaokao/gaokaoValidator'

function stripMath(text: string): string {
  return text.replace(/\$\$[\s\S]*?\$\$/g, ' ').replace(/\$[^$\n]*?\$/g, ' ')
}

const BARE_TEX_RE = /\\[a-zA-Z]{2,}/

describe('高考物理真题库数据完整性与新课标红线守卫', () => {
  it('所有真题 ID 全局唯一且与 gaokaoProblemIndex 一致', () => {
    const ids = GAOKAO_PROBLEMS.map((p) => p.id)
    expect(new Set(ids).size).toBe(ids.length)
    expect(Object.keys(gaokaoProblemIndex).length).toBe(GAOKAO_PROBLEMS.length)
  })

  it('所有真题通过 2019 新教材课标红线、禁用上帝视角词与结构校验', () => {
    const failures: string[] = []
    for (const p of GAOKAO_PROBLEMS) {
      const report = validateGaokaoProblemRedlines(p)
      if (!report.passed) {
        failures.push(
          `${p.id}: ${report.errors.map((e) => `[${e.location}] ${e.message}`).join('; ')}`,
        )
      }
    }
    expect(failures).toEqual([])
  })

  it('知识树节点与 Master 模型引用的真题 ID 全部有效', () => {
    const broken: string[] = []
    for (const node of Object.values(knowledgeIndex)) {
      for (const pid of node.problemIds) {
        if (!gaokaoProblemIndex[pid]) {
          broken.push(`knowledgeTree[${node.id}].problemIds -> ${pid}`)
        }
      }
    }
    for (const model of masterModels) {
      for (const pid of model.relatedProblemIds) {
        if (!gaokaoProblemIndex[pid]) {
          broken.push(`masterModels[${model.id}].relatedProblemIds -> ${pid}`)
        }
      }
    }
    expect(broken).toEqual([])
  })

  it('所有 PDF 卷库清单中的已录入 ID 均有效，且湖北卷排在首位', () => {
    expect(PDF_ARCHIVE_CATALOG[0]?.province).toBe('湖北')
    expect(PDF_ARCHIVE_CATALOG[0]?.priority).toBe('primary')
    const broken: string[] = []
    for (const item of PDF_ARCHIVE_CATALOG) {
      for (const pid of item.ingestedProblemIds) {
        if (!gaokaoProblemIndex[pid]) {
          broken.push(`${item.filename} -> ${pid}`)
        }
      }
    }
    expect(broken).toEqual([])
  })

  it('所有真题引用的 masterModelId 与 knowledgeId 均真实有效', () => {
    const validMasterIds = new Set(masterModels.map((m) => m.id))
    const broken: string[] = []
    for (const p of GAOKAO_PROBLEMS) {
      if (p.masterModelId && !validMasterIds.has(p.masterModelId)) {
        broken.push(`${p.id}.masterModelId -> "${p.masterModelId}" 不存在`)
      }
      for (const kid of p.knowledgeIds) {
        if (!knowledgeIndex[kid]) {
          broken.push(`${p.id}.knowledgeIds -> "${kid}" 不存在`)
        }
      }
      p.deconstruction.onion.baseModels.forEach((bm, idx) => {
        if (bm.knowledgeId && !knowledgeIndex[bm.knowledgeId]) {
          broken.push(`${p.id}.onion.baseModels[${idx}].knowledgeId -> "${bm.knowledgeId}" 不存在`)
        }
      })
    }
    expect(broken).toEqual([])
  })

  it('含「如图」的计算大题必须绑定真实注册的纯净题干示意图', () => {
    const broken: string[] = []
    for (const p of GAOKAO_PROBLEMS) {
      if (p.diagramId && !getProblemDiagram(p.diagramId)) {
        broken.push(`${p.id}.diagramId -> "${p.diagramId}" 未在 ProblemDiagrams 注册`)
      }
      if (p.category === 'free-response' && /如图/.test(p.stem)) {
        const key = p.diagramId ?? p.id
        if (!getProblemDiagram(key)) {
          broken.push(`${p.id} 题干含「如图」但缺少已注册的示意图`)
        }
      }
    }
    expect(broken).toEqual([])
  })

  it('所有真题关联的动画 ID 与参数键均存在于动画注册表中', async () => {
    await ensureExtendedRegistry()
    const errors: string[] = []

    const checkAnim = async (
      owner: string,
      field: string,
      animId: string | undefined,
      params: Record<string, number> | undefined,
    ) => {
      if (!animId) return
      const config = await getAnimationConfigAsync(animId)
      if (!config) {
        errors.push(`[${owner}] ${field}: animId="${animId}" 不存在`)
        return
      }
      if (!params) return
      const legal = new Set(Object.keys(config.defaultParams ?? {}))
      for (const key of Object.keys(params)) {
        if (!legal.has(key)) {
          errors.push(`[${owner}] ${field}: "${key}" 不是 ${animId} 的合法参数`)
        }
      }
    }

    for (const p of GAOKAO_PROBLEMS) {
      await checkAnim(
        p.id,
        'targetAnimation',
        p.targetAnimation?.animId,
        p.targetAnimation?.presetParams,
      )
      for (let i = 0; i < p.deconstruction.onion.baseModels.length; i++) {
        const bm = p.deconstruction.onion.baseModels[i]
        await checkAnim(p.id, `onion.baseModels[${i}]`, bm.animId, bm.animParams)
      }
    }
    expect(errors).toEqual([])
  })

  it('真题叙述字段剥掉 $...$ 后不应残留裸 TeX 命令', () => {
    const bad: string[] = []
    const checkText = (where: string, text: string) => {
      const rest = stripMath(text)
      if (BARE_TEX_RE.test(rest)) {
        bad.push(`${where}: 裸 ${rest.match(BARE_TEX_RE)?.[0]}`)
      }
    }
    for (const p of GAOKAO_PROBLEMS) {
      checkText(`${p.id}.stem`, p.stem)
      checkText(`${p.id}.officialAnswer`, p.officialAnswer)
      for (const step of p.deconstruction.logicSteps) {
        checkText(`${p.id}.${step.id}.derivation`, step.derivation)
        if (step.motivation) checkText(`${p.id}.${step.id}.motivation`, step.motivation)
      }
      for (const card of p.deconstruction.hintCards) {
        checkText(`${p.id}.hint[${card.level}]`, card.prompt)
      }
      for (const cp of p.coachScript.checkpoints) {
        checkText(`${p.id}.coach[${cp.id}]`, cp.prompt)
      }
    }
    expect(bad).toEqual([])
  })
})
