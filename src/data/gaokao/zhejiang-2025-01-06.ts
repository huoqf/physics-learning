import type { GaokaoProblem } from '@/types/gaokao'

export const zhejiang2025_01_06: GaokaoProblem = {
  id: 'prob-2025-zhejiang-01-06',
  subject: 'physics',
  year: 2025,
  province: '浙江',
  paper: '浙江卷（1月）',
  questionNumber: 6,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '地球与哈雷彗星轨道比较及开普勒第二定律面积判断',
  topic: 'circular-gravitation',
  topicLabel: '圆周与天体',
  knowledgeIds: ['mechanics-6-1', 'mechanics-6-2'],
  masterModelId: 'model-gravitational-orbit',
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/浙江/2025年高考物理试卷（浙江）（1月）（教师版）.pdf',
  sourcePages: 'P3–P4',
  diagramId: 'prob-2025-zhejiang-01-06',
  stem:
    '地球和哈雷彗星绕太阳运行的轨迹如图所示，彗星从 $a$ 运行到 $b$、从 $c$ 运行到 $d$ 的过程中，与太阳连线扫过的面积分别为 $S_1$ 和 $S_2$，且 $S_1 > S_2$。彗星在近日点与太阳中心的距离约为地球公转轨道半径的 $0.6$ 倍，则彗星（　　）\n\n' +
    'A. 在近日点的速度小于地球的速度\n' +
    'B. 从 $b$ 运行到 $c$ 的过程中动能先增大后减小\n' +
    'C. 从 $a$ 运行到 $b$ 的时间大于从 $c$ 运行到 $d$ 的时间\n' +
    'D. 在近日点加速度约为地球的加速度的 $0.36$ 倍',
  officialAnswer: 'C',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '经文档页面渲染逐页核阅本地 2025 1月浙江卷教师版 .pdf（P3–P4）+ 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-kepler',
    presetParams: { a: 5, e: 0.7, mass: 1, mode: 0 },
    presetDescription: '载入开普勒定律动画（高偏心率椭圆），直观观察扫过面积与时间成正比规律',
  },
  deconstruction: {
    onion: {
      baseModels: [
        { name: '开普勒第二定律（面积定律）', textbookModule: '必修二 · 行星的运动', coreIdea: '同一天体绕太阳扫过的面积与时间严格成正比，因 $S_1 > S_2$，故 $t_{ab} > t_{cd}$！', knowledgeId: 'mechanics-6-1', animId: 'anim-kepler', animParams: { a: 5, e: 0.7, mass: 1, mode: 0 }, animLabel: '打开开普勒定律动画' },
      ],
      stitchingPoints: ['结合变轨离心速度（近日点 $v_{\\text{彗}} > v_{\\text{圆}} > v_{\\text{地}}$）和平方反比加速度（$1/0.6^2 \\approx 2.78$ 倍）排除 A、D。'],
      disguises: ['虽然 $a\\to b$ 弧长短、$c\\to d$ 弧长也短，但题干明确给出 $S_1 > S_2$，面积定律直接拍板！'],
    },
    conditionTable: [
      { signal: '$S_1 > S_2$（同一颗哈雷彗星）', triggeredModel: '开普勒第二定律', hiddenTrap: '面积越大耗时越长', firstAction: '选 C' },
      { signal: '近日点距离为地球半径 $0.6$ 倍', triggeredModel: '加速度 $a = GM/r^2$', hiddenTrap: '是 $1/0.36 \\approx 2.78$ 倍而不是 $0.36$ 倍', firstAction: '排除 D' },
    ],
    logicSteps: [
      { id: 'step-1', title: '胜负手：由开普勒第二定律面积正比时间直接选 C', scorePoint: '3 分', isDecisiveMove: true, motivation: '同一彗星扫过面积 $S_1 > S_2$，无需算任何数值，时间 $t_{ab} > t_{cd}$ 一步锁定 C！', derivation: 'A. 彗星在近日点做离心运动，速率大于该半径圆轨道速率，而该半径又小于地球半径，故近日点速率大于地球速率，A 错。\nB. 从 $b$ 到 $c$ 远离太阳，引力做负功，动能一直减小，B 错。\nC. 由开普勒第二定律，相等时间扫过相等面积；因 $S_1 > S_2$，故从 $a$ 到 $b$ 时间大于从 $c$ 到 $d$ 时间，C 正确。\nD. 由 $a = \\frac{GM}{r^2}$ 知近日点加速度为地球的 $\\frac{1}{0.6^2} = \\frac{1}{0.36} \\approx 2.78$ 倍，D 错。故选 C。' },
    ],
    hintCards: [
      { level: 1, stage: '面积定律', prompt: '同一颗彗星在单位时间内扫过的面积相等，那么 $S_1 > S_2$ 说明哪段时间更长？' },
      { level: 2, stage: '核验 D 项', prompt: '近日点距离是地球的 $0.6$ 倍，加速度应该更大还是更小？' },
      { level: 3, stage: '锁定', prompt: '选出正确选项。' },
    ],
    microVariant: {
      title: '微变式：比较哈雷彗星近日点加速度与地球加速度倍数',
      statement: '在近日点距离为 $0.6R$ 处，哈雷彗星的加速度约为地球公转加速度的几倍？',
      oralRequirement: '口述计算。',
      referenceApproach: '$\\frac{1}{0.6^2} = \\frac{1}{0.36} \\approx 2.78$ 倍。',
    },
  },
  coachScript: {
    openingMessage: '看到题目直接给了 $S_1 > S_2$，马上想到开普勒第二定律！',
    checkpoints: [
      { id: 'cp-1', title: '用面积定律判断时间', prompt: '同一颗彗星扫过面积 $S_1 > S_2$，哪段运动时间更长？本题选哪项？', expectedKeywords: ['C'], successFeedback: '通关！$S_1 > S_2$ 故从 $a$ 到 $b$ 时间大于从 $c$ 到 $d$ 时间，选 C！', diagnostics: { missed_condition: '开普勒第二定律：面积与时间成正比。', wrong_model: '不用管弧长视觉长短，直接按面积大小判。', tool_conversion_stuck: '对照 C 项。', calculation_slip: '核对字母 C。' } },
      { id: 'cp-2', title: '验算近日点加速度', prompt: '近日点比地球更靠近太阳，加速度应该是地球的 $0.36$ 倍还是约 $2.78$ 倍？', expectedKeywords: ['2.78'], successFeedback: '精准！$1/0.6^2 \\approx 2.78$ 倍。', diagnostics: { missed_condition: '距离越近引力越强。', wrong_model: '平方反比律 $a \\propto 1/r^2$。', tool_conversion_stuck: '$1 / 0.36 \\approx 2.78$。', calculation_slip: '答案约 2.78 倍。' } },
    ],
    closingSummary: ['第一，开普勒第二定律对同一绕日天体成立：扫过面积与时间成正比。', '第二，椭圆轨道远离太阳过程引力做负功，动能单调减小。', '第三，近距天体加速度按 $1/r^2$ 急剧增大。'],
    variantQuestion: '若地球和哈雷彗星相比，能否用开普勒第二定律比较两者单位时间扫过的面积？',
  },
}
