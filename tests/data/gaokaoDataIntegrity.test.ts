import fs from 'node:fs'
import path from 'node:path'
import katex from 'katex'
import { describe, expect, it } from 'vitest'
import {
  GAOKAO_PROBLEMS,
  PDF_ARCHIVE_CATALOG,
  gaokaoProblemIndex,
} from '@/data/gaokao'
import { knowledgeIndex } from '@/data/knowledgeTree'
import { masterModels } from '@/data/masterModels'
import {
  getProblemDiagram,
  problemDiagramRegistry,
} from '@/components/Physics/ProblemDiagrams'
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

  it('每套完整录入的试卷 totalScore 合计为 100 分', () => {
    const bad: string[] = []
    for (const item of PDF_ARCHIVE_CATALOG) {
      if (item.ingestedProblemIds.length === 0) continue
      let sum = 0
      for (const pid of item.ingestedProblemIds) {
        const p = gaokaoProblemIndex[pid]
        if (!p) {
          bad.push(`${item.filename}: 已录入题 ${pid} 不存在`)
          continue
        }
        if (!Number.isInteger(p.totalScore) || p.totalScore <= 0) {
          bad.push(`${pid}: totalScore=${p.totalScore} 非法`)
        }
        sum += p.totalScore
      }
      if (item.status === 'complete' && sum !== 100) {
        bad.push(`${item.filename}: 完整卷总分应为 100，实际 ${sum}`)
      }
      if (item.status === 'partial' && sum >= 100) {
        bad.push(`${item.filename}: 部分录入卷总分不应达到 100，实际 ${sum}`)
      }
    }
    expect(bad).toEqual([])
  })

  it('真题所有字符串解码后不含控制字符，公式片段通过 KaTeX 严格解析且无粘连/双反斜杠损坏', () => {
    const bad: string[] = []
    const mathRe = /\$\$([\s\S]*?)\$\$|\$(?!\$)([^$\n]*?)\$/g
    const hasControlChar = (text: string): boolean => {
      for (let i = 0; i < text.length; i++) {
        const code = text.charCodeAt(i)
        if (code <= 9 || (code >= 11 && code <= 31)) return true
      }
      return false
    }
    const gluedCommands = [
      'dfrac', 'frac', 'sqrt', 'sin', 'cos', 'tan', 'cot', 'theta', 'alpha', 'beta',
      'gamma', 'delta', 'Delta', 'Omega', 'omega', 'lambda', 'mathrm', 'text', 'left',
      'right', 'circ', 'times', 'cdot', 'rho', 'sigma', 'varphi', 'phi', 'approx', 'leq',
      'geq', 'implies', 'propto', 'triangle', 'angle', 'vec', 'hat', 'bar', 'overline',
      'underline', 'displaystyle', 'mathbf', 'boldsymbol', 'partial', 'infty', 'Phi',
      'Psi', 'Gamma', 'Lambda', 'Sigma', 'Theta',
    ]
    const collectStrings = (v: unknown, path: string, out: Array<[string, string]>) => {
      if (typeof v === 'string') {
        out.push([path, v])
      } else if (Array.isArray(v)) {
        v.forEach((x, i) => collectStrings(x, `${path}[${i}]`, out))
      } else if (v && typeof v === 'object') {
        for (const [k, x] of Object.entries(v)) collectStrings(x, `${path}.${k}`, out)
      }
    }
    for (const p of GAOKAO_PROBLEMS) {
      const strings: Array<[string, string]> = []
      collectStrings(p, p.id, strings)
      for (const [where, text] of strings) {
        if (hasControlChar(text)) {
          bad.push(`${where}: 含控制字符 ${JSON.stringify(text.slice(0, 40))}`)
        }
        if (text.replace(/\$\$[\s\S]*?\$\$|\$(?!\$)[^$\n]*?\$/g, '').includes('$')) {
          bad.push(`${where}: 存在未配对的 $ 符号`)
        }
        for (const m of text.matchAll(mathRe)) {
          const expr = (m[1] ?? m[2] ?? '').trim()
          if (!expr) continue
          if (expr.includes('\\\\') && !/\\begin\{/.test(expr)) {
            bad.push(`${where}: 公式含双反斜杠 ${JSON.stringify(expr.slice(0, 60))}`)
          }
          let cleaned = expr
          for (let i = 0; i < 4; i++) {
            cleaned = cleaned.replace(
              /\\(?:text|mathrm|mathbf|operatorname|textbf|mathit)\{[^{}]*\}/g,
              ' ',
            )
          }
          cleaned = cleaned.replace(/\\[A-Za-z]+/g, ' ')
          for (const run of cleaned.match(/[A-Za-z]{3,}/g) ?? []) {
            const hit = gluedCommands.find((cmd) => run.includes(cmd))
            if (hit) bad.push(`${where}: 疑似粘连命令 "${run}"（含 ${hit}）`)
          }
          try {
            katex.renderToString(expr, { throwOnError: true, strict: 'ignore' })
          } catch (e) {
            bad.push(
              `${where}: KaTeX 解析失败 ${JSON.stringify(expr.slice(0, 60))} => ${String((e as Error).message).slice(0, 80)}`,
            )
          }
        }
      }
    }
    expect(bad).toEqual([])
  }, 30_000)

  it('知识树与主模型回指和题目声明双向对账', () => {
    const bad: string[] = []
    for (const p of GAOKAO_PROBLEMS) {
      for (const kid of p.knowledgeIds) {
        const node = knowledgeIndex[kid]
        if (!node) {
          bad.push(`${p.id}.knowledgeIds -> "${kid}" 不存在`)
          continue
        }
        if (!node.problemIds.includes(p.id)) {
          bad.push(`${p.id} 声明知识节点 "${kid}"，但该节点 problemIds 未回指`)
        }
      }
      if (p.masterModelId) {
        const model = masterModels.find((m) => m.id === p.masterModelId)
        if (!model) {
          bad.push(`${p.id}.masterModelId -> "${p.masterModelId}" 不存在`)
          continue
        }
        if (!model.relatedProblemIds.includes(p.id)) {
          bad.push(`${p.id} 声明主模型 "${p.masterModelId}"，但该模型 relatedProblemIds 未回指`)
        }
      }
    }
    for (const node of Object.values(knowledgeIndex)) {
      for (const pid of node.problemIds) {
        const p = gaokaoProblemIndex[pid]
        if (!p) {
          bad.push(`knowledgeTree[${node.id}].problemIds -> "${pid}" 不存在`)
          continue
        }
        if (!p.knowledgeIds.includes(node.id)) {
          bad.push(`knowledgeTree[${node.id}] 列出 ${pid}，但该题 knowledgeIds 未声明此节点`)
        }
      }
    }
    // masterModels.relatedProblemIds 允许收录非 masterModelId 的关联题，仅作存在性校验
    for (const model of masterModels) {
      for (const pid of model.relatedProblemIds) {
        if (!gaokaoProblemIndex[pid]) {
          bad.push(`masterModels[${model.id}].relatedProblemIds -> "${pid}" 不存在`)
        }
      }
    }
    expect(bad).toEqual([])
  })

  it('diagramId 与 ProblemDiagrams 组件注册表一一对应，无重复绑定与僵尸组件', () => {
    const bad: string[] = []
    const registryKeys = Object.keys(problemDiagramRegistry)
    const registryKeySet = new Set(registryKeys)
    for (const key of registryKeys) {
      if (typeof problemDiagramRegistry[key] !== 'function') {
        bad.push(`problemDiagramRegistry["${key}"] 不是组件函数`)
      }
    }
    const problemIdSet = new Set(GAOKAO_PROBLEMS.map((p) => p.id))
    const usedBy = new Map<string, string[]>()
    for (const p of GAOKAO_PROBLEMS) {
      if (p.diagramId && !registryKeySet.has(p.diagramId)) {
        bad.push(`${p.id}.diagramId -> "${p.diagramId}" 未注册`)
      }
      if (p.diagramId && p.diagramId !== p.id && problemIdSet.has(p.diagramId)) {
        bad.push(`${p.id}.diagramId 与另一题 ID 冲突: "${p.diagramId}"`)
      }
      const key = p.diagramId ?? p.id
      if (!registryKeySet.has(key)) continue
      const owners = usedBy.get(key) ?? []
      owners.push(p.id)
      usedBy.set(key, owners)
    }
    for (const [key, owners] of usedBy) {
      if (owners.length > 1) {
        bad.push(`注册表键 "${key}" 被多题共用: ${owners.join(', ')}`)
      }
    }
    for (const key of registryKeys) {
      if (!usedBy.has(key)) {
        bad.push(`problemDiagramRegistry["${key}"] 无任何题目引用（僵尸条目或串号）`)
      }
    }
    expect(bad).toEqual([])
  })

  it('公式内中文下标须包裹 \\text{}，题干禁止误写「上方配图」且本地原卷路径有效', () => {
    const bad: string[] = []
    const mathRe = /\$\$([\s\S]*?)\$\$|\$(?!\$)([^$\n]*?)\$/g
    const hasRawExamDir = fs.existsSync(path.resolve('高考真题'))

    for (const p of GAOKAO_PROBLEMS) {
      if (/上方配图|上图/.test(p.stem)) {
        bad.push(`${p.id}.stem: 含相反图注指向「上方配图/上图」（示意图始终渲染在题干下方）`)
      }
      if (hasRawExamDir && p.sourcePdf && !fs.existsSync(path.resolve(p.sourcePdf))) {
        bad.push(`${p.id}.sourcePdf: 本地原卷不存在 -> "${p.sourcePdf}"`)
      }
      const walk = (v: unknown, loc: string) => {
        if (typeof v === 'string') {
          for (const m of v.matchAll(mathRe)) {
            let expr = m[1] ?? m[2] ?? ''
            for (let i = 0; i < 4; i++) {
              expr = expr.replace(
                /\\(?:text|mathrm|textbf|mathbf|operatorname)\{[^{}]*\}/g,
                '',
              )
            }
            if (/[\u4e00-\u9fa5]/.test(expr)) {
              bad.push(`${loc}: 公式内含未包裹 \\text{} 的裸汉字 -> ${JSON.stringify((m[0] ?? '').slice(0, 50))}`)
            }
          }
        } else if (Array.isArray(v)) {
          v.forEach((x, i) => walk(x, `${loc}[${i}]`))
        } else if (v && typeof v === 'object') {
          for (const [k, x] of Object.entries(v)) walk(x, `${loc}.${k}`)
        }
      }
      walk(p, p.id)
    }
    expect(bad).toEqual([])
  })
})
