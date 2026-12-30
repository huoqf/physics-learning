import type { GaokaoProblem } from '@/types/gaokao'

export const zhejiang2025_01_01: GaokaoProblem = {
  id: 'prob-2025-zhejiang-01-01',
  subject: 'physics',
  year: 2025,
  province: '浙江',
  paper: '浙江卷（1月）',
  questionNumber: 1,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '动力电池参数单位 W·h 对应的物理量辨析',
  topic: 'kinematics-dynamics',
  topicLabel: '运动与力学',
  knowledgeIds: ['mechanics-7-1'],
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/浙江/2025年高考物理试卷（浙江）（1月）（教师版）.pdf',
  sourcePages: 'P1',
  stem:
    '我国新一代车用电池能够提供更长的续航里程，其参数之一为 $210\\text{ W}\\cdot\\text{h/kg}$。其中单位“$\\text{W}\\cdot\\text{h}$”（瓦时）对应的物理量是（　　）\n\n' +
    'A. 能量\n' +
    'B. 位移\n' +
    'C. 电流\n' +
    'D. 电荷量',
  officialAnswer: 'A',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '经文档页面渲染逐页核阅本地 2025 1月浙江卷教师版 .pdf（P1）+ 独立物理验算确认。',
  deconstruction: {
    onion: {
      baseModels: [
        { name: '功率与功/能量的关系', textbookModule: '必修二 · 功率', coreIdea: '由 $W = Pt$ 可知功率单位瓦（W）乘以时间单位时（h）得到功或能量的单位。', knowledgeId: 'mechanics-7-1' },
      ],
      stitchingPoints: ['将电动车比能量参数 $210\\text{ W}\\cdot\\text{h/kg}$ 拆解为“能量/质量”。'],
      disguises: ['常与电池容量单位 `A·h`（电荷量）混淆。'],
    },
    conditionTable: [
      { signal: '单位 $\\text{W}\\cdot\\text{h}$', triggeredModel: '$W = Pt$', hiddenTrap: '别混同于 `A·h`（电荷量 $q = It$）', firstAction: '写出 $1\\text{ W}\\cdot\\text{h} = 3600\\text{ J}$' },
    ],
    logicSteps: [
      { id: 'step-1', title: '胜负手：由 W = Pt 锁定能量单位', scorePoint: '3 分', isDecisiveMove: true, motivation: '功率 × 时间 = 功（能量），一秒选 A！', derivation: '由 $W = Pt$ 知 $\\text{W}\\cdot\\text{h}$ 为能量单位（$1\\text{ W}\\cdot\\text{h} = 3600\\text{ J}$），而电荷量单位为 $\\text{A}\\cdot\\text{s}$（$\\text{C}$）。故选 A。' },
    ],
    hintCards: [
      { level: 1, stage: '拆单位', prompt: 'W（瓦特）是什么物理量的单位？h（小时）是什么物理量的单位？' },
      { level: 2, stage: '找公式', prompt: '哪个基本物理量等于功率乘以时间？' },
      { level: 3, stage: '防混淆', prompt: '电池参数里的 `A·h` 和 `W·h` 分别对应什么物理量？' },
    ],
    microVariant: {
      title: '微变式：换算 210 W·h/kg 为 J/kg',
      statement: '请将电池能量密度 $210\\text{ W}\\cdot\\text{h/kg}$ 换算成国际单位 $\\text{J/kg}$。',
      oralRequirement: '口述换算系数与结果。',
      referenceApproach: '因为 $1\\text{ W}\\cdot\\text{h} = 3600\\text{ J}$，故 $210 \\times 3600 = 7.56 \\times 10^5\\text{ J/kg}$。',
    },
  },
  coachScript: {
    openingMessage: '浙江选考第 1 题常考单位制！直接把 `W·h` 翻译成公式。',
    checkpoints: [
      { id: 'cp-1', title: '判断物理量', prompt: '瓦（W）是功率单位，时（h）是时间单位，`W·h` 对应哪个物理量？', expectedKeywords: ['能量', 'A'], successFeedback: '精准！`W = Pt`，所以 `W·h` 是能量单位，选 A。', diagnostics: { missed_condition: '瓦是功率，不是电流。', wrong_model: '功率乘时间等于功/能量。', tool_conversion_stuck: '区分 `W·h` 与 `A·h`。', calculation_slip: '核对选项字母 A。' } },
      { id: 'cp-2', title: '换算焦耳', prompt: '$1\\text{ W}\\cdot\\text{h}$ 等于多少焦耳（J）？', expectedKeywords: ['3600'], successFeedback: '通关！$1\\text{ h} = 3600\\text{ s}$，故 $1\\text{ W}\\cdot\\text{h} = 3600\\text{ J}$。', diagnostics: { missed_condition: '1 小时有 3600 秒。', wrong_model: '$1\\text{ W} = 1\\text{ J/s}$。', tool_conversion_stuck: '$1 \\times 3600 = 3600\\text{ J}$。', calculation_slip: '答案是 3600。' } },
    ],
    closingSummary: ['第一，`W·h` = 功率 × 时间 = 能量（$3600\\text{ J}$）。', '第二，`A·h` = 电流 × 时间 = 电荷量（$3600\\text{ C}$）。', '第三，遇到复合单位优先回扣定义式。'],
    variantQuestion: '充电宝上写的 `10000 mA·h` 对应的是哪个物理量？',
  },
}
