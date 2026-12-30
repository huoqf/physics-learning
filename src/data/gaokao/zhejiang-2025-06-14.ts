import type { GaokaoProblem } from '@/types/gaokao'

export const zhejiang2025_06_14: GaokaoProblem = {
  id: 'prob-2025-zhejiang-06-14',
  subject: 'physics',
  year: 2025,
  province: '浙江',
  paper: '浙江卷（6月）',
  questionNumber: 14,
  totalScore: 14,
  category: 'experiment',
  questionFormat: 'experiment',
  title: '双实验综合：测干电池电动势内阻与单摆力传感器测 g',
  topic: 'vibration-modern-experiment',
  topicLabel: '振动·近代·实验',
  knowledgeIds: ['experiment-1-2', 'experiment-2-4'],
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/浙江/2025年高考物理试卷（浙江）（6月）（教师版）.pdf',
  sourcePages: 'P10–P12',
  diagramId: 'prob-2025-zhejiang-06-14',
  stem:
    '（一）在测量一节干电池的电动势和内阻的实验中。\n' +
    '（1）为了减小测量误差，如图所示的电路中应该选择的是 $\\underline{\\qquad}$（选填“甲”或“乙”）；\n' +
    '（2）通过调节滑动变阻器，测得多组 $U$、$I$ 数据：$(0.14\\text{ A}, 1.35\\text{ V})$、$(0.22\\text{ A}, 1.30\\text{ V})$、$(0.30\\text{ A}, 1.25\\text{ V})$、$(0.37\\text{ A}, 1.20\\text{ V})$、$(0.45\\text{ A}, 1.15\\text{ V})$。作 $U\\text{-}I$ 图像，由此求得电动势 $E = \\underline{\\qquad}\\text{ V}$，内阻 $r = \\underline{\\qquad}\\,\\Omega$（结果均保留到小数点后两位）。\n\n' +
    '（二）在用单摆测重力加速度的实验中。\n' +
    '（1）如图 1 所示，在单摆悬点处安装力传感器，也可在摆球的平衡位置处安装光电门。甲同学利用力传感器获得力与时间的关系图像（图 2：起始值 $1.1277\\text{ s}$、终止值 $7.6530\\text{ s}$，中间共 $10$ 个半周期），则单摆的周期为 $\\underline{\\qquad}\\text{ s}$（结果保留 $3$ 位有效数字）。乙同学利用光电门，从第 $1$ 次遮光开始计时，记下第 $n$ 次遮光的时刻 $t$，则单摆的周期为 $T = \\underline{\\qquad}$；\n' +
    '（2）丙同学发现小钢球已变形，改变摆线长度 $l$，测出对应周期 $T$，作出 $l\\text{-}T^2$ 关系图线（图 3，斜率为 $k$，横截距为 $b$）。则重力加速度 $g = \\underline{\\qquad}$，小钢球重心到摆线下端的高度差 $h = \\underline{\\qquad}$（用 $k$、$b$ 表示）；\n' +
    '（3）丁同学用 3D 打印制作了圆心角 $5^\\circ$、半径已知的圆弧槽（图 4），测出小钢球在槽中运动周期并算出 $g = 8.64\\text{ m/s}^2$。若周期测量无误，偏离实际值的最主要原因是什么？',
  officialAnswer:
    '（一）（1）甲；（2）$1.46\\sim 1.48$，$0.61\\sim 0.64$。\n（二）（1）$1.31$，$\\frac{2t}{n - 1}$；（2）$4\\pi^2 k$，$kb$；（3）小钢球有具体形状和大小，不能将其看作质点，其质心的运动轨迹半径与圆弧槽半径有偏差，导致计算时所用“摆长”不准确。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '经文档页面渲染逐页核阅本地 2025 6月浙江卷教师版 .pdf（P10–P12）+ 原扫描参考答案交叉核对确认。',
  targetAnimation: {
    animId: 'anim-experiment-pendulum',
    presetParams: { l_line: 0.4, d_mm: 20, n_cycles: 10, g: 9.8, timing_err: 0, theta0_exp: 5 },
    presetDescription: '载入单摆测重力加速度实验动画，对照 l-T² 图像斜率与摆球半径截距修正原理',
  },
  deconstruction: {
    onion: {
      baseModels: [
        { name: '伏安法测电源内阻内外接选择', textbookModule: '必修三 · 实验：测定电源电动势与内阻', coreIdea: '干电池内阻很小，采用电流表相对电源**外接法**（图甲）可避免电流表内阻直接加到极小的电源内阻上！', knowledgeId: 'experiment-1-2' },
        { name: '单摆力传感器半周期规律与 l-T² 图像法', textbookModule: '选择性必修一 · 用单摆测重力加速度', coreIdea: '单摆每经过最低点一次拉力最大（每半周期出现一次峰值/遮光）；$l = \\frac{g}{4\\pi^2}T^2 - h$，故斜率 $k = \\frac{g}{4\\pi^2}$、横截距 $h = kb$！', knowledgeId: 'experiment-2-4', animId: 'anim-experiment-pendulum', animParams: { l_line: 0.4, d_mm: 20, n_cycles: 10, g: 9.8, timing_err: 0, theta0_exp: 5 }, animLabel: '打开单摆实验动画' },
      ],
      stitchingPoints: ['第（二）（2）问把 $T^2 = \\frac{4\\pi^2}{g}(l + h)$ 写成 $l = kT^2 - h$，完美消除变形钢球重心位置未知带来的系统误差！'],
      disguises: ['第（二）（1）问中无论是力传感器峰峰间隔还是光电门遮光间隔，都等于**半个周期 $T/2$** 而非一个周期 $T$！'],
    },
    conditionTable: [
      { signal: '测量干电池（内阻约 $0.6\\,\\Omega$）的 $E, r$', triggeredModel: '电源外接法（图甲）', hiddenTrap: '若用乙图，电流表内阻约 $0.5\\sim 1\\,\\Omega$ 会造成高达 $100\\%$ 的内阻误差', firstAction: '选甲；由 $U\\text{-}I$ 直线拟合得 $E = 1.47\\text{ V}, r = 0.62\\,\\Omega$' },
      { signal: '$n$ 次遮光总时间 $t$；图 2 总时间 `6.5253 s`（10 个半周期）', triggeredModel: '单摆周期公式', hiddenTrap: '相邻两次经过最低点只隔 $T/2$', firstAction: '$T = \\frac{2t}{n-1}$；$T = \\frac{2\\times 6.5253}{10} = 1.31\\text{ s}$' },
    ],
    logicSteps: [
      { id: 'step-1', title: '（一）选甲图与 U-I 直线拟合 E、r', scorePoint: '5 分', derivation: '干电池内阻很小，应选电流表外接于电源侧的**甲**图。由数据点拟合直线 $U = E - Ir$ 得：纵截距 $E \\approx 1.47\\text{ V}$（$1.46\\sim 1.48$ 均正确），斜率绝对值 $r \\approx \\frac{1.47 - 1.10}{0.60} \\approx 0.62\\,\\Omega$（$0.61\\sim 0.64$ 均正确）。' },
      { id: 'step-2', title: '（二）胜负手：半周期公式、l-T² 截距消误差与质心偏差', scorePoint: '9 分', isDecisiveMove: true, motivation: '单摆一个完整周期内经过两次最低点（两次拉力最大、两次遮光），记住这个铁律就能稳拿前两空！', derivation: '（1）图 2 从 $1.1277\\text{ s}$ 到 $7.6530\\text{ s}$ 共经过 $10$ 个半周期（$5$ 个完整周期），故 $T = \\frac{7.6530 - 1.1277}{5} = 1.305\\text{ s} \\approx \\mathbf{1.31}\\text{ s}$。从第 $1$ 次遮光到第 $n$ 次遮光经历 $(n-1)$ 个半周期，故 $T = \\mathbf{\\frac{2t}{n - 1}}$。\n（2）由 $T = 2\\pi\\sqrt{\\frac{l + h}{g}}$ 变形得 $l = \\frac{g}{4\\pi^2}T^2 - h$。对照图 3 得斜率 $k = \\frac{g}{4\\pi^2} \\implies g = \\mathbf{4\\pi^2 k}$；令 $l = 0$ 时 $T^2 = b$ 得 $h = \\mathbf{kb}$。\n（3）小钢球有实际大小，其质心运动轨迹半径为 $R_{\\text{槽}} - r_{\\text{球}}$ 而非 $R_{\\text{槽}}$（且存在滚动转动效应），导致计算所用“摆长”偏大，测得 $g$ 偏小。' },
    ],
    hintCards: [
      { level: 1, stage: '测电源内阻', prompt: '干电池内阻很小，应该把电流表放在电压表内侧（甲）还是外侧（乙）？' },
      { level: 2, stage: '半周期', prompt: '单摆在一个周期内经过最低点几次？因此从第 $1$ 次遮光到第 $n$ 次遮光是多少个周期？' },
      { level: 3, stage: 'l-T² 变形', prompt: '把 $T^2 = \\frac{4\\pi^2}{g}(l + h)$ 写成 $l = kT^2 - h$，读出斜率和横截距对应的 $g$ 与 $h$！' },
    ],
    microVariant: { title: '微变式：检查若第 (二)(3) 问忽略转动只看质心', statement: '在圆弧槽中滚动的小钢球，除了质心半径变小外，它还有什么额外能量会导致周期变长、测出的 $g$ 偏小？', oralRequirement: '口述物理原因。', referenceApproach: '钢球自身转动消耗了一部分重力势能转化为转动动能，导致质心运动变慢、周期偏长，反推的 $g$ 偏小（如题中 `8.64` 远小于 `9.8`）！' },
  },
  coachScript: {
    openingMessage: '浙江 6 月实验大题共 14 分！两道都是高频经典实验，稳稳拿下！',
    checkpoints: [
      { id: 'cp-1', title: '测电源电路与周期公式', prompt: '测干电池选甲还是乙？单摆从第 $1$ 次到第 $n$ 次遮光耗时 $t$，周期 $T$ 是多少？', expectedKeywords: ['甲', '2t', 'n-1'], successFeedback: '精准！选甲图，周期 $T = \\frac{2t}{n-1}$。', diagnostics: { missed_condition: '干电池内阻很小选甲。', wrong_model: '每次经过最低点只间隔半个周期。', tool_conversion_stuck: '$(n-1)T/2 = t$。', calculation_slip: '核对 2t/(n-1)。' } },
      { id: 'cp-2', title: '求 l-T² 斜率与截距对应的 g 和 h', prompt: '图 3 的 $l\\text{-}T^2$ 直线斜率为 $k$、横截距为 $b$，写出 $g$ 和 $h$。', expectedKeywords: ['4π', 'kb'], successFeedback: '通关！$g = 4\\pi^2 k$，$h = kb$！', diagnostics: { missed_condition: '注意图 3 横轴是 $T^2$、纵轴是 $l$。', wrong_model: '$l = \\frac{g}{4\\pi^2}T^2 - h$。', tool_conversion_stuck: '令 $l = 0$ 得 $0 = kb - h$。', calculation_slip: '核对 $4\\pi^2 k$ 和 $kb$。' } },
    ],
    closingSummary: ['第一，测小内阻电源用相对电源外接法（甲图），避免电流表分压直接并入内阻。', '第二，单摆最低点拉力峰值和光电门遮光间隔均为半个周期 $T/2$。', '第三，$l\\text{-}T^2$ 图像法可完美消除摆球重心位置偏差。'],
    variantQuestion: '若把图 3 的横轴改成 $l$、纵轴改成 $T^2$，此时 $g$ 和 $h$ 又应该怎么表示？',
  },
}
