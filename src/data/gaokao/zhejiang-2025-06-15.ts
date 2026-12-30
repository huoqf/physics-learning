import type { GaokaoProblem } from '@/types/gaokao'

export const zhejiang2025_06_15: GaokaoProblem = {
  id: 'prob-2025-zhejiang-06-15',
  subject: 'physics',
  year: 2025,
  province: '浙江',
  paper: '浙江卷（6月）',
  questionNumber: 15,
  totalScore: 8,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '拔火罐等容冷却：压强、内能变化与皮肤吸力',
  topic: 'thermodynamics-optics',
  topicLabel: '热学与光学',
  knowledgeIds: ['thermodynamics-2-1', 'thermodynamics-3-1'],
  masterModelId: 'model-gas-thermodynamics',
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/浙江/2025年高考物理试卷（浙江）（6月）（教师版）.pdf',
  sourcePages: 'P12–P13',
  diagramId: 'prob-2025-zhejiang-06-15',
  stem:
    '“拔火罐”是我国传统医学的一种疗法。治疗时，医生将开口面积为 $S$ 的玻璃罐加热，使罐内空气温度升至 $t_1$，然后迅速将玻璃罐倒扣在患者皮肤上（状态 $1$）。待罐内空气自然冷却至室温 $t_2$，玻璃罐便紧贴在皮肤上（状态 $2$）。从状态 $1$ 到状态 $2$ 过程中罐内气体向外界放出热量 $7.35\\text{ J}$。已知 $S = 1.6 \\times 10^{-3}\\text{ m}^2$，$t_1 = 77^\\circ\\text{C}$，$t_2 = 27^\\circ\\text{C}$。忽略皮肤的形变，大气压强 $p_0 = 1.05 \\times 10^5\\text{ Pa}$。求：\n' +
    '（1）状态 $2$ 时罐内气体的压强；\n' +
    '（2）状态 $1$ 到状态 $2$ 罐内气体内能的变化；\n' +
    '（3）状态 $2$ 时皮肤受到的吸力大小。',
  officialAnswer: '（1）$9 \\times 10^4\\text{ Pa}$；（2）减少 $7.35\\text{ J}$；（3）$24\\text{ N}$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '经文档页面渲染逐页核阅本地 2025 6月浙江卷教师版 .pdf（P12–P13）+ 原扫描参考答案交叉核对确认。',
  targetAnimation: {
    animId: 'anim-gas-laws',
    presetParams: { mode: 1, T: 300, V: 2 },
    presetDescription: '载入气体实验三定律动画（等容模式），观察查理定律 p/T = 常数',
  },
  deconstruction: {
    onion: {
      baseModels: [{ name: '查理等容降温与热力学第一定律', textbookModule: '选择性必修三 · 气体实验定律与热力学第一定律', coreIdea: '忽略皮肤形变即为等容变化（$W = 0$），$T_1 = 350\\text{ K} \\to T_2 = 300\\text{ K}$，气压降至 $p_2 = \\frac{300}{350}p_0 = 9\\times 10^4\\text{ Pa}$！', knowledgeId: 'thermodynamics-2-1', animId: 'anim-gas-laws', animParams: { mode: 1, T: 300, V: 2 }, animLabel: '打开气体实验三定律动画' }],
      stitchingPoints: ['三问一气呵成：查理定律算 $p_2$ → 等容 $W=0$ 得 $\\Delta U = -7.35\\text{ J}$ → 内外气压差乘面积得吸力 $F = 24\\text{ N}$。'],
      disguises: ['第（1）问给的是摄氏温度 `77°C` 与 `27°C`，必须先加 `273` 化成热力学温度 `350 K` 与 `300 K`！'],
    },
    conditionTable: [{ signal: '$t_1 = 77^\\circ\\text{C}, t_2 = 27^\\circ\\text{C}$，忽略皮肤形变', triggeredModel: '查理定律 + 等容 $W=0$', hiddenTrap: '务必先化为开尔文：`350 K` 和 `300 K`', firstAction: '$p_2 = \\frac{300}{350}\\times 1.05\\times 10^5 = 9\\times 10^4\\text{ Pa}$' }],
    logicSteps: [{ id: 'step-1', title: '胜负手：化热力学温度后连解三问', scorePoint: '8 分', isDecisiveMove: true, motivation: '忽略形变就是最干净的等容降温送分大题！', derivation: '（1）$T_1 = 350\\text{ K}, T_2 = 300\\text{ K}, p_1 = p_0 = 1.05\\times 10^5\\text{ Pa}$。由查理定律 $\\frac{p_1}{T_1} = \\frac{p_2}{T_2}$ 得：\n$$p_2 = \\frac{300}{350}\\times 1.05\\times 10^5\\,\\text{Pa} = 9\\times 10^4\\,\\text{Pa}$$\n（2）等容变化 $W = 0$，气体放热 $Q = -7.35\\text{ J}$，由 $\\Delta U = W + Q$ 得内能**减少 $7.35\\text{ J}$**。\n（3）皮肤受到的吸力由内外压强差产生：$F = (p_0 - p_2)S = 1.5\\times 10^4 \\times 1.6\\times 10^{-3}\\text{ N} = \\mathbf{24}\\text{ N}$。' }],
    hintCards: [
      { level: 1, stage: '化 K', prompt: '$77^\\circ\\text{C}$ 和 $27^\\circ\\text{C}$ 对应的热力学温度分别是多少？' },
      { level: 2, stage: '内能', prompt: '忽略皮肤形变说明气体做功 $W$ 是多少？放热 $7.35\\text{ J}$ 时内能怎么变？' },
      { level: 3, stage: '吸力', prompt: '算内外压强差 $(p_0 - p_2)$ 乘以面积 $S$！' },
    ],
    microVariant: { title: '微变式：检查若考虑皮肤被微微吸入罐内', statement: '若不忽略皮肤凸入罐内导致气体体积略微减小，则最终罐内气压 $p_2$ 会比 $9\\times 10^4\\text{ Pa}$ 略大还是略小？', oralRequirement: '口述理由。', referenceApproach: '略大！体积减小压缩气体使气压略微回升，因此实际吸力略小于 $24\\text{ N}$。' },
  },
  coachScript: {
    openingMessage: '拔火罐送分大题！先化开尔文温度 `350 K` 和 `300 K`，三问一口气算完。',
    checkpoints: [
      { id: 'cp-1', title: '求状态 2 压强', prompt: '由 $\\frac{p_0}{350} = \\frac{p_2}{300}$（$p_0 = 1.05\\times 10^5\\text{ Pa}$），算出 $p_2$。', expectedKeywords: ['9', '10^4'], successFeedback: '精准！$p_2 = 9\\times 10^4\\text{ Pa}$。', diagnostics: { missed_condition: '记得把摄氏度加 273。', wrong_model: '查理定律 $p/T = $ 常数。', tool_conversion_stuck: '$6/7 \\times 1.05 = 0.9$。', calculation_slip: '答案是 9×10⁴ Pa。' } },
      { id: 'cp-2', title: '求吸力大小', prompt: '内外压强差为 $1.5\\times 10^4\\text{ Pa}$，面积 $S = 1.6\\times 10^{-3}\\text{ m}^2$，求皮肤受到的吸力大小。', expectedKeywords: ['24'], successFeedback: '通关！$F = 24\\text{ N}$！', diagnostics: { missed_condition: '用压强差乘以开口面积。', wrong_model: '$1.5 \\times 1.6 \\times 10 = 24\\text{ N}$。', tool_conversion_stuck: '答 24 N。', calculation_slip: '答案是 24 N。' } },
    ],
    closingSummary: ['第一，气体定律中温度必先转化为热力学温度（K）。', '第二，等容过程不做功（$W = 0$），内能变化直接等于吸放热量。', '第三，真空吸盘/拔火罐的吸力永远等于内外压强差乘以接触面积。'],
    variantQuestion: '在状态 $2$ 下拔火罐紧贴皮肤时，如果用力拉罐子需要至少多大的拉力？',
  },
}
