import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2026_03: GaokaoProblem = {
  id: 'prob-2026-guangdong-03',
  subject: 'physics',
  year: 2026,
  province: '广东',
  paper: '广东卷',
  questionNumber: 3,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '自由式活塞内燃发电机非正弦交流输出 U-t 图像读数',
  topic: 'electrostatics-circuits',
  topicLabel: '电场与恒定电流',
  knowledgeIds: ['electricity-5-1', 'electricity-5-2'],
  masterModelId: 'model-transformer-transmission',
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/广东/2026年高考物理试卷（广东）（教师版）.pdf',
  sourcePages: 'P2',
  diagramId: 'prob-2026-guangdong-03',
  stem:
    '如图是某种自由式活塞内燃发电机输出电压 $U$ 随时间 $t$ 变化的图像。下列说法正确的是（　　）\n\n' +
    'A. 电压的有效值为 $200\\sqrt{2}\\text{ V}$\n' +
    'B. 电压的最大值为 $400\\text{ V}$\n' +
    'C. 电压的频率为 $50\\text{ Hz}$\n' +
    'D. 电压的周期为 $0.01\\text{ s}$',
  officialAnswer: 'C. 电压的频率为 $50\\text{ Hz}$',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 广东卷教师版 .pdf（P2）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-ac-values',
    presetParams: { mode: 0, waveform: 0, Im: 5, R: 10, Idc: 3, duty: 0.5, showTheoretical: 0 },
    presetDescription: '载入交变电流有效值与峰值仿真，直观理解非恒定交变电压的有效值一定小于峰值',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '交变电流的周期、频率与峰值',
          textbookModule: '选择性必修二 · 交变电流',
          coreIdea: '在 $U\\text{-}t$ 图像上直接读取峰值 $U_m$ 与完成一次完整周期性变化的时间 $T$，再用 $f = \\frac{1}{T}$ 求频率。',
          knowledgeId: 'electricity-5-1',
        },
        {
          name: '有效值与峰值的关系',
          textbookModule: '选择性必修二 · 交变电流的描述',
          coreIdea: '任何交流电的有效值都不可能大于其峰值 $U_m$；只有正弦交流电才满足 $U_{\\text{效}} = \\frac{U_m}{\\sqrt{2}}$。',
          knowledgeId: 'electricity-5-2',
          animId: 'anim-ac-values',
          animParams: { mode: 0, waveform: 0, Im: 5, R: 10, Idc: 3, duty: 0.5, showTheoretical: 0 },
          animLabel: '打开交变电流有效值动画',
        },
      ],
      stitchingPoints: [
        '借用非正弦尖峰波形检验学生是否盲目套用 $\\sqrt{2}$，并精准区分周期 $0.02\\text{ s}$ 与半周期 $0.01\\text{ s}$。',
      ],
      disguises: [
        'A 选项故意写成峰值乘以 $\\sqrt{2}$；B 选项把峰峰值 $200 - (-200) = 400\\text{ V}$ 冒充最大值。',
      ],
    },
    conditionTable: [
      {
        signal: '图像纵轴最高达 $+200\\text{ V}$，最低达 $-200\\text{ V}$',
        triggeredModel: '峰值 $U_m$ 与有效值上界',
        hiddenTrap: '把峰峰值 $400\\text{ V}$ 误读为最大值，或误认为有效值大于峰值',
        firstAction: '标出 $U_m = 200\\text{ V}$ 且 $U_{\\text{效}} < 200\\text{ V}$，排除 A、B',
      },
      {
        signal: '波谷在 $0, 0.02, 0.04\\text{ s}$，波峰在 $0.01, 0.03\\text{ s}$',
        triggeredModel: '周期 $T$ 与频率 $f = \\frac{1}{T}$',
        hiddenTrap: '把波谷到波峰的半周期 $0.01\\text{ s}$ 误读为周期',
        firstAction: '取相邻波峰间距 $T = 0.03 - 0.01 = 0.02\\text{ s}$，算 $f = 50\\text{ Hz}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '判别峰值与有效值：排除 A、B',
        scorePoint: '读图辨析',
        derivation:
          '由 $U\\text{-}t$ 图像可知，电压在 $-200\\text{ V}$ 到 $+200\\text{ V}$ 之间周期性变化，最大值（峰值）为 $U_m = 200\\text{ V}$，故 B 错误。\n' +
          '有效值反映电流的热效应，不可能超过峰值（仅方波等恒值波形有效值等于峰值），因此该波形电压的有效值必小于 $200\\text{ V}$，故 A 错误。',
      },
      {
        id: 'step-2',
        title: '胜负手：准确读取完整周期 T = 0.02 s 并求频率',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '读周期最稳的方法是“峰到峰”或“谷到谷”：图中 $t = 0.01\\text{ s}$ 和 $0.03\\text{ s}$ 是相邻两个正向波峰，一减就得出周期 $0.02\\text{ s}$，绝不会误读成半周期。',
        derivation:
          '由图像相邻波峰（或相邻波谷）的时间差得周期：\n' +
          '$$T = 0.03\\,\\text{s} - 0.01\\,\\text{s} = 0.02\\,\\text{s}$$\n' +
          '故 D 错误。\n' +
          '频率为：\n' +
          '$$f = \\frac{1}{T} = \\frac{1}{0.02}\\,\\text{Hz} = 50\\,\\text{Hz}$$\n' +
          '故选 C。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '读峰值',
        prompt: '图像最高点对应的纵坐标是多少？它和“峰峰值”有什么区别？',
      },
      {
        level: 2,
        stage: '有效值常识',
        prompt: '交变电压的有效值可能比最大值还大吗？据此检查 A 选项。',
      },
      {
        level: 3,
        stage: '峰到峰读周期',
        prompt: '相邻两个正向波峰出现在 $0.01\\text{ s}$ 和 $0.03\\text{ s}$，周期 $T$ 和频率 $f$ 各是多少？',
      },
    ],
    microVariant: {
      title: '微变式：若该波形改为标准正弦交流电',
      statement: '若保持峰值 $U_m = 200\\text{ V}$、周期 $T = 0.02\\text{ s}$ 不变，将波形改为标准正弦交流电，有效值和瞬时值表达式各是多少？',
      oralRequirement: '口述有效值数值及正弦表达式中的角频率 $\\omega$。',
      referenceApproach:
        '正弦交流电有效值 $U = \\frac{200}{\\sqrt{2}} = 100\\sqrt{2}\\text{ V}$，角频率 $\\omega = 2\\pi f = 100\\pi\\text{ rad/s}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道交流电读图题藏着两个经典小坑：峰峰值冒充峰值、半周期冒充周期。先看纵轴峰值和有效值！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '判别峰值与有效值',
        prompt: '图像纵轴最大值是多少？有效值可能达到 $200\\sqrt{2}\\text{ V}$ 吗？',
        expectedKeywords: ['200', '不可能', '不能'],
        successFeedback: '准确！最大值是 $200\\text{ V}$，有效值一定小于 $200\\text{ V}$，A、B 都错。',
        diagnostics: {
          missed_condition: '纵轴最高点标的是 $200$，不是 $400$。',
          wrong_model: '有效值反映热效应，不可能大于峰值 $U_m$。',
          tool_conversion_stuck: '对照 $0$ 刻度线看正向最高值即可读出 $U_m$。',
          calculation_slip: '$U_m = 200\\text{ V}$，A 和 B 均错误。',
        },
      },
      {
        id: 'cp-2',
        title: '读取周期与频率',
        prompt: '相邻两波峰在 $0.01\\text{ s}$ 和 $0.03\\text{ s}$，周期 $T$ 和频率 $f$ 各是多少？选哪一项？',
        expectedKeywords: ['0.02', '50', 'C'],
        successFeedback: '通关！$T = 0.02\\text{ s}$，$f = 50\\text{ Hz}$，选 C。',
        diagnostics: {
          missed_condition: '从波谷到波峰只是半个周期。',
          wrong_model: '周期是完成一次完整周期性变化的时间，用峰到峰最稳。',
          tool_conversion_stuck: '$f = 1/T = 1/0.02$。',
          calculation_slip: '频率为 $50\\text{ Hz}$，对应 C。',
        },
      },
    ],
    closingSummary: [
      '第一，交流电最大值只看单侧波峰到零线的距离，别把正负全幅（峰峰值）当最大值。',
      '第二，任何交流电的有效值都满足 $U_{\\text{效}} \\le U_m$，绝不可能出现 $U_m\\sqrt{2}$。',
      '第三，读周期优先找相邻两个波峰（或波谷）做差，再由 $f = 1/T$ 算频率。',
    ],
    variantQuestion:
      '如果该发电机改成输出相同峰值 $200\\text{ V}$ 的标准正弦交流电，口述它的有效值是多少？',
  },
}
