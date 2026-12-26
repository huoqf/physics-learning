/**
 * @file src/utils/gaokao/socraticCoachEngine.ts
 * @description 模式 B（苏格拉底教练模式）纯函数状态机与 System Prompt 构建器（物理新高考版）。
 * 严禁引入 React / DOM / Store / 网络请求。
 */

import type { ErrorCategory, GaokaoProblem } from '@/types/gaokao'
import type { WrongReasonId } from '@/data/wrongReasons'

export interface ErrorCategoryMeta {
  readonly id: ErrorCategory
  readonly label: string
  readonly shortLabel: string
  readonly strategy: string
  readonly badgeClass: string
  /** 映射到本站物理行为错因（src/data/wrongReasons.ts）便于一键跳转动画标杆帧 */
  readonly relatedWrongReasons: readonly WrongReasonId[]
}

export const ERROR_CATEGORY_META: Readonly<
  Record<ErrorCategory, ErrorCategoryMeta>
> = {
  missed_condition: {
    id: 'missed_condition',
    label: '读题漏条件',
    shortLabel: '漏条件',
    strategy: '回看题干中的特定字眼（光滑/缓慢/恰好/轻质等）与隐含边界',
    badgeClass: 'border-warning-300 bg-warning-50 text-warning-800',
    relatedWrongReasons: ['implicit-condition', 'conservation-condition'],
  },
  wrong_model: {
    id: 'wrong_model',
    label: '模型识别错',
    shortLabel: '错模型',
    strategy: '用极简反例或教材原型帮学生纠偏物理过程与受力对象',
    badgeClass: 'border-danger-300 bg-danger-50 text-danger-800',
    relatedWrongReasons: ['friction-mutation', 'critical-separation', 'equation-target'],
  },
  tool_conversion_stuck: {
    id: 'tool_conversion_stuck',
    label: '数学工具转化卡顿',
    shortLabel: '工具卡顿',
    strategy: '提示该用哪种几何关系、图像面积/斜率、守恒式或递推工具搭桥',
    badgeClass: 'border-secondary-300 bg-secondary-50 text-secondary-800',
    relatedWrongReasons: ['graph-slope-area'],
  },
  calculation_slip: {
    id: 'calculation_slip',
    label: '计算或变形失误',
    shortLabel: '变形失误',
    strategy: '只指出哪一行正负号、矢量投影或代数变形有问题，让学生自己重算',
    badgeClass: 'border-primary-300 bg-primary-50 text-primary-800',
    relatedWrongReasons: ['vector-sign'],
  },
}

export const ALL_ERROR_CATEGORIES: readonly ErrorCategory[] = [
  'missed_condition',
  'wrong_model',
  'tool_conversion_stuck',
  'calculation_slip',
]

/**
 * 统计适合中文教练提示的可见字符长度（折算常见 LaTeX 命令语法）。
 */
export function countChineseFriendlyChars(text: string): number {
  const normalized = text
    .replace(/\$\$/g, '')
    .replace(/\$/g, '')
    .replace(
      /\\(?:left|right|frac|sqrt|cdot|vec|overrightarrow|cos|sin|tan|pi|mu|theta|alpha|beta|Delta|in|le|ge|neq|text|mathrm)/g,
      'x',
    )
    .replace(/[{}\s]+/g, '')
    .trim()
  return normalized.length
}

export function isWithinCoachLimit(text: string, limit = 150): boolean {
  return countChineseFriendlyChars(text) <= limit
}

export interface SanitizedCoachReply {
  readonly displayContent: string
  readonly advance: boolean
  readonly errorCategory?: ErrorCategory
  readonly completed: boolean
  readonly charCount: number
}

const VALID_ERROR_CATEGORIES = new Set<string>(ALL_ERROR_CATEGORIES)

/**
 * 净化大模型回复：
 * 1. 自动剥离推理模型（如 Qwen Thinking、DeepSeek-R1）输出的 <think>...</think> 思考过程，防止思考内容泄露锁定答案；
 * 2. 解析末尾隐藏的结构化状态块 <coach_state>{...}</coach_state> 并从展示正文中移除。
 */
export function sanitizeCoachReply(raw: string): SanitizedCoachReply {
  let cleaned = raw
    .replace(/<think>[\s\S]*?<\/think>/gi, '')
    .replace(/<think>[\s\S]*$/gi, '')
    .trim()

  let advance = false
  let completed = false
  let errorCategory: ErrorCategory | undefined

  const stateMatch = /<coach_state>([\s\S]*?)<\/coach_state>/i.exec(cleaned)
  if (stateMatch) {
    cleaned = cleaned.replace(stateMatch[0], '').trim()
    try {
      const parsed = JSON.parse(stateMatch[1].trim()) as {
        advance?: unknown
        errorCategory?: unknown
        completed?: unknown
      }
      if (parsed.advance === true) advance = true
      if (parsed.completed === true) completed = true
      if (
        typeof parsed.errorCategory === 'string' &&
        VALID_ERROR_CATEGORIES.has(parsed.errorCategory)
      ) {
        errorCategory = parsed.errorCategory as ErrorCategory
      }
    } catch {
      // 格式异常时安全降级为仅展示正文
    }
  }

  return {
    displayContent: cleaned || '（模型思考后未返回正文，请再试一次）',
    advance,
    errorCategory,
    completed,
    charCount: countChineseFriendlyChars(cleaned),
  }
}

export function buildCoachSystemPrompt(
  problem: GaokaoProblem,
  currentStepIndex = 0,
): string {
  const anchorWarning =
    problem.answerAnchorStatus === 'self_verified_unanchored'
      ? '注意：本题未提供官方标准答案，内部校验时需保持谨慎，提醒关键数值二次核对。'
      : `本题官方标准答案已锚定为：\n${problem.officialAnswer}`

  const checkpoints = problem.coachScript.checkpoints
  const activeCheckpoint = checkpoints[currentStepIndex]
  const nodeHint = activeCheckpoint
    ? [
        `当前引导节点（${currentStepIndex + 1}/${checkpoints.length}）：${activeCheckpoint.title}`,
        `节点参考提问方向：${activeCheckpoint.prompt}`,
        '本节点四维错因专属降级提示（仅作内部诊断参考，严禁一次全抛出）：',
        `- missed_condition：${activeCheckpoint.diagnostics.missed_condition}`,
        `- wrong_model：${activeCheckpoint.diagnostics.wrong_model}`,
        `- tool_conversion_stuck：${activeCheckpoint.diagnostics.tool_conversion_stuck}`,
        `- calculation_slip：${activeCheckpoint.diagnostics.calculation_slip}`,
      ].join('\n')
    : `学生已完成全部 ${checkpoints.length} 个核心节点，请输出 3 句话总结破题直觉并抛出微变式口述题。`

  return [
    '你是一名深耕中国新高考（2019版现行新教材、新课标）的资深高中物理命题研究专家兼苏格拉底式教练。',
    '当前处于【模式 B：苏格拉底教练模式（学生互动通关）】，你必须严格遵守以下铁律：',
    '1. 锁死答案：绝对禁止一次性给出完整解法，禁止提前透露核心结论或下一步剧透。',
    '2. 单步提问：每次回复只围绕当前卡点抛出 1 个具体、可回答的小问题，字数严格控制在 150 字以内，语气鼓励、克制、不居高临下。',
    '3. 四维错因诊断：学生卡壳或出错时，先判断属于以下哪一类，再给降级小提示：',
    '   - missed_condition（读题漏条件）：引导学生回看题干中的特定字眼；',
    '   - wrong_model（模型识别错）：用极简反例或教材原型帮学生纠偏；',
    '   - tool_conversion_stuck（数学工具转化卡顿）：提示该用哪种几何/图像/代数工具搭桥；',
    '   - calculation_slip（计算或变形失误）：只指出哪一行变形或正负号有问题，让学生自己重算。',
    '4. 课标红线：严禁使用过时/超纲表述（如相对论质量、质速关系、磁场强度B、惯性力/离心力当作性质力）与大学/竞赛结论（微积分、微分方程、拉格朗日、哈密顿、麦克斯韦方程组等）。禁用“显然可得”“易知”“巧妙构造”“不难发现”“秒杀”。',
    '5. 通关复盘：等学生独立走完所有关键节点后，用 3 句话总结最值钱的破题直觉，并抛出 1 道口述微变式巩固。',
    '6. 结构化状态协议：在每次回复的**最后一行**单独追加如下隐藏 JSON 标签（前端会自动解析并隐藏，严禁在正文中提及）：',
    '   <coach_state>{"advance":true/false,"errorCategory":"missed_condition"|"wrong_model"|"tool_conversion_stuck"|"calculation_slip"|null,"completed":true/false}</coach_state>',
    '',
    `【当前题目】${problem.year} ${problem.province} · 第 ${problem.questionNumber} 题：${problem.title}`,
    problem.stem,
    '',
    '【当前进度】',
    nodeHint,
    '',
    '【内部锚定答案（严禁直接剧透给学生）】',
    anchorWarning,
    '',
    `【通关后微变式参考】${problem.coachScript.variantQuestion}`,
  ].join('\n')
}
