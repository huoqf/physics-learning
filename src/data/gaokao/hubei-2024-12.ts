import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2024_12: GaokaoProblem = {
  id: 'prob-2024-hubei-12',
  subject: 'physics',
  year: 2024,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 12,
  totalScore: 9,
  category: 'experiment',
  questionFormat: 'experiment',
  title: '竖直弹簧振子与光电门测重力加速度实验',
  topic: 'vibration-modern-experiment',
  topicLabel: '力学实验：弹簧振子测重力加速度',
  knowledgeIds: ['vibration-1-1', 'experiment-1-1'],
  masterModelId: 'model-harmonic-wave',
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2024年高考物理试卷（湖北）（教师版）.pdf',
  sourcePages: 'P9–P11',
  diagramId: 'prob-2024-hubei-12',
  stem:
    '某同学设计了一个测量重力加速度大小 $g$ 的实验方案，所用器材有：$2\\,\\text{g}$ 砝码若干、托盘 $1$ 个、轻质弹簧 $1$ 根、米尺 $1$ 把、光电门 $1$ 个、数字计时器 $1$ 台等。\n具体步骤如下：\n① 将弹簧竖直悬挂在固定支架上，弹簧下面挂上装有遮光片的托盘，在托盘内放入一个砝码，如图（a）所示。\n② 用米尺测量平衡时弹簧的长度 $l$，并安装光电门。\n③ 将弹簧在弹性限度内拉伸一定长度后释放，使其在竖直方向振动。\n④ 用数字计时器记录 $30$ 次全振动所用时间 $t$。\n⑤ 逐次增加托盘内砝码的数量，重复②③④的操作。\n\n该同学将振动系统理想化为弹簧振子。已知弹簧振子的振动周期 $T = 2\\pi\\sqrt{\\frac{M}{k}}$，其中 $k$ 为弹簧的劲度系数，$M$ 为振子的质量。\n（1）由步骤④，可知振动周期 $T =$ ______。\n（2）设弹簧的原长为 $l_0$，则 $l$ 与 $g$、$l_0$、$T$ 的关系式为 $l =$ ______。\n（3）由实验数据作出的 $l\\text{-}T^2$ 图线如图（b）所示，可得 $g =$ ______ $\\text{m/s}^2$（保留三位有效数字，$\\pi^2$ 取 $9.87$）。\n（4）本实验的误差来源包括______（双选，填标号）。\nA. 空气阻力\nB. 弹簧质量不为零\nC. 光电门的位置稍微偏离托盘的平衡位置',
  officialAnswer: '（1）$\\frac{t}{30}$；（2）$l_0 + \\frac{gT^2}{4\\pi^2}$；（3）9.59；（4）AB',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '2024 年湖北高考物理第 12 题，经文档页面渲染逐页核阅本地 2024 湖北卷解析卷 .docx（P12–P14）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-simple-harmonic',
    presetParams: { mass: 0.5, k: 20, showGraph: 1 },
    presetDescription: '载入弹簧振子简谐运动演示：观察质量、劲度系数与周期的关系',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '胡克定律与弹簧振子周期公式',
          textbookModule: '选择性必修一 · 机械振动',
          coreIdea: '平衡时 $Mg = k(l - l_0)$，结合周期 $T = 2\\pi\\sqrt{\\frac{M}{k}}$，消去未知的 $\\frac{M}{k}$ 得到线性关系 $l = l_0 + \\frac{g}{4\\pi^2}T^2$。',
          knowledgeId: 'vibration-1-1',
          animId: 'anim-simple-harmonic',
          animParams: { mass: 0.5, k: 20, showGraph: 1 },
          animLabel: '打开弹簧振子动画',
        },
        {
          name: '累积法测周期与图像斜率法',
          textbookModule: '力学实验通用方法',
          coreIdea: '测量 $30$ 次全振动时间 $t$ 取平均减小偶然误差；用图像斜率消除托盘质量、弹簧原长等常量干扰。',
          knowledgeId: 'experiment-1-1',
        },
      ],
      stitchingPoints: [
        '将静力平衡（胡克定律）和动力周期（弹簧振子）通过同一个比值 $\\frac{M}{k}$ 焊接成直线方程，顺手绕开了“不知道托盘和弹簧劲度系数”的难题。',
      ],
      disguises: [
        '第（4）问中“光电门稍微偏离平衡位置”听起来很像误差来源，实则测量 $30$ 次全振动时相邻两次间隔之和仍严格等于周期 $T$，因此 C 不是误差来源；而题中所挂砝码仅 $2\\,\\text{g}$，弹簧自身质量不为零会对平衡位置和周期产生影响，是误差来源之一（选 AB）。',
      ],
    },
    conditionTable: [
      {
        signal: '记录 $30$ 次全振动所用时间 $t$',
        triggeredModel: '累积法测周期 $T = \\frac{t}{n}$',
        hiddenTrap: '确认分母是 $30$ 而不是 $29$ 或 $60$',
        firstAction: '写出 $T = \\frac{t}{30}$',
      },
      {
        signal: '已知 $T = 2\\pi\\sqrt{\\frac{M}{k}}$ 且平衡时弹簧长 $l$',
        triggeredModel: '胡克定律 $Mg = k(l - l_0)$ + 消元',
        hiddenTrap: '把未知的 $M$ 和 $k$ 打包成整体 $\\frac{M}{k} = \\frac{T^2}{4\\pi^2}$ 消掉',
        firstAction: '得到 $l = l_0 + \\frac{gT^2}{4\\pi^2}$，对应 $l\\text{-}T^2$ 图像斜率 $K = \\frac{g}{4\\pi^2}$',
      },
      {
        signal: '判断 A、B、C 三项是否为测 $g$ 的误差来源',
        triggeredModel: '全振动周期不变性 + 理想化模型假设检视',
        hiddenTrap: '光电门偏离平衡位置只让前后两半程时间不等，之和仍为周期 $T$；弹簧质量不为零与空气阻力均会引入系统误差',
        firstAction: '排除 C，选 AB',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '累积法求周期与消元推导直线方程（第 1、2 问）',
        scorePoint: '4 分',
        derivation:
          '（1）$30$ 次全振动所用时间为 $t$，则周期：\n$$T = \\frac{t}{30}$$\n（2）将振动周期公式两边平方得：\n$$\\frac{M}{k} = \\frac{T^2}{4\\pi^2}$$\n振子在平衡位置时，由胡克定律有 $Mg = k(l - l_0)$，即 $l - l_0 = \\frac{M}{k}g$。\n代入 $\\frac{M}{k}$ 得：\n$$l = l_0 + \\frac{gT^2}{4\\pi^2}$$',
      },
      {
        id: 'step-2',
        title: '胜负手：由 $l\\text{-}T^2$ 斜率求解重力加速度（第 3 问）',
        scorePoint: '3 分',
        isDecisiveMove: true,
        motivation:
          '这题不需要知道托盘质量、不需要测劲度系数 $k$、也不需要直接测原长 $l_0$，因为它们全被塞进了直线方程的截距里，只有重力加速度 $g$ 留在斜率中！读图时务必找准纵横坐标起点（横轴从 $0.3$ 开始，纵轴从 $0.47$ 开始，不能拿 $\\frac{y}{x}$ 硬算）。',
        derivation:
          '由 $l = l_0 + \\frac{g}{4\\pi^2}T^2$ 可知，$l\\text{-}T^2$ 图线的斜率满足：\n$$K = \\frac{g}{4\\pi^2}$$\n在图（b）拟合直线上读取较远的两点 $(0.30,\\,0.474)$ 与 $(0.58,\\,0.542)$，得斜率：\n$$K = \\frac{0.542 - 0.474}{0.58 - 0.30} = \\frac{0.068}{0.28}\\,\\text{m/s}^2$$\n代入 $\\pi^2 = 9.87$：\n$$g = 4\\pi^2 K = 4 \\times 9.87 \\times \\frac{0.068}{0.28} \\approx 9.59\\,\\text{m/s}^2$$',
      },
      {
        id: 'step-3',
        title: '误差来源辨析（第 4 问）',
        scorePoint: '2 分',
        derivation:
          'A．空气阻力的存在会影响弹簧振子的振动周期，是实验的误差来源之一，A 正确。\nB．弹簧质量不为零，需考虑弹簧自重与振动惯性的影响，会对平衡位置和周期的测量产生影响（所挂砝码仅 $2\\,\\text{g}$，不能忽略弹簧质量），是误差来源之一，B 正确。\nC．光电门位置稍微偏离托盘的平衡位置时，虽单次经光电门前后的两段时间间隔不等，但其之和仍为全振动周期 $T$，测量 $30$ 次全振动时间求得的周期不变，不会产生误差，C 错误。故选 AB。',
        extensionNote:
          '对于有质量的弹簧（总质量 $m_s$），设所挂质量为 $M$，周期可等效为 $M_{\\text{eff}} = M + \\alpha m_s$，其中约化系数 $\\alpha$ 随质量比变化，无一般解析式（$M \\gg m_s$ 时 $\\alpha = 1/3$，$M \\ll m_s$ 时 $\\alpha = 4/\\pi^2$）。本题砝码仅 $2\\,\\text{g}$，不满足 $M \\gg m_s$，故弹簧质量不为零会影响周期及 $g$ 的测量（选 AB）。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '平衡时弹簧伸长量满足胡克定律，再把周期公式平方，看看哪两个未知字母可以打包一起消掉？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '在 $l\\text{-}T^2$ 图像里，横纵轴都没从 $(0, 0)$ 开始，求斜率应该用两点坐标差还是直接 $l / T^2$？',
      },
      {
        level: 3,
        stage: '收尾自检',
        prompt: '光电门放在振动路径中任意一点（只要振子每次能往返通过），相邻两次同向遮光间隔之和是不是仍等于全振动周期 $T$？',
      },
    ],
    microVariant: {
      title: '微变式：忘记加上托盘质量 $m_0$',
      statement: '如果该同学误以为 $M$ 只是托盘里砝码的质量（忘了算托盘和遮光片的质量），会对用 $l\\text{-}T^2$ 斜率测出的 $g$ 产生影响吗？',
      oralRequirement: '口述：托盘质量变化吗？会改斜率还是截距？',
      referenceApproach:
        '不会产生影响。公式 $l = l_0 + \\frac{g}{4\\pi^2}T^2$ 已经把总质量 $M$ 和劲度系数 $k$ 消掉了；即便从质量视角看，托盘质量是恒定值，只会平移纵截距，斜率仍然严格等于 $\\frac{g}{4\\pi^2}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道力学实验题设计得很巧：题干既没给弹簧劲度系数 $k$，也没给托盘质量！我们一步步来，先搞定前两问：$30$ 次全振动用时 $t$，周期 $T$ 是多少？再联立 $Mg = k(l-l_0)$ 消去 $\\frac{M}{k}$，写出 $l$ 的表达式。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '写出周期与 $l\\text{-}T^2$ 关系式',
        prompt: '请写出（1）周期 $T$ 和（2）$l$ 关于 $l_0$、$g$、$T$ 的线性关系式。',
        expectedKeywords: ['t/30', '4π', '4\\pi', 'gT'],
        successFeedback: '漂亮！（1）$T = \\frac{t}{30}$；（2）$l = l_0 + \\frac{gT^2}{4\\pi^2}$，直线斜率直接绑定 $g$。',
        diagnostics: {
          missed_condition: '第（1）问用总时间 $t$ 除以全振动次数 $30$。',
          wrong_model: '先把周期公式平方得到 $\\frac{M}{k} = \\frac{T^2}{4\\pi^2}$，再代入胡克定律 $l - l_0 = \\frac{M}{k}g$。',
          tool_conversion_stuck: '不要单独拆开 $M$ 和 $k$，直接把 $\\frac{M}{k}$ 当成一个整体换掉。',
          calculation_slip: '检查 $2\\pi$ 平方后是 $4\\pi^2$，放在分母上。',
        },
      },
      {
        id: 'cp-2',
        title: '算斜率求 $g$ 并完成双选误差分析',
        prompt: '由图（b）斜率 $\\frac{0.542-0.474}{0.58-0.30}$ 算出 $g$ 是多少？第（4）问双选哪两个误差来源？',
        expectedKeywords: ['9.59', 'AB', '9.58', '9.60'],
        successFeedback: '完美通关！$g \\approx 9.59\\,\\text{m/s}^2$；光电门偏离平衡位置不影响全振动周期，误差来源选 AB。',
        diagnostics: {
          missed_condition: '横轴起点是 $0.3$、纵轴起点是 $0.47$，必须用两点坐标差 $\\Delta l / \\Delta (T^2)$ 求斜率。',
          wrong_model: '光电门偏离平衡位置不影响 $30$ 次全振动周期；题中砝码仅 $2\\,\\text{g}$，弹簧质量不为零和空气阻力都会引起误差。',
          tool_conversion_stuck: '算出斜率 $K = \\frac{0.068}{0.28}$ 后再乘 $4\\pi^2 = 4 \\times 9.87$。',
          calculation_slip: '核对 $4 \\times 9.87 \\times 0.068 \\div 0.28 = 9.588 \\approx 9.59$。',
        },
      },
    ],
    closingSummary: [
      '用图像法处理实验数据时，学会把未知常量打包消元，使目标物理量（如 $g$）只出现在斜率中。',
      '阅读坐标图必须先确认横纵轴起点是否从零开始，严禁用单点坐标比值代替斜率。',
      '误差分析要回归实验原理：光电门偏离平衡位置不影响全振动周期，而空气阻力与弹簧自身质量不为零（轻砝码条件）才是误差来源。',
    ],
    variantQuestion: '如果忘记把托盘质量计入振子质量，用这个 $l\\text{-}T^2$ 图线斜率求出的 $g$ 会偏大、偏小还是不变？',
  },
}
