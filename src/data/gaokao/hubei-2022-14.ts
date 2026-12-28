import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2022_14: GaokaoProblem = {
  id: 'prob-2022-hubei-14',
  subject: 'physics',
  year: 2022,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 14,
  totalScore: 9,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '海豚训练：平抛入水速度偏角与水面折射综合',
  topic: 'thermodynamics-optics',
  topicLabel: '热学与光学',
  knowledgeIds: ['mechanics-5-2', 'optics-1-2'],
  masterModelId: 'model-optics-refraction',
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2022年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P17–P18',
  diagramId: 'prob-2022-hubei-14',
  stem:
    '如图所示，水族馆训练员在训练海豚时，将一发光小球高举在水面上方的 $A$ 位置，海豚的眼睛在 $B$ 位置，$A$ 位置和 $B$ 位置的水平距离为 $d$，$A$ 位置离水面的高度为 $\\frac{2}{3}d$。训练员将小球向左水平抛出，入水点在 $B$ 位置的正上方，入水前瞬间速度方向与水面夹角为 $\\theta$。小球在 $A$ 位置发出的一束光线经水面折射后到达 $B$ 位置，折射光线与水平方向的夹角也为 $\\theta$。已知水的折射率 $n = \\frac{4}{3}$，求：\n' +
    '（1）$\\tan\\theta$ 的值；\n' +
    '（2）$B$ 位置到水面的距离 $H$。',
  officialAnswer:
    '（1）$\\tan\\theta = \\frac{4}{3}$；\n' +
    '（2）$H = \\frac{4d}{27}$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2022 湖北卷解析卷 .docx（P17–P18）+ 公开原卷交叉核对 + 独立平抛与几何光学精确三角比验算确认。',
  targetAnimation: {
    animId: 'anim-refraction',
    presetParams: { theta1: 53, n: 1.33, advancedMode: 0, glassThickness: 20 },
    presetDescription:
      '载入光的折射定律仿真（n=1.33 近似水的折射率 4/3，入射角取 53° 近似演示空气入水折射，对应折射角约 37°）',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '平抛运动偏角关系',
          textbookModule: '必修二 · 抛体运动',
          coreIdea:
            '平抛水平位移 $d = v_0 t$、竖直位移 $\\frac{2}{3}d = \\frac{1}{2}gt^2$，入水速度与水平夹角正切值 $\\tan\\theta = \\frac{gt}{v_0}$ 恰好等于位移偏角正切值的 $2$ 倍。',
          knowledgeId: 'mechanics-5-2',
          animId: 'anim-projectile',
          animParams: {
            v0x: 10,
            g: 9.8,
            t: 0,
            modelMode: 0,
            inclineAngle: 30,
            airResistance: 0,
            showProjections: 1,
            showTangentMidpoint: 1,
          },
          animLabel: '打开平抛运动动画',
        },
        {
          name: '光的折射定律（精确三角比）',
          textbookModule: '选择性必修一 · 光的折射',
          coreIdea:
            '入射角 $\\alpha$ 与折射角 $r = 90^\\circ - \\theta$ 均以竖直法线为基准，满足 $n = \\frac{\\sin\\alpha}{\\sin r}$；由 $\\tan\\theta = \\frac{4}{3}$ 可直接给出精确三角值，无需近似角。',
          knowledgeId: 'optics-1-2',
          animId: 'anim-refraction',
          animParams: { theta1: 53, n: 1.33, advancedMode: 0, glassThickness: 20 },
          animLabel: '打开光的折射定律动画',
        },
      ],
      stitchingPoints: [
        '用同一个角 $\\theta$ 把前半段平抛运动（速度与水平夹角）和后半段光的折射（折射光线与水平夹角）直接焊接在一起。',
        '用总水平距离 $d = x_{\\text{空气}} + x_{\\text{水中}} = \\frac{2}{3}d\\tan\\alpha + H\\tan r$ 锁定 $B$ 的深度 $H$。',
      ],
      disguises: [
        '故意把“折射光线与**水平**方向的夹角”设为 $\\theta$，而非与法线的夹角，诱导学生把 $\\sin\\theta = \\frac{4}{5}$ 直接代入折射定律。',
      ],
    },
    conditionTable: [
      {
        signal: '水平距离 $d$、离水高 $\\frac{2}{3}d$，入水速度与水面夹角 $\\theta$',
        triggeredModel: '平抛偏角两倍关系',
        hiddenTrap: '位移偏角的正切是 $\\frac{2}{3}$，速度偏角正切是它的 2 倍，即 $\\frac{4}{3}$',
        firstAction: '列 $d = v_0 t$、$\\frac{2}{3}d = \\frac{1}{2}gt^2$ 和 $\\tan\\theta = \\frac{gt}{v_0}$',
      },
      {
        signal: '折射光线与水平方向的夹角也为 $\\theta$',
        triggeredModel: '法线互余转化 + 折射定律',
        hiddenTrap: '折射角 $r$ 是折射光线与**竖直法线**的夹角，故 $r = 90^\\circ - \\theta$，满足 $\\sin r = \\cos\\theta = \\frac{3}{5}$',
        firstAction: '画竖直法线标出 $\\alpha$ 和 $r = 90^\\circ - \\theta$，写 $n = \\frac{\\sin\\alpha}{\\sin r}$',
      },
      {
        signal: '$A$ 与 $B$ 水平总距离为 $d$，水的折射率 $n = \\frac{4}{3}$',
        triggeredModel: '双直角三角形水平投影求和',
        hiddenTrap: '入射点在水面中间而非 $B$ 正上方！两段水平投影分别是 $\\frac{2}{3}d\\tan\\alpha$ 和 $H\\tan r$',
        firstAction: '写 $\\frac{2}{3}d\\tan\\alpha + H\\tan r = d$ 并代入精确分数解 $H$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：平抛规律求入水速度偏角正切',
        scorePoint: '4 分',
        derivation:
          '小球从 $A$ 点水平向左抛出，在水平方向和竖直方向分别有：\n' +
          '$$d = v_0 t, \\quad \\frac{2}{3}d = \\frac{1}{2}gt^2$$\n' +
          '入水前瞬间竖直分速度为 $v_y = gt$，则速度方向与水面（水平方向）夹角 $\\theta$ 满足：\n' +
          '$$\\tan\\theta = \\frac{gt}{v_0} = \\frac{2\\cdot\\frac{2}{3}d}{d} = \\frac{4}{3}$$',
      },
      {
        id: 'step-2',
        title: '第（2）问胜负手：守住法线互余关系并用精确三角比计算深度 H',
        scorePoint: '5 分',
        isDecisiveMove: true,
        motivation:
          '题干给出折射光线与水平方向的夹角 $\\theta$，立刻把它换成与竖直法线的夹角 $r = 90^\\circ - \\theta$；用 $\\tan\\theta = \\frac{4}{3}$ 写出精确勾股三角比（3-4-5），完全不需要查 $53^\\circ$ 或 $37^\\circ$ 近似角。',
        derivation:
          '由 $\\tan\\theta = \\frac{4}{3}$ 得精确三角比 $\\sin\\theta = \\frac{4}{5}$、$\\cos\\theta = \\frac{3}{5}$。\n' +
          '折射光线与水面夹角为 $\\theta$，故其与竖直法线的夹角（折射角 $r$）满足 $r = 90^\\circ - \\theta$，从而：\n' +
          '$$\\sin r = \\cos\\theta = \\frac{3}{5}, \\quad \\tan r = \\cot\\theta = \\frac{3}{4}$$\n' +
          '设光线在水面处的入射角为 $\\alpha$，由光的折射定律 $n = \\frac{\\sin\\alpha}{\\sin r}$：\n' +
          '$$\\sin\\alpha = \\frac{4}{3} \\times \\frac{3}{5} = \\frac{4}{5} \\implies \\tan\\alpha = \\frac{4}{3}$$\n' +
          '（可见恰好满足 $\\alpha = \\theta$，空气中光线与水中折射光线关于法线互余。）\n' +
          '由入射点两侧直角三角形的水平边之和等于 $d$：\n' +
          '$$\\frac{2}{3}d\\tan\\alpha + H\\tan r = d \\implies \\frac{8}{9}d + \\frac{3}{4}H = d \\implies \\frac{3}{4}H = \\frac{1}{9}d \\implies H = \\frac{4d}{27}$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '平抛偏角',
        prompt: '平抛运动中速度偏角 $\\theta$ 的正切值等于位移偏角正切值的几倍？由此先求出 $\\tan\\theta$。',
      },
      {
        level: 2,
        stage: '法线转换',
        prompt: '画出水面入射点处的竖直法线：折射光线与水平夹角是 $\\theta$，那它与法线的夹角（折射角 $r$）是多少？$\\sin r$ 等于多少？',
      },
      {
        level: 3,
        stage: '几何投影',
        prompt: '用 $n = \\frac{\\sin\\alpha}{\\sin r}$ 求出 $\\sin\\alpha$ 和 $\\tan\\alpha$，再把空气段和水下段的水平距离加起来等于总水平距离 $d$。',
      },
    ],
    microVariant: {
      title: '若将 A 离水面的高度改为 d/2',
      statement:
        '其他条件不变，将 $A$ 点离水面的高度从 $\\frac{2}{3}d$ 改为 $\\frac{1}{2}d$，仍要求入水点在 $B$ 正上方且折射光线与水平夹角等于入水偏角 $\\theta\'$。',
      oralRequirement:
        '请口述：此时 $\\tan\\theta\'$ 是多少？这束光线折射前在空气中的入射角 $\\alpha\'$ 满足什么关系？',
      referenceApproach:
        '位移偏角正切为 $\\frac{1}{2}$，故 $\\tan\\theta\' = 1$（即 $\\theta\' = 45^\\circ$）；折射角 $r\' = 90^\\circ - 45^\\circ = 45^\\circ$，由 $\\sin\\alpha\' = \\frac{4}{3}\\sin 45^\\circ = \\frac{2\\sqrt{2}}{3} < 1$ 可正常折射进入水中到达 $B$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道 2022 湖北第 14 题把平抛运动和光的折射巧妙用同一个角 $\\theta$ 连起来，我们按“先平抛、再法线、最后投影”三步走完。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '平抛求 tanθ',
        prompt: '小球从 $A$ 左抛到 $B$ 正上方水面，水平位移 $d$、竖直下落 $\\frac{2}{3}d$，速度与水面夹角 $\\theta$ 的正切 $\\tan\\theta$ 等于多少？',
        expectedKeywords: ['4/3', '三分之四'],
        successFeedback: '稳！$\\tan\\theta = \\frac{4}{3}$，直接利用了平抛速度偏角正切是位移偏角正切的两倍。',
        diagnostics: {
          missed_condition: '水平位移是 $d$，竖直高度是 $\\frac{2}{3}d$。',
          wrong_model: '$\\tan\\theta = \\frac{v_y}{v_0} = \\frac{gt}{v_0}$，不要误写成位移之比 $\\frac{2}{3}$。',
          tool_conversion_stuck: '由 $\\frac{2}{3}d = \\frac{1}{2}gt^2$ 和 $d = v_0 t$ 消去 $t$。',
          calculation_slip: '核对倍数：$2 \\times \\frac{2}{3} = \\frac{4}{3}$。',
        },
      },
      {
        id: 'cp-2',
        title: '折射定律求入射角正弦',
        prompt: '折射光线与水平夹角是 $\\theta$，那折射角 $r$（与法线夹角）的正弦 $\\sin r$ 是多少？结合 $n = \\frac{4}{3}$ 求 $\\sin\\alpha$。',
        expectedKeywords: ['3/5', '4/5'],
        successFeedback: '太精准了！$\\sin r = \\frac{3}{5}$、$\\sin\\alpha = \\frac{4}{3}\\times\\frac{3}{5} = \\frac{4}{5}$，恰好 $\\tan\\alpha = \\frac{4}{3}$。',
        diagnostics: {
          missed_condition: '题干说的是折射光线与**水平方向**的夹角为 $\\theta$。',
          wrong_model: '折射定律里用的是光线与**竖直法线**的夹角，故 $r = 90^\\circ - \\theta$。',
          tool_conversion_stuck: '由 $\\tan\\theta = \\frac{4}{3}$ 构造 3-4-5 直角三角形得 $\\sin r = \\cos\\theta = \\frac{3}{5}$。',
          calculation_slip: '$\\sin\\alpha = n\\sin r = \\frac{4}{3}\\times\\frac{3}{5} = \\frac{4}{5}$。',
        },
      },
      {
        id: 'cp-3',
        title: '水平距离方程求深度 H',
        prompt: '空气中光线和水下折射光线的水平投影之和等于 $d$，列出方程并解出 $B$ 点深度 $H$。',
        expectedKeywords: ['4d/27', '4/27'],
        successFeedback: '满分通关！$\\frac{8}{9}d + \\frac{3}{4}H = d \\implies H = \\frac{4d}{27}$，全程精确分数计算零误差！',
        diagnostics: {
          missed_condition: '入射点在水面中间，空气段高度是 $\\frac{2}{3}d$、水下段深度是 $H$。',
          wrong_model: '要用各自与竖直法线夹角的正切来求水平边长：$\\frac{2}{3}d\\tan\\alpha + H\\tan r = d$。',
          tool_conversion_stuck: '代入 $\\tan\\alpha = \\frac{4}{3}$ 和 $\\tan r = \\frac{3}{4}$。',
          calculation_slip: '$d - \\frac{8}{9}d = \\frac{1}{9}d$，再除以 $\\frac{3}{4}$ 得 $\\frac{4}{27}d$。',
        },
      },
    ],
    closingSummary: [
      '平抛题看到“已知水平位移和下落高度求速度偏角”，第一反应是“速度偏角正切 = 2 × 位移偏角正切”。',
      '光学题每拿到一个角，立刻确认它是与界面夹角还是与法线夹角——互余错位是最高频失分点。',
      '遇到 $\\tan\\theta = \\frac{4}{3}$ 这类毕达哥拉斯比值，直接用 3-4-5 精确分数运算，无需引入 $53^\\circ/37^\\circ$ 近似。',
    ],
    variantQuestion:
      '如果将水槽里液体换成折射率更大的液体（$n > \\frac{4}{3}$），在小球平抛与 $A$ 点位置不变、海豚仍需看到折射角满足 $r = 90^\\circ - \\theta$ 的光线时，海豚需要游得更深还是更浅？请口述判断依据。',
  },
}
