import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2021_14: GaokaoProblem = {
  id: 'prob-2021-hubei-14',
  subject: 'physics',
  year: 2021,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 14,
  totalScore: 10,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '薄壁导热气缸三种姿态（倒立/悬挂/水平）与理想气体状态方程',
  topic: 'thermodynamics-optics',
  topicLabel: '热学与光学',
  knowledgeIds: ['thermodynamics-2-1', 'thermodynamics-2-2'],
  masterModelId: 'model-gas-thermodynamics',
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2021年高考物理试卷（湖北）（解析卷）.doc',
  sourcePages: 'P15–P16',
  diagramId: 'prob-2021-hubei-14',
  stem:
    '质量为 $m$ 的薄壁导热柱形气缸，内壁光滑，用横截面积为 $S$ 的活塞封闭一定量的理想气体。在下述所有过程中，气缸不漏气且与活塞不脱离。当气缸如图（a）竖直倒立静置时，缸内气体体积为 $V_1$，温度为 $T_1$。已知重力加速度大小为 $g$，大气压强为 $p_0$。\n' +
    '（1）将气缸如图（b）竖直悬挂，缸内气体温度仍为 $T_1$，求此时缸内气体体积 $V_2$；\n' +
    '（2）如图（c）所示，将气缸水平放置，稳定后对气缸缓慢加热，当缸内气体体积为 $V_3$ 时，求此时缸内气体的温度。',
  officialAnswer:
    '（1）$V_2 = \\frac{p_0S + mg}{p_0S - mg}V_1$；\n' +
    '（2）$T_3 = \\frac{p_0 S V_3 T_1}{(p_0S + mg)V_1}$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2021 湖北卷解析卷 .doc（P15–P16）+ 公开原卷交叉核对 + 独立气体状态方程与静力学验算确认。',
  targetAnimation: {
    animId: 'anim-clapeyron',
    presetParams: { mode: 0, V: 0.005, T: 300 },
    presetDescription:
      '载入理想气体状态方程（克拉珀龙方程）仿真，直观观察压强、体积与热力学温度三者的联动变化规律',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '玻意耳定律（等温变化）',
          textbookModule: '选择性必修三 · 气体的等温变化',
          coreIdea:
            '状态（a）到状态（b）温度不变（均为 $T_1$），满足 $p_1 V_1 = p_2 V_2$。',
          knowledgeId: 'thermodynamics-2-1',
          animId: 'anim-gas-laws',
          animParams: { mode: 0, T: 300, V: 0.005 },
          animLabel: '打开玻意耳定律动画',
        },
        {
          name: '理想气体状态方程',
          textbookModule: '选择性必修三 · 理想气体状态方程',
          coreIdea:
            '状态（a）到状态（c）压强、体积、温度均改变，统一由 $\\frac{p_1 V_1}{T_1} = \\frac{p_3 V_3}{T_3}$ 求解。',
          knowledgeId: 'thermodynamics-2-2',
          animId: 'anim-clapeyron',
          animParams: { mode: 0, V: 0.005, T: 300 },
          animLabel: '打开理想气体状态方程动画',
        },
      ],
      stitchingPoints: [
        '三种姿态中，真正决定封闭气体压强的是**质量为 $m$ 的气缸本体**的竖直受力平衡（而不是受地面/天花板未知弹力的活塞）。',
      ],
      disguises: [
        '和平时“活塞质量为 $m$、气缸固定”相反，这题给出的是**气缸质量为 $m$**、活塞由支架或天花板固定！惯性去分析活塞受力会多出一个未知支持力/拉力而卡住。',
      ],
    },
    conditionTable: [
      {
        signal: '质量为 $m$ 的薄壁导热气缸，活塞连杆固定在支架上',
        triggeredModel: '隔离气缸本体求压强',
        hiddenTrap: '选活塞为研究对象会引入地面支持力或天花板拉力；必须选**气缸**为研究对象',
        firstAction: '分别画出图（a）（b）（c）中气缸的竖直方向受力平衡图',
      },
      {
        signal: '图（a）竖直倒立静置，图（b）竖直悬挂且温度仍为 $T_1$',
        triggeredModel: '玻意耳定律',
        hiddenTrap: '倒立时气缸重力向下**压**气体：$p_1 = p_0 + \\frac{mg}{S}$；悬挂时气缸重力向下**拉**气体：$p_2 = p_0 - \\frac{mg}{S}$',
        firstAction: '写 $p_1 V_1 = p_2 V_2$',
      },
      {
        signal: '图（c）水平放置缓慢加热至体积 $V_3$',
        triggeredModel: '理想气体状态方程',
        hiddenTrap: '水平放置时气缸重力竖直向下，与水平压力垂直，所以 $p_3 = p_0$',
        firstAction: '写 $\\frac{p_1 V_1}{T_1} = \\frac{p_3 V_3}{T_3}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：隔离气缸（而非活塞）写出三种姿态的气体压强',
        scorePoint: '4 分',
        isDecisiveMove: true,
        motivation:
          '这题故意把质量 $m$ 放在气缸上、把活塞杆顶在地面或挂在天花板。如果像平时那样分析活塞，一定会遇到未知的支架弹力；果断换隔离对象为“气缸”，三个姿态的压强立刻一清二楚。',
        derivation:
          '以气缸本体为研究对象（内壁光滑无摩擦）：\n' +
          '• 图（a）竖直倒立：气缸受向下重力 $mg$、向下大气压力 $p_0 S$ 和向上气体压力 $p_1 S$，平衡得：\n' +
          '$$p_1 S = p_0 S + mg \\implies p_1 = p_0 + \\frac{mg}{S}$$\n' +
          '• 图（b）竖直悬挂：气缸受向下重力 $mg$、向下气体压力 $p_2 S$ 和向上大气压力 $p_0 S$，平衡得：\n' +
          '$$p_2 S + mg = p_0 S \\implies p_2 = p_0 - \\frac{mg}{S}$$\n' +
          '• 图（c）水平放置：水平方向仅受内外大气与气体压力，平衡得 $p_3 = p_0$。',
      },
      {
        id: 'step-2',
        title: '第（1）问：玻意耳定律求悬挂体积 V₂',
        scorePoint: '3 分',
        derivation:
          '从图（a）到图（b）气体温度保持 $T_1$ 不变，由玻意耳定律 $p_1 V_1 = p_2 V_2$ 得：\n' +
          '$$\\left(p_0 + \\frac{mg}{S}\\right)V_1 = \\left(p_0 - \\frac{mg}{S}\\right)V_2 \\implies V_2 = \\frac{p_0 S + mg}{p_0 S - mg}V_1$$',
      },
      {
        id: 'step-3',
        title: '第（2）问：理想气体状态方程求水平加热温度 T₃',
        scorePoint: '3 分',
        derivation:
          '从图（a）到图（c），由理想气体状态方程 $\\frac{p_1 V_1}{T_1} = \\frac{p_3 V_3}{T_3}$ 得：\n' +
          '$$\\frac{\\left(p_0 + \\frac{mg}{S}\\right)V_1}{T_1} = \\frac{p_0 V_3}{T_3} \\implies T_3 = \\frac{p_0 S V_3 T_1}{(p_0 S + mg)V_1}$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '选对隔离体',
        prompt: '本题活塞连杆抵着地面或挂着天花板，直接分析活塞会出现未知外力。改选哪个物体做受力分析更干净？',
      },
      {
        level: 2,
        stage: '定压强符号',
        prompt: '分别画出倒立（a）和悬挂（b）时气缸的受力图：哪种情况气体压强大于 $p_0$？哪种小于 $p_0$？',
      },
      {
        level: 3,
        stage: '列状态方程',
        prompt: '图（a）→（b）温度不变用玻意耳定律；图（a）→（c）水平放置 $p_3 = p_0$，直接用理想气体状态方程。',
      },
    ],
    microVariant: {
      title: '若将图（a）气缸正立放置在水平桌面上（不倒立）',
      statement:
        '其他条件不变，将气缸正立放在水平桌面上、活塞朝上，且已知活塞质量为 $m$（而非气缸）。',
      oralRequirement:
        '请口述：此时应该隔离活塞还是气缸？气体压强是多少？',
      referenceApproach:
        '此时应隔离朝上的活塞，受向下重力 $mg$ 与大气压力 $p_0 S$、向上气体压力 $pS$，平衡得 $p = p_0 + \\frac{mg}{S}$。核心原则始终是：哪个部件自由（不接支架/地面/天花板），就隔离哪个！',
    },
  },
  coachScript: {
    openingMessage:
      '2021 湖北第 14 题是新高考首年的热学送分题，唯一的陷阱就是：谁自由就隔离谁！我们快速拿下它。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '确定三种姿态气体压强',
        prompt: '三种姿态里活塞杆都接外部支承，我们隔离质量为 $m$ 的气缸。分别写出图（a）倒立、图（b）悬挂和图（c）水平时的气体压强。',
        expectedKeywords: ['+', '-', 'p0'],
        successFeedback: '完全正确！倒立 $p_1 = p_0 + \\frac{mg}{S}$，悬挂 $p_2 = p_0 - \\frac{mg}{S}$，水平 $p_3 = p_0$。',
        diagnostics: {
          missed_condition: '质量为 $m$ 的是**气缸**，不是活塞。',
          wrong_model: '倒立时气体托住气缸重力（压强大），悬挂时气体帮大气拉住气缸（压强小）。',
          tool_conversion_stuck: '对气缸底面列竖直方向力平衡，把大气压力和气体压力都乘以面积 $S$。',
          calculation_slip: '检查加减号：图（a）是 $p_0 + mg/S$，图（b）是 $p_0 - mg/S$。',
        },
      },
      {
        id: 'cp-2',
        title: '用气体方程求 V₂ 和 T₃',
        prompt: '现在由（a）→（b）等温变化求体积 $V_2$，再由（a）→（c）理想气体状态方程求温度 $T_3$。',
        expectedKeywords: ['p0S+mg', 'p0S-mg', 'V3', 'T1'],
        successFeedback: '满分通关！$V_2 = \\frac{p_0S+mg}{p_0S-mg}V_1$，$T_3 = \\frac{p_0 S V_3 T_1}{(p_0S+mg)V_1}$！',
        diagnostics: {
          missed_condition: '（a）→（b）温度不变用玻意耳定律；（a）→（c）三量都变用状态方程。',
          wrong_model: '确保压强、体积、温度下标一一对应，别把 $p_2$ 代进第（2）问。',
          tool_conversion_stuck: '先写 $\\frac{p_1 V_1}{T_1} = \\frac{p_3 V_3}{T_3}$，再把 $p_1$ 与 $p_3$ 上下同乘 $S$ 化简。',
          calculation_slip: '检查分子分母：体积 $V_2$ 必然大于 $V_1$，所以分子是 $+$、分母是 $-$。',
        },
      },
    ],
    closingSummary: [
      '封闭气体求压强的第一铁律：谁不受外部支架/地面约束，就选谁做隔离体列受力平衡。',
      '算完压强立刻用直觉校验：倒立时气缸往下坠压气体，压强必大于 $p_0$；悬挂时往下坠拉气体，压强必小于 $p_0$。',
      '把比值结果里的 $p_0 \\pm \\frac{mg}{S}$ 分子分母同乘 $S$ 写成 $p_0S \\pm mg$，既美观又不易漏项。',
    ],
    variantQuestion:
      '在图（b）悬挂状态下，如果不断增加气缸质量 $m$，理论上 $mg$ 必须小于什么值才能保证不漏气且活塞不脱离？请口述原因。',
  },
}
