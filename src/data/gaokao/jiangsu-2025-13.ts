import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2025_13: GaokaoProblem = {
  id: 'prob-2025-jiangsu-13',
  subject: 'physics',
  year: 2025,
  province: '江苏',
  paper: '江苏卷',
  questionNumber: 13,
  totalScore: 8,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '竖直匀强电场中对称斜抛双粒子的最高点时间与间距',
  topic: 'electrostatics-circuits',
  topicLabel: '电场与电路',
  knowledgeIds: ['electricity-1-3', 'mechanics-5-3'],
  masterModelId: 'model-alternating-field',
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/江苏/2025年高考物理试卷（江苏）（教师版）.pdf',
  sourcePages: 'P9–P10',
  diagramId: 'prob-2025-jiangsu-13',
  stem:
    '如图所示，在电场强度为 $E$、方向竖直向下的匀强电场中，两个相同的带正电粒子 $a$、$b$ 同时从 $O$ 点以初速度 $v_0$ 射出，速度方向与水平方向夹角均为 $\\theta$。已知粒子的质量为 $m$、电荷量为 $q$，不计重力及粒子间相互作用。求：\n\n' +
    '（1）$a$ 运动到最高点的时间 $t$；\n\n' +
    '（2）$a$ 到达最高点时，$a$、$b$ 间的距离 $H$。',
  officialAnswer: '（1）$\\frac{mv_0\\sin\\theta}{qE}$；（2）$\\frac{2mv_0^2\\sin^2\\theta}{qE}$',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 江苏卷教师版 .pdf（P9–P10）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-charge-in-efield',
    presetParams: { U: 150, v0: 15, q: 2, isAC: 0 },
    presetDescription: '载入带电粒子在匀强电场中的偏转仿真',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '匀强电场中的类斜抛运动分解',
          textbookModule: '必修第三册 · 带电粒子在电场中的运动',
          coreIdea: '水平方向均不受力，匀速直线运动且速度同为 $v_0\\cos\\theta$，两粒子始终位于同一竖直线上；竖直方向均受向下电场力，加速度同为 $a = \\frac{qE}{m}$。',
          knowledgeId: 'electricity-1-3',
          animId: 'anim-charge-in-efield',
          animParams: { U: 150, v0: 15, q: 2, isAC: 0 },
          animLabel: '打开电场偏转动画',
        },
      ],
      stitchingPoints: ['两粒子水平分速度完全相等且竖直加速度完全相等，故相对运动是竖直方向的匀速直线运动（相对速度 $2v_0\\sin\\theta$）。'],
      disguises: ['画出两条对称弧线轨迹，如果直接算两段竖直位移相加也可做，但用相对运动一步出结果更不易算错。'],
    },
    conditionTable: [
      {
        signal: '两个相同带正电粒子同时从 $O$ 点以速度 $v_0$、仰角/俯角 $\\theta$ 射出',
        triggeredModel: '正交分解 + 等效参考系',
        hiddenTrap: '误以为两粒子在水平方向会分开',
        firstAction: '确认 $v_{ax} = v_{bx} = v_0\\cos\\theta$，故始终同一竖直线',
      },
      {
        signal: '不计重力，匀强电场 $E$ 竖直向下',
        triggeredModel: '竖直加速度 $a = \\frac{qE}{m}$',
        hiddenTrap: '误多写一个重力 $mg$',
        firstAction: '对 $a$ 写 $t = \\frac{v_0\\sin\\theta}{a}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '（1）正交分解求 $a$ 到达最高点的时间 $t$',
        scorePoint: '4 分',
        motivation: '到达最高点即竖直分速度减为零。',
        derivation:
          '不计重力及粒子间相互作用，两粒子竖直方向均受向下的电场力 $qE$，加速度大小均为：\n' +
          '$$a = \\frac{qE}{m}$$\n' +
          '粒子 $a$ 竖直初速度为 $v_0\\sin\\theta$（向上），到达最高点时竖直速度为零，有 $v_0\\sin\\theta = at$，解得：\n' +
          '$$t = \\frac{v_0\\sin\\theta}{a} = \\frac{mv_0\\sin\\theta}{qE}$$',
      },
      {
        id: 'step-2',
        title: '（2）胜负手：位移叠加或相对运动求间距 $H$',
        scorePoint: '4 分',
        isDecisiveMove: true,
        motivation: '两粒子水平速度相同，始终在同一竖直线上；求 $H$ 只需把 $a$ 向上位移与 $b$ 向下位移相加（或直接用相对速度 $2v_0\\sin\\theta$ 乘 $t$）。',
        derivation:
          '两粒子水平方向均以 $v_0\\cos\\theta$ 做匀速直线运动，故任意时刻在同一竖直线上。\n' +
          '时间 $t$ 内，粒子 $a$ 竖直向上位移 $x_1 = \\frac{(v_0\\sin\\theta)^2}{2a} = \\frac{mv_0^2\\sin^2\\theta}{2qE}$；\n' +
          '粒子 $b$ 竖直向下位移 $x_2 = v_0 t\\sin\\theta + \\frac{1}{2}at^2 = \\frac{mv_0^2\\sin^2\\theta}{qE} + \\frac{mv_0^2\\sin^2\\theta}{2qE} = \\frac{3mv_0^2\\sin^2\\theta}{2qE}$。\n' +
          '因此 $a$、$b$ 间距离为：\n' +
          '$$H = x_1 + x_2 = \\frac{2mv_0^2\\sin^2\\theta}{qE}$$\n' +
          '（注：亦可直接以 $a$ 为参考系，两粒子相对加速度为零，$b$ 相对 $a$ 始终以 $2v_0\\sin\\theta$ 向下匀速运动，故 $H = 2v_0\\sin\\theta\\cdot t = \\frac{2mv_0^2\\sin^2\\theta}{qE}$。）',
      },
    ],
    hintCards: [
      { level: 1, stage: '水平方向', prompt: '比较 $a$ 和 $b$ 的水平初速度与水平加速度，它们任意时刻是否在同一个竖直线上？' },
      { level: 2, stage: '求时间 t', prompt: '竖直加速度 $a = \\frac{qE}{m}$，$a$ 向上减速到竖直速度为零需要多少时间？' },
      { level: 3, stage: '求间距 H', prompt: '以 $a$ 为参考系，$b$ 相对 $a$ 做什么运动？相对速度是多少？' },
    ],
    microVariant: {
      title: '微变式：若改为不计重力的水平抛与竖直上抛组合',
      statement: '若 $a$ 改为以 $v_0$ 竖直向上抛出，$b$ 以 $v_0$ 竖直向下抛出，其余不变，经时间 $t = \\frac{mv_0}{qE}$ 后两者间距是多少？',
      oralRequirement: '口述结果。',
      referenceApproach: '相对速度恒为 $2v_0$，故间距 $H = 2v_0 t = \\frac{2mv_0^2}{qE}$。',
    },
  },
  coachScript: {
    openingMessage: '匀强电场中的类斜抛双粒子！记住“同加速度参考系下相对做匀速运动”这个神技。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '求时间 t 与间距 H',
        prompt: '先算出 $a$ 到最高点的时间 $t$；再以 $a$ 为参考系，算 $b$ 相对 $a$ 的距离 $H$。',
        expectedKeywords: ['mv0sinθ/qE', '2mv0'],
        successFeedback: '满分通关！$t = \\frac{mv_0\\sin\\theta}{qE}$，$H = \\frac{2mv_0^2\\sin^2\\theta}{qE}$！',
        diagnostics: {
          missed_condition: '不计重力，加速度仅为 $a = qE/m$。',
          wrong_model: '水平方向速度相等，竖直方向相对加速度为零。',
          tool_conversion_stuck: '相对速度为 $2v_0\\sin\\theta$，乘以 $t$ 即得 $H$。',
          calculation_slip: '核对分子系数为 $2$，不是 $1$ 或 $4$。',
        },
      },
    ],
    closingSummary: [
      '第一，不计重力时电场中类斜抛竖直加速度为 $a = qE/m$。',
      '第二，两粒子水平分速度相等，始终在同一竖直线上。',
      '第三，利用相对运动可得 $H = 2v_0\\sin\\theta\\cdot t = \\frac{2mv_0^2\\sin^2\\theta}{qE}$。',
    ],
    variantQuestion: '若把电场方向改为竖直向上，第(2)问的间距 $H$ 会改变吗？',
  },
}
