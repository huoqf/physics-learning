import type { GaokaoProblem } from '@/types/gaokao'

export const zhejiang2025_01_08: GaokaoProblem = {
  id: 'prob-2025-zhejiang-01-08',
  subject: 'physics',
  year: 2025,
  province: '浙江',
  paper: '浙江卷（1月）',
  questionNumber: 8,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '双长板粘连与滑块相对静止时间、生热及相对位移',
  topic: 'energy-momentum',
  topicLabel: '功、能与动量',
  knowledgeIds: ['mechanics-4-8', 'mechanics-8-4', 'mechanics-8-5'],
  masterModelId: 'model-block-board',
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/浙江/2025年高考物理试卷（浙江）（1月）（教师版）.pdf',
  sourcePages: 'P4–P5',
  diagramId: 'prob-2025-zhejiang-01-08',
  stem:
    '如图所示，光滑水平面上放置完全相同的两长板 $A$ 和 $B$，滑块 $C$（可视为质点）置于 $B$ 的右端，三者质量均为 $1\\text{ kg}$。$A$ 以 $4\\text{ m/s}$ 的速度向右运动，$B$ 和 $C$ 一起以 $2\\text{ m/s}$ 的速度向左运动，$A$ 和 $B$ 发生碰撞后粘在一起不再分开。已知 $A$ 和 $B$ 的长度均为 $0.75\\text{ m}$，$C$ 与 $A$、$B$ 间动摩擦因数均为 $0.5$，则（　　）\n\n' +
    'A. 碰撞瞬间 $C$ 相对地面静止\n' +
    'B. 碰撞后到三者相对静止，经历的时间为 $0.2\\text{ s}$\n' +
    'C. 碰撞后到三者相对静止，摩擦产生的热量为 $12\\text{ J}$\n' +
    'D. 碰撞后到三者相对静止，$C$ 相对长板滑动的距离为 $0.6\\text{ m}$',
  officialAnswer: 'D',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '经文档页面渲染逐页核阅本地 2025 1月浙江卷教师版 .pdf（P4–P5）+ 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-block-board',
    presetParams: { m: 1, M: 2, mu1: 0.5, mu2: 0, v0: 3, L: 1.5 },
    presetDescription: '载入板块模型动画，对比摩擦生热 Q = μmg x_相对 与共速时间计算',
  },
  deconstruction: {
    onion: {
      baseModels: [
        { name: 'AB 碰撞与三体系统动量守恒', textbookModule: '选择性必修一 · 动量守恒定律', coreIdea: '取向右为正，$A+B$ 粘连后速度 $v_1 = \\frac{4 - 2}{2} = 1\\text{ m/s}$；随后总动量 $2(1) + 1(-2) = 0$，故最终三者**全部静止**！', knowledgeId: 'mechanics-8-4' },
        { name: '板块摩擦生热与相对位移', textbookModule: '必修一 · 板块模型', coreIdea: '生热 $Q = \\frac{1}{2}(2)(1)^2 + \\frac{1}{2}(1)(-2)^2 - 0 = 3\\text{ J}$；由 $Q = \\mu mg x_{\\text{相对}}$ 得 $x_{\\text{相对}} = 0.6\\text{ m} < 1.5\\text{ m}$！', knowledgeId: 'mechanics-4-8', animId: 'anim-block-board', animParams: { m: 1, M: 2, mu1: 0.5, mu2: 0, v0: 3, L: 1.5 }, animLabel: '打开板块模型动画' },
      ],
      stitchingPoints: ['先由 $A, B$ 碰撞求 $v_1 = 1\\text{ m/s}$，再发现系统总动量恰好为零，瞬间秒算出最终共速 $0$、时间 $0.4\\text{ s}$、热量 $3\\text{ J}$、相对位移 $0.6\\text{ m}$！'],
      disguises: ['检验 $0.6\\text{ m} < L_B = 0.75\\text{ m}$ 说明滑块 $C$ 根本没滑上 $A$ 板！'],
    },
    conditionTable: [
      { signal: '$m_A=m_B=m_C=1\\text{ kg}, v_A=+4, v_B=v_C=-2$', triggeredModel: '两阶段动量守恒', hiddenTrap: '碰撞瞬间 $C$ 速度仍为 $-2\\text{ m/s}$（向左），不是静止', firstAction: '算 $v_1 = 1\\text{ m/s}$、终态 $v_{\\text{共}} = 0$' },
      { signal: '$\\mu = 0.5$，求摩擦生热与相对位移', triggeredModel: '$Q = \\Delta E_k = \\mu mg x_{\\text{相对}}$', hiddenTrap: '初动能是碰后瞬间的动能 $1 + 2 = 3\\text{ J}$，不是碰前的总动能 $12\\text{ J}$！', firstAction: '$t = \\frac{2}{5} = 0.4\\text{ s}$，$x_{\\text{相对}} = \\frac{3}{5} = 0.6\\text{ m}$' },
    ],
    logicSteps: [
      { id: 'step-1', title: '胜负手：算准碰后总动能 3 J 与总动量 0', scorePoint: '3 分', isDecisiveMove: true, motivation: '总动量 $1(4) + 2(-2) = 0$，所以最终三者必停死！把碰后 $AB$ 的动能 $1\\text{ J}$ 和 $C$ 的动能 $2\\text{ J}$ 加起来就是摩擦生热 $3\\text{ J}$！', derivation: 'A. 碰撞极短时间内 $C$ 速度仍为 $-2\\text{ m/s}$，相对地面向左运动，A 错。\nB. 设向右为正，$A, B$ 碰撞动量守恒：$mv_A - mv_B = 2mv_1 \\implies v_1 = 1\\text{ m/s}$。随后三者总动量为 $2(1) - 1(2) = 0$，故最终共同速度 $v = 0$。对 $C$：$a_C = \\mu g = 5\\text{ m/s}^2$，减速至零时间 $t = \\frac{2}{5}\\text{ s} = 0.4\\text{ s}$，B 错。\nC. 碰后至相对静止摩擦生热等于碰后动能之和：$Q = \\frac{1}{2}(2)(1)^2 + \\frac{1}{2}(1)(2)^2 = 3\\text{ J}$，C 错。\nD. 由 $Q = \\mu mg x_{\\text{相对}}$ 得 $x_{\\text{相对}} = \\frac{3}{0.5 \\times 1 \\times 10}\\text{ m} = 0.6\\text{ m}$（小于 $B$ 板长 $0.75\\text{ m}$，不会滑出），D 正确。故选 D。' },
    ],
    hintCards: [
      { level: 1, stage: '碰撞瞬间', prompt: '$A, B$ 碰后共同速度是多少？最终三者共同速度又是多少？' },
      { level: 2, stage: '摩擦生热', prompt: '碰后瞬间 $AB$ 和 $C$ 的动能加起来是多少焦耳？' },
      { level: 3, stage: '相对距离', prompt: '用 $Q = \\mu mg x_{\\text{相对}}$ 算出滑块相对长板滑行的距离！' },
    ],
    microVariant: {
      title: '微变式：检查碰后 A, B 碰撞本身损失了多少机械能？',
      statement: '在 $A$ 和 $B$ 碰撞粘连瞬间，机械能损失了多少焦耳？',
      oralRequirement: '口述计算。',
      referenceApproach: '碰前 $AB$ 动能 $\\frac{1}{2}(1)(16) + \\frac{1}{2}(1)(4) = 10\\text{ J}$，碰后 $AB$ 动能 $1\\text{ J}$，故碰撞损失了 $9\\text{ J}$！（加上后续摩擦生热 $3\\text{ J}$ 正好等于最初总动能 $12\\text{ J}$！）',
    },
  },
  coachScript: {
    openingMessage: '三体板块碰撞题，发现“总动量恒为 $0$”你就赢了一大半！',
    checkpoints: [
      { id: 'cp-1', title: '求碰后速度与摩擦生热', prompt: '$AB$ 粘连后速度为多少？碰后至三者静止共摩擦生热多少焦耳？', expectedKeywords: ['1', '3'], successFeedback: '精准！$v_1 = 1\\text{ m/s}$，最终全静止，$Q = 1 + 2 = 3\\text{ J}$！', diagnostics: { missed_condition: 'C 项的 12 J 是碰前总动能（含 AB 碰撞损失的 9 J）。', wrong_model: '动量守恒：$4 - 2 = 2v_1$。', tool_conversion_stuck: '$Q = 1\\text{ J} + 2\\text{ J} = 3\\text{ J}$。', calculation_slip: '核对 1 和 3。' } },
      { id: 'cp-2', title: '求相对位移并选答案', prompt: '由 $Q = \\mu mg x_{\\text{相对}}$ 算出相对位移，并选出选项。', expectedKeywords: ['0.6', 'D'], successFeedback: '通关！$x_{\\text{相对}} = 0.6\\text{ m}$，选 D！', diagnostics: { missed_condition: '$\\mu mg = 5\\text{ N}$。', wrong_model: '$x_{\\text{相对}} = Q / (\\mu mg)$。', tool_conversion_stuck: '$3 / 5 = 0.6\\text{ m}$。', calculation_slip: '核对选项字母为 D。' } },
    ],
    closingSummary: ['第一，多体碰撞先算总动量；本题总动量为 $0$，最终三者全静止。', '第二，摩擦生热只能用“摩擦滑行阶段”的动能损失（$3\\text{ J}$），不能包含刚性碰撞损失（$9\\text{ J}$）。', '第三，用 $Q = \\mu mg x_{\\text{相对}}$ 一行求出相对滑动距离。'],
    variantQuestion: '若将 $B$ 板的长度缩短为 $0.5\\text{ m}$，滑块 $C$ 会滑到 $A$ 板上还是掉下去？',
  },
}
