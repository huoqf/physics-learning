import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2025_12: GaokaoProblem = {
  id: 'prob-2025-shandong-12',
  subject: 'physics',
  year: 2025,
  province: '山东',
  paper: '山东卷',
  questionNumber: 12,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '类平抛抛物线轨迹衔接磁场正弦 y-t 图像的组合场逆推',
  topic: 'magnetism-fields',
  topicLabel: '磁场与组合场',
  knowledgeIds: ['electricity-1-3', 'electricity-3-3', 'electricity-3-4'],
  masterModelId: 'model-combined-fields',
  difficulty: 4,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/山东/2025年高考物理试卷（山东）（教师版）.pdf',
  sourcePages: 'P8–P9',
  diagramId: 'prob-2025-shandong-12',
  stem:
    '如图甲所示的 $Oxy$ 平面内，$y$ 轴右侧被直线 $x = 3L$ 分为两个相邻的区域Ⅰ、Ⅱ。区域Ⅰ内充满匀强电场，区域Ⅱ内充满垂直 $Oxy$ 平面的匀强磁场，电场和磁场的大小、方向均未知。$t = 0$ 时刻，质量为 $m$，电荷量为 $+q$ 的粒子从 $O$ 点沿 $x$ 轴正向出发，在 $Oxy$ 平面内运动，在区域Ⅰ中的运动轨迹是以 $y$ 轴为对称轴的抛物线的一部分，如图甲所示。$t_0$ 时刻粒子第一次到达两区域分界面，在区域Ⅱ中运动的 $y\\text{-}t$ 图像为正弦曲线的一部分，如图乙所示。不计粒子重力。下列说法正确的是（　　）\n\n' +
    'A. 区域Ⅰ内电场强度大小 $E = \\frac{4mL}{qt_0^2}$，方向沿 $y$ 轴正方向\n' +
    'B. 粒子在区域Ⅱ内圆周运动的半径 $R = \\frac{20}{3}L$\n' +
    'C. 区域Ⅱ内磁感应强度大小 $B = \\frac{3m}{5qt_0}$，方向垂直 $Oxy$ 平面向外\n' +
    'D. 粒子在区域Ⅱ内圆周运动的圆心坐标 $\\left(\\frac{17}{3}L, 0\\right)$',
  officialAnswer: 'AD',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 山东卷教师版 .pdf（P8–P9）+ 独立物理验算确认；注：教师版 P9 解析区误粘贴了第 11 题配图，不影响本题题干与结论。',
  targetAnimation: {
    animId: 'anim-combined-fields',
    presetParams: { mode: 0, electricE: 300, magneticB1: 0.2, vParticle: 1500 },
    presetDescription: '载入复合场与组合场动画，观察类平抛进入垂直磁场后的匀速圆周轨迹与圆心定位',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '类平抛逆推匀强电场 E',
          textbookModule: '必修三 · 带电粒子在匀强电场中的运动',
          coreIdea: '轨迹以 $y$ 轴为对称轴且过 $(3L, 2L)$，故 $3L = v_0 t_0$、$2L = \\frac{1}{2}\\frac{qE}{m}t_0^2 \\implies E = \\frac{4mL}{qt_0^2}$（沿 $+y$ 方向）。',
          knowledgeId: 'electricity-1-3',
        },
        {
          name: '正弦 y-t 图像读圆周半径与圆心坐标',
          textbookModule: '选择性必修二 · 带电粒子在匀强磁场中的运动',
          coreIdea: '粒子在磁场中做匀速圆周运动，$y(t)$ 振幅即为半径 $R = \\frac{10}{3}L$，正弦中心值为 $y_c = 0$；结合入口速度角 $\\tan\\theta = \\frac{v_x}{v_y} = \\frac{3}{4}$ 得圆心横坐标 $x_c = 3L + R\\sin 37^\\circ = \\frac{17}{3}L$！',
          knowledgeId: 'electricity-3-3',
          animId: 'anim-combined-fields',
          animParams: { mode: 0, electricE: 300, magneticB1: 0.2, vParticle: 1500 },
          animLabel: '打开复合场与组合场动画',
        },
      ],
      stitchingPoints: ['本题最妙之处是用图乙的 $y\\text{-}t$ 正弦曲线直接给出圆周运动的**半径 $R = \\frac{10}{3}L$** 和**圆心纵坐标 $y_c = 0$**，不用硬猜几何图！'],
      disguises: ['C 项故意把 $R = \\frac{10}{3}L$ 翻倍成 $\\frac{20}{3}L$（或错算成 $B = \\frac{3m}{5qt_0}$，实际为 $\\frac{3m}{2qt_0}$）。'],
    },
    conditionTable: [
      {
        signal: '以 $y$ 轴为对称轴的抛物线经过 $(3L, 2L)$，耗时 $t_0$',
        triggeredModel: '类平抛运动',
        hiddenTrap: '对称轴是 $y$ 轴说明初速沿 $+x$、加速度沿 $+y$',
        firstAction: '算出 $v_0 = \\frac{3L}{t_0}$、$v_y = \\frac{4L}{t_0}$、$v = \\frac{5L}{t_0}$、$E = \\frac{4mL}{qt_0^2}$',
      },
      {
        signal: '图乙 $y\\text{-}t$ 正弦曲线峰谷为 $+\\frac{10}{3}L$ 和 $-\\frac{10}{3}L$',
        triggeredModel: '圆周运动投影 = 简谐运动',
        hiddenTrap: '正弦波峰值就是圆半径 $R$，不是直径 $2R$',
        firstAction: '读出 $R = \\frac{10}{3}L$、$y_c = 0$，再算 $B = \\frac{mv}{qR} = \\frac{3m}{2qt_0}$ 与 $x_c = 3L + R\\cdot\\frac{4}{5}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '由图甲抛物线求电场 E 与入口速度 v',
        scorePoint: '2 分',
        derivation:
          '粒子在区域Ⅰ做类平抛运动（向上偏转），正粒子受 $+y$ 方向电场力，故电场沿 $y$ 轴正方向。\n' +
          '水平：$3L = v_0 t_0 \\implies v_0 = \\frac{3L}{t_0}$。\n' +
          '竖直：$2L = \\frac{1}{2}\\frac{qE}{m}t_0^2 \\implies E = \\frac{4mL}{qt_0^2}$，故 **A 正确**。\n' +
          '到达边界 $x = 3L$ 时竖直分速度 $v_y = at_0 = \\frac{4L}{t_0}$，故合速率 $v = \\sqrt{v_0^2 + v_y^2} = \\frac{5L}{t_0}$。',
      },
      {
        id: 'step-2',
        title: '胜负手：由图乙正弦峰值直接读出 R = 10L/3 与圆心坐标',
        scorePoint: '2 分',
        isDecisiveMove: true,
        motivation: '匀速圆周运动的 $y(t)$ 投影就是一条以圆心纵坐标 $y_c$ 为中心、以半径 $R$ 为振幅的正弦曲线！看图乙一眼读出 $R = \\frac{10}{3}L$、$y_c = 0$！',
        derivation:
          '由图乙可知正弦曲线关于 $t$ 轴对称，最大/最小值分别为 $\\pm\\frac{10}{3}L$，故圆周运动半径 $R = \\frac{10}{3}L$（**B 错误**），圆心纵坐标 $y_c = 0$。\n' +
          '由 $qvB = m\\frac{v^2}{R}$ 得磁感应强度大小：\n' +
          '$$B = \\frac{mv}{qR} = \\frac{m \\cdot \\frac{5L}{t_0}}{q \\cdot \\frac{10L}{3}} = \\frac{3m}{2qt_0}$$\n' +
          '故 **C 错误**（大小不对，但方向确实为垂直 $Oxy$ 平面向外使粒子顺时针拐弯先升后降）。\n' +
          '由入口速度方向与 $y$ 轴夹角正弦 $\\sin\\theta = \\frac{v_0}{v} = \\frac{3}{5}$ 得 $\\cos\\theta = \\frac{4}{5}$，圆心横坐标为：\n' +
          '$$x_c = 3L + R\\cos\\theta = 3L + \\frac{10}{3}L \\times \\frac{4}{5} = 3L + \\frac{8}{3}L = \\frac{17}{3}L$$\n' +
          '故圆心坐标为 $\\left(\\frac{17}{3}L, 0\\right)$，**D 正确**。选 AD。',
      },
    ],
    hintCards: [
      { level: 1, stage: '类平抛', prompt: '在 $t_0$ 内水平走 $3L$、竖直走 $2L$，算出 $E$ 和入口合速度 $v$。' },
      { level: 2, stage: '读正弦振幅', prompt: '图乙 $y\\text{-}t$ 曲线的最高点是 $\\frac{10}{3}L$、最低点是 $-\\frac{10}{3}L$，那么圆周运动半径 $R$ 是多少？' },
      { level: 3, stage: '验圆心横坐标', prompt: '已知入口点 $(3L, 2L)$、圆心纵坐标 $y_c = 0$、半径 $R = \\frac{10}{3}L$，直接用勾股定理验证 $x_c - 3L$！' },
    ],
    microVariant: {
      title: '微变式：用勾股定理交叉验证 D 项',
      statement: '已知圆心纵坐标 $y_c = 0$，入口点 $(3L, 2L)$ 在圆上且半径 $R = \\frac{10}{3}L$。用两点距离公式计算 $x_c$！',
      oralRequirement: '口述计算与验算结果。',
      referenceApproach: '$\\Delta x = \\sqrt{\\left(\\frac{10}{3}L\\right)^2 - (2L)^2} = \\sqrt{\\frac{64}{9}}L = \\frac{8}{3}L$，故 $x_c = 3L + \\frac{8}{3}L = \\frac{17}{3}L$，完美印证 D 正确！',
    },
  },
  coachScript: {
    openingMessage: '图甲给类平抛、图乙给正弦投影——读懂正弦振幅就是圆周半径 $R$，这题瞬间变得超级清爽！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '求电场强度 E 与入口速度 v',
        prompt: '在 $t_0$ 内水平走 $3L$、竖直走 $2L$，求 $E$ 和入口合速度 $v$。',
        expectedKeywords: ['4mL', '5L'],
        successFeedback: '精准！$E = \\frac{4mL}{qt_0^2}$（A 对），入口速度 $v = \\frac{5L}{t_0}$。',
        diagnostics: {
          missed_condition: '$\\frac{1}{2}at_0^2 = 2L \\implies a = \\frac{4L}{t_0^2}$。',
          wrong_model: '水平匀速 $v_0 = 3L/t_0$，竖直匀加速 $v_y = 4L/t_0$。',
          tool_conversion_stuck: '勾股 3-4-5 得 $v = 5L/t_0$。',
          calculation_slip: '$E = ma/q = \\frac{4mL}{qt_0^2}$。',
        },
      },
      {
        id: 'cp-2',
        title: '由图乙求 R、B 与圆心坐标',
        prompt: '图乙正弦振幅 $R = \\frac{10}{3}L$，中心在 $y = 0$。求出 $B$ 和圆心坐标 $(x_c, 0)$，选出全部正确项。',
        expectedKeywords: ['17/3', 'AD'],
        successFeedback: '通关！$B = \\frac{3m}{2qt_0}$（C 错），圆心 $\\left(\\frac{17}{3}L, 0\\right)$（D 对），选 AD！',
        diagnostics: {
          missed_condition: '半径 $R$ 就是正弦波最大位移 $\\frac{10}{3}L$，不是直径。',
          wrong_model: '用勾股定理 $\\sqrt{(10L/3)^2 - (2L)^2} = \\frac{8}{3}L$。',
          tool_conversion_stuck: '$x_c = 3L + \\frac{8}{3}L = \\frac{17}{3}L$。',
          calculation_slip: '核对选项字母为 AD。',
        },
      },
    ],
    closingSummary: [
      '第一，匀速圆周运动的 $y\\text{-}t$ 投影就是简谐正弦曲线，振幅即半径 $R$、对称轴即圆心纵坐标 $y_c$。',
      '第二，类平抛在 $(3L, 2L)$ 出口自然凑出 3-4-5 速度三角形 $v = 5L/t_0$。',
      '第三，求完圆心横坐标务必用入口点到圆心的距离公式 $\\Delta x^2 + \\Delta y^2 = R^2$ 验算。',
    ],
    variantQuestion: '若粒子在区域Ⅱ内速度大小不变，要使它恰好无法从右侧再次飞回区域Ⅰ，这可能吗？',
  },
}
