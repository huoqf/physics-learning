import type { GaokaoProblem } from '@/types/gaokao'

export const zhejiang2025_01_10: GaokaoProblem = {
  id: 'prob-2025-zhejiang-01-10',
  subject: 'physics',
  year: 2025,
  province: '浙江',
  paper: '浙江卷（1月）',
  questionNumber: 10,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '旋转半圆容器全反射测待测溶液折射率',
  topic: 'thermodynamics-optics',
  topicLabel: '热学与光学',
  knowledgeIds: ['optics-1-2', 'optics-1-3'],
  masterModelId: 'model-optics-refraction',
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/浙江/2025年高考物理试卷（浙江）（1月）（教师版）.pdf',
  sourcePages: 'P6',
  diagramId: 'prob-2025-zhejiang-01-10',
  stem:
    '测量透明溶液折射率的装置如图 1 所示。在转盘上共轴放置一圆柱形容器，容器被透明隔板平分为两部分，一半充满待测溶液，另一半是空气。一束激光从左侧沿直径方向入射，右侧放置足够大的观测屏。在某次实验中，容器从图 2（俯视图）所示位置开始逆时针匀速旋转，此时观测屏上无亮点；随着继续转动，亮点突然出现，并开始计时，经 $\\Delta t$ 后亮点消失。已知转盘转动角速度为 $\\omega$，空气折射率为 $1$，隔板折射率为 $n$，则待测溶液折射率 $n_x$ 为（光从折射率 $n_1$ 的介质射入折射率 $n_2$ 的介质，入射角与折射角分别为 $\\theta_1$ 与 $\\theta_2$，有 $\\frac{\\sin\\theta_1}{\\sin\\theta_2} = \\frac{n_2}{n_1}$）（　　）\n\n' +
    'A. $\\frac{1}{\\sin\\left(\\frac{\\omega\\Delta t}{2}\\right)}$\n' +
    'B. $\\frac{1}{\\sin\\left(\\frac{\\pi - \\omega\\Delta t}{2}\\right)}$\n' +
    'C. $\\frac{n}{\\sin\\left(\\frac{\\omega\\Delta t}{2}\\right)}$\n' +
    'D. $\\frac{n}{\\sin\\left(\\frac{\\pi - \\omega\\Delta t}{2}\\right)}$',
  officialAnswer: 'A',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '经文档页面渲染逐页核阅本地 2025 1月浙江卷教师版 .pdf（P6）+ 独立物理验算确认；注：教师版 P6 中间一行将 sinθ/sinC 误写为 n/n_x，本拆解采用严格折射定律链 n_x sinθ = n sin r = 1·sin 90° 推导。',
  targetAnimation: {
    animId: 'anim-total-reflection',
    presetParams: { mode: 0, theta1: 45, depth: 2, n: 1.4 },
    presetDescription: '载入全反射与临界角动画，体会平行平板介质隔板不改变 n₁ sinθ₁ 守恒量的规律',
  },
  deconstruction: {
    onion: {
      baseModels: [
        { name: '平行界面折射不变量（n sinθ 守恒）', textbookModule: '选择性必修一 · 光的折射与全反射', coreIdea: '光依次穿过待测溶液、平行透明隔板、空气，满足 $n_x\\sin\\theta = n\\sin r = 1\\cdot\\sin 90^\\circ = 1$！中间隔板的折射率 $n$ 完全消去！', knowledgeId: 'optics-1-3', animId: 'anim-total-reflection', animParams: { mode: 0, theta1: 45, depth: 2, n: 1.4 }, animLabel: '打开全反射动画' },
      ],
      stitchingPoints: ['亮斑从“刚出现”到“刚消失”是对称穿过法线两侧两个临界角 $-\\theta$ 和 $+\\theta$，故总转角 $2\\theta = \\omega\\Delta t \\implies \\theta = \\frac{\\omega\\Delta t}{2}$！'],
      disguises: ['故意给出隔板折射率 $n$ 作为干扰，并在 C、D 选项中保留 $n$！'],
    },
    conditionTable: [
      { signal: '亮点出现到消失耗时 $\\Delta t$，角速度 $\\omega$', triggeredModel: '对称双侧临界角', hiddenTrap: '总转角是 $2\\theta = \\omega\\Delta t$，故单侧临界角 $\\theta = \\omega\\Delta t / 2$', firstAction: '写出 $\\theta = \\frac{\\omega\\Delta t}{2}$' },
      { signal: '溶液 → 隔板($n$) → 空气($1$) 平行三层', triggeredModel: '折射链守恒 $n\\sin\\theta = \\text{常数}$', hiddenTrap: '隔板两侧平行，隔板折射率 $n$ 自动抵消', firstAction: '$n_x\\sin\\theta = n\\sin r = 1\\cdot\\sin 90^\\circ \\implies n_x = \\frac{1}{\\sin(\\omega\\Delta t/2)}$' },
    ],
    logicSteps: [
      { id: 'step-1', title: '胜负手：对称转角 2θ = ωΔt 与平行三层折射守恒', scorePoint: '3 分', isDecisiveMove: true, motivation: '记住光穿过任意多层平行板时 $n\\sin\\theta$ 永远相等！所以中间隔板 $n$ 根本不用管，直接写 $n_x\\sin\\theta = 1\\cdot\\sin 90^\\circ$！', derivation: '激光从溶液射入透明隔板再射入空气，两侧界面平行，由折射定律：\n$$n_x\\sin\\theta = n\\sin r = 1\\cdot\\sin\\theta_{\\text{空}}$$\n当 $\\theta_{\\text{空}} = 90^\\circ$ 时达到全反射临界角，亮点刚出现与刚消失分别位于隔板法线的两侧对称位置，因此转过角度 $2\\theta = \\omega\\Delta t$，即 $\\theta = \\frac{\\omega\\Delta t}{2}$。\n代入临界条件 $n_x\\sin\\theta = 1$ 得：\n$$n_x = \\frac{1}{\\sin\\left(\\frac{\\omega\\Delta t}{2}\\right)}$$\n故选 A。' },
    ],
    hintCards: [
      { level: 1, stage: '隔板抵消', prompt: '激光穿过两面平行的玻璃隔板，隔板折射率 $n$ 会影响最终是否全反射吗？' },
      { level: 2, stage: '对称角度', prompt: '亮点从“刚出现”到“刚消失”，激光相对于隔板法线扫过了几倍临界角？' },
      { level: 3, stage: '代入计算', prompt: '由 $n_x\\sin(\\omega\\Delta t/2) = 1$ 解出 $n_x$。' },
    ],
    microVariant: {
      title: '微变式：若溶液换成空气（n_x = 1）',
      statement: '若待测溶液就是空气，旋转半圆容器时亮点能持续转过多少弧度？',
      oralRequirement: '口述检验结果。',
      referenceApproach: '代入 $n_x = 1$ 得 $\\sin(\\omega\\Delta t/2) = 1 \\implies \\omega\\Delta t = \\pi$（$180^\\circ$），即半圆整整转半圈都有亮点，完美自洽！',
    },
  },
  coachScript: {
    openingMessage: '浙江光学压轴单选神技：多层平行介质满足 $n_1\\sin\\theta_1 = n_2\\sin\\theta_2 = n_3\\sin\\theta_3$！',
    checkpoints: [
      { id: 'cp-1', title: '确认临界角与隔板抵消', prompt: '隔板折射率 $n$ 会出现在最终答案里吗？亮点从出现到消失转过 $2\\theta = \\omega\\Delta t$，单侧临界角 $\\theta$ 是多少？', expectedKeywords: ['不会', 'ωΔt/2'], successFeedback: '精准！隔板两侧平行，$n$ 彻底抵消，$\\theta = \\frac{\\omega\\Delta t}{2}$。', diagnostics: { missed_condition: '对称穿过法线两侧，故是 $2\\theta = \\omega\\Delta t$。', wrong_model: '平行隔板两侧法线平行，故 $n\\sin r$ 相等消去。', tool_conversion_stuck: '$\\theta = \\omega\\Delta t/2$。', calculation_slip: '核对二分之一。' } },
      { id: 'cp-2', title: '写出折射率并选选项', prompt: '由 $n_x\\sin\\theta = 1$ 解出 $n_x$ 并选出选项。', expectedKeywords: ['A'], successFeedback: '通关！$n_x = \\frac{1}{\\sin(\\omega\\Delta t/2)}$，选 A！', diagnostics: { missed_condition: '对照选项 A。', wrong_model: '检查 $n_x=1$ 时 $\\omega\\Delta t = \\pi$。', tool_conversion_stuck: '选 A。', calculation_slip: '核对字母 A。' } },
    ],
    closingSummary: ['第一，光线穿过任意多层平行界面，首尾直接满足 $n_1\\sin\\theta_1 = n_k\\sin\\theta_k$。', '第二，旋转全反射亮点“出现→消失”跨过的是 $2\\theta_c$。', '第三，代入 $n_x = 1$ 得转角 $\\pi$，可一秒排除 B、C、D。'],
    variantQuestion: '若增大隔板厚度（不改变平行性），测得的 $\\Delta t$ 会变化吗？',
  },
}
