import type { GaokaoProblem } from '@/types/gaokao'

export const zhejiang2025_01_20: GaokaoProblem = {
  id: 'prob-2025-zhejiang-01-20',
  subject: 'physics',
  year: 2025,
  province: '浙江',
  paper: '浙江卷（1月）',
  questionNumber: 20,
  totalScore: 13,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '14C 加速器质谱仪：核反应、磁偏转、静电分析器与测年',
  topic: 'magnetism-fields',
  topicLabel: '磁场与组合场',
  knowledgeIds: ['nuclear-1-2', 'nuclear-1-4', 'electricity-3-3', 'electricity-1-3'],
  masterModelId: 'model-cyclotron-magnetic',
  difficulty: 4,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/浙江/2025年高考物理试卷（浙江）（1月）（教师版）.pdf',
  sourcePages: 'P17–P19',
  diagramId: 'prob-2025-zhejiang-01-20',
  stem:
    '同位素 $^{14}_{6}\\text{C}$ 相对含量的测量在考古学中有重要作用，其测量系统如图 1 所示。将少量古木样品碳化、电离后，产生的离子经过静电分析仪 ESA-Ⅰ、磁体-Ⅰ和高电压清除器，让只含有三种碳同位素 $^{12}_{6}\\text{C}$、$^{13}_{6}\\text{C}$、$^{14}_{6}\\text{C}$ 的 $\\text{C}^{3+}$ 离子束（初速度可忽略不计）进入磁体-Ⅱ。磁体-Ⅱ由电势差为 $U$ 的加速电极 $P$、磁感应强度为 $B$、半径为 $R$ 的四分之一圆弧细管道和离子接收器 $F$ 构成。通过调节 $U$，可分离 $^{12}_{6}\\text{C}$、$^{13}_{6}\\text{C}$、$^{14}_{6}\\text{C}$ 三种同位素，其中 $^{12}_{6}\\text{C}$、$^{13}_{6}\\text{C}$ 的 $\\text{C}^{3+}$ 离子被接收器 $F$ 所接收并计数，它们的离子数百分比与 $U$ 之间的关系曲线如图 2 所示，而 $^{14}_{6}\\text{C}$ 离子可通过接收器 $F$，进入静电分析仪 ESA-Ⅱ，被接收器 $D$ 接收并计算。\n' +
    '（1）写出中子与 $^{14}_{7}\\text{N}$ 发生核反应生成 $^{14}_{6}\\text{C}$，以及 $^{14}_{6}\\text{C}$ 发生 $\\beta$ 衰变生成 $^{14}_{7}\\text{N}$ 的核反应方程式；\n' +
    '（2）根据图 2 写出 $^{12}_{6}\\text{C}$ 的 $\\text{C}^{3+}$ 离子所对应的 $U$ 值，并求磁感应强度 $B$ 的大小（计算结果保留两位有效数字。已知 $R = 0.2\\text{ m}$，原子质量单位 $u = 1.66 \\times 10^{-27}\\text{ kg}$，元电荷 $e = 1.6 \\times 10^{-19}\\text{ C}$）；\n' +
    '（3）如图 1 所示，ESA-Ⅱ 可简化为间距 $d = 5\\text{ cm}$ 两平行极板，在下极板开有间距 $L = 10\\text{ cm}$ 的两小孔，仅允许入射角 $\\varphi = 45^\\circ$ 的 $^{14}_{6}\\text{C}$ 离子通过。求两极板之间的电势差 $U_1$；\n' +
    '（4）对古木样品，测得 $^{14}_{6}\\text{C}$ 与 $^{12}_{6}\\text{C}$ 离子数之比为 $4 \\times 10^{-13}$；采用同样办法，测得活木头中 $^{14}_{6}\\text{C}$ 与 $^{12}_{6}\\text{C}$ 的比值为 $1.2 \\times 10^{-12}$，由于它与外部环境不断进行碳交换，该比例长期保持稳定。试计算古木被砍伐距今的时间（已知 $^{14}_{6}\\text{C}$ 的半衰期约为 $5700$ 年，$\\ln 3 = 1.1$，$\\ln 2 = 0.7$）。',
  officialAnswer:
    '（1）$^{1}_{0}\\text{n} + {}^{14}_{7}\\text{N} \\to {}^{14}_{6}\\text{C} + {}^{1}_{1}\\text{H}$，$^{14}_{6}\\text{C} \\to {}^{14}_{7}\\text{N} + {}^{0}_{-1}\\text{e}$；（2）$1.93 \\times 10^6\\text{ V}$，$2.0\\text{ T}$；（3）$1.65 \\times 10^6\\text{ V}$；（4）$8957$ 年。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '经文档页面渲染逐页核阅本地 2025 1月浙江卷教师版 .pdf（P17–P19）+ 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-nuclear-half-life',
    presetParams: { halfLife: 5700, initCount: 400, temperature: 300, pressure: 1 },
    presetDescription: '载入半衰期统计仿真，直观理解 14C 衰变比例变为 1/3 时经历 log₂3 ≈ 11/7 个半衰期',
  },
  deconstruction: {
    onion: {
      baseModels: [
        { name: '核反应守恒与半衰期测年', textbookModule: '选择性必修三 · 原子核', coreIdea: '核反应电荷数与质量数守恒；剩余比例 $(1/2)^n = 1/3 \\implies n = \\frac{\\ln 3}{\\ln 2} = \\frac{11}{7}$。', knowledgeId: 'nuclear-1-2', animId: 'anim-nuclear-half-life', animParams: { halfLife: 5700, initCount: 400, temperature: 300, pressure: 1 }, animLabel: '打开半衰期动画' },
        { name: '质谱仪反比加速电压与静电斜抛筛选', textbookModule: '选择性必修二 · 磁偏转 + 必修三 · 类斜抛', coreIdea: '$U = \\frac{qB^2 R^2}{2m} \\propto \\frac{1}{m}$，故质量最小的 $^{12}\\text{C}$ 对应最大电压 $1.93\\times 10^6\\text{ V}$；ESA-Ⅱ 中斜抛射程 $L = \\frac{2v^2\\sin\\varphi\\cos\\varphi}{a} = \\frac{v^2}{a}$！', knowledgeId: 'electricity-3-3' },
      ],
      stitchingPoints: ['四问串起现代核考古实验室完整流水线：核反应制 $^{14}\\text{C}$ → 磁谱仪分离同位素 → 平行板斜抛筛选 → 半衰期对数测年！'],
      disguises: ['第（2）问图 2 的两个电压峰（约 `1.78` 和 `1.93`）必须用 $U \\propto 1/m$ 判定较大的 `1.93` 对应质量较小的 $^{12}\\text{C}$！'],
    },
    conditionTable: [
      { signal: '固定 $R, B, q$，图 2 两峰为 `1.78` 和 `1.93` (MV)', triggeredModel: '$U = \\frac{qB^2 R^2}{2m}$', hiddenTrap: '质量越小加速电压越大，故 $^{12}\\text{C}$ 对应 `1.93×10^6 V`', firstAction: '算 $B = \\sqrt{\\frac{2mU}{qR^2}} = 2.0\\text{ T}$' },
      { signal: '$\\varphi = 45^\\circ, L = 10\\text{ cm}$ 平行板斜抛', triggeredModel: '类斜抛射程 $L = \\frac{v^2}{a}$', hiddenTrap: '记住 $\\sin(2\\times 45^\\circ) = 1$ 且离子是 $^{14}\\text{C}^{3+}$', firstAction: '$U_1 = \\frac{3eB^2 R^2 d}{14uL} = 1.65\\times 10^6\\text{ V}$' },
    ],
    logicSteps: [
      { id: 'step-1', title: '（1）（2）核反应方程、峰值归属与磁感应强度 B', scorePoint: '6 分', derivation: '（1）由质量数与电荷数守恒得：\n$${}^{1}_{0}\\text{n} + {}^{14}_{7}\\text{N} \\to {}^{14}_{6}\\text{C} + {}^{1}_{1}\\text{H}, \\quad {}^{14}_{6}\\text{C} \\to {}^{14}_{7}\\text{N} + {}^{0}_{-1}\\text{e}$$\n（2）由 $qU = \\frac{1}{2}mv^2$ 和 $qvB = m\\frac{v^2}{R}$ 得 $U = \\frac{qB^2 R^2}{2m}$。\n因 $q, B, R$ 均相同，$m$ 越小所需 $U$ 越大，故 $^{12}_{6}\\text{C}$ 对应图 2 中较大的电压 **$1.93 \\times 10^6\\text{ V}$**。\n代入 $q = 3e$、$m = 12u$、$R = 0.2\\text{ m}$ 得：\n$$B = \\sqrt{\\frac{2mU}{qR^2}} = \\sqrt{\\frac{2\\times 12\\times 1.66\\times 10^{-27}\\times 1.93\\times 10^6}{3\\times 1.6\\times 10^{-19}\\times 0.2^2}}\\,\\text{T} \\approx \\mathbf{2.0}\\,\\text{T}$$' },
      { id: 'step-2', title: '（3）（4）胜负手：斜抛筛选电压 U₁ 与半衰期对数测年', scorePoint: '7 分', isDecisiveMove: true, motivation: '入射角 $45^\\circ$ 的类斜抛射程直接是 $\\frac{v^2}{a}$！而测年时比值从 $1.2\\times 10^{-12}$ 降到 $4\\times 10^{-13}$ 正好是 $\\frac{1}{3}$，配合题给 $\\ln 3 = 1.1, \\ln 2 = 0.7$ 一算即得！', derivation: '（3）$^{14}_{6}\\text{C}$ 的 $\\text{C}^{3+}$ 离子在 ESA-Ⅱ 中做类斜抛运动（$\\varphi = 45^\\circ$），射程满足 $L = \\frac{v^2\\sin 90^\\circ}{a} = \\frac{v^2}{qU_1/(md)}$，代入 $v = \\frac{qBR}{m}$ 得：\n$$U_1 = \\frac{qB^2 R^2 d}{mL} = \\frac{3\\times 1.6\\times 10^{-19}\\times 2.0^2\\times 0.2^2\\times 0.05}{14\\times 1.66\\times 10^{-27}\\times 0.10}\\,\\text{V} \\approx \\mathbf{1.65\\times 10^6}\\,\\text{V}$$\n（4）古木比值为活木头的 $\\frac{4\\times 10^{-13}}{1.2\\times 10^{-12}} = \\frac{1}{3}$。设经历 $n$ 个半衰期，则 $\\left(\\frac{1}{2}\\right)^n = \\frac{1}{3} \\implies n = \\frac{\\ln 3}{\\ln 2} = \\frac{1.1}{0.7} = \\frac{11}{7}$。\n古木被砍伐距今时间：\n$$t = nT = \\frac{11}{7} \\times 5700\\,\\text{年} \\approx \\mathbf{8957}\\,\\text{年}$$' },
    ],
    hintCards: [
      { level: 1, stage: '核反应', prompt: '中子轰击 $^{14}\\text{N}$ 生成 $^{14}\\text{C}$ 后，还缺什么粒子才能满足质量数和电荷数守恒？' },
      { level: 2, stage: '峰值判定', prompt: '在 $U = \\frac{qB^2 R^2}{2m}$ 中，$^{12}\\text{C}$ 比 $^{13}\\text{C}$ 质量小，应该对应较大的 `1.93` 还是较小的 `1.78`？' },
      { level: 3, stage: '对数测年', prompt: '由 $(1/2)^n = 1/3$，代入 $\\ln 3 = 1.1$、$\\ln 2 = 0.7$ 算出 $n$，再乘 $5700$ 年！' },
    ],
    microVariant: {
      title: '微变式：验证图 2 中 13C 峰值位置',
      statement: '已知 $^{12}\\text{C}$ 峰位于 $1.93\\text{ MV}$，用 $U \\propto \\frac{1}{m}$ 估算 $^{13}\\text{C}$ 峰应该位于多少 MV？',
      oralRequirement: '口述估算值。',
      referenceApproach: '$1.93 \\times \\frac{12}{13} \\approx 1.78\\text{ MV}$，与图 2 中的另一个峰严丝合缝！',
    },
  },
  coachScript: {
    openingMessage: '浙江 1 月压轴第 20 题：把核反应、质谱仪、类斜抛与半衰期测年串成一座真实的考古实验室！',
    checkpoints: [
      { id: 'cp-1', title: '确定 12C 电压峰与 B', prompt: '由 $U = \\frac{qB^2 R^2}{2m}$，$^{12}\\text{C}$ 对应图 2 中 `1.93×10^6 V`。代入数据算出 $B$ 约为多少 T？', expectedKeywords: ['2.0', '2'], successFeedback: '精准！$B \\approx 2.0\\text{ T}$。', diagnostics: { missed_condition: '记得离子电荷量 $q = 3e$。', wrong_model: '质量 $m = 12u$。', tool_conversion_stuck: '注意 $R^2 = 0.04$。', calculation_slip: '保留两位有效数字为 2.0 T。' } },
      { id: 'cp-2', title: '计算古木年代', prompt: '剩余比例为 $\\frac{1}{3}$，代入 $\\ln 3 = 1.1, \\ln 2 = 0.7, T = 5700$ 年，算出距今年代。', expectedKeywords: ['8957'], successFeedback: '满分通关！$n = \\frac{11}{7}$，$t \\approx 8957$ 年！', diagnostics: { missed_condition: '$4\\times 10^{-13} / (1.2\\times 10^{-12}) = 1/3$。', wrong_model: '$\\frac{1}{2}^n = \\frac{1}{3} \\implies n = \\ln 3 / \\ln 2$。', tool_conversion_stuck: '$11/7 \\times 5700 \\approx 8957$。', calculation_slip: '答案是 8957 年。' } },
    ],
    closingSummary: ['第一，质谱仪固定半径与磁场时 $U \\propto 1/m$，轻同位素对应高加速电压。', '第二，平行板 $45^\\circ$ 类斜抛射程简化为 $L = v^2/a$，记住可大幅提速。', '第三，半衰期测年遇到非 $1/2^k$ 比例时直接取自然对数 $n = \\ln(N_0/N)/\\ln 2$。'],
    variantQuestion: '若把实验样本换成距今 $11400$ 年的古木，测得 $^{14}\\text{C}/^{12}\\text{C}$ 比值应是多少？',
  },
}
