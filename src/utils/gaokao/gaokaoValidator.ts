/**
 * @file src/utils/gaokao/gaokaoValidator.ts
 * @description 2019 版人教版新教材/新课标红线、禁用大学结论隔离、禁用上帝视角词与答案锚定校验器（纯函数）。
 * 严禁引入 React / DOM / Store / 副作用。
 */

import type { GaokaoProblem } from '@/types/gaokao'
import { countChineseFriendlyChars } from '@/utils/gaokao/socraticCoachEngine'

/** 已淘汰/过时/易错概念口径（排除“不存在离心力/并非惯性力”等否定纠偏语境） */
export const FORBIDDEN_LEGACY_TOPIC_RULES: ReadonlyArray<{
  readonly label: string
  readonly pattern: RegExp
}> = [
  { label: '相对论质量', pattern: /相对论质量/ },
  { label: '质速关系', pattern: /质速关系/ },
  { label: '磁场强度', pattern: /(?<!并非|不是|称作|误称)磁场强度/ },
  { label: '惯性力', pattern: /(?<!无|非|不(?:存在|是)|并(?:非|无))惯性力/ },
  { label: '离心力', pattern: /(?<!无|非|不(?:存在|是)|并(?:非|无))离心力/ },
]

export const FORBIDDEN_UNIVERSITY_TOOLS = [
  '洛必达',
  '泰勒展开',
  '琴生不等式',
  '拉格朗日',
  '哈密顿',
  '麦克斯韦方程组',
  '偏导',
  '二阶导',
  '微分方程',
  '微积分',
  '基尔霍夫',
  '戴维南',
] as const

export const FORBIDDEN_GOD_EYE_PHRASES = [
  '显然可得',
  '易知',
  '巧妙构造',
  '不难发现',
  '秒杀',
] as const

export type RedlineViolationKind =
  | 'legacy_topic'
  | 'university_tool_in_main_step'
  | 'god_eye_phrase'
  | 'structure'

export interface RedlineIssue {
  readonly kind: RedlineViolationKind
  readonly location: string
  readonly token?: string
  readonly message: string
}

export interface RedlineValidationReport {
  readonly passed: boolean
  readonly errors: readonly RedlineIssue[]
  readonly warnings: readonly string[]
  readonly decisiveMoveCount: number
  readonly isolatedExtensionCount: number
}

function scanTextField(
  text: string,
  location: string,
  errors: RedlineIssue[],
  options: { checkUniversityTools: boolean },
): void {
  for (const rule of FORBIDDEN_LEGACY_TOPIC_RULES) {
    if (rule.pattern.test(text)) {
      errors.push({
        kind: 'legacy_topic',
        location,
        token: rule.label,
        message: `检测到旧教材/过时口径「${rule.label}」，请按 2019 新教材标准表述`,
      })
    }
  }

  if (options.checkUniversityTools) {
    for (const tool of FORBIDDEN_UNIVERSITY_TOOLS) {
      if (text.includes(tool)) {
        errors.push({
          kind: 'university_tool_in_main_step',
          location,
          token: tool,
          message: `主步骤混入超纲/大学结论「${tool}」，必须移入 extensionNote 并显式隔离`,
        })
      }
    }
  }

  for (const phrase of FORBIDDEN_GOD_EYE_PHRASES) {
    if (text.includes(phrase)) {
      errors.push({
        kind: 'god_eye_phrase',
        location,
        token: phrase,
        message: `检测到“上帝视角”跳跃词或应试词「${phrase}」，请写清常规思路卡点与转化动机`,
      })
    }
  }
}

export function validateGaokaoProblemRedlines(
  problem: GaokaoProblem,
): RedlineValidationReport {
  const errors: RedlineIssue[] = []
  const warnings: string[] = []

  const { onion, conditionTable, logicSteps, hintCards, microVariant } =
    problem.deconstruction

  onion.baseModels.forEach((item, idx) => {
    scanTextField(
      `${item.name} ${item.textbookModule} ${item.coreIdea}`,
      `onion.baseModels[${idx}]`,
      errors,
      { checkUniversityTools: true },
    )
  })
  onion.stitchingPoints.forEach((text, idx) => {
    scanTextField(text, `onion.stitchingPoints[${idx}]`, errors, {
      checkUniversityTools: true,
    })
  })
  onion.disguises.forEach((text, idx) => {
    scanTextField(text, `onion.disguises[${idx}]`, errors, {
      checkUniversityTools: true,
    })
  })

  conditionTable.forEach((row, idx) => {
    scanTextField(
      `${row.signal} ${row.triggeredModel} ${row.hiddenTrap} ${row.firstAction}`,
      `conditionTable[${idx}]`,
      errors,
      { checkUniversityTools: true },
    )
  })

  let decisiveMoveCount = 0
  let isolatedExtensionCount = 0

  logicSteps.forEach((step, idx) => {
    const loc = `logicSteps[${idx}](${step.id})`
    scanTextField(step.title, `${loc}.title`, errors, {
      checkUniversityTools: true,
    })
    scanTextField(step.derivation, `${loc}.derivation`, errors, {
      checkUniversityTools: true,
    })
    if (step.motivation) {
      scanTextField(step.motivation, `${loc}.motivation`, errors, {
        checkUniversityTools: true,
      })
    }
    if (step.isDecisiveMove) {
      decisiveMoveCount += 1
      if (!step.motivation || step.motivation.trim().length < 10) {
        errors.push({
          kind: 'structure',
          location: `${loc}.motivation`,
          message: '标为“胜负手”的步骤必须附带具体的思考动机说明（≥10字）',
        })
      }
    }
    if (step.extensionNote && step.extensionNote.trim().length > 0) {
      isolatedExtensionCount += 1
      scanTextField(step.extensionNote, `${loc}.extensionNote`, errors, {
        checkUniversityTools: false,
      })
    }
  })

  if (decisiveMoveCount < 1 || decisiveMoveCount > 2) {
    warnings.push(
      `建议每道真题标注 1–2 个“破题胜负手”，当前标注了 ${decisiveMoveCount} 个`,
    )
  }

  if (hintCards.length < 3 || hintCards.length > 4) {
    errors.push({
      kind: 'structure',
      location: 'hintCards',
      message: `阶梯提示卡数量应为 3–4 张，当前为 ${hintCards.length} 张`,
    })
  }
  hintCards.forEach((card, idx) => {
    scanTextField(`${card.stage} ${card.prompt}`, `hintCards[${idx}]`, errors, {
      checkUniversityTools: true,
    })
    if (idx > 0 && card.level <= hintCards[idx - 1].level) {
      errors.push({
        kind: 'structure',
        location: `hintCards[${idx}].level`,
        message: '阶梯提示卡 level 必须严格递增',
      })
    }
  })

  scanTextField(
    `${microVariant.title} ${microVariant.statement} ${microVariant.oralRequirement} ${microVariant.referenceApproach}`,
    'microVariant',
    errors,
    { checkUniversityTools: true },
  )

  problem.coachScript.checkpoints.forEach((cp, idx) => {
    const promptLen = countChineseFriendlyChars(cp.prompt)
    if (promptLen > 150) {
      errors.push({
        kind: 'structure',
        location: `coachScript.checkpoints[${idx}].prompt`,
        message: `教练单步提问超过 150 字限制（当前 ${promptLen} 字）`,
      })
    }
    scanTextField(cp.prompt, `coachScript.checkpoints[${idx}].prompt`, errors, {
      checkUniversityTools: true,
    })
  })

  if (
    problem.coachScript.closingSummary.length !== 3 ||
    problem.coachScript.closingSummary.some((line) => line.trim().length === 0)
  ) {
    errors.push({
      kind: 'structure',
      location: 'coachScript.closingSummary',
      message: '教练通关复盘 closingSummary 必须恰好包含 3 句非空总结',
    })
  }

  if (problem.answerAnchorStatus === 'self_verified_unanchored') {
    warnings.push('未提供官方标准答案，关键数值与临界条件请二次核对')
  } else if (
    problem.answerAnchorStatus === 'official_with_pdf_typo_fixed' &&
    (!problem.answerAnchorNote || problem.answerAnchorNote.trim().length === 0)
  ) {
    warnings.push('已标记修复 PDF 笔误，建议在 answerAnchorNote 中写明修正细节')
  }

  return {
    passed: errors.length === 0,
    errors,
    warnings,
    decisiveMoveCount,
    isolatedExtensionCount,
  }
}
