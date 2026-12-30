import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2025_10: GaokaoProblem = {
  id: 'prob-2025-shandong-10',
  subject: 'physics',
  year: 2025,
  province: '山东',
  paper: '山东卷',
  questionNumber: 10,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '无人机圆周飞行定点投放平抛与落点时间判别',
  topic: 'energy-momentum',
  topicLabel: '功、能与动量',
  knowledgeIds: ['mechanics-5-2', 'mechanics-5-4'],
  masterModelId: 'model-projectile-motion',
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/山东/2025年高考物理试卷（山东）（教师版）.pdf',
  sourcePages: 'P5–P6',
  diagramId: 'prob-2025-shandong-10',
  stem:
    '如图所示，在无人机的某次定点投放性能测试中，目标区域是水平地面上以 $O$ 点为圆心，半径 $R_1 = 5\\text{ m}$ 的圆形区域，$OO\'$ 垂直地面，无人机在离地面高度 $H = 20\\text{ m}$ 的空中绕 $O\'$ 点、平行地面做半径 $R_2 = 3\\text{ m}$ 的匀速圆周运动，$A$、$B$ 为圆周上的两点，$\\angle AO\'B = 90^\\circ$。若物品相对无人机无初速度地释放，为保证落点在目标区域内，无人机做圆周运动的最大角速度应为 $\\omega_{\\max}$。当无人机以 $\\omega_{\\max}$ 沿圆周运动经过 $A$ 点时，相对无人机无初速度地释放物品。不计空气对物品运动的影响，物品可视为质点且落地后即静止，重力加速度大小 $g = 10\\text{ m/s}^2$。下列说法正确的是（　　）\n\n' +
    'A. $\\omega_{\\max} = \\frac{\\pi}{3}\\text{ rad/s}$\n' +
    'B. $\\omega_{\\max} = \\frac{2}{3}\\text{ rad/s}$\n' +
    'C. 无人机运动到 $B$ 点时，在 $A$ 点释放的物品已经落地\n' +
    'D. 无人机运动到 $B$ 点时，在 $A$ 点释放的物品尚未落地',
  officialAnswer: 'BC',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 山东卷教师版 .pdf（P5–P6）+ 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-projectile',
    presetParams: { v0x: 2, g: 10, airResistance: 0 },
    presetDescription: '载入平抛运动动画，对照高度 H = 20 m 下平抛落地时间 t = 2 s 与水平射程 x = 4 m',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '平抛运动与勾股圆边界几何',
          textbookModule: '必修二 · 抛体运动',
          coreIdea: '释放物品沿圆周切线做平抛运动，下落时间 $t = \\sqrt{\\frac{2H}{g}} = 2\\text{ s}$；水平射程垂直半径 $R_2$，故最大允许射程 $x = \\sqrt{R_1^2 - R_2^2} = 4\\text{ m}$！',
          knowledgeId: 'mechanics-5-2',
          animId: 'anim-projectile',
          animParams: { v0x: 2, g: 10, airResistance: 0 },
          animLabel: '打开平抛运动动画',
        },
        {
          name: '匀速圆周角速度与四分之一周期比较',
          textbookModule: '必修二 · 圆周运动',
          coreIdea: '由 $\\omega_{\\max} = \\frac{v}{R_2} = \\frac{2}{3}\\text{ rad/s}$ 算得转过 $90^\\circ$ 用时 $t\' = \\frac{\\pi/2}{\\omega_{\\max}} = \\frac{3\\pi}{4}\\text{ s} \\approx 2.36\\text{ s} > 2\\text{ s}$。',
          knowledgeId: 'mechanics-5-4',
        },
      ],
      stitchingPoints: ['俯视图里“半径 $3\\text{ m}$ 的发射圆”与“半径 $5\\text{ m}$ 的目标圆”同心，切线方向射程刚好组成经典的 3-4-5 直角三角形！'],
      disguises: ['物品相对无人机无初速度释放，实际具有沿圆周切线的水平初速度 $v = \\omega R_2$，不是自由落体。'],
    },
    conditionTable: [
      {
        signal: '$H = 20\\text{ m}, R_1 = 5\\text{ m}, R_2 = 3\\text{ m}$',
        triggeredModel: '平抛 + 3-4-5 俯视直角三角形',
        hiddenTrap: '射程沿切线方向与 $R_2$ 垂直，最大允许射程是 $4\\text{ m}$ 而不是 $5 - 3 = 2\\text{ m}$',
        firstAction: '算 $t = \\sqrt{2H/g} = 2\\text{ s}$、$x = \\sqrt{5^2-3^2} = 4\\text{ m}$',
      },
      {
        signal: '$\\angle AO\'B = 90^\\circ$，判断物品是否已落地',
        triggeredModel: '比较飞行时间 $t$ 与转角时间 $t\'$',
        hiddenTrap: '$\\frac{3\\pi}{4} \\approx 2.36 > 2$',
        firstAction: '比较 $t\' = \\frac{\\pi/2}{2/3} = \\frac{3\\pi}{4}\\text{ s}$ 与 $t = 2\\text{ s}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：俯视图 3-4-5 锁定切线射程 4 m 与 ω_max',
        scorePoint: '2 分',
        isDecisiveMove: true,
        motivation: '俯视下去发射轨迹是内圆的切线，切点半径 $R_2 = 3\\text{ m}$ 与射程 $x$ 垂直、斜边是外圆半径 $R_1 = 5\\text{ m}$，立刻出现 3-4-5 直角三角形！',
        derivation:
          '物品释放后做平抛运动，竖直方向 $H = \\frac{1}{2}gt^2 \\implies t = \\sqrt{\\frac{2 \\times 20}{10}}\\text{ s} = 2\\text{ s}$。\n' +
          '水平方向沿发射圆切线飞行，要落在半径 $R_1 = 5\\text{ m}$ 的目标圆内，最大射程为：\n' +
          '$$x = \\sqrt{R_1^2 - R_2^2} = \\sqrt{5^2 - 3^2}\\,\\text{m} = 4\\,\\text{m}$$\n' +
          '故最大释放速度 $v = \\frac{x}{t} = 2\\text{ m/s}$，对应最大角速度：\n' +
          '$$\\omega_{\\max} = \\frac{v}{R_2} = \\frac{2}{3}\\,\\text{rad/s}$$\n' +
          'A 错误，B 正确。',
      },
      {
        id: 'step-2',
        title: '比较无人机飞到 B 的时间与物品落地时间',
        scorePoint: '2 分',
        derivation:
          '无人机从 $A$ 转到 $B$（$\\Delta\\theta = \\frac{\\pi}{2}$）所用时间为：\n' +
          '$$t\' = \\frac{\\Delta\\theta}{\\omega_{\\max}} = \\frac{\\pi/2}{2/3}\\,\\text{s} = \\frac{3\\pi}{4}\\,\\text{s} \\approx 2.36\\,\\text{s}$$\n' +
          '因 $t\' > t = 2\\text{ s}$，故无人机到达 $B$ 点时物品早已落地，C 正确、D 错误。选 BC。',
      },
    ],
    hintCards: [
      { level: 1, stage: '俯视几何', prompt: '发射点在半径 $3\\text{ m}$ 的圆周上，物品沿**切线**飞出，落点在半径 $5\\text{ m}$ 的大圆上，最大水平射程是多少？' },
      { level: 2, stage: '平抛算角速度', prompt: '高度 $H = 20\\text{ m}$ 落地需多久？用 $v = x/t$ 和 $\\omega = v/R_2$ 算出 $\\omega_{\\max}$。' },
      { level: 3, stage: '比时间', prompt: '无人机转过 $90^\\circ$（$\\pi/2$ rad）需要多久？和物品落地时间 $2\\text{ s}$ 比大小！' },
    ],
    microVariant: {
      title: '微变式：物品落地时无人机转过了多少度？',
      statement: '在物品从 $A$ 点释放到刚好落地的 $2\\text{ s}$ 内，无人机在圆周上转过了多少弧度？',
      oralRequirement: '口述计算结果。',
      referenceApproach: '$\\theta = \\omega_{\\max} t = \\frac{2}{3} \\times 2 = \\frac{4}{3}\\text{ rad} \\approx 76.4^\\circ < 90^\\circ$，同样证实落地时无人机尚未到达 $B$ 点。',
    },
  },
  coachScript: {
    openingMessage: '把图拍平俯视下去，半径 $3$、目标圆半径 $5$，切线射程就是完美的 3-4-5 直角三角形！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '求平抛时间与最大角速度',
        prompt: '落地时间 $t$ 和最大允许水平射程 $x$ 各是多少？求出 $\\omega_{\\max}$。',
        expectedKeywords: ['2', '4', '2/3'],
        successFeedback: '精准！$t = 2\\text{ s}$，$x = 4\\text{ m}$，$v = 2\\text{ m/s}$，$\\omega_{\\max} = \\frac{2}{3}\\text{ rad/s}$。',
        diagnostics: {
          missed_condition: '射程方向沿切线垂直于 $R_2$，用勾股定理算。',
          wrong_model: '$\\omega = v / R_2 = 2 / 3$。',
          tool_conversion_stuck: '$t = \\sqrt{2H/g} = 2\\text{ s}$。',
          calculation_slip: '$x = \\sqrt{25 - 9} = 4\\text{ m}$。',
        },
      },
      {
        id: 'cp-2',
        title: '比较时间并选答案',
        prompt: '无人机转过 $\\pi/2$ 需时 $t\' = \\frac{3\\pi}{4}\\text{ s}$，大于还是小于 $2\\text{ s}$？本题选哪两项？',
        expectedKeywords: ['BC'],
        successFeedback: '通关！$2.36 > 2$，到达 $B$ 时已落地，选 BC！',
        diagnostics: {
          missed_condition: '$\\pi \\approx 3.14$，所以 $3\\pi/4 \\approx 2.36 > 2$。',
          wrong_model: '$t\' > t$ 说明物品先落地。',
          tool_conversion_stuck: '对照 B、C 两项。',
          calculation_slip: '核对选项字母为 BC。',
        },
      },
    ],
    closingSummary: [
      '第一，圆周切线平抛到同心目标圆时，发射半径、射程和目标半径必构成直角三角形。',
      '第二，物体相对做圆周运动的载体“无初速释放”时，继承载体的切线速度。',
      '第三，判先后关系直接比较 $t\' = \\Delta\\theta/\\omega$ 与平抛时间 $t$。',
    ],
    variantQuestion: '若飞行高度降为 $H = 5\\text{ m}$，最大角速度 $\\omega_{\\max}$ 会变为原来的几倍？',
  },
}
