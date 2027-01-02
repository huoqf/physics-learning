import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2025_15: GaokaoProblem = {
  id: 'prob-2025-jiangsu-15',
  subject: 'physics',
  year: 2025,
  province: '江苏',
  paper: '江苏卷',
  questionNumber: 15,
  totalScore: 16,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '圆筒式磁力耦合器径向磁场切割与电流周期压轴题',
  topic: 'electromagnetic-induction',
  topicLabel: '电磁感应与压轴综合',
  knowledgeIds: ['electricity-4-4', 'electricity-4-3', 'electricity-5-1'],
  masterModelId: 'model-induction-single-rod',
  difficulty: 4,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/江苏/2025年高考物理试卷（江苏）（教师版）.pdf',
  sourcePages: 'P10–P11',
  diagramId: 'prob-2025-jiangsu-15',
  stem:
    '圆筒式磁力耦合器由内转子、外转子两部分组成。工作原理如图甲所示。内、外转子可绕中心轴 $OO\'$ 转动。外转子半径为 $r_1$，由四个相同的单匝线圈紧密围成，每个线圈的电阻均为 $R$，直边的长度均为 $L$，与轴线平行。内转子半径为 $r_2$，由四个形状相同的永磁体组成，磁体产生径向磁场，线圈处的磁感应强度大小均为 $B$。外转子始终以角速度 $\\omega_0$ 匀速转动，某时刻线圈 $abcd$ 的直边 $ab$ 与 $cd$ 处的磁场方向如图乙所示。\n\n' +
    '（1）若内转子固定，求 $ab$ 边产生感应电动势的大小 $E$；\n\n' +
    '（2）若内转子固定，求外转子转动一周，线圈 $abcd$ 产生的焦耳热 $Q$；\n\n' +
    '（3）若内转子不固定，外转子带动内转子匀速转动，此时线圈中感应电流为 $I$，求线圈 $abcd$ 中电流的周期 $T$。',
  officialAnswer:
    '（1）$BL\\omega_0 r_1$；（2）$\\frac{8\\pi B^2 L^2 \\omega_0 r_1^2}{R}$；（3）$\\frac{2\\pi BLr_1}{IR}$',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 江苏卷教师版 .pdf（P10–P11）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-ac-generation',
    presetParams: { mode: 0, B: 0.5, S: 0.04, omega: 2, N: 1 },
    presetDescription: '载入交流发电机仿真，对比均匀磁场与径向磁场中线圈切割规律',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '导体棒垂直切割径向磁场电动势',
          textbookModule: '选择性必修二 · 法拉第电磁感应定律',
          coreIdea: '由于是径向磁场，直边线速度 $v = \\omega_0 r_1$ 始终与磁感线垂直，故单边电动势恒为 $E = BLv = BL\\omega_0 r_1$。',
          knowledgeId: 'electricity-4-4',
        },
        {
          name: '双边串联叠加与相对运动切割',
          textbookModule: '选择性必修二 · 交变电流的产生',
          coreIdea: '$ab$ 与 $cd$ 相差 $90^\\circ$，恰好位于相反方向的磁极区，沿闭合回路 $abcd$ 产生的电动势同向串联叠加为 $2BL\\Delta v$。',
          knowledgeId: 'electricity-5-1',
          animId: 'anim-ac-generation',
          animParams: { mode: 0, B: 0.5, S: 0.04, omega: 2, N: 1 },
          animLabel: '打开交流发电机动画',
        },
      ],
      stitchingPoints: ['四象限交替径向磁场导致每相对转过 $\\frac{1}{4}$ 圆周（弧长 $\\frac{\\pi r_1}{2}$）电流反向一次，故电流完整周期对应相对转过半圆（$\\pi r_1$）！'],
      disguises: ['立体“圆筒式磁力耦合器”和半径 $r_2$ 是干扰外观，线圈处线速度与磁场强弱只用到 $r_1$ 和 $B$。'],
    },
    conditionTable: [
      {
        signal: '内转子固定，外转子半径 $r_1$、角速度 $\\omega_0$，径向磁感应强度大小均为 $B$',
        triggeredModel: '$E = BLv = BL\\omega_0 r_1$',
        hiddenTrap: '误把半径写成内转子半径 $r_2$，或误乘 $\\sin\\theta$',
        firstAction: '确认直边 $ab$ 运动处半径为 $r_1$ 且始终垂直切割，得 $E = BL\\omega_0 r_1$',
      },
      {
        signal: '图乙显示 $ab$ 与 $cd$ 所在处磁场一外一内相反',
        triggeredModel: '闭合回路电动势串联叠加',
        hiddenTrap: '误以为两直边电动势大小相等方向相反会相互抵消',
        firstAction: '用右手定则确认沿回路 $abcd$ 两电动势同向叠加，$E_{\\text{总}} = 2BL\\omega_0 r_1$',
      },
      {
        signal: '外转子带动内转子匀速转动，感应电流为 $I$',
        triggeredModel: '相对切割速度 $\\Delta v = \\frac{IR}{2BL}$',
        hiddenTrap: '误把电流反向一次的时间（相对转过 $90^\\circ$）直接当成整个周期 $T$',
        firstAction: '算 $T = 2t = \\frac{2\\times \\frac{1}{4}(2\\pi r_1)}{\\Delta v} = \\frac{\\pi r_1}{\\Delta v}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '（1）（2）内转子固定时的电动势与一周焦耳热',
        scorePoint: '9 分',
        motivation: '看懂径向磁场“处处垂直切割 + $ab, cd$ 所在磁场相反导致回路电动势相加”。',
        derivation:
          '（1）外转子转动时，直边 $ab$ 的线速度为 $v = \\omega_0 r_1$。因内转子产生径向磁场，$ab$ 始终垂直切割磁感线，故：\n' +
          '$$E = BLv = BL\\omega_0 r_1$$\n' +
          '（2）由图乙可知，某时刻直边 $ab$ 与 $cd$ 处于相反方向的径向磁场（一外一内），依据右手定则，两直边沿闭合回路 $abcd$ 产生的感应电动势方向相同、串联叠加，总电动势大小恒为：\n' +
          '$$E_{\\text{总}} = 2BLv = 2BL\\omega_0 r_1$$\n' +
          '回路感应电流大小恒为 $I_0 = \\frac{E_{\\text{总}}}{R} = \\frac{2BL\\omega_0 r_1}{R}$。\n' +
          '外转子转动一周的时间 $T_0 = \\frac{2\\pi}{\\omega_0}$，故线圈 $abcd$ 产生的焦耳热为：\n' +
          '$$Q = I_0^2 R T_0 = \\frac{4B^2 L^2 \\omega_0^2 r_1^2}{R}\\cdot\\frac{2\\pi}{\\omega_0} = \\frac{8\\pi B^2 L^2 \\omega_0 r_1^2}{R}$$',
      },
      {
        id: 'step-2',
        title: '（3）胜负手：相对线速度与四极磁场电流周期',
        scorePoint: '7 分',
        isDecisiveMove: true,
        motivation: '内转子转动后，切割取决于**相对线速度** $\\Delta v$；四个永磁体交替分布，相对转过 $90^\\circ$ 电流反向一次，转过 $180^\\circ$ 才是电流的一个完整周期！',
        derivation:
          '外转子带动内转子匀速转动时，线圈相对内转子磁场的线速度大小为 $\\Delta v = (\\omega_0 - \\omega_{\\text{内}})r_1$。\n' +
          '由闭合电路欧姆定律与法拉第电磁感应定律：\n' +
          '$$E\' = 2BL\\Delta v = IR \\implies \\Delta v = \\frac{IR}{2BL}$$\n' +
          '由于内转子由四个永磁体交替组成，线圈每相对转过 $\\frac{1}{4}$ 圆周（弧长 $\\frac{1}{4}\\cdot 2\\pi r_1 = \\frac{\\pi r_1}{2}$），磁场方向同时反转，电流方向改变一次。因此半个周期的时间为：\n' +
          '$$t = \\frac{\\frac{1}{4}\\times 2\\pi r_1}{\\Delta v} = \\frac{\\pi r_1}{2\\Delta v} = \\frac{\\pi BLr_1}{IR}$$\n' +
          '故线圈 $abcd$ 中交变电流的周期为：\n' +
          '$$T = 2t = \\frac{2\\pi BLr_1}{IR}$$',
      },
    ],
    hintCards: [
      { level: 1, stage: '线速度半径', prompt: '线圈 $abcd$ 固连在哪个转子上？它的直边线速度用 $r_1$ 还是 $r_2$？' },
      { level: 2, stage: '双边叠加', prompt: '图乙中 $ab$ 处磁场向外、$cd$ 处磁场向内，它们沿闭合回路产生的感应电动势是相加还是相减？' },
      { level: 3, stage: '四极周期', prompt: '四个磁极交替分布，相对转过多少度电流方向改变一次？那一个完整电流周期需要相对转过多少度？' },
    ],
    microVariant: {
      title: '微变式：若内转子改为 6 个永磁体交替分布',
      statement: '其余条件不变，若内转子由 6 个等大永磁体交替组成，第(3)问电流周期 $T$ 会变为原来的几分之几？',
      oralRequirement: '口述比例关系。',
      referenceApproach: '每相对转过 $1/6$ 圆周电流反向一次，完整周期对应 $1/3$ 圆周（原为 $1/2$ 圆周），故周期变为原来的 $\\frac{2}{3}$。',
    },
  },
  coachScript: {
    openingMessage: '2025 江苏压轴大题！圆筒外壳看似唬人，剥开就是“径向磁场恒定切割 + 四极交变周期”。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '完成(1)(2)问：固定内转子',
        prompt: '单边 $ab$ 电动势 $E$ 是多少？总电动势是 $E$ 还是 $2E$？转一周焦耳热 $Q$ 怎么表示？',
        expectedKeywords: ['BLω0r1', '2E', '8π'],
        successFeedback: '精准！$E = BL\\omega_0 r_1$，总电动势 $2E$，$Q = \\frac{8\\pi B^2 L^2 \\omega_0 r_1^2}{R}$！',
        diagnostics: {
          missed_condition: '线圈位于半径 $r_1$ 的外转子上，不是 $r_2$。',
          wrong_model: '$ab$ 和 $cd$ 所在磁场方向相反，沿回路电动势串联相加为 $2E$。',
          tool_conversion_stuck: '代入 $Q = (2E)^2 / R \\cdot (2\\pi / \\omega_0)$。',
          calculation_slip: '核对系数 $4 \\times 2\\pi = 8\\pi$。',
        },
      },
      {
        id: 'cp-2',
        title: '求电流周期 T',
        prompt: '已知 $2BL\\Delta v = IR$。四个磁极交替分布，一个完整电流周期对应线圈相对磁极转过半圈还是四分之一圈？最终 $T$ 是多少？',
        expectedKeywords: ['半圈', '2πBLr1/IR'],
        successFeedback: '满分通关！$T = \\frac{2\\pi BLr_1}{IR}$！',
        diagnostics: {
          missed_condition: '四分之一圈只改变一次方向（半个周期）。',
          wrong_model: '相对线速度 $\\Delta v = \\frac{IR}{2BL}$。',
          tool_conversion_stuck: '完整周期 $T = \\frac{\\pi r_1}{\\Delta v}$。',
          calculation_slip: '核对分子为 $2\\pi BLr_1$。',
        },
      },
    ],
    closingSummary: [
      '第一，径向磁场保证直边始终垂直切割，线速度取线圈所在外转子半径 $r_1$。',
      '第二，$ab$ 与 $cd$ 位于反向磁场中，闭合回路电动势同向串联叠加为 $2BL\\Delta v$。',
      '第三，四极交替磁场下，相对转过 $1/4$ 圈电流反向一次，完整周期对应相对转过半圈。',
    ],
    variantQuestion: '若第(3)问中内外转子几乎同步转动（$I$ 很小），电流周期 $T$ 是变长还是变短？',
  },
}
