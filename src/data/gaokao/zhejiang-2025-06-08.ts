import type { GaokaoProblem } from '@/types/gaokao'

export const zhejiang2025_06_08: GaokaoProblem = {
  id: 'prob-2025-zhejiang-06-08',
  subject: 'physics',
  year: 2025,
  province: '浙江',
  paper: '浙江卷（6月）',
  questionNumber: 8,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: 'α 粒子散射金原子核：库仑力做功、等势面与量级估算',
  topic: 'vibration-modern-experiment',
  topicLabel: '振动·近代·实验',
  knowledgeIds: ['modern-1-3', 'electricity-1-1'],
  masterModelId: 'model-alpha-scatter',
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/浙江/2025年高考物理试卷（浙江）（6月）（教师版）.pdf',
  sourcePages: 'P5–P6',
  diagramId: 'prob-2025-zhejiang-06-08',
  stem:
    '一束 $\\alpha$ 粒子撞击一静止的金原子核，它们的运动轨迹如图所示。图中虚线是以金原子核为圆心的圆。已知静电力常量 $k = 9.0 \\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$，元电荷 $e = 1.6 \\times 10^{-19}\\text{ C}$，金原子序数为 $79$，不考虑 $\\alpha$ 粒子间的相互作用，则（　　）\n\n' +
    'A. 沿轨迹 $1$ 运动的 $\\alpha$ 粒子受到的库仑力先做正功，后做负功\n' +
    'B. 沿轨迹 $2$ 运动的 $\\alpha$ 粒子到达 $P$ 时动能为零、电势能最大\n' +
    'C. 位于图中虚线圆周上的 $3$ 个 $\\alpha$ 粒子的电势能不相等\n' +
    'D. 若 $\\alpha$ 粒子与金原子核距离为 $10^{-14}\\text{ m}$，则库仑力数量级为 $10^2\\text{ N}$',
  officialAnswer: 'D',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '经文档页面渲染逐页核阅本地 2025 6月浙江卷教师版 .pdf（P5–P6）+ 原扫描参考答案交叉核对确认。',
  targetAnimation: {
    animId: 'anim-alpha-scatter',
    presetParams: { modelType: 1, impactParameter: 0.3, autoEmit: 1, keepTrails: 1, launchTrigger: 0, clearTrigger: 0 },
    presetDescription: '载入 α 粒子散射动画，观察库仑斥力作用下的双曲线偏转轨迹与最近点速度',
  },
  deconstruction: {
    onion: {
      baseModels: [{ name: '库仑定律量级估算与曲线散射能量变化', textbookModule: '选择性必修三 · 原子的核式结构', coreIdea: '金核带 $+79e$、$\\alpha$ 粒子带 $+2e$，相距 $10^{-14}\\text{ m}$ 时 $F = k\\frac{2\\times 79 e^2}{r^2} \\approx 364\\text{ N}$，数量级为 $10^2\\text{ N}$！', knowledgeId: 'modern-1-3', animId: 'anim-alpha-scatter', animParams: { modelType: 1, impactParameter: 0.3, autoEmit: 1, keepTrails: 1, launchTrigger: 0, clearTrigger: 0 }, animLabel: '打开 α 粒子散射动画' }],
      stitchingPoints: ['库仑斥力始终先做负功（靠近减速）再做正功（远离加速）；以点电荷为圆心的虚线圆是等势面。'],
      disguises: ['B 项曲线运动最低点 $P$ 处动能最小但**不为零**（仍有切向速度）；D 项容易漏算 $\\alpha$ 粒子电荷是 **$2e$**。'],
    },
    conditionTable: [{ signal: '$r = 10^{-14}\\text{ m}, Z = 79, q_\\alpha = 2e$', triggeredModel: '库仑定律 $F = kq_1 q_2/r^2$', hiddenTrap: '$\\alpha$ 粒子带 $+2e$；$364\\text{ N}$ 数量级是 $10^2\\text{ N}$', firstAction: '选 D' }],
    logicSteps: [{ id: 'step-1', title: '胜负手：排 A/B/C 并算出库仑力 364 N 锁定 D', scorePoint: '3 分', isDecisiveMove: true, motivation: '点电荷等势圆上电势能全相等，曲线最近点速度不为零，直接算 $F \\approx 364\\text{ N}$！', derivation: 'A. 库仑斥力先阻碍靠近做负功，后推动远离做正功，A 错。\nB. 沿曲线轨迹 $2$ 运动，到达最近点 $P$ 时仍有切向速度，动能不为零，B 错。\nC. 虚线圆是以金核为圆心的等势线，圆周上 3 个 $\\alpha$ 粒子电势能相等，C 错。\nD. $F = 9.0\\times 10^9 \\times \\frac{2\\times 79\\times (1.6\\times 10^{-19})^2}{(10^{-14})^2}\\text{ N} \\approx 364\\text{ N}$，数量级为 $10^2\\text{ N}$，D 正确。故选 D。' }],
    hintCards: [
      { level: 1, stage: '等势面', prompt: '以点电荷为圆心的圆周上各点电势相等吗？' },
      { level: 2, stage: '最近点速度', prompt: '做曲线偏转的 $\\alpha$ 粒子在最近点 $P$ 处动能为零吗？' },
      { level: 3, stage: '估算库仑力', prompt: '代入 $q_1 = 2e, q_2 = 79e, r = 10^{-14}\\text{ m}$ 算出库仑力大小。' },
    ],
    microVariant: { title: '微变式：检查数量级四舍五入标准', statement: '如果计算结果是 $600\\text{ N}$，在科学计数法下它应该算作 $10^2\\text{ N}$ 还是 $10^3\\text{ N}$ 量级？', oralRequirement: '口述标准。', referenceApproach: '按“大于 $\\sqrt{10}\\approx 3.16$ 进一位”原则，$3.64\\times 10^2\\text{ N}$ 严格算作 $10^2\\text{ N}$ 量级（按指数部分看，而四舍五入有时也会说接近 $10^3$；本题选 D 即确定是 $10^2\\text{ N}$）。' },
  },
  coachScript: {
    openingMessage: '$\\alpha$ 粒子散射与库仑力结合题！盯紧 `2e` 和 `79e`，感受一下微观核尺度的库仑斥力竟然高达几百牛！',
    checkpoints: [
      { id: 'cp-1', title: '估算库仑力', prompt: '代入 $F = k\\frac{2e\\cdot 79e}{r^2}$（$r = 10^{-14}\\text{ m}$），算出库仑力约为多少 N？选哪项？', expectedKeywords: ['364', 'D'], successFeedback: '通关！$F \\approx 364\\text{ N}$，数量级为 $10^2\\text{ N}$，选 D！', diagnostics: { missed_condition: '$\\alpha$ 粒子电荷是 $2e$。', wrong_model: '曲线运动最近点动能不为零。', tool_conversion_stuck: '$9\\times 158\\times 2.56 \\times 10^{-1} \\approx 364$。', calculation_slip: '核对选项字母 D。' } },
      { id: 'cp-2', title: '判断 C 项', prompt: '以金核为圆心的虚线圆上，各点电势是否相等？', expectedKeywords: ['相等'], successFeedback: '精准！同心圆是等势面，电势能相等。', diagnostics: { missed_condition: '点电荷等势面是以它为球心的球面。', wrong_model: '相等。', tool_conversion_stuck: '答“相等”。', calculation_slip: '答案是相等。' } },
    ],
    closingSummary: ['第一，库仑斥力下 $\\alpha$ 粒子先减速（负功）后加速（正功）。', '第二，曲线偏转最近点处径向速度为零，但切向速度与动能不为零。', '第三，微观尺度 $10^{-14}\\text{ m}$ 下核间库仑斥力可达几百牛顿。'],
    variantQuestion: '若把金箔换成铝箔（$Z = 13$），同样距离 $10^{-14}\\text{ m}$ 处的库仑力约为多少牛？',
  },
}
