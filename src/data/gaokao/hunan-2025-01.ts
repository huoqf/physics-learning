import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2025_01: GaokaoProblem = {
  id: 'prob-2025-hunan-01',
  subject: 'physics',
  year: 2025,
  province: '湖南',
  paper: '湖南卷',
  questionNumber: 1,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '原子核衰变质量亏损与半衰期概念辨析',
  topic: 'vibration-modern-experiment',
  topicLabel: '振动、波与近代物理',
  knowledgeIds: ['nuclear-1-2', 'nuclear-1-4'],
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖南/2025年高考物理试卷（湖南）（教师版）.pdf',
  sourcePages: 'P1',
  stem:
    '关于原子核衰变，下列说法正确的是（　　）\n\n' +
    'A. 原子核衰变后生成新核并释放能量，新核总质量等于原核质量\n' +
    'B. 大量某放射性元素的原子核有半数发生衰变所需时间，为该元素的半衰期\n' +
    'C. 放射性元素的半衰期随环境温度升高而变长\n' +
    'D. 采用化学方法可以有效改变放射性元素的半衰期',
  officialAnswer: 'B',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 湖南卷教师版 .pdf（P1）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-nuclear-half-life',
    presetParams: { halfLife: 2, initCount: 400, temperature: 300, pressure: 1 },
    presetDescription: '载入半衰期统计仿真，改变温度与压强观察衰变曲线是否发生变化',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '半衰期的统计定义与决定因素',
          textbookModule: '选择性必修三 · 放射性元素的衰变',
          coreIdea: '放射性元素的原子核有半数发生衰变所需的时间叫作半衰期，只适用于大量原子核的统计规律，由核内部本身因素决定。',
          knowledgeId: 'nuclear-1-2',
          animId: 'anim-nuclear-half-life',
          animParams: { halfLife: 2, initCount: 400, temperature: 300, pressure: 1 },
          animLabel: '打开半衰期统计动画',
        },
        {
          name: '质能方程与质量亏损',
          textbookModule: '选择性必修三 · 核力与结合能',
          coreIdea: '核反应或衰变释放能量时必有质量亏损 $\\Delta E = \\Delta m c^2$，新核与放出粒子的总质量小于原核质量。',
          knowledgeId: 'nuclear-1-4',
        },
      ],
      stitchingPoints: [
        '同一选项组同时考查半衰期定义（大量统计）、外部条件无关性与衰变释放能量伴随质量亏损。',
      ],
      disguises: [
        'A 项用“等于”掩盖释放能量必然存在质量亏损；C、D 项用温度和化学方法混淆宏观条件对核内部衰变速率的影响。',
      ],
    },
    conditionTable: [
      {
        signal: '生成新核并释放能量',
        triggeredModel: '质能方程 $\\Delta E = \\Delta m c^2$',
        hiddenTrap: '误以为质量数守恒就等于质量守恒',
        firstAction: '区分“质量数守恒”与“质量亏损”',
      },
      {
        signal: '大量某放射性元素的原子核有半数发生衰变',
        triggeredModel: '半衰期的统计定义',
        hiddenTrap: '忽视“大量”前提，或误认为温度/化学变化能改变化学元素的半衰期',
        firstAction: '对照教材定义逐字核验 B、C、D',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：逐项核对质能关系与半衰期两条红线',
        scorePoint: '4 分',
        isDecisiveMove: true,
        motivation:
          '核物理概念题常把“质量数守恒”偷换成“质量守恒”，或把化学/热学条件套用到核衰变上，逐条紧扣教材定义就能直接选出 B。',
        derivation:
          'A. 原子核衰变并释放能量，由质能方程 $\\Delta E = \\Delta m c^2$ 可知存在质量亏损，衰变产物的总质量小于原核质量，A 错误。\n' +
          'B. 题干强调“大量”原子核有半数发生衰变所需时间，完全符合半衰期的统计定义，B 正确。\n' +
          'C. 半衰期由原子核内部结构决定，与环境温度、压强等物理条件无关，C 错误。\n' +
          'D. 化学变化只涉及核外电子排布，不改变原子核内部结构，无法改变半衰期，D 错误。\n' +
          '故选 B。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '能量与质量',
        prompt: '核衰变释放能量时，根据质能方程，新核与放出粒子的总质量和原核质量相比是变大、变小还是不变？',
      },
      {
        level: 2,
        stage: '定义核查',
        prompt: '半衰期定义中为什么必须强调“大量”原子核？',
      },
      {
        level: 3,
        stage: '影响因素',
        prompt: '升高温度或让它参加化学反应，能改变原子核本身的半衰期吗？',
      },
    ],
    microVariant: {
      title: '微变式：单核衰变与化合物半衰期',
      statement: '若仅有 $10$ 个某种放射性原子核，经过一个半衰期后是否一定还剩 $5$ 个？若将该元素制成化合物，其半衰期如何变化？',
      oralRequirement: '口述两问的判断依据。',
      referenceApproach:
        '不一定，因为半衰期只对大量原子核具有统计意义；制成化合物属于化学变化，半衰期不变。',
    },
  },
  coachScript: {
    openingMessage:
      '这道起手题考查原子核衰变与半衰期两个高频概念。先盯住 A 项的“释放能量”和 B 项的“大量”。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '辨析质量亏损与半衰期',
        prompt: '衰变释放能量时总质量会怎么变？温度和化学方法能改变半衰期吗？',
        expectedKeywords: ['减小', '不能', '不变'],
        successFeedback: '判断准确！释放能量伴随质量亏损，半衰期由核内部结构决定，与温度和化学状态无关。',
        diagnostics: {
          missed_condition: '注意“释放能量”对应质量亏损，而不是质量相等。',
          wrong_model: '质量数守恒并不代表静止质量之和守恒。',
          tool_conversion_stuck: '回忆质能方程 $\\Delta E = \\Delta m c^2$。',
          calculation_slip: '核外电子参与化学反应，核内衰变速率不受影响。',
        },
      },
      {
        id: 'cp-2',
        title: '锁定正确选项',
        prompt: '综合四项判断，本题选哪个字母？',
        expectedKeywords: ['B'],
        successFeedback: '通关！只有 B 完整准确地给出了半衰期的统计定义。',
        diagnostics: {
          missed_condition: 'B 项特别强调了“大量”原子核，表述严谨。',
          wrong_model: '半衰期只与原子核内部因素有关。',
          tool_conversion_stuck: '排除 A、C、D 后只剩 B。',
          calculation_slip: '核对选项字母为 B。',
        },
      },
    ],
    closingSummary: [
      '第一，核反应或衰变只要释放能量就必有质量亏损，总质量减小而非不变。',
      '第二，半衰期是针对“大量”原子核的统计规律，不能精确预测单个或少数原子核。',
      '第三，半衰期由原子核内部结构决定，不受温度、压强和化学状态影响。',
    ],
    variantQuestion:
      '如果把某放射性元素加热并氧化成化合物，它的半衰期会改变吗？为什么？',
  },
}
