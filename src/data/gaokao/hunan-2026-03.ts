import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2026_03: GaokaoProblem = {
  id: 'prob-2026-hunan-03',
  subject: 'physics',
  year: 2026,
  province: '湖南',
  paper: '湖南卷',
  questionNumber: 3,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '郭守敬望远镜行星周期测恒星平均密度',
  topic: 'circular-gravitation',
  topicLabel: '圆周与万有引力',
  knowledgeIds: ['mechanics-6-2', 'mechanics-6-3'],
  masterModelId: 'model-gravitational-orbit',
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖南/2026年高考物理试卷（湖南）（教师版）.pdf',
  sourcePages: 'P1–P2',
  stem:
    '郭守敬望远镜是我国首个天文领域大科学装置，积累了大量的观测数据。分析观测数据表明，某行星绕一恒星做匀速圆周运动的周期为 $T$，轨道半径为该恒星半径的 $n$ 倍。不考虑其他星体的影响，引力常量为 $G$，则该恒星的平均密度为（　　）\n\n' +
    'A. $\\frac{3\\pi n^3}{GT}$\n' +
    'B. $\\frac{3\\pi}{GT}$\n' +
    'C. $\\frac{3\\pi n^3}{GT^2}$\n' +
    'D. $\\frac{3\\pi}{GT^2}$',
  officialAnswer: 'C. $\\frac{3\\pi n^3}{GT^2}$',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 湖南卷教师版 .pdf（P1–P2）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-satellite',
    presetParams: { r: 7.0, mode: 0, v0: 7.9, isLaunched: 0, showChart: 1 },
    presetDescription: '载入人造卫星圆周运动仿真，体会轨道半径 r、周期 T 与中心天体质量 M 的关系',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '万有引力提供向心力测中心天体质量',
          textbookModule: '必修二 · 万有引力理论的成就',
          coreIdea: '由 $G\\frac{Mm}{r^2} = m\\frac{4\\pi^2}{T^2}r$ 可解出中心天体质量 $M = \\frac{4\\pi^2 r^3}{GT^2}$。',
          knowledgeId: 'mechanics-6-2',
          animId: 'anim-satellite',
          animParams: { r: 7.0, mode: 0, v0: 7.9, isLaunched: 0, showChart: 1 },
          animLabel: '打开卫星圆周运动动画',
        },
        {
          name: '球体平均密度公式',
          textbookModule: '必修二 · 宇宙航行',
          coreIdea: '天体可视为均匀球体，体积 $V = \\frac{4}{3}\\pi R^3$，平均密度 $\\rho = \\frac{M}{V}$。',
          knowledgeId: 'mechanics-6-3',
        },
      ],
      stitchingPoints: [
        '关键桥梁在于区分轨道半径 $r$ 与恒星半径 $R$：题目给出 $r = nR$，因此 $r^3 / R^3 = n^3$ 不会消成 $1$。',
      ],
      disguises: [
        '借助天文大科学装置“郭守敬望远镜”背景，选项同时设置了缺少 $n^3$ 与缺少 $T$ 的平方的干扰项。',
      ],
    },
    conditionTable: [
      {
        signal: '行星绕恒星匀速圆周运动，周期为 $T$',
        triggeredModel: '万有引力提供向心力',
        hiddenTrap: '忘记把周期平方写成 $T^2$，误选 A',
        firstAction: '列 $G\\frac{Mm}{r^2} = m\\frac{4\\pi^2}{T^2}r$',
      },
      {
        signal: '轨道半径为该恒星半径的 $n$ 倍',
        triggeredModel: '区分 $r$ 与 $R$：代入 $r = nR$',
        hiddenTrap: '算密度时直接把 $r$ 当成 $R$ 约掉，误选 D',
        firstAction: '写 $r = nR$ 且球体积 $V = \\frac{4}{3}\\pi R^3$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '由万有引力提供向心力求恒星质量',
        scorePoint: '核心方程',
        derivation:
          '设恒星半径为 $R$，行星质量为 $m$，轨道半径为 $r = nR$。\n' +
          '由万有引力提供向心力：\n' +
          '$$G\\frac{Mm}{r^2} = m\\frac{4\\pi^2}{T^2}r \\implies M = \\frac{4\\pi^2 r^3}{GT^2}$$',
      },
      {
        id: 'step-2',
        title: '胜负手：区分 r 与 R 计算球体平均密度',
        scorePoint: '结果求解',
        isDecisiveMove: true,
        motivation:
          '近地环绕时 $r = R$ 密度公式才是 $\\frac{3\\pi}{GT^2}$；这里行星轨道半径是恒星半径的 $n$ 倍，把 $r = nR$ 代入后再除 $V = \\frac{4}{3}\\pi R^3$，会多出一个 $n^3$ 因子。',
        derivation:
          '恒星体积 $V = \\frac{4}{3}\\pi R^3$，平均密度：\n' +
          '$$\\rho = \\frac{M}{V} = \\frac{4\\pi^2 (nR)^3}{GT^2 \\cdot \\frac{4}{3}\\pi R^3} = \\frac{3\\pi n^3}{GT^2}$$\n' +
          '（量纲复核：$[GT^2]^{-1}$ 与密度 $[\\rho]$ 严格一致，故 A、B 可先排除。）故选 C。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '量纲排查',
        prompt: '回忆近地卫星测中心天体密度的经典结论 $\\rho = \\frac{3\\pi}{GT^2}$，分母中 $T$ 是几次方？先排除两个选项。',
      },
      {
        level: 2,
        stage: '列动力学方程',
        prompt: '写出万有引力提供向心力的表达式，用 $r$、$T$、$G$ 解出恒星质量 $M$。',
      },
      {
        level: 3,
        stage: '代入 r=nR',
        prompt: '计算 $\\rho = \\frac{M}{\\frac{4}{3}\\pi R^3}$ 时注意分子是 $r^3 = (nR)^3$ 而分母是 $R^3$。',
      },
    ],
    microVariant: {
      title: '微变式：若改为近地卫星绕行',
      statement: '若某卫星贴近该恒星表面飞行（轨道半径 $r \\approx R$），测得周期为 $T_0$，则 $T_0$ 与题中行星周期 $T$ 之比是多少？',
      oralRequirement: '口述开普勒第三定律或密度不变推导的比值。',
      referenceApproach:
        '恒星密度不变，由 $\\frac{3\\pi}{GT_0^2} = \\frac{3\\pi n^3}{GT^2}$ 得 $\\frac{T_0}{T} = n^{-3/2}$。',
    },
  },
  coachScript: {
    openingMessage:
      '天体密度题永远就两步：先求质量 $M$，再除以体积 $V$。这题最大的陷阱藏在“轨道半径是恒星半径的 $n$ 倍”里。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '表达恒星质量 M',
        prompt: '由 $G\\frac{Mm}{r^2} = m\\frac{4\\pi^2}{T^2}r$，用 $r$、$T$、$G$ 写出恒星质量 $M$ 的表达式。',
        expectedKeywords: ['4π', 'r^3', 'T^2'],
        successFeedback: '漂亮！$M = \\frac{4\\pi^2 r^3}{GT^2}$。',
        diagnostics: {
          missed_condition: '向心加速度用周期表示是 $\\frac{4\\pi^2}{T^2}r$。',
          wrong_model: '行星绕恒星运动，中心天体是恒星，万有引力提供向心力。',
          tool_conversion_stuck: '两边消去 $m$，再把 $r^2$ 乘到右边得到 $r^3$。',
          calculation_slip: '检查 $T$ 的指数是 $2$，$r$ 的指数是 $3$。',
        },
      },
      {
        id: 'cp-2',
        title: '代入 r=nR 求密度',
        prompt: '已知 $r = nR$ 且 $V = \\frac{4}{3}\\pi R^3$，求 $\\rho = \\frac{M}{V}$ 并选出正确选项。',
        expectedKeywords: ['n^3', 'C'],
        successFeedback: '通关！$R^3$ 约掉但保留 $n^3$，得 $\\rho = \\frac{3\\pi n^3}{GT^2}$，选 C。',
        diagnostics: {
          missed_condition: '轨道半径是恒星半径的 $n$ 倍，体积公式里用的是恒星半径 $R$。',
          wrong_model: '只有在贴近星球表面绕行时 $r = R$，本题 $r = nR$。',
          tool_conversion_stuck: '把 $r^3 = n^3 R^3$ 代入 $\\frac{M}{\\frac{4}{3}\\pi R^3}$。',
          calculation_slip: '$\\frac{4\\pi^2}{4\\pi/3} = 3\\pi$，乘 $n^3$ 后除以 $GT^2$。',
        },
      },
    ],
    closingSummary: [
      '第一，天体测质量用 $M = \\frac{4\\pi^2 r^3}{GT^2}$，分母一定是 $GT^2$。',
      '第二，测密度最易错点是混用轨道半径 $r$ 和天体半径 $R$，必须显式写出 $r = nR$。',
      '第三，记住通用结论 $\\rho = \\frac{3\\pi}{GT^2}\\left(\\frac{r}{R}\\right)^3$，既快又稳。',
    ],
    variantQuestion:
      '若卫星改为贴近恒星表面飞行，它的周期 $T_0$ 是题中行星周期 $T$ 的多少倍？',
  },
}
