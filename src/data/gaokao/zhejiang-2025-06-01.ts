import type { GaokaoProblem } from '@/types/gaokao'

export const zhejiang2025_06_01: GaokaoProblem = {
  id: 'prob-2025-zhejiang-06-01',
  subject: 'physics',
  year: 2025,
  province: '浙江',
  paper: '浙江卷（6月）',
  questionNumber: 1,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '普朗克常量 h 的单位辨析',
  topic: 'vibration-modern-experiment',
  topicLabel: '振动·近代·实验',
  knowledgeIds: ['modern-1-1'],
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/浙江/2025年高考物理试卷（浙江）（6月）（教师版）.pdf',
  sourcePages: 'P1',
  stem:
    '光子能量 $E = h\\nu$，式中 $\\nu$ 是光子的频率，$h$ 是普朗克常量。$h$ 的单位是（　　）\n\n' +
    'A. $\\text{J}\\cdot\\text{s}$\n' +
    'B. $\\text{N}\\cdot\\text{s}$\n' +
    'C. $\\text{kg}$\n' +
    'D. $\\text{m}$',
  officialAnswer: 'A',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '经文档页面渲染逐页核阅本地 2025 6月浙江卷教师版 .pdf（P1）+ 原扫描参考答案交叉核对确认。',
  deconstruction: {
    onion: {
      baseModels: [{ name: '光子能量公式与单位制', textbookModule: '选择性必修三 · 能量量子化', coreIdea: '由 $h = E/\\nu$，能量单位 $\\text{J}$ 除以频率单位 $\\text{s}^{-1}$ 得 $\\text{J}\\cdot\\text{s}$。', knowledgeId: 'modern-1-1' }],
      stitchingPoints: ['直接由定义式做量纲除法。'],
      disguises: ['B 项 `N·s` 是冲量/动量单位，极易混淆。'],
    },
    conditionTable: [{ signal: '$E = h\\nu$', triggeredModel: '单位制换算', hiddenTrap: '$1\\text{ Hz} = 1\\text{ s}^{-1}$', firstAction: '写出 $h = \\text{J} / \\text{s}^{-1} = \\text{J}\\cdot\\text{s}$' }],
    logicSteps: [{ id: 'step-1', title: '胜负手：由 h = E/ν 推导单位', scorePoint: '3 分', isDecisiveMove: true, motivation: '频率单位是秒的倒数，除下来就是焦耳·秒！', derivation: '由 $E = h\\nu$ 得 $h = \\frac{E}{\\nu}$，单位为 $\\frac{\\text{J}}{\\text{s}^{-1}} = \\text{J}\\cdot\\text{s}$。故选 A。' }],
    hintCards: [
      { level: 1, stage: '变形', prompt: '从 $E = h\\nu$ 解出 $h$。' },
      { level: 2, stage: '代单位', prompt: '频率 $\\nu$ 的单位 $\\text{Hz}$ 等价于 $\\text{s}^{-1}$。' },
      { level: 3, stage: '选选项', prompt: '$\\text{J} / \\text{s}^{-1}$ 等于哪一项？' },
    ],
    microVariant: { title: '微变式：检查 h 与角动量单位', statement: '`J·s` 与 `kg·m²/s` 是否等价？', oralRequirement: '口述展开验证。', referenceApproach: '等价！因为 $1\\text{ J} = 1\\text{ kg}\\cdot\\text{m}^2/\\text{s}^2$，乘以 $\\text{s}$ 正好得 $\\text{kg}\\cdot\\text{m}^2/\\text{s}$。' },
  },
  coachScript: {
    openingMessage: '起手单位题！直接由 $E = h\\nu$ 写出 $h$ 的单位。',
    checkpoints: [
      { id: 'cp-1', title: '推单位', prompt: '能量单位是 $\\text{J}$，频率单位是 $\\text{s}^{-1}$，$h$ 的单位是哪个选项？', expectedKeywords: ['A'], successFeedback: '通关！选 A（$\\text{J}\\cdot\\text{s}$）。', diagnostics: { missed_condition: 'B 项是冲量单位。', wrong_model: '$\\text{J} / \\text{s}^{-1} = \\text{J}\\cdot\\text{s}$。', tool_conversion_stuck: '选 A。', calculation_slip: '核对字母 A。' } },
      { id: 'cp-2', title: '辨析 B 项', prompt: '`N·s` 是什么物理量的单位？', expectedKeywords: ['冲量', '动量'], successFeedback: '精准！冲量或动量的单位。', diagnostics: { missed_condition: '$I = Ft$。', wrong_model: 'N·s 是冲量/动量单位。', tool_conversion_stuck: '答冲量或动量。', calculation_slip: '答案是冲量。' } },
    ],
    closingSummary: ['第一，普朗克常量 $h$ 的单位是 $\\text{J}\\cdot\\text{s}$。', '第二，频率单位 $\\text{Hz} = \\text{s}^{-1}$。', '第三，遇到陌生常量单位直接回扣公式推导。'],
    variantQuestion: '动量 $p = h/\\lambda$ 中 $h/\\lambda$ 的单位化简后是什么？',
  },
}
