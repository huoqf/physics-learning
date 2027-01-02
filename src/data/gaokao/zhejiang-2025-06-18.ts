import type { GaokaoProblem } from '@/types/gaokao'

export const zhejiang2025_06_18: GaokaoProblem = {
  id: 'prob-2025-zhejiang-06-18',
  subject: 'physics',
  year: 2025,
  province: '浙江',
  paper: '浙江卷（6月）',
  questionNumber: 18,
  totalScore: 13,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '回旋加速器与圆形磁场质子能谱测激发态 28Al 核衰变',
  topic: 'magnetism-fields',
  topicLabel: '磁场与组合场',
  knowledgeIds: ['nuclear-1-4', 'electricity-3-3', 'electricity-3-3-geom'],
  masterModelId: 'model-cyclotron-magnetic',
  difficulty: 4,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/浙江/2025年高考物理试卷（浙江）（6月）（教师版）.pdf',
  sourcePages: 'P15–P17',
  diagramId: 'prob-2025-zhejiang-06-18',
  stem:
    '利用磁偏转系统可以测量不同核反应中释放的高能粒子能量，从而研究原子核结构。如图 1 所示，用回旋加速器使氘原子核（$^{2}_{1}\\text{H}$）获得 $2.74\\text{ MeV}$ 动能，让其在 $S$ 处撞击铝（$^{27}_{13}\\text{Al}$）核发生核反应，产生处于某一激发态和基态的同位素核（$^{28}_{13}\\text{Al}$）以及两种不同能量的质子（$^{1}_{1}\\text{H}$）。产生的质子束经狭缝 $X$ 沿水平直径方向射入半径为 $R$、方向垂直纸面向里、大小为 $B$ 的圆形匀强磁场区域，经偏转后打在位于磁场上方的探测板上 $A$、$D$ 处（探测板与磁场边界相切于 $A$ 点，$D$ 点与磁场圆心 $O$ 处在同一竖直线上），获得如图 2 所示的质子动能的能谱。\n' +
    '（1）写出氘核撞击铝核的核反应方程；\n' +
    '（2）求 $A$、$D$ 的间距 $L$；\n' +
    '（3）若从回旋加速器引出的高能氘核流为 $1.0\\text{ mA}$，求回旋加速器的输出功率；\n' +
    '（4）处于激发态的 $^{28}_{13}\\text{Al}$ 核会发生 $\\beta$ 衰变，核反应方程是 $^{28}_{13}\\text{Al} \\to {}^{28}_{14}\\text{Si} + {}^{0}_{-1}\\text{e}$。若 $^{28}_{13}\\text{Al}$ 核质量等于 $^{28}_{14}\\text{Si}$ 核质量，电子质量为 $0.51\\text{ MeV}/c^2$，在上述两个核反应过程中，原子核被视为静止，求衰变释放的能量。',
  officialAnswer:
    '（1）$^{2}_{1}\\text{H} + {}^{27}_{13}\\text{Al} \\to {}^{28}_{13}\\text{Al} + {}^{1}_{1}\\text{H}$；（2）$L = \\frac{\\sqrt{3}}{3}R$；（3）$2.74 \\times 10^3\\text{ W}$；（4）$5.49\\text{ MeV}$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '经文档页面渲染逐页核阅本地 2025 6月浙江卷教师版 .pdf（P15–P17）+ 原扫描参考答案交叉核对确认。',
  targetAnimation: {
    animId: 'anim-magnetic-circular-geom',
    presetParams: { boundaryType: 2, particleSign: 1, velocity: 10, angle: 0, magneticB: 1, step1_showPerp: 1, step2_showCenter: 1, step3_lockTriangle: 1 },
    presetDescription: '载入磁场圆周几何模型动画（圆形边界），观察径向入射粒子的半径与出射角度关系',
  },
  deconstruction: {
    onion: {
      baseModels: [
        { name: '圆形磁场磁聚焦几何（r₁ : r₂ = 1 : √3）', textbookModule: '选择性必修二 · 磁场圆周几何模型', coreIdea: '由图 2 读出两质子能谱峰为 $3\\text{ MeV}$ 与 $9\\text{ MeV}$，故半径比 $r_1 : r_2 = \\sqrt{3} : \\sqrt{9} = 1 : \\sqrt{3}$；大半径打在正上方 $D$ 处知 $r_2 = R$，从而 $r_1 = \\frac{\\sqrt{3}}{3}R$！', knowledgeId: 'electricity-3-3-geom', animId: 'anim-magnetic-circular-geom', animParams: { boundaryType: 2, particleSign: 1, velocity: 10, angle: 0, magneticB: 1, step1_showPerp: 1, step2_showCenter: 1, step3_lockTriangle: 1 }, animLabel: '打开磁场圆周几何动画' },
        { name: '核能谱差值与质能方程', textbookModule: '选择性必修三 · 核力与结合能', coreIdea: '激发态 $^{28}\\text{Al}$ 比基态能量高出 $9 - 3 = 6\\text{ MeV}$；由于基态 $^{28}\\text{Al}$ 与 $^{28}\\text{Si}$ 质量相等，衰变释放能量为 $6 - 0.51 = 5.49\\text{ MeV}$！', knowledgeId: 'nuclear-1-4' },
      ],
      stitchingPoints: ['一道极干净的实验核物理压轴题：读峰（3 MeV, 9 MeV）→ 半径比（1 : √3）→ 几何切线（$L = R\\tan 30^\\circ$）→ 束流功率（$P = IE/e$）→ 能量差扣电子静能（$5.49\\text{ MeV}$）！'],
      disguises: ['第（4）问给出“电子质量为 $0.51\\text{ MeV}/c^2$”，即电子静能为 $0.51\\text{ MeV}$，别把 $0.51$ 忘减或错加！'],
    },
    conditionTable: [
      { signal: '图 2 能谱两峰在 `3.0 MeV` 和 `9.0 MeV`', triggeredModel: '$r = \\frac{\\sqrt{2mE_k}}{eB}$', hiddenTrap: '动能比 $1:3$ $\\implies$ 半径比 $1:\\sqrt{3}$；大半径射到 $D$ 处即 $r_2 = R$', firstAction: '求 $\\tan\\theta = r_1/R = 1/\\sqrt{3} \\implies L = \\frac{\\sqrt{3}}{3}R$' },
      { signal: '高能氘核流 $I = 1.0\\text{ mA}$，单核动能 $2.74\\text{ MeV}$', triggeredModel: '束流功率 $P = IU_{\\text{等效}}$', hiddenTrap: '不用除 $e$ 再乘 $e$，直接 $10^{-3}\\text{ A}\\times 2.74\\times 10^6\\text{ V} = 2.74\\times 10^3\\text{ W}$！', firstAction: '得 $2.74\\times 10^3\\text{ W}$' },
    ],
    logicSteps: [
      { id: 'step-1', title: '（1）（2）核反应方程与圆形磁场探测板间距 L', scorePoint: '6 分', derivation: '（1）由质量数与电荷数守恒：\n$${}^{2}_{1}\\text{H} + {}^{27}_{13}\\text{Al} \\to {}^{28}_{13}\\text{Al} + {}^{1}_{1}\\text{H}$$\n（2）由图 2 读出两束质子动能为 $E_{k1} = 3\\text{ MeV}$、$E_{k2} = 9\\text{ MeV}$。由 $r = \\frac{mv}{eB} = \\frac{\\sqrt{2mE_k}}{eB}$ 得半径比 $r_1 : r_2 = 1 : \\sqrt{3}$。\n大半径质子垂直射出打在 $D$ 处（磁聚焦），故 $r_2 = R$，从而 $r_1 = \\frac{\\sqrt{3}}{3}R$。\n由几何关系 $\\tan\\theta = \\frac{r_1}{R} = \\frac{\\sqrt{3}}{3}$ 得 $\\theta = 30^\\circ$，故 $A, D$ 间距：\n$$L = R\\tan 30^\\circ = \\frac{\\sqrt{3}}{3}R$$' },
      { id: 'step-2', title: '（3）（4）胜负手：束流功率秒算与 β 衰变能量扣除电子静能', scorePoint: '7 分', isDecisiveMove: true, motivation: '粒子流 $I$（单位 C/s）乘以单粒子能量（以 eV 为单位）里的 $e$ 自动约掉，直接得功率 W！', derivation: '（3）单位时间引出的氘核数 $\\frac{n}{t} = \\frac{I}{e}$，故回旋加速器输出功率：\n$$P = \\frac{nE}{t} = \\frac{I}{e}\\cdot E = 1.0\\times 10^{-3}\\times 2.74\\times 10^6\\,\\text{W} = 2.74\\times 10^3\\,\\text{W}$$\n（4）由两种质子动能差可知，激发态 $^{28}_{13}\\text{Al}$ 比基态能量高出 $9 - 3 = 6\\text{ MeV}$。\n由于基态 $^{28}_{13}\\text{Al}$ 核质量等于 $^{28}_{14}\\text{Si}$ 核质量，该激发态核发生 $\\beta$ 衰变时亏损的等效能量为 $6\\text{ MeV} - m_e c^2 = 6 - 0.51 = \\mathbf{5.49\\text{ MeV}}$。' },
    ],
    hintCards: [
      { level: 1, stage: '读能谱峰', prompt: '从图 2 读出两个尖峰对应的质子动能是多少 MeV？半径之比是多少？' },
      { level: 2, stage: '几何求 L', prompt: '大半径打在 $D$ 处满足 $r_2 = R$，算出 $\\tan\\theta = r_1/R$ 即可求 $L = R\\tan\\theta$。' },
      { level: 3, stage: '扣电子静能', prompt: '激发态比基态多出 $6\\text{ MeV}$，衰变生成一个电子需消耗 $0.51\\text{ MeV}$，最终释放多少 MeV？' },
    ],
    microVariant: { title: '微变式：检查 A, D 两点距离是否直接等于 r₁？', statement: '为什么在第（2）问中，$A, D$ 的间距 $L$ 恰好等于小质子轨道半径 $r_1 = \\frac{\\sqrt{3}}{3}R$？', oralRequirement: '口述几何原因。', referenceApproach: '设小质子偏转圆心角对应的半角为 $\\alpha$（满足 $\\tan\\alpha = \\frac{r_1}{R}$），则切点 $A$ 位于 $+y$ 轴偏左 $2\\alpha$ 处，故 $\\angle DOA = 90^\\circ - 2\\alpha$。由直角三角形 $OAD$ 得一般式 $L = R\\tan(90^\\circ - 2\\alpha) = \\frac{R^2 - r_1^2}{2r_1}$。本题中 $\\tan\\alpha = \\frac{\\sqrt{3}}{3}$ 得 $\\alpha = 30^\\circ$，恰使 $\\angle DOA = 90^\\circ - 60^\\circ = 30^\\circ = \\alpha$，因此巧合地退化为 $L = R\\tan 30^\\circ = r_1$。' },
  },
  coachScript: {
    openingMessage: '2025 浙江 6 月压轴第 18 题非常清爽！读准 `3 MeV` 和 `9 MeV` 两个峰，四问轻松通关！',
    checkpoints: [
      { id: 'cp-1', title: '求 A、D 间距 L', prompt: '两质子动能为 $3\\text{ MeV}$ 和 $9\\text{ MeV}$，半径比 $1:\\sqrt{3}$ 且 $r_2 = R$。求 $L$。', expectedKeywords: ['√3/3', '3'], successFeedback: '精准！$L = \\frac{\\sqrt{3}}{3}R$。', diagnostics: { missed_condition: '半径正比于动能的平方根。', wrong_model: '$L = R\\tan 30^\\circ = \\frac{\\sqrt{3}}{3}R$。', tool_conversion_stuck: '$r_1 = R / \\sqrt{3}$。', calculation_slip: '核对 $\\frac{\\sqrt{3}}{3}R$。' } },
      { id: 'cp-2', title: '求功率与衰变能量', prompt: '束流功率 $P$ 是多少 W？衰变释放的能量是多少 MeV？', expectedKeywords: ['2.74', '5.49'], successFeedback: '满分通关！$P = 2.74\\times 10^3\\text{ W}$，衰变释放能量 $5.49\\text{ MeV}$！', diagnostics: { missed_condition: '电子静能 $0.51\\text{ MeV}$ 要减去。', wrong_model: '激发能 $9 - 3 = 6\\text{ MeV}$。', tool_conversion_stuck: '$6 - 0.51 = 5.49\\text{ MeV}$。', calculation_slip: '核对 2.74×10³ 和 5.49。' } },
    ],
    closingSummary: ['第一，粒子在磁场中圆周半径 $r = \\frac{\\sqrt{2mE_k}}{qB}$，由能谱峰比值直接得半径比。', '第二，带电粒子束流功率直接用 $P = I\\cdot(E/e)$ 计算，单位秒配。', '第三，核衰变放出的总能量等于质量亏损乘 $c^2$，不要漏扣生成粒子的静止能量。'],
    variantQuestion: '如果图 2 中低能峰向右移动到 $4.5\\text{ MeV}$（高能峰仍为 $9\\text{ MeV}$），则 $A, D$ 间距 $L$ 会变成多少个 $R$？',
  },
}
