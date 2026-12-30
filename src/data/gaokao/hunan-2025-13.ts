import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2025_13: GaokaoProblem = {
  id: 'prob-2025-hunan-13',
  subject: 'physics',
  year: 2025,
  province: '湖南',
  paper: '湖南卷',
  questionNumber: 13,
  totalScore: 10,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '细管液柱封闭空气柱等温与等容过程测重力加速度',
  topic: 'thermodynamics-optics',
  topicLabel: '热学与光学',
  knowledgeIds: ['thermodynamics-2-1', 'thermodynamics-2-2'],
  masterModelId: 'model-gas-thermodynamics',
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖南/2025年高考物理试卷（湖南）（教师版）.pdf',
  sourcePages: 'P12–P13',
  diagramId: 'prob-2025-hunan-13',
  stem:
    '用热力学方法可测量重力加速度。如图所示，粗细均匀的细管开口向上竖直放置，管内用液柱封闭了一段长度为 $L_1$ 的空气柱。液柱长为 $h$，密度为 $\\rho$。缓慢旋转细管至水平，封闭空气柱长度为 $L_2$，大气压强为 $p_0$。\n' +
    '（1）若整个过程中温度不变，求重力加速度 $g$ 的大小；\n' +
    '（2）考虑到实验测量中存在各类误差，需要在不同实验参数下进行多次测量，如不同的液柱长度、空气柱长度、温度等。某次实验测量数据如下，液柱长 $h = 0.2000\\text{ m}$，细管开口向上竖直放置时空气柱温度 $T_1 = 305.7\\text{ K}$。水平放置时调控空气柱温度，当空气柱温度 $T_2 = 300.0\\text{ K}$ 时，空气柱长度与竖直放置时相同。已知 $\\rho = 1.0 \\times 10^3\\text{ kg/m}^3$，$p_0 = 1.0 \\times 10^5\\text{ Pa}$。根据该组实验数据，求重力加速度 $g$ 的值。',
  officialAnswer:
    '（1）$g = \\frac{p_0(L_2 - L_1)}{\\rho h L_1}$；（2）$g = 9.5\\,\\text{m/s}^2$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 湖南卷教师版 .pdf（P12–P13）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-gas-laws',
    presetParams: { mode: 0, T: 300, V: 2 },
    presetDescription: '载入气体实验三定律动画，对比等温玻意耳定律与等容查理定律的 p-V-T 对应关系',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '液柱平衡求封闭气体压强',
          textbookModule: '选择性必修三 · 气体的等温变化',
          coreIdea: '开口向上竖直放置时 $p_1 = p_0 + \\rho gh$；水平放置时液柱重力不产生轴向压强，故 $p_2 = p_0$。',
          knowledgeId: 'thermodynamics-2-1',
          animId: 'anim-gas-laws',
          animParams: { mode: 0, T: 300, V: 2 },
          animLabel: '打开气体实验三定律动画',
        },
        {
          name: '玻意耳定律与查理定律',
          textbookModule: '选择性必修三 · 理想气体状态方程',
          coreIdea: '第（1）问等温用 $p_1 V_1 = p_2 V_2$；第（2）问长度相同即体积相同（等容），用 $\\frac{p_1}{T_1} = \\frac{p_2}{T_2}$。',
          knowledgeId: 'thermodynamics-2-2',
        },
      ],
      stitchingPoints: [
        '把常规已知 $g$ 求 $L_2$ 的气体题反过来出题，变成由气压差 $\\rho gh$ 反测重力加速度 $g$。',
      ],
      disguises: [
        '第（2）问数据 $T_1 = 305.7\\text{ K}, T_2 = 300.0\\text{ K}$ 的差值只有 $5.7\\text{ K}$，计算时必须保留到一位小数确保精度得到 $9.5\\text{ m/s}^2$。',
      ],
    },
    conditionTable: [
      {
        signal: '开口向上竖直放置液柱长 $h$、密度 $\\rho$；水平放置',
        triggeredModel: '液柱受力平衡求气体压强',
        hiddenTrap: '别忘了题目给的是任意液体密度 $\\rho$，压强差是 $\\rho gh$（不是直接写 $h\\text{ cmHg}$）',
        firstAction: '写出 $p_1 = p_0 + \\rho gh$，$p_2 = p_0$',
      },
      {
        signal: '第（1）问温度不变；第（2）问空气柱长度相同',
        triggeredModel: '玻意耳定律 / 查理定律',
        hiddenTrap: '第（2）问空气柱长度相同意味着等容变化，温度必须用热力学温度 $K$',
        firstAction: '分别列 $p_1 L_1 S = p_2 L_2 S$ 和 $\\frac{p_1}{T_1} = \\frac{p_2}{T_2}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：等温过程（玻意耳定律）求 g',
        scorePoint: '5 分',
        derivation:
          '设细管横截面积为 $S$。\n' +
          '开口向上竖直放置时，封闭空气柱压强 $p_1 = p_0 + \\rho gh$，体积 $V_1 = L_1 S$。\n' +
          '水平放置时，封闭空气柱压强 $p_2 = p_0$，体积 $V_2 = L_2 S$。\n' +
          '整个过程温度不变，由玻意耳定律 $p_1 V_1 = p_2 V_2$ 得：\n' +
          '$$(p_0 + \\rho gh)L_1 S = p_0 L_2 S$$\n' +
          '解得：\n' +
          '$$g = \\frac{p_0(L_2 - L_1)}{\\rho h L_1}$$',
      },
      {
        id: 'step-2',
        title: '第（2）问胜负手：识别等容过程并代入数据精确求解',
        scorePoint: '5 分',
        isDecisiveMove: true,
        motivation:
          '看到“调控温度使空气柱长度与竖直放置时相同”，立刻锁定这是等容过程，直接套用查理定律 $\\frac{p_1}{T_1} = \\frac{p_2}{T_2}$ 就把未知空气柱长度完全消掉了！',
        derivation:
          '两状态空气柱长度相同，即体积相同，由查理定律：\n' +
          '$$\\frac{p_0 + \\rho gh}{T_1} = \\frac{p_0}{T_2}$$\n' +
          '整理得：\n' +
          '$$\\rho gh = p_0\\frac{T_1 - T_2}{T_2} = 1.0 \\times 10^5 \\times \\frac{305.7 - 300.0}{300.0}\\,\\text{Pa} = 1.9 \\times 10^3\\,\\text{Pa}$$\n' +
          '代入 $\\rho = 1.0 \\times 10^3\\text{ kg/m}^3$、$h = 0.2000\\text{ m}$ 得：\n' +
          '$$g = \\frac{1.9 \\times 10^3}{1.0 \\times 10^3 \\times 0.2000}\\,\\text{m/s}^2 = 9.5\\,\\text{m/s}^2$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '初末压强',
        prompt: '细管开口向上竖直放置和水平放置时，管内封闭空气柱的压强分别是多少？',
      },
      {
        level: 2,
        stage: '选定律',
        prompt: '第（1）问温度不变，第（2）问空气柱长度不变，分别对应哪条气体实验定律？',
      },
      {
        level: 3,
        stage: '防算错',
        prompt: '第（2）问先算出 $\\rho gh = p_0 \\frac{T_1 - T_2}{T_2} = 1900\\text{ Pa}$，再除以 $\\rho h = 200$！',
      },
    ],
    microVariant: {
      title: '微变式：若细管开口向下竖直放置',
      statement: '若第（1）问中改为将细管缓慢旋转至开口向下竖直放置（液柱未流出），空气柱长度变为 $L_3$，如何表示 $g$？',
      oralRequirement: '口述压强表达式与最终结果。',
      referenceApproach:
        '开口向下时气体压强 $p_3 = p_0 - \\rho gh$，由 $(p_0 + \\rho gh)L_1 = (p_0 - \\rho gh)L_3$ 得 $g = \\frac{p_0(L_3 - L_1)}{\\rho h(L_3 + L_1)}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道热学计算题是送分大题！关键是写准两个状态的压强和气体定律，再细心把数值算对。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '等温过程求 g 符号表达式',
        prompt: '竖直开口向上压强 $p_1 = p_0 + \\rho gh$，水平时 $p_2 = p_0$。由玻意耳定律解出 $g$ 的表达式。',
        expectedKeywords: ['p_0', 'L_2-L_1', 'L_1'],
        successFeedback: '精准！$g = \\frac{p_0(L_2 - L_1)}{\\rho h L_1}$。',
        diagnostics: {
          missed_condition: '横截面积 $S$ 两边相同可直接约掉。',
          wrong_model: '温度不变用玻意耳定律 $p_1 L_1 = p_2 L_2$。',
          tool_conversion_stuck: '展开 $p_0 L_1 + \\rho gh L_1 = p_0 L_2$ 后移项除以 $\\rho h L_1$。',
          calculation_slip: '核对分子是 $p_0(L_2 - L_1)$，分母是 $\\rho h L_1$。',
        },
      },
      {
        id: 'cp-2',
        title: '等容过程代数据求 g 值',
        prompt: '空气柱长度相同即等容变化。代入 $T_1 = 305.7\\text{ K}, T_2 = 300.0\\text{ K}, h = 0.2000\\text{ m}, \\rho = 10^3, p_0 = 10^5$，算出 $g$。',
        expectedKeywords: ['9.5'],
        successFeedback: '通关！$\\rho gh = 1900\\text{ Pa}$，解得 $g = 9.5\\text{ m/s}^2$！',
        diagnostics: {
          missed_condition: '题目要求根据该组实验数据求 $g$，不能直接填 $9.8$ 或 $10$！',
          wrong_model: '等容过程用查理定律 $\\frac{p_0 + \\rho gh}{T_1} = \\frac{p_0}{T_2}$。',
          tool_conversion_stuck: '先算 $\\frac{305.7 - 300.0}{300.0} = \\frac{5.7}{300} = 0.019$。',
          calculation_slip: '$1.9 \\times 10^3 / (10^3 \\times 0.2) = 9.5$。',
        },
      },
    ],
    closingSummary: [
      '第一，液柱封闭气体题第一步必写两个状态的压强：开口向上 $p_0 + \\rho gh$，水平 $p_0$。',
      '第二，由“温度不变”判等温、由“长度不变”判等容，直接套对应气体实验定律。',
      '第三，第（2）问注意用先化简差值 $(T_1 - T_2)/T_2$ 的方法，大幅减少小数计算误差。',
    ],
    variantQuestion:
      '如果第（2）问中实验者用的是摄氏温度，可以直接把 $t_1/t_2$ 代入查理定律吗？',
  },
}
