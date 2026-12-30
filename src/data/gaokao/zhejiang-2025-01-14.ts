import type { GaokaoProblem } from '@/types/gaokao'

export const zhejiang2025_01_14: GaokaoProblem = {
  id: 'prob-2025-zhejiang-01-14',
  subject: 'physics',
  year: 2025,
  province: '浙江',
  paper: '浙江卷（1月）',
  questionNumber: 14,
  totalScore: 7,
  category: 'experiment',
  questionFormat: 'experiment',
  title: '探究 a-F 实验：纸带求速、游标卡尺与双光电门算加速度',
  topic: 'kinematics-dynamics',
  topicLabel: '运动与力学',
  knowledgeIds: ['experiment-1-1', 'experiment-2-1'],
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/浙江/2025年高考物理试卷（浙江）（1月）（教师版）.pdf',
  sourcePages: 'P9–P11',
  diagramId: 'prob-2025-zhejiang-01-14',
  stem:
    '“探究加速度与力、质量的关系”的实验装置如图所示。\n' +
    '（1）如图是某次实验中得到的纸带的一部分。每 $5$ 个连续打出的点为一个计数点，电源频率为 $50\\text{ Hz}$，打下计数点 $3$ 时小车速度为 $\\underline{\\qquad}\\text{ m/s}$（保留三位有效数字）。\n' +
    '（2）下列说法正确的是 $\\underline{\\qquad}$（多选）\n' +
    'A. 改变小车总质量，需要重新补偿阻力\n' +
    'B. 将打点计时器接到输出电压为 $8\\text{ V}$ 的交流电源上\n' +
    'C. 调节滑轮高度，使牵引小车的细线跟长木板保持平行\n' +
    'D. 小车应尽量靠近打点计时器，并应先接通电源后释放小车\n' +
    '（3）改用如图 1 所示的气垫导轨进行实验。气垫导轨放在水平桌面上并调至水平，滑块在槽码的牵引下先后通过两个光电门，配套的数字计时器记录了遮光条通过光电门 $1$、$2$ 的遮光时间分别为 $\\Delta t_1$、$\\Delta t_2$，测得两个光电门间距为 $x$，用游标卡尺测量遮光条宽度 $d$，结果如图 2 所示，其读数 $d = \\underline{\\qquad}\\text{ mm}$，则滑块加速度 $a = \\underline{\\qquad}$（用题中所给物理量符号表示）。',
  officialAnswer: '（1）$0.391$；（2）CD；（3）$10.00$，$\\frac{d^2}{2x}\\left(\\frac{1}{\\Delta t_2^2} - \\frac{1}{\\Delta t_1^2}\\right)$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '经文档页面渲染逐页核阅本地 2025 1月浙江卷教师版 .pdf（P9–P11）+ 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-newton-second',
    presetParams: { F: 2, m: 1, mu: 0.1, advancedMode: 0 },
    presetDescription: '载入牛顿第二定律实验动画，对照平衡摩擦力与光电门测加速度方法',
  },
  deconstruction: {
    onion: {
      baseModels: [
        { name: '纸带中间时刻瞬时速度与 20 分度游标卡尺', textbookModule: '必修一 · 实验：探究加速度与力、质量的关系', coreIdea: '$v_3 = \\frac{x_{24}}{2T}$；20 分度游标卡尺精度 $0.05\\text{ mm}$，末尾零不可省（`10.00 mm`）。', knowledgeId: 'experiment-2-1', animId: 'anim-newton-second', animParams: { F: 2, m: 1, mu: 0.1, advancedMode: 0 }, animLabel: '打开牛顿第二定律动画' },
      ],
      stitchingPoints: ['双光电门无时间间隔，用 $v_2^2 - v_1^2 = 2ax$ 代入 $v_1 = d/\\Delta t_1$、$v_2 = d/\\Delta t_2$ 一步得出符号式。'],
      disguises: ['电火花打点计时器接的是 **220 V 交流电源**，而非电磁打点计时器的 8 V 交流电源！'],
    },
    conditionTable: [
      { signal: '点 2 刻度 `8.90 cm`、点 4 刻度 `16.72 cm`，$T = 0.1\\text{ s}$', triggeredModel: '中间时刻平均速度', hiddenTrap: '单位 cm 换 m，保留三位有效数字', firstAction: '$v_3 = \\frac{(16.72-8.90)\\times 10^{-2}}{0.2} = 0.391\\text{ m/s}$' },
      { signal: '20 分度游标卡尺零刻线对齐 10 mm，0 刻线重合', triggeredModel: '游标卡尺读数', hiddenTrap: '20 分度必须写两位小数 `10.00 mm`', firstAction: '填 `10.00`' },
    ],
    logicSteps: [
      { id: 'step-1', title: '胜负手：逐空精准拿满纸带、操作、卡尺与加速度符号式', scorePoint: '7 分', isDecisiveMove: true, motivation: '四个常考点一字不漏：电火花 220 V、20 分度两位小数、无时间公式 $v_2^2 - v_1^2 = 2ax$！', derivation: '（1）计数点间时间间隔 $T = 5 \\times 0.02 = 0.1\\text{ s}$，$v_3 = \\frac{x_{24}}{2T} = \\frac{(16.72 - 8.90)\\times 10^{-2}}{0.2}\\text{ m/s} = 0.391\\text{ m/s}$。\n（2）改变小车质量时不需重新补偿阻力（A 错）；电火花计时器接 220 V 交流电（B 错）；细线平行木板、先通电后释放（C、D 正确）。\n（3）20 分度游标卡尺主尺 $10\\text{ mm}$、游标第 $0$ 格对齐，读数 **$10.00\\text{ mm}$**。由 $v_2^2 - v_1^2 = 2ax$ 得：\n$$a = \\frac{d^2}{2x}\\left(\\frac{1}{\\Delta t_2^2} - \\frac{1}{\\Delta t_1^2}\\right)$$' },
    ],
    hintCards: [
      { level: 1, stage: '电火花电源', prompt: '电火花打点计时器接的是 8 V 交流电源还是 220 V 交流电源？' },
      { level: 2, stage: '游标卡尺精度', prompt: '20 分度游标卡尺的精确度是多少 mm？对齐 0 格时小数点后写几位？' },
      { level: 3, stage: '双光电门', prompt: '已知 $v_1 = d/\\Delta t_1, v_2 = d/\\Delta t_2$ 和间距 $x$，套哪个匀变速公式求 $a$？' },
    ],
    microVariant: {
      title: '微变式：检查为什么不需重新平衡摩擦力',
      statement: '请写出平衡摩擦力时小车在斜面上的平衡方程，说明为什么改变小车质量后仍保持平衡。',
      oralRequirement: '口述方程。',
      referenceApproach: '$mg\\sin\\theta = \\mu mg\\cos\\theta$，质量 $m$ 两边约去，只要求 $\\tan\\theta = \\mu$。',
    },
  },
  coachScript: {
    openingMessage: '浙江力学实验经典拼盘！盯紧两个高频扣分点：电火花电源电压、游标卡尺小数位数。',
    checkpoints: [
      { id: 'cp-1', title: '操作正误判别', prompt: '电火花打点计时器接 8 V 还是 220 V 交流电？（2）题多选选哪两项？', expectedKeywords: ['220', 'CD'], successFeedback: '精准！电火花接 220 V，故（2）选 CD。', diagnostics: { missed_condition: '图上是电火花打点计时器。', wrong_model: '改变质量不需重调倾角。', tool_conversion_stuck: '对照 C、D。', calculation_slip: '核对字母 CD。' } },
      { id: 'cp-2', title: '游标卡尺与符号式', prompt: '20 分度游标卡尺主尺对齐 10 mm 且零刻线重合，读数写什么？', expectedKeywords: ['10.00'], successFeedback: '通关！20 分度保留两位小数，写 `10.00 mm`！', diagnostics: { missed_condition: '精度 0.05 mm，必须保留到百分位。', wrong_model: '末尾两个零不能省。', tool_conversion_stuck: '写 `10.00`。', calculation_slip: '答案是 10.00。' } },
    ],
    closingSummary: ['第一，电火花打点计时器接 220 V 交流电源，电磁打点计时器接约 8 V 交流电源。', '第二，20 分度游标卡尺读数固定写到小数点后两位（不估读）。', '第三，双光电门算加速度必套 $a = \\frac{d^2}{2x}(\\frac{1}{\\Delta t_2^2} - \\frac{1}{\\Delta t_1^2})$。'],
    variantQuestion: '若实验用的不是 20 分度而是 10 分度游标卡尺，对齐 10 mm 零刻线时读数应写成什么？',
  },
}
