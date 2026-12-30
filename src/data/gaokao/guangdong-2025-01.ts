import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2025_01: GaokaoProblem = {
  id: 'prob-2025-guangdong-01',
  subject: 'physics',
  year: 2025,
  province: '广东',
  paper: '广东卷',
  questionNumber: 1,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '受迫振动、共振条件与多普勒效应测速',
  topic: 'vibration-modern-experiment',
  topicLabel: '振动、波与近代物理',
  knowledgeIds: ['vibration-1-3', 'vibration-2-3'],
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/广东/2025年高考物理试卷（广东）（教师版）.pdf',
  sourcePages: 'P1',
  stem:
    '关于受迫振动和多普勒效应，下列说法正确的是（　　）\n\n' +
    'A. 系统的固有频率与驱动力频率有关\n' +
    'B. 只要驱动力足够大，共振就能发生\n' +
    'C. 应用多普勒效应可以测量车辆的速度\n' +
    'D. 观察者与波源相互远离时，接收到的波的频率比波源的频率大',
  officialAnswer: 'C',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 广东卷教师版 .pdf（P1）+ 原扫描参考答案卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-doppler-effect',
    presetParams: { mode: 0, waveSpeed: 340, sourceSpeed: 60, frequency: 400, observerSpeed: 0 },
    presetDescription: '载入多普勒效应动画，对比波源靠近与远离观察者时接收频率的变化',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '受迫振动与共振条件',
          textbookModule: '选择性必修一 · 生活中的振动',
          coreIdea: '固有频率只由系统自身结构决定；共振发生的条件是驱动力频率等于（或接近）系统的固有频率，而非驱动力大小。',
          knowledgeId: 'vibration-1-3',
        },
        {
          name: '多普勒效应及测速应用',
          textbookModule: '选择性必修一 · 多普勒效应',
          coreIdea: '波源与观察者相互靠近时接收频率变大，相互远离时接收频率变小；交警雷达测速即利用反射波的频移。',
          knowledgeId: 'vibration-2-3',
          animId: 'anim-doppler-effect',
          animParams: { mode: 0, waveSpeed: 340, sourceSpeed: 60, frequency: 400, observerSpeed: 0 },
          animLabel: '打开多普勒效应动画',
        },
      ],
      stitchingPoints: [
        '将振动章两个基础概念（受迫振动/共振与多普勒效应）并置在同一道起手单选题中进行辨析。',
      ],
      disguises: [
        'B 项用“只要驱动力足够大”偷换共振的频率匹配条件；D 项将“相互远离频率变小”反向表述为“变大”。',
      ],
    },
    conditionTable: [
      {
        signal: '系统的固有频率与驱动力频率有关',
        triggeredModel: '固有频率决定因素',
        hiddenTrap: '受迫振动的**稳定频率**等于驱动力频率，但**固有频率**只由系统本身决定',
        firstAction: '排除 A',
      },
      {
        signal: '只要驱动力足够大，共振就能发生',
        triggeredModel: '共振条件',
        hiddenTrap: '共振看频率匹配，不看驱动力幅值',
        firstAction: '排除 B',
      },
      {
        signal: '相互远离时接收频率比波源大',
        triggeredModel: '多普勒效应',
        hiddenTrap: '靠近变大（挤密）、远离变小（拉疏）',
        firstAction: '排除 D，选 C',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：紧扣共振频率匹配与多普勒“近大远小”',
        scorePoint: '4 分',
        isDecisiveMove: true,
        motivation:
          '概念辨析题逐项回扣教材核心句即可：固有频率只看系统本身、共振只看频率等于固有频率、多普勒远离频率变小。',
        derivation:
          'A. 系统的固有频率只由系统本身的结构参数决定，与驱动力频率无关，A 错误。\n' +
          'B. 当驱动力的频率等于（或接近）系统的固有频率时才会发生共振，与驱动力是否足够大无关，B 错误。\n' +
          'C. 利用雷达波的多普勒频移可以反推出车辆相对雷达的速度，C 正确。\n' +
          'D. 观察者与波源相互远离时，单位时间内接收到的波面数目减少，接收频率比波源频率小，D 错误。\n' +
          '故选 C。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '固有频率',
        prompt: '一个单摆的固有频率由什么决定？会因为外加驱动力频率改变而改变吗？',
      },
      {
        level: 2,
        stage: '共振判据',
        prompt: '发生共振必须满足什么频率条件？',
      },
      {
        level: 3,
        stage: '多普勒规律',
        prompt: '观察者与波源相互远离时，听到的声音音调是变高还是变低？频率变大还是变小？',
      },
    ],
    microVariant: {
      title: '微变式：受迫振动稳定时的频率',
      statement: '若将 A 项改为“受迫振动稳定后，系统的振动频率等于驱动力频率”，该说法是否正确？',
      oralRequirement: '口述判断与原因。',
      referenceApproach:
        '正确！受迫振动稳定后的振动频率由驱动力频率决定，等于驱动力频率；而系统自身的固有频率保持不变。',
    },
  },
  coachScript: {
    openingMessage:
      '起手概念题考查受迫振动和多普勒效应。我们快速过一遍两个核心口诀！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '共振与多普勒辨析',
        prompt: '共振由驱动力大小决定还是频率匹配决定？波源和观察者相互远离时，接收频率变大还是变小？',
        expectedKeywords: ['频率', '变小'],
        successFeedback: '精准！共振看频率匹配，多普勒效应近大远小。',
        diagnostics: {
          missed_condition: '固有频率只由系统本身决定，驱动力频率决定受迫振动的稳定频率。',
          wrong_model: '发生共振需要驱动力频率等于固有频率。',
          tool_conversion_stuck: '相互远离时波峰到达间隔拉长，故接收频率变小。',
          calculation_slip: '检查表述方向：远离→频率变小。',
        },
      },
      {
        id: 'cp-2',
        title: '锁定答案',
        prompt: '排除 A、B、D 后，本题选哪个选项？',
        expectedKeywords: ['C'],
        successFeedback: '通关！应用多普勒效应可以测量车辆速度，选 C。',
        diagnostics: {
          missed_condition: '雷达测速正是多普勒效应的典型生活应用。',
          wrong_model: '远离频率变小，所以 D 错误。',
          tool_conversion_stuck: '逐项对照 A/B/C/D。',
          calculation_slip: '核对选项字母为 C。',
        },
      },
    ],
    closingSummary: [
      '第一，固有频率只由系统本身决定；受迫振动稳定频率等于驱动力频率。',
      '第二，共振的充要条件是驱动力频率接近或等于固有频率。',
      '第三，多普勒效应口诀“近大远小”，雷达测速利用的是反射波的频移。',
    ],
    variantQuestion:
      '救护车鸣笛向你迎面驶来时，你听到的警笛声频率会比它静止时更高还是更低？',
  },
}
