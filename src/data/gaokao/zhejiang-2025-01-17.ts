import type { GaokaoProblem } from '@/types/gaokao'

export const zhejiang2025_01_17: GaokaoProblem = {
  id: 'prob-2025-zhejiang-01-17',
  subject: 'physics',
  year: 2025,
  province: '浙江',
  paper: '浙江卷（1月）',
  questionNumber: 17,
  totalScore: 8,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '吸管密闭玻璃瓶三状态变化：微观碰撞、体积与内能',
  topic: 'thermodynamics-optics',
  topicLabel: '热学与光学',
  knowledgeIds: ['thermodynamics-1-4', 'thermodynamics-2-1', 'thermodynamics-3-1'],
  masterModelId: 'model-gas-thermodynamics',
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/浙江/2025年高考物理试卷（浙江）（1月）（教师版）.pdf',
  sourcePages: 'P13–P14',
  diagramId: 'prob-2025-zhejiang-01-17',
  stem:
    '如图所示，导热良好带有吸管的瓶子，通过瓶塞密闭 $T_1 = 300\\text{ K}$、体积 $V_1 = 1 \\times 10^3\\text{ cm}^3$ 处于状态 $1$ 的理想气体，管内水面与瓶内水面高度差 $h = 10\\text{ cm}$。将瓶子放进 $T_2 = 303\\text{ K}$ 的恒温水中，瓶塞无摩擦地缓慢上升恰好停在瓶口，$h$ 保持不变，气体达到状态 $2$；此时锁定瓶塞，再缓慢地从吸管中吸走部分水后，管内和瓶内水面等高，气体达到状态 $3$。已知从状态 $2$ 到状态 $3$，气体对外做功 $1.02\\text{ J}$；从状态 $1$ 到状态 $3$，气体吸收热量 $4.56\\text{ J}$，大气压强 $p_0 = 1.0 \\times 10^5\\text{ Pa}$，水的密度 $\\rho = 1.0 \\times 10^3\\text{ kg/m}^3$；忽略表面张力和水蒸气对压强的影响。\n' +
    '（1）从状态 $2$ 到状态 $3$，气体分子平均速率 $\\underline{\\qquad}$（“增大”、“不变”、“减小”），单位时间撞击单位面积瓶壁的分子数 $\\underline{\\qquad}$（“增大”、“不变”、“减小”）；\n' +
    '（2）求气体在状态 $3$ 的体积 $V_3$；\n' +
    '（3）求从状态 $1$ 到状态 $3$ 气体内能的改变量 $\\Delta U$。',
  officialAnswer: '（1）不变，减小；（2）$V_3 = 1.0201 \\times 10^3\\text{ cm}^3$；（3）$\\Delta U = 2.53\\text{ J}$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '经文档页面渲染逐页核阅本地 2025 1月浙江卷教师版 .pdf（P13–P14）+ 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-gas-laws',
    presetParams: { mode: 0, T: 303, V: 1 },
    presetDescription: '载入气体实验三定律动画，对比等压升温与等温减压两个阶段的状态方程',
  },
  deconstruction: {
    onion: {
      baseModels: [
        { name: '盖-吕萨克等压膨胀 + 玻意耳等温膨胀', textbookModule: '选择性必修三 · 理想气体状态方程', coreIdea: '状态 $1\\to 2$：$h$ 不变故等压（$p_1 = p_2 = 1.01\\times 10^5\\text{ Pa}$）；状态 $2\\to 3$：水温恒定故等温，压强降至 $p_3 = p_0 = 1.0\\times 10^5\\text{ Pa}$。', knowledgeId: 'thermodynamics-2-1', animId: 'anim-gas-laws', animParams: { mode: 0, T: 303, V: 1 }, animLabel: '打开气体实验三定律动画' },
        { name: '热力学第一定律全过程', textbookModule: '选择性必修三 · 热力学第一定律', coreIdea: '两段对外做功 $W_1 = p_1(V_2 - V_1) = 1.01\\text{ J}$、$W_2 = 1.02\\text{ J}$，故 $\\Delta U = Q - (W_1 + W_2) = 2.53\\text{ J}$。', knowledgeId: 'thermodynamics-3-1' },
      ],
      stitchingPoints: ['每一步数值都被出题人设计成 $1.01$ 的整数倍：$303/300 = 1.01$、$1.01\\times 10^5 / 1.0\\times 10^5 = 1.01$、$V_3 = 1.01^2 V_1 = 1.0201 V_1$！'],
      disguises: ['第（3）问必须把 $V_2 - V_1 = 10\\text{ cm}^3$ 换成国际单位 $10^{-5}\\text{ m}^3$ 再算功 $W_1 = 1.01\\text{ J}$！'],
    },
    conditionTable: [
      { signal: '$1\\to 2$：$h = 10\\text{ cm}$ 不变，$T_1=300\\text{ K}, T_2=303\\text{ K}$', triggeredModel: '等压膨胀', hiddenTrap: '$p_1 = p_2 = 1.01\\times 10^5\\text{ Pa}$', firstAction: '$V_2 = 1.01\\times 10^3\\text{ cm}^3$' },
      { signal: '$2\\to 3$：恒温水不变，水面等高', triggeredModel: '等温膨胀 + 微观碰撞', hiddenTrap: '温度不变→分子平均速率不变；压强变小→碰撞次数减小', firstAction: '$V_3 = 1.01 V_2 = 1.0201\\times 10^3\\text{ cm}^3$' },
    ],
    logicSteps: [
      { id: 'step-1', title: '胜负手：精准识别等压 → 等温并算全过程功与 ΔU', scorePoint: '8 分', isDecisiveMove: true, motivation: '两个 $1.01$ 倍相乘刚好得 $1.0201$，同时别忘了 $1\\to 2$ 的等压做功 $W_1 = 1.01\\text{ J}$ 也要减掉！', derivation: '（1）状态 $2\\to 3$ 温度不变，故分子平均速率**不变**；体积增大、压强减小，故单位时间撞击单位面积瓶壁的分子数**减小**。\n（2）$p_1 = p_2 = p_0 + \\rho gh = 1.01\\times 10^5\\text{ Pa}$。由盖-吕萨克定律得 $V_2 = \\frac{T_2}{T_1}V_1 = \\frac{303}{300}\\times 10^3\\text{ cm}^3 = 1.01\\times 10^3\\text{ cm}^3$。\n状态 $2\\to 3$ 等温变化，$p_3 = p_0$，由玻意耳定律 $p_2 V_2 = p_3 V_3$ 得：\n$$V_3 = 1.01 V_2 = 1.0201 \\times 10^3\\,\\text{cm}^3$$\n（3）$1\\to 2$ 等压膨胀气体对外做功 $W_1 = p_1(V_2 - V_1) = 1.01\\times 10^5 \\times 10^{-5}\\text{ J} = 1.01\\text{ J}$。\n全过程总吸热 $Q = 4.56\\text{ J}$，总对外做功 $W_1 + W_2 = 1.01 + 1.02 = 2.03\\text{ J}$。由热力学第一定律得：\n$$\\Delta U = Q - (W_1 + W_2) = 4.56 - 2.03 = 2.53\\,\\text{J}$$' },
    ],
    hintCards: [
      { level: 1, stage: '微观含义', prompt: '温度决定了气体分子平均速率；体积增大、压强减小时撞击单位面积器壁的分子数怎么变？' },
      { level: 2, stage: '求 V₃', prompt: '状态 $1\\to 2$ 体积乘以 $303/300 = 1.01$；状态 $2\\to 3$ 体积再乘以 $1.01/1.00 = 1.01$！' },
      { level: 3, stage: '求 ΔU', prompt: '记住 $1\\text{ cm}^3 = 10^{-6}\\text{ m}^3$，算出 $W_1 = 1.01\\text{ J}$，再用 $4.56 - (1.01 + 1.02)$！' },
    ],
    microVariant: {
      title: '微变式：检查从状态 2 到状态 3 吸了多少热？',
      statement: '因为状态 $2\\to 3$ 是等温过程（$\\Delta U_{23} = 0$），且对外做功 $1.02\\text{ J}$，该阶段气体吸收了多少热量？',
      oralRequirement: '口述结果与推论。',
      referenceApproach: '吸收了 $1.02\\text{ J}$！从而可知状态 $1\\to 2$ 吸收了 $4.56 - 1.02 = 3.54\\text{ J}$，其中 $1.01\\text{ J}$ 对外做功、$2.53\\text{ J}$ 增加内能！',
    },
  },
  coachScript: {
    openingMessage: '浙江热学大题计算超级工整：连续两个 `1.01` 倍，轻松拿下满分！',
    checkpoints: [
      { id: 'cp-1', title: '微观判据与 V₃', prompt: '等温膨胀中分子平均速率和撞击次数怎么变？状态 $3$ 体积 $V_3$ 是多少（单位 $10^3\\text{ cm}^3$）？', expectedKeywords: ['不变', '减小', '1.0201'], successFeedback: '精准！不变、减小，$V_3 = 1.0201\\times 10^3\\text{ cm}^3$。', diagnostics: { missed_condition: '$\\text{温度不变}\\implies \\text{平均速率不变}$。', wrong_model: '$1.01 \\times 1.01 = 1.0201$。', tool_conversion_stuck: '乘两次 1.01。', calculation_slip: '核对 1.0201。' } },
      { id: 'cp-2', title: '求内能变化 ΔU', prompt: '$W_1 = p_1(V_2-V_1) = 1.01\\text{ J}$，$W_2 = 1.02\\text{ J}$，$Q = 4.56\\text{ J}$。求 $\\Delta U$。', expectedKeywords: ['2.53'], successFeedback: '通关！$\\Delta U = 4.56 - 2.03 = 2.53\\text{ J}$！', diagnostics: { missed_condition: '对外做功两个阶段都要减去。', wrong_model: '$\\Delta U = Q - W_1 - W_2$。', tool_conversion_stuck: '$4.56 - 1.01 - 1.02$。', calculation_slip: '答案是 2.53 J。' } },
    ],
    closingSummary: ['第一，理想气体温度不变时分子平均速率不变、内能不变。', '第二，等压过程对外做功直接用 $W = p\\Delta V$，注意 $\\text{cm}^3 \\to 10^{-6}\\text{ m}^3$。', '第三，多阶段热力学问题对全过程列一次热力学第一定律最简洁。'],
    variantQuestion: '如果状态 $2$ 到状态 $3$ 吸走的水更多导致瓶内水面高于管内水面，此时 $V_3$ 会比 $1.0201\\times 10^3\\text{ cm}^3$ 更大还是更小？',
  },
}
