import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2025_02: GaokaoProblem = {
  id: 'prob-2025-jiangsu-02',
  subject: 'physics',
  year: 2025,
  province: '江苏',
  paper: '江苏卷',
  questionNumber: 2,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '可拆变压器匝数比与接线柱选择',
  topic: 'electromagnetic-induction',
  topicLabel: '交变电流与变压器',
  knowledgeIds: ['electricity-5-3'],
  masterModelId: 'model-transformer-transmission',
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/江苏/2025年高考物理试卷（江苏）（教师版）.pdf',
  sourcePages: 'P1',
  diagramId: 'prob-2025-jiangsu-02',
  stem:
    '用图示可拆变压器进行探究实验，当变压器左侧的输入电压为 $2\\,\\text{V}$ 时，若右侧接线柱选取“0”和“4”，右侧获得 $4\\,\\text{V}$ 输出电压。则左侧接线柱选取的是（　　）\n\n' +
    'A. “0”和“2”\n' +
    'B. “2”和“8”\n' +
    'C. “2”和“14”\n' +
    'D. “8”和“14”',
  officialAnswer: 'A. “0”和“2”',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 江苏卷教师版 .pdf（P1）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-transformer',
    presetParams: { mode: 0, n1: 200, n2: 400, U1: 2, R: 50 },
    presetDescription: '载入理想变压器仿真，验证 U1/U2 = n1/n2 升压比例关系',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '理想变压器电压比与匝数比关系',
          textbookModule: '选择性必修二 · 变压器',
          coreIdea: '理想变压器满足 $\\frac{U_1}{U_2} = \\frac{n_1}{n_2}$。',
          knowledgeId: 'electricity-5-3',
          animId: 'anim-transformer',
          animParams: { mode: 0, n1: 200, n2: 400, U1: 2, R: 50 },
          animLabel: '打开理想变压器动画',
        },
      ],
      stitchingPoints: ['右侧“0”和“4”表示 400 匝，与 $U_1 : U_2 = 1 : 2$ 联立得出左侧应接 200 匝。'],
      disguises: ['用实验室实物接线柱数字（实际表示百匝数）代替直接给出匝数 $n_1, n_2$。'],
    },
    conditionTable: [
      {
        signal: '输入 $U_1 = 2\\,\\text{V}$，输出 $U_2 = 4\\,\\text{V}$',
        triggeredModel: '$\\frac{U_1}{U_2} = \\frac{n_1}{n_2}$',
        hiddenTrap: '升压变压器原线圈匝数小于副线圈匝数',
        firstAction: '算出 $\\frac{n_1}{n_2} = \\frac{1}{2}$',
      },
      {
        signal: '右侧接线柱选“0”和“4”',
        triggeredModel: '接线柱标号差对应匝数',
        hiddenTrap: '误把“2”和“8”当成 200 匝（实际是 $800 - 200 = 600$ 匝）',
        firstAction: '求 $n_1 = 400 \\times \\frac{1}{2} = 200$ 匝，选“0”和“2”',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '由电压比求出原线圈匝数并匹配接线柱',
        scorePoint: '4 分',
        isDecisiveMove: true,
        motivation: '可拆变压器接线柱标注的数值差即代表接入线圈的百匝数，先求出 $n_1$ 再找差值等于 2 的选项。',
        derivation:
          '右侧接线柱“0”和“4”对应副线圈匝数 $n_2 = 400$。由理想变压器变压公式：\n' +
          '$$\\frac{U_1}{U_2} = \\frac{n_1}{n_2} \\implies \\frac{2\\,\\text{V}}{4\\,\\text{V}} = \\frac{n_1}{400}$$\n' +
          '解得 $n_1 = 200$，因此左侧接线柱应选“0”和“2”，选 A。',
      },
    ],
    hintCards: [
      { level: 1, stage: '电压比例', prompt: '输入 $2\\,\\text{V}$、输出 $4\\,\\text{V}$，原、副线圈匝数之比是多少？' },
      { level: 2, stage: '读接线柱', prompt: '右侧选“0”和“4”代表 $400$ 匝，左侧需要多少匝？' },
      { level: 3, stage: '核对差值', prompt: '哪个选项的两个接线柱数字之差恰好等于 $2$？' },
    ],
    microVariant: {
      title: '微变式：若右侧改接“1”和“4”',
      statement: '若右侧改接“1”和“4”仍输出 $4\\,\\text{V}$，输入电压为 $2\\,\\text{V}$，左侧应需要多少匝？',
      oralRequirement: '口述所需匝数与接线柱思路。',
      referenceApproach: '$n_2 = 300$ 匝，则 $n_1 = 150$ 匝（若仅标百匝整数则无法凑出，需差值为 1.5）。',
    },
  },
  coachScript: {
    openingMessage: '实验室可拆变压器题！记住接线柱标号之差就是接入线圈的百匝数。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '确定左侧接线柱',
        prompt: '左侧 $2\\,\\text{V}$、右侧 $4\\,\\text{V}$ 且右侧接“0”和“4”（$400$ 匝），左侧应接哪两个接线柱？',
        expectedKeywords: ['0', '2', 'A'],
        successFeedback: '通关！需要 $200$ 匝，选 A（“0”和“2”）！',
        diagnostics: {
          missed_condition: '“0”和“4”对应 $400$ 匝。',
          wrong_model: '使用 $U_1/U_2 = n_1/n_2$。',
          tool_conversion_stuck: '升压时原线圈匝数更少，是副线圈的一半。',
          calculation_slip: '核对 $400 / 2 = 200$ 匝，对应“0”和“2”（A）。',
        },
      },
    ],
    closingSummary: [
      '第一，理想变压器电压之比等于匝数之比。',
      '第二，升压时原线圈匝数小于副线圈匝数。',
      '第三，可拆变压器接入匝数由两接线柱标号之差决定，不一定是单端读数。',
    ],
    variantQuestion: '若左侧接“2”和“8”，右侧接“0”和“4”，输入 $2\\,\\text{V}$ 时输出电压是多少？',
  },
}
