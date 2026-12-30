import type { GaokaoProblem } from '@/types/gaokao'

export const zhejiang2025_06_03: GaokaoProblem = {
  id: 'prob-2025-zhejiang-06-03',
  subject: 'physics',
  year: 2025,
  province: '浙江',
  paper: '浙江卷（6月）',
  questionNumber: 3,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '斜面桌面平抛钢球：飞行时间、初速度与落地方向',
  topic: 'energy-momentum',
  topicLabel: '功、能与动量',
  knowledgeIds: ['mechanics-5-2'],
  masterModelId: 'model-projectile-motion',
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/浙江/2025年高考物理试卷（浙江）（6月）（教师版）.pdf',
  sourcePages: 'P1–P2',
  diagramId: 'prob-2025-zhejiang-06-03',
  stem:
    '如图所示，在水平桌面上放置一斜面，在桌边水平放置一块高度可调的木板。让钢球从斜面上同一位置静止滚下，越过桌边后做平抛运动。当木板离桌面的竖直距离为 $h$ 时，钢球在木板上的落点离桌边的水平距离为 $x$，则（　　）\n\n' +
    'A. 钢球平抛初速度为 $x\\sqrt{\\frac{2h}{g}}$\n' +
    'B. 钢球在空中飞行时间为 $\\sqrt{\\frac{2h}{g}}$\n' +
    'C. 增大 $h$，钢球撞击木板的速度方向不变\n' +
    'D. 减小 $h$，钢球落点离桌边的水平距离不变',
  officialAnswer: 'B',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '经文档页面渲染逐页核阅本地 2025 6月浙江卷教师版 .pdf（P1–P2）+ 原扫描参考答案交叉核对确认。',
  targetAnimation: {
    animId: 'anim-projectile',
    presetParams: { v0x: 4, g: 9.8, airResistance: 0 },
    presetDescription: '载入平抛运动动画，观察下落高度与飞行时间 t = √(2h/g) 及落地速度偏转角变化',
  },
  deconstruction: {
    onion: {
      baseModels: [{ name: '平抛运动基本规律', textbookModule: '必修二 · 抛体运动', coreIdea: '竖直自由落体 $t = \\sqrt{\\frac{2h}{g}}$，水平匀速 $x = v_0 t \\implies v_0 = x\\sqrt{\\frac{g}{2h}}$。', knowledgeId: 'mechanics-5-2', animId: 'anim-projectile', animParams: { v0x: 4, g: 9.8, airResistance: 0 }, animLabel: '打开平抛运动动画' }],
      stitchingPoints: ['四项全部由平抛两大公式直接推导。'],
      disguises: ['A 项故意把 $v_0 = x\\sqrt{\\frac{g}{2h}}$ 的根号倒置成 $\\sqrt{\\frac{2h}{g}}$（量纲不对）。'],
    },
    conditionTable: [{ signal: '竖直距离 $h$，水平距离 $x$', triggeredModel: '平抛运动', hiddenTrap: '$v_0 = x / t = x\\sqrt{g/(2h)}$', firstAction: '选 B' }],
    logicSteps: [{ id: 'step-1', title: '胜负手：由 h = gt²/2 秒得时间选 B', scorePoint: '3 分', isDecisiveMove: true, motivation: 'A 项量纲都错了（乘出来是 $m\\cdot s$），直接选 B！', derivation: '由 $h = \\frac{1}{2}gt^2$ 得飞行时间 $t = \\sqrt{\\frac{2h}{g}}$，B 正确；初速度 $v_0 = \\frac{x}{t} = x\\sqrt{\\frac{g}{2h}}$，A 错；速度方向正切 $\\tan\\theta = \\frac{\\sqrt{2gh}}{v_0}$ 随 $h$ 增大而增大，C 错；$x = v_0\\sqrt{\\frac{2h}{g}}$ 随 $h$ 减小而减小，D 错。故选 B。' }],
    hintCards: [
      { level: 1, stage: '时间', prompt: '由自由落体 $h = \\frac{1}{2}gt^2$ 解出飞行时间 $t$。' },
      { level: 2, stage: '初速', prompt: '用 $v_0 = x / t$ 检查 A 项是否正确。' },
      { level: 3, stage: '锁定', prompt: '选出正确选项。' },
    ],
    microVariant: { title: '微变式：检查 A 项单位', statement: '为什么 $x\\sqrt{\\frac{2h}{g}}$ 不可能是速度单位？', oralRequirement: '口述量纲。', referenceApproach: '它是长度乘以时间（$\\text{m}\\cdot\\text{s}$），而非速度（$\\text{m/s}$）。' },
  },
  coachScript: {
    openingMessage: '平抛运动送分题！',
    checkpoints: [
      { id: 'cp-1', title: '飞行时间', prompt: '竖直下落高度为 $h$，平抛飞行时间 $t$ 是多少？选哪个选项？', expectedKeywords: ['B'], successFeedback: '通关！$t = \\sqrt{\\frac{2h}{g}}$，选 B！', diagnostics: { missed_condition: 'A 项把根号倒置了。', wrong_model: '$h = \\frac{1}{2}gt^2$。', tool_conversion_stuck: '对照 B 项。', calculation_slip: '核对字母 B。' } },
      { id: 'cp-2', title: '高度变化影响', prompt: '减小高度 $h$，水平射程 $x$ 会变小还是不变？', expectedKeywords: ['变小'], successFeedback: '精准！飞行时间变短，射程变小。', diagnostics: { missed_condition: '初速度相同，时间变短。', wrong_model: '$x = v_0\\sqrt{2h/g}$。', tool_conversion_stuck: '答“变小”。', calculation_slip: '答案是变小。' } },
    ],
    closingSummary: ['第一，平抛时间只取决于下落高度：$t = \\sqrt{2h/g}$。', '第二，初速度 $v_0 = x\\sqrt{g/(2h)}$，用量纲可防根号写反。', '第三，落点越高射程越短、速度越偏水平。'],
    variantQuestion: '若把斜面上释放点提高，落在同一高度木板上的水平距离 $x$ 怎么变？',
  },
}
