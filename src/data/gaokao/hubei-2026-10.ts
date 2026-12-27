import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2026_10: GaokaoProblem = {
  id: 'prob-2026-hubei-10',
  subject: 'physics',
  year: 2026,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 10,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '四分之一圆弧山沟斜抛投放最小着地速率极值',
  topic: 'kinematics-dynamics',
  topicLabel: '力学与运动',
  knowledgeIds: ['mechanics-5-1', 'mechanics-5-3', 'mechanics-7-5'],
  masterModelId: 'model-projectile-motion',
  difficulty: 5,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/2026/2026年高考湖北卷物理高考真题（网络 收集版）（原卷版）.docx',
  sourcePages: 'P4–P5',
  diagramId: 'prob-2026-hubei-10',
  stem:
    '某山沟竖直截面图如图所示，山沟的一侧竖直，另一侧是以 $O$ 点为圆心、$R$ 为半径的 $\\frac{1}{4}$ 圆弧，圆弧最高点与 $O$ 点等高。救援队从 $O$ 点以大小为 $v_0 = \\frac{\\sqrt{2gR}}{2}$ 的初速度向该山沟投掷救援物资，其中 $g$ 是重力加速度大小。物资可视为质点，不计空气阻力。为避免损坏救援物资，要求物资落到圆弧上的速率最小，则物资（　　）\n\n' +
    'A. 在空中运动的时间为 $\\sqrt{\\frac{2R}{g}}$\n' +
    'B. 与水平方向成 $45^\\circ$ 角斜上抛\n' +
    'C. 抛出点与落点的高度差为 $\\frac{\\sqrt{2}R}{2}$\n' +
    'D. 落到圆弧上的最小速率为 $\\frac{\\sqrt{6gR}}{2}$',
  officialAnswer: 'AD',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 湖北原卷版 .docx（P4–P5）+ 公开原卷交叉核对 + 独立物理验算确认（注：网络收集解析版详解首行误印“ACD”，其下文推导与答案均为 AD，已以独立验算为准）。',
  targetAnimation: {
    animId: 'anim-oblique-throw',
    presetParams: { v0: 10, angle: 30, airResistance: 0, showPrevTrajectory: 1 },
    presetDescription:
      '载入斜抛运动仿真（以本题最优抛射角 30° 对比 45°，直观体会斜抛不是总以 45° 最优）',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '斜抛运动正交分解',
          textbookModule: '必修二 · 抛体运动',
          coreIdea:
            '设初速度与水平方向夹角为 $\\theta$、下落高度为 $h$、水平位移为 $x$，则 $x = v_0t\\cos\\theta$、$h = \\frac{1}{2}gt^2 - v_0t\\sin\\theta$。',
          knowledgeId: 'mechanics-5-3',
          animId: 'anim-oblique-throw',
          animParams: { v0: 10, angle: 30, airResistance: 0, showPrevTrajectory: 1 },
          animLabel: '打开斜抛运动动画',
        },
        {
          name: '机械能守恒定律',
          textbookModule: '必修二 · 机械能守恒定律',
          coreIdea:
            '物资落地速率 $v = \\sqrt{v_0^2 + 2gh}$，因此“着地速率最小”严格等价于“下落高度 $h$ 最小（落点在圆弧上越高越好）”。',
          knowledgeId: 'mechanics-7-5',
        },
      ],
      stitchingPoints: [
        '圆弧几何方程 $x^2 + h^2 = R^2$ 与斜抛方程组联立后，利用 $\\cos^2\\theta + \\sin^2\\theta = 1$ 消去抛射角 $\\theta$，得到只含单一变量 $t$ 的高度函数 $h(t)$。',
      ],
      disguises: [
        '用“速率最小”包装成运动学求导极值题，实际上先用机械能守恒转成“高度差 $h$ 最小”，再用基本不等式一行秒解！',
        '选项 B 特意放了 $45^\\circ$，专门诱导学生套用平地最大射程的思维定势。',
      ],
    },
    conditionTable: [
      {
        signal: '不计空气阻力，要求物资落到圆弧上的速率最小',
        triggeredModel: '机械能守恒转化目标',
        hiddenTrap: '不要直接去表示末速度的水平与竖直分量再求平方和！',
        firstAction: '写 $v = \\sqrt{v_0^2 + 2gh}$，将问题转化为求最小下落高度 $h_{\\min}$',
      },
      {
        signal: '从圆心 $O$ 抛出，落点在半径为 $R$ 的四分之一圆弧上',
        triggeredModel: '圆方程 $x^2 + h^2 = R^2$ 消去抛射角 $\\theta$',
        hiddenTrap: '初速度大小 $v_0$ 固定而抛射角 $\\theta$ 可变，必须先消 $\\theta$ 留下 $t$',
        firstAction: '把 $x = v_0t\\cos\\theta$ 和 $\\frac{1}{2}gt^2 - h = v_0t\\sin\\theta$ 各自平方后相加',
      },
      {
        signal: '$h = \\frac{R^2}{gt^2} + \\frac{1}{4}gt^2 - \\frac{R}{2}$',
        triggeredModel: '基本不等式求最小值（一正二定三相等）',
        hiddenTrap: '求出 $t$ 后一定要回代验算 $\\sin\\theta$ 是否落在 $[-1, 1]$ 内且 $h > 0$',
        firstAction: '令 $\\frac{R^2}{gt^2} = \\frac{1}{4}gt^2$ 解出最优飞行时间 $t$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '目标转化：速率最小 ⇔ 下落高度 h 最小',
        scorePoint: '关键思路',
        derivation:
          '物资运动过程中只有重力做功，机械能守恒：\n' +
          '$$\\frac{1}{2}mv^2 = \\frac{1}{2}mv_0^2 + mgh \\implies v = \\sqrt{v_0^2 + 2gh}$$\n' +
          '由于 $v_0 = \\frac{\\sqrt{2gR}}{2}$ 为定值（$v_0^2 = \\frac{1}{2}gR$），故落到圆弧上速率最小等价于抛出点与落点的高度差 $h$ 最小。',
      },
      {
        id: 'step-2',
        title: '胜负手：平方相加消去抛射角 θ，基本不等式锁定 h_min',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '如果一直死盯着抛射角 $\\theta$，会得到一个又长又丑的三角方程；但题目只约束了“落点到圆心距离等于 $R$”，而斜抛两式右边正好是 $v_0t\\cos\\theta$ 与 $v_0t\\sin\\theta$。两式平方相加，讨厌的 $\\theta$ 瞬间消失，只剩下极其干净的时间 $t$！',
        derivation:
          '设抛射角为 $\\theta$（向上为正），落地时刻为 $t$，水平位移 $x$、竖直下落高度 $h$ 满足：\n' +
          '$$x = v_0t\\cos\\theta, \\qquad \\frac{1}{2}gt^2 - h = v_0t\\sin\\theta$$\n' +
          '两式平方相加，并代入圆弧方程 $x^2 + h^2 = R^2$ 与 $v_0^2 = \\frac{1}{2}gR$：\n' +
          '$$R^2 - hgt^2 + \\frac{1}{4}g^2t^4 = \\frac{1}{2}gRt^2$$\n' +
          '整理出 $h$ 关于 $t$ 的函数：\n' +
          '$$h = \\frac{R^2}{gt^2} + \\frac{1}{4}gt^2 - \\frac{R}{2}$$\n' +
          '由基本不等式：\n' +
          '$$h \\ge 2\\sqrt{\\frac{R^2}{gt^2}\\cdot\\frac{1}{4}gt^2} - \\frac{R}{2} = R - \\frac{R}{2} = \\frac{R}{2}$$\n' +
          '当且仅当 $\\frac{R^2}{gt^2} = \\frac{1}{4}gt^2$，即 $t = \\sqrt{\\frac{2R}{g}}$ 时取等号（A 正确，C 错误）。\n' +
          '此时最小着地速率为：\n' +
          '$$v_{\\min} = \\sqrt{\\frac{1}{2}gR + 2g\\cdot\\frac{R}{2}} = \\sqrt{\\frac{3}{2}gR} = \\frac{\\sqrt{6gR}}{2}$$（D 正确）\n' +
          '回代求抛射角：$\\frac{1}{2}gt^2 - h = R - \\frac{R}{2} = \\frac{R}{2}$，而 $v_0t = \\frac{\\sqrt{2gR}}{2}\\sqrt{\\frac{2R}{g}} = R$，故 $\\sin\\theta = \\frac{1}{2} \\implies \\theta = 30^\\circ$（B 错误）。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '只有重力做功时，落点速率最小等价于圆弧上的落点越高还是越低？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '写出 $x = v_0t\\cos\\theta$ 和 $\\frac{1}{2}gt^2 - h = v_0t\\sin\\theta$，两式平方相加并利用 $x^2+h^2=R^2$ 会消掉哪个量？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '得到 $h = \\frac{R^2}{gt^2} + \\frac{1}{4}gt^2 - \\frac{R}{2}$ 后，用基本不等式求出 $t$，别忘了把 $\\sin\\theta$ 算出来检验是不是 $45^\\circ$！',
      },
    ],
    microVariant: {
      title: '微变式：若改为水平抛出（$\\theta = 0^\\circ$）',
      statement:
        '若救援队在 $O$ 点改为水平抛出（$\\theta = 0^\\circ$），初速度大小仍可调节，问能否用同一最小速度条件落到圆弧上？若初速固定为 $v_0 = \\frac{\\sqrt{2gR}}{2}$，落地速率会比 $\\frac{\\sqrt{6gR}}{2}$ 大还是小？',
      oralRequirement: '只需口述用斜抛最优角 $30^\\circ$ 还是平抛 $0^\\circ$ 落点更高。',
      referenceApproach:
        '由于在 $v_0 = \\frac{\\sqrt{2gR}}{2}$ 下使 $h$ 取得唯一最小值的角度是 $\\theta = 30^\\circ$，平抛（$0^\\circ$）必然落得更低、$h > \\frac{R}{2}$，故落地速率严格大于 $\\frac{\\sqrt{6gR}}{2}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道压轴多选题（2026 湖北第 10 题）看着像求导地狱，其实藏着一把钥匙。你先告诉我：在只有重力做功时，“落到圆弧上的速率最小”等价于什么物理量最小？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '机械能守恒转化目标',
        prompt: '不计空气阻力，初速 $v_0$ 固定。落到圆弧上速率最小，等价于下落高度差 $h$ 最大还是最小？',
        expectedKeywords: ['最小', 'h'],
        successFeedback: '直击要害！$v = \\sqrt{v_0^2 + 2gh}$，只要下落高度 $h$ 最小，落地速率就最小！',
        diagnostics: {
          missed_condition: '注意题干“不计空气阻力”，全程机械能守恒。',
          wrong_model: '用动能定理或机械能守恒 $\\frac{1}{2}mv^2 = \\frac{1}{2}mv_0^2 + mgh$，别急着算分速度。',
          tool_conversion_stuck: '动能增加量等于重力势能减少量 $mgh$，所以 $h$ 越小，$v$ 越小。',
          calculation_slip: '这里只要定性判断：$h$ 最小。',
        },
      },
      {
        id: 'cp-2',
        title: '消去抛射角并用基本不等式',
        prompt: '把 $x=v_0t\\cos\\theta$ 和 $\\frac{1}{2}gt^2-h=v_0t\\sin\\theta$ 平方相加，得到 $h=\\frac{R^2}{gt^2}+\\frac{1}{4}gt^2-\\frac{R}{2}$。最小高度 $h_{\\min}$ 和时间 $t$ 各是多少？',
        expectedKeywords: ['R/2', '2R/g', '0.5'],
        successFeedback: '太棒了！$t = \\sqrt{\\frac{2R}{g}}$，$h_{\\min} = \\frac{R}{2}$，再代入得 $v_{\\min}=\\frac{\\sqrt{6gR}}{2}$，答案锁定 AD！',
        diagnostics: {
          missed_condition: '别忘了用基本不等式取等条件：前两项相等 $\\frac{R^2}{gt^2} = \\frac{1}{4}gt^2$。',
          wrong_model: '不要默认最优角是 $45^\\circ$，本题是抛向四分之一圆弧，边界不是水平地面！',
          tool_conversion_stuck: '前两项乘积是 $\\frac{R^2}{4}$，开根号再乘 2 得到 $R$，再减去后面的 $\\frac{R}{2}$。',
          calculation_slip: '注意 $t^4 = \\frac{4R^2}{g^2}$，开四次方根得 $t = \\sqrt{\\frac{2R}{g}}$。',
        },
      },
    ],
    closingSummary: [
      '第一，涉及“无阻力 + 最小末速率”时，先用机械能守恒把它翻译成“最低下落高度 $h_{\\min}$”。',
      '第二，斜抛碰上圆弧边界时，利用 $x^2 + h^2 = R^2$ 平方相加消去抛射角 $\\theta$ 是最省力的接口。',
      '第三，求极值后别忘了回代算 $\\sin\\theta$，打破“斜抛必选 $45^\\circ$”的思维定势。',
    ],
    variantQuestion:
      '如果保持初速度大小不变，改用水平抛出（$0^\\circ$），口述落到圆弧时的速率会比 $\\frac{\\sqrt{6gR}}{2}$ 大还是小？',
  },
}
