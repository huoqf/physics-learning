import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2025_05: GaokaoProblem = {
  id: 'prob-2025-guangdong-05',
  subject: 'physics',
  year: 2025,
  province: '广东',
  paper: '广东卷',
  questionNumber: 5,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '小行星椭圆轨道周期、开普勒定律与近日点加速度',
  topic: 'circular-gravitation',
  topicLabel: '圆周与万有引力',
  knowledgeIds: ['mechanics-6-1', 'mechanics-6-2'],
  masterModelId: 'model-gravitational-orbit',
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/广东/2025年高考物理试卷（广东）（教师版）.pdf',
  sourcePages: 'P3',
  stem:
    '一颗绕太阳运行的小行星，其轨道近日点和远日点到太阳的距离分别约为地球到太阳距离的 $5$ 倍和 $7$ 倍。关于该小行星，下列说法正确的是（　　）\n\n' +
    'A. 公转周期约为 $6$ 年\n' +
    'B. 从远日点到近日点所受太阳引力大小逐渐减小\n' +
    'C. 从远日点到近日点线速度大小逐渐减小\n' +
    'D. 在近日点加速度大小约为地球公转加速度的 $\\frac{1}{25}$',
  officialAnswer: 'D',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 广东卷教师版 .pdf（P3）+ 原扫描参考答案卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-kepler',
    presetParams: { a: 6, e: 0.167, mass: 1, mode: 0 },
    presetDescription: '载入开普勒定律动画（半长轴 6，偏心率 1/6），观察小行星近日点与远日点的速度与加速度差异',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '开普勒第二与第三定律',
          textbookModule: '必修二 · 行星的运动',
          coreIdea: '椭圆半长轴 $a = \\frac{r_{\\text{近}} + r_{\\text{远}}}{2} = 6R$；由 $\\frac{a^3}{T^2} = \\frac{R^3}{T_{\\text{地}}^2}$ 得 $T = 6\\sqrt{6}\\text{ 年}$；远日点到近日点距离减小，线速度增大。',
          knowledgeId: 'mechanics-6-1',
          animId: 'anim-kepler',
          animParams: { a: 6, e: 0.167, mass: 1, mode: 0 },
          animLabel: '打开开普勒定律动画',
        },
        {
          name: '万有引力与平方反比加速度',
          textbookModule: '必修二 · 万有引力定律',
          coreIdea: '由 $G\\frac{Mm}{r^2} = ma$ 得 $a = \\frac{GM}{r^2}$，与距离太阳的平方成反比，近日点 $r = 5R$ 故 $a = \\frac{1}{25}a_{\\text{地}}$。',
          knowledgeId: 'mechanics-6-2',
        },
      ],
      stitchingPoints: [
        '同一道题内区分椭圆轨道周期（用半长轴 $a = 6R$）与瞬时加速度（用瞬时距离 $r = 5R$）。',
      ],
      disguises: [
        'A 项故意写成 $6$ 年，诱骗把半长轴 $a = 6R$ 直接当成周期 $T$；忘记开普勒第三定律是 $T \\propto a^{3/2}$。',
      ],
    },
    conditionTable: [
      {
        signal: '近日点 $5R$、远日点 $7R$',
        triggeredModel: '椭圆半长轴与开普勒第三定律',
        hiddenTrap: '半长轴 $a = (5R+7R)/2 = 6R$，周期是 $6^{3/2} = 6\\sqrt{6}$ 年而不是 $6$ 年',
        firstAction: '算 $T = \\sqrt{6^3}\\text{ 年} = 6\\sqrt{6}\\text{ 年}$',
      },
      {
        signal: '求近日点加速度与地球公转加速度之比',
        triggeredModel: '万有引力定律 $a = GM/r^2$',
        hiddenTrap: '加速度只取决于到太阳的瞬时距离 $r = 5R$，与是否正圆轨道无关',
        firstAction: '写 $\\frac{a_{\\text{近}}}{a_{\\text{地}}} = \\left(\\frac{R}{5R}\\right)^2 = \\frac{1}{25}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：区分半长轴 6R（算周期）与近日点距离 5R（算加速度）',
        scorePoint: '4 分',
        isDecisiveMove: true,
        motivation:
          '椭圆轨道题的铁律：算周期看半长轴 $a = \\frac{r_{\\text{近}}+r_{\\text{远}}}{2}$，算瞬时引力与加速度只看瞬时距离 $r$。',
        derivation:
          '设地球到太阳距离为 $R$。\n' +
          'A. 小行星轨道半长轴 $a = \\frac{5R + 7R}{2} = 6R$，由开普勒第三定律 $\\frac{a^3}{T^2} = \\frac{R^3}{T_{\\text{地}}^2}$ 得 $T = 6^{3/2}\\text{ 年} = 6\\sqrt{6}\\text{ 年}$，A 错误。\n' +
          'B. 从远日点到近日点，距离 $r$ 减小，由 $F = G\\frac{Mm}{r^2}$ 可知引力逐渐增大，B 错误。\n' +
          'C. 由开普勒第二定律（面积速度相等），距离减小时线速度逐渐增大，C 错误。\n' +
          'D. 在近日点 $r = 5R$，由 $a = \\frac{GM}{r^2}$ 得 $\\frac{a_{\\text{近}}}{a_{\\text{地}}} = \\frac{R^2}{(5R)^2} = \\frac{1}{25}$，D 正确。\n' +
          '故选 D。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '周期公式',
        prompt: '小行星半长轴为 $6R$，由开普勒第三定律 $T \\propto a^{3/2}$，周期是多少年？',
      },
      {
        level: 2,
        stage: '近快远慢',
        prompt: '从远日点向近日点靠近，太阳引力和小行星线速度分别变大还是变小？',
      },
      {
        level: 3,
        stage: '平方反比',
        prompt: '近日点距太阳 $5R$，由 $a = GM/r^2$，加速度是地球的几分之几？',
      },
    ],
    microVariant: {
      title: '微变式：近日点与远日点的速度之比',
      statement: '该小行星在近日点与远日点的线速度大小之比是多少？',
      oralRequirement: '口述依据与比值。',
      referenceApproach:
        '由开普勒第二定律 $r_{\\text{近}} v_{\\text{近}} = r_{\\text{远}} v_{\\text{远}}$，故 $v_{\\text{近}} : v_{\\text{远}} = 7 : 5$。',
    },
  },
  coachScript: {
    openingMessage:
      '小行星近日点 $5R$、远日点 $7R$，注意区分“半长轴 $6R$”和“近日点距离 $5R$”的用途！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '算公转周期与判 B/C',
        prompt: '小行星半长轴是多少个 $R$？公转周期约是多少年？从远日点到近日点引力变大还是变小？',
        expectedKeywords: ['6√6', '变大'],
        successFeedback: '精准！半长轴 $6R$，周期 $6\\sqrt{6}$ 年（约 14.7 年），引力与速度都变大。',
        diagnostics: {
          missed_condition: '半长轴 $a = (5R+7R)/2 = 6R$，但周期是 $a^{3/2}$。',
          wrong_model: '开普勒第三定律是 $\\frac{a^3}{T^2}$ 为常数，不是 $\\frac{a}{T}$。',
          tool_conversion_stuck: '算 $T = \\sqrt{6^3} = 6\\sqrt{6}$ 年。',
          calculation_slip: '距离越近引力越强。',
        },
      },
      {
        id: 'cp-2',
        title: '求近日点加速度并选选项',
        prompt: '在近日点 $r = 5R$，由 $a = GM/r^2$，加速度约为地球的几分之几？选哪项？',
        expectedKeywords: ['1/25', 'D'],
        successFeedback: '通关！近日点加速度为地球的 $\\frac{1}{25}$，选 D！',
        diagnostics: {
          missed_condition: '近日点距离太阳是 $5R$ 而不是 $6R$。',
          wrong_model: '万有引力加速度满足平方反比规律。',
          tool_conversion_stuck: '$1 / 5^2 = 1/25$。',
          calculation_slip: '核对选项字母为 D。',
        },
      },
    ],
    closingSummary: [
      '第一，椭圆轨道算周期用半长轴 $a = (r_{\\text{近}}+r_{\\text{远}})/2$，满足 $T \\propto a^{3/2}$。',
      '第二，由远日点到近日点，距离减小，引力和线速度均增大（近快远慢）。',
      '第三，任何轨道点的瞬时加速度只由瞬时距离 $r$ 决定：$a = GM/r^2$。',
    ],
    variantQuestion:
      '该小行星在远日点的加速度大小约为地球公转加速度的几分之几？',
  },
}
