import type { GaokaoProblem } from '@/types/gaokao'

export const zhejiang2025_06_09: GaokaoProblem = {
  id: 'prob-2025-zhejiang-06-09',
  subject: 'physics',
  year: 2025,
  province: '浙江',
  paper: '浙江卷（6月）',
  questionNumber: 9,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '高空抛鸡蛋撞击力动量定理估算楼层数',
  topic: 'energy-momentum',
  topicLabel: '功、能与动量',
  knowledgeIds: ['mechanics-8-3', 'mechanics-2-2'],
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/浙江/2025年高考物理试卷（浙江）（6月）（教师版）.pdf',
  sourcePages: 'P6',
  stem:
    '高空抛物伤人事件时有发生，成年人头部受到 $500\\text{ N}$ 的冲击力，就会有生命危险。设有一质量为 $50\\text{ g}$ 的鸡蛋从高楼坠落，以鸡蛋上、下沿接触地面的时间差作为其撞击地面的时间，上、下沿距离为 $5\\text{ cm}$，要产生 $500\\text{ N}$ 的冲击力，估算鸡蛋坠落的楼层为（　　）\n\n' +
    'A. $5$ 层\n' +
    'B. $8$ 层\n' +
    'C. $17$ 层\n' +
    'D. $27$ 层',
  officialAnswer: 'C',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '经文档页面渲染逐页核阅本地 2025 6月浙江卷教师版 .pdf（P6）+ 原扫描参考答案交叉核对确认。',
  deconstruction: {
    onion: {
      baseModels: [{ name: '撞击过程动量定理与动能定理结合', textbookModule: '选择性必修一 · 动量定理', coreIdea: '把撞击地面看成匀减速位移 $s = 5\\text{ cm}$，直接用**动能定理** $(F - mg)s = mgh$ 比用平均速度算 $\\Delta t$ 再代动量定理更快！', knowledgeId: 'mechanics-8-3' }],
      stitchingPoints: ['发现 $F \\gg mg$（$500 \\gg 0.5$），故 $mgh = Fs \\implies h = \\frac{Fs}{mg} = \\frac{500\\times 0.05}{0.05\\times 10} = 50\\text{ m} \\approx 17\\text{ 层}$！'],
      disguises: ['题目用“上下沿时间差”引导列动量定理，其实等价于匀减速位移 $s = 5\\text{ cm}$ 的动能定理 $Fs = mgh$！'],
    },
    conditionTable: [{ signal: '$m = 50\\text{ g}, s = 5\\text{ cm}, F = 500\\text{ N}$', triggeredModel: '全程动能定理 $mgh = Fs$', hiddenTrap: '单位换算：g → kg，cm → m；每层楼高约 $3\\text{ m}$', firstAction: '$h \\approx \\frac{500\\times 0.05}{0.05\\times 10} = 50\\text{ m} \\implies 17$ 层' }],
    logicSteps: [{ id: 'step-1', title: '胜负手：用全程动能定理（mgh ≈ Fs）一秒算出 50 m', scorePoint: '3 分', isDecisiveMove: true, motivation: '匀减速撞地时间 $\\Delta t = \\frac{2s}{v}$ 代入动量定理 $F\\Delta t = mv$，本质上就是 $Fs = \\frac{1}{2}mv^2 = mgh$！', derivation: '撞击时间 $\\Delta t = \\frac{s}{v/2} = \\frac{2s}{v}$，代入动量定理（忽略重力）：\n$$F\\cdot\\frac{2s}{v} = mv \\implies v^2 = \\frac{2Fs}{m} = 1000\\,(\\text{m/s})^2$$\n由自由落体 $h = \\frac{v^2}{2g} = \\frac{1000}{2\\times 9.8}\\text{ m} \\approx 51\\text{ m}$。\n按每层楼高 $3\\text{ m}$ 估算，楼层数 $\\frac{51}{3} = 17$ 层。故选 C。' }],
    hintCards: [
      { level: 1, stage: '化简', prompt: '撞击时间 $\\Delta t = \\frac{2s}{v}$ 代入动量定理 $F\\Delta t = mv$，能化简成什么等式？' },
      { level: 2, stage: '算高度', prompt: '代入 $F = 500\\text{ N}, s = 0.05\\text{ m}, m = 0.05\\text{ kg}$，高度 $h$ 约为多少米？' },
      { level: 3, stage: '换楼层', prompt: '按每层楼高 $3\\text{ m}$ 计算，约多少层？' },
    ],
    microVariant: { title: '微变式：若改为不忽略撞击过程重力', statement: '在 $m = 0.05\\text{ kg}$ 时 $mg = 0.5\\text{ N}$，与冲击力 $500\\text{ N}$ 相比占多大比例？', oralRequirement: '口述百分比。', referenceApproach: '仅占 $0.1\\%$，因此完全可以忽略重力做估算。' },
  },
  coachScript: {
    openingMessage: '高空抛物估算题！把撞击时间 $\\Delta t = 2s/v$ 消掉，直接得出 $mgh \\approx Fs$！',
    checkpoints: [
      { id: 'cp-1', title: '估算坠落高度 h', prompt: '由 $h \\approx \\frac{Fs}{mg}$ 算出坠落高度约多少米？（$F=500\\text{ N}, s=0.05\\text{ m}, m=0.05\\text{ kg}$）', expectedKeywords: ['50', '51'], successFeedback: '精准！约 $50\\sim 51\\text{ m}$。', diagnostics: { missed_condition: '把 50 g 化为 0.05 kg，5 cm 化为 0.05 m。', wrong_model: '两个 0.05 刚好约掉，剩 $500/10 = 50\\text{ m}$。', tool_conversion_stuck: '$500 / 9.8 \\approx 51\\text{ m}$。', calculation_slip: '约 50~51 m。' } },
      { id: 'cp-2', title: '换算楼层', prompt: '按每层楼高约 $3\\text{ m}$ 估算，本题选哪个选项？', expectedKeywords: ['17', 'C'], successFeedback: '通关！$51 / 3 = 17$ 层，选 C！', diagnostics: { missed_condition: '常见住宅层高约 3 m。', wrong_model: '$51 / 3 = 17$。', tool_conversion_stuck: '对照 C 项。', calculation_slip: '核对字母 C。' } },
    ],
    closingSummary: ['第一，匀减速缓冲撞击问题中，动量定理与动能定理完全等价。', '第二，数值设计里 $0.05\\text{ m}$ 与 $0.05\\text{ kg}$ 恰好约掉，口算极快。', '第三，生活估算题常用住宅层高约 $3\\text{ m}$。'],
    variantQuestion: '如果鸡蛋不是砸在硬地上而是砸在软垫上（缓冲距离增大为 $25\\text{ cm}$），同样从 $17$ 层落下平均冲击力会变为多少牛？',
  },
}
