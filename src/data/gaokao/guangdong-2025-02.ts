import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2025_02: GaokaoProblem = {
  id: 'prob-2025-guangdong-02',
  subject: 'physics',
  year: 2025,
  province: '广东',
  paper: '广东卷',
  questionNumber: 2,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '光伏电站升压远距离输电电流与线路电压损失',
  topic: 'electromagnetic-induction',
  topicLabel: '电磁感应与交变电流',
  knowledgeIds: ['electricity-5-3', 'electricity-5-4'],
  masterModelId: 'model-transformer-transmission',
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/广东/2025年高考物理试卷（广东）（教师版）.pdf',
  sourcePages: 'P1',
  diagramId: 'prob-2025-guangdong-02',
  stem:
    '如图所示。某光伏电站输出功率 $1000\\text{ kW}$、电压 $400\\text{ V}$ 的交流电，经理想变压器升压至 $10\\text{ kV}$ 后，通过输电线输送到变电站，输电线的等效电阻 $R$ 为 $5\\,\\Omega$。下列说法正确的是（　　）\n\n' +
    'A. 变压器原、副线圈匝数比为 $1 : 100$\n' +
    'B. 输电线上由 $R$ 造成的电压损失为 $500\\text{ V}$\n' +
    'C. 变压器原线圈中的电流为 $100\\text{ A}$\n' +
    'D. 变压器原、副线圈中电流的频率不同',
  officialAnswer: 'B',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 广东卷教师版 .pdf（P1）+ 原扫描参考答案卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-power-transmission',
    presetParams: { mode: 0, P1: 1000, U2: 10, r: 5 },
    presetDescription: '载入远距离输电动画，观察升压电压、输电电流与线路电压损失的关系',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '理想变压器变压比与功率守恒',
          textbookModule: '选择性必修二 · 变压器',
          coreIdea: '理想变压器 $\\frac{n_1}{n_2} = \\frac{U_1}{U_2}$、$P_1 = P_2$，且不改变交变电流的频率。',
          knowledgeId: 'electricity-5-3',
        },
        {
          name: '远距离输电线路电压损失',
          textbookModule: '选择性必修二 · 电能的输送',
          coreIdea: '由输电电流 $I_2 = \\frac{P}{U_2}$ 计算线路电压损失 $\\Delta U = I_2 R$，严禁用 $U_2$ 直接除以 $R$。',
          knowledgeId: 'electricity-5-4',
          animId: 'anim-power-transmission',
          animParams: { mode: 0, P1: 1000, U2: 10, r: 5 },
          animLabel: '打开远距离输电动画',
        },
      ],
      stitchingPoints: [
        '将单位 kW、kV 换算成标准单位 W、V，按“先求匝数比 → 再求原副电流 → 最后算线路压降”的顺序核验四项。',
      ],
      disguises: [
        'C 项把副线圈输电电流 $100\\text{ A}$ 冒充成原线圈电流（实际原线圈电流高达 $2500\\text{ A}$）。',
      ],
    },
    conditionTable: [
      {
        signal: '$P = 1000\\text{ kW}, U_1 = 400\\text{ V}, U_2 = 10\\text{ kV}$',
        triggeredModel: '理想变压器公式',
        hiddenTrap: '务必先统一单位：$1000\\text{ kW} = 10^6\\text{ W}$，$10\\text{ kV} = 10^4\\text{ V}$',
        firstAction: '算 $n_1/n_2 = 400/10000 = 1/25$，$I_1 = 10^6/400 = 2500\\text{ A}$，$I_2 = 10^6/10^4 = 100\\text{ A}$',
      },
      {
        signal: '等效电阻 $R = 5\\,\\Omega$',
        triggeredModel: '输电线压降 $\\Delta U = I_2 R$',
        hiddenTrap: '用副线圈电流 $I_2$ 而非原线圈电流 $I_1$',
        firstAction: '$\\Delta U = 100 \\times 5\\text{ V} = 500\\text{ V}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：统一国际单位并依次算出匝数比、电流与压降',
        scorePoint: '4 分',
        isDecisiveMove: true,
        motivation:
          '远距离输电选择题最怕 kW/kV 漏零或原副线圈电流搞混，先把 $P=10^6\\text{ W}, U_1=400\\text{ V}, U_2=10^4\\text{ V}$ 写在草稿纸最上面，四项一眼判定。',
        derivation:
          'A. 理想变压器匝数比 $\\frac{n_1}{n_2} = \\frac{U_1}{U_2} = \\frac{400}{10000} = \\frac{1}{25}$，A 错误。\n' +
          'B. 副线圈输电电流 $I_2 = \\frac{P}{U_2} = \\frac{10^6}{10^4}\\text{ A} = 100\\text{ A}$，线路电压损失 $\\Delta U = I_2 R = 100 \\times 5\\text{ V} = 500\\text{ V}$，B 正确。\n' +
          'C. 原线圈电流 $I_1 = \\frac{P}{U_1} = \\frac{10^6}{400}\\text{ A} = 2500\\text{ A}$，C 错误。\n' +
          'D. 理想变压器不改变交变电流的频率，D 错误。\n' +
          '故选 B。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '单位换算',
        prompt: '$1000\\text{ kW}$ 和 $10\\text{ kV}$ 分别等于多少 $\\text{W}$ 和多少 $\\text{V}$？',
      },
      {
        level: 2,
        stage: '求输电电流',
        prompt: '由 $P = U_2 I_2$ 求出输电线上的电流 $I_2$，再与原线圈电流 $I_1 = P/U_1$ 区分。',
      },
      {
        level: 3,
        stage: '算电压损失',
        prompt: '用 $\\Delta U = I_2 R$ 计算输电线电阻造成的电压损失。',
      },
    ],
    microVariant: {
      title: '微变式：求输电线上的功率损失与输电效率',
      statement: '根据本题数据，计算输电线上的热功率损失 $\\Delta P$ 及输电效率 $\\eta$。',
      oralRequirement: '口述计算公式与结果。',
      referenceApproach:
        '$\\Delta P = I_2^2 R = 100^2 \\times 5\\text{ W} = 50\\text{ kW}$，输电效率 $\\eta = \\frac{P - \\Delta P}{P} = \\frac{950}{1000} = 95\\%$。',
    },
  },
  coachScript: {
    openingMessage:
      '远距离输电基础题，先统一单位：$P = 10^6\\text{ W}$、$U_1 = 400\\text{ V}$、$U_2 = 10^4\\text{ V}$。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '算原副线圈电流与压降',
        prompt: '理想变压器原、副线圈匝数比是多少？输电电流 $I_2$ 和电阻 $R=5\\,\\Omega$ 上的电压损失 $\\Delta U$ 各是多少？',
        expectedKeywords: ['100', '500'],
        successFeedback: '精准！$n_1:n_2 = 1:25$，$I_2 = 100\\text{ A}$，$\\Delta U = 500\\text{ V}$。',
        diagnostics: {
          missed_condition: '把 $10\\text{ kV}$ 化成 $10000\\text{ V}$ 再计算。',
          wrong_model: '电压损失用 $\\Delta U = I_2 R$，不要误用原线圈电流。',
          tool_conversion_stuck: '先算 $I_2 = 10^6 / 10^4 = 100\\text{ A}$，再乘 $5\\,\\Omega$。',
          calculation_slip: '$100 \\times 5 = 500\\text{ V}$。',
        },
      },
      {
        id: 'cp-2',
        title: '确认选项',
        prompt: '变压器改变频率吗？本题正确选项是哪个？',
        expectedKeywords: ['B'],
        successFeedback: '通关！变压器不改变频率，故选 B。',
        diagnostics: {
          missed_condition: '原线圈电流是 $2500\\text{ A}$，C 项错把副线圈电流安到原线圈上。',
          wrong_model: '变压器只改变电压和电流，不改变频率。',
          tool_conversion_stuck: '排除 A、C、D 选 B。',
          calculation_slip: '核对选项字母为 B。',
        },
      },
    ],
    closingSummary: [
      '第一，远距离输电第一步永远是统一国际单位（kW → W，kV → V）。',
      '第二，分清原线圈电流 $I_1$ 与输电电流 $I_2$，线路损失 $\\Delta U = I_2 R$、$\\Delta P = I_2^2 R$ 只用 $I_2$。',
      '第三，理想变压器既不损失功率也不改变交流电频率。',
    ],
    variantQuestion:
      '如果将输电电压从 $10\\text{ kV}$ 再提高到 $20\\text{ kV}$，输电线上的热功率损失会变为原来的几分之几？',
  },
}
