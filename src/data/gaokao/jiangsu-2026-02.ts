import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2026_02: GaokaoProblem = {
  id: 'prob-2026-jiangsu-02',
  subject: 'physics',
  year: 2026,
  province: '江苏',
  paper: '江苏卷',
  questionNumber: 2,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '直流特高压输电电流减半的线损功率比例',
  topic: 'electrostatics-circuits',
  topicLabel: '电场与恒定电流',
  knowledgeIds: ['electricity-5-4'],
  masterModelId: 'model-transformer-transmission',
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/江苏/2026年高考物理试卷（江苏）（教师版）.pdf',
  sourcePages: 'P1',
  stem:
    '直流特高压远距离输电时，若输送的电功率保持不变，输电电流减小一半，则输电线上的电阻造成的电功率损失是原来的（　　）\n\n' +
    'A. $\\frac{1}{2}$\n' +
    'B. $\\frac{1}{4}$\n' +
    'C. $\\frac{1}{8}$\n' +
    'D. $\\frac{1}{16}$',
  officialAnswer: 'B. $\\frac{1}{4}$',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 江苏卷教师版 .pdf（P1）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-power-transmission',
    presetParams: { mode: 0, P1: 100, U2: 11, r: 10, k: 0.02, N: 10, showIdeal: 0 },
    presetDescription: '载入远距离输电仿真，观察输电电流与导线热损耗 P_损 = I²R 的平方关系',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '远距离输电热功率损耗',
          textbookModule: '选择性必修二 · 电能的输送',
          coreIdea: '输电线电阻 $R$ 恒定时，线上损失的电功率 $P_{\\text{损}} = I^2 R$，与输电电流的**平方**成正比。',
          knowledgeId: 'electricity-5-4',
          animId: 'anim-power-transmission',
          animParams: { mode: 0, P1: 100, U2: 11, r: 10, k: 0.02, N: 10, showIdeal: 0 },
          animLabel: '打开远距离输电动画',
        },
      ],
      stitchingPoints: [
        '直接利用焦耳定律 $P_{\\text{损}} = I^2 R$ 推导比例，无需多余中间量。',
      ],
      disguises: [
        '“输送的电功率保持不变”用于暗示升压使电流减半，计算时切勿把电流减半误算为功率减半。',
      ],
    },
    conditionTable: [
      {
        signal: '输电电流减小一半（$I\' = \\frac{1}{2}I$）',
        triggeredModel: '$P_{\\text{损}} = I^2 R$',
        hiddenTrap: '忘记平方误选 $\\frac{1}{2}$',
        firstAction: '算 $\\frac{P_{\\text{损}}\'}{P_{\\text{损}}} = \\left(\\frac{1}{2}\\right)^2 = \\frac{1}{4}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：锁定损耗功率与电流平方成正比',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '输电线总电阻 $R$ 不变，题目直接给了电流减半，用 $P_{\\text{损}} = I^2 R$ 一步平方即可得出结果。',
        derivation:
          '设输电线总电阻为 $R$，原来输电电流为 $I$，则损失功率为 $P_{\\text{损}} = I^2 R$。\n' +
          '当输电电流减小一半，即 $I\' = \\frac{1}{2}I$ 时：\n' +
          '$$P_{\\text{损}}\' = (I\')^2 R = \\left(\\frac{1}{2}I\\right)^2 R = \\frac{1}{4}I^2 R = \\frac{1}{4}P_{\\text{损}}$$\n' +
          '故选 B。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '选准公式',
        prompt: '已知输电线电流和电阻不变，计算输电线发热损失功率用哪一个公式？',
      },
      {
        level: 2,
        stage: '平方运算',
        prompt: '将 $I\' = \\frac{1}{2}I$ 代入 $P_{\\text{损}} = I^2 R$，注意括号里的 $\\frac{1}{2}$ 要平方！',
      },
      {
        level: 3,
        stage: '核对选项',
        prompt: '对照四个分数选项确认答案。',
      },
    ],
    microVariant: {
      title: '微变式：若改为输送电压提高到原来的 3 倍',
      statement: '输送功率不变，若把直流输电电压提高到原来的 $3$ 倍，输电线损耗功率变为原来的几分之几？',
      oralRequirement: '口述电流倍数与平方后的损耗倍数。',
      referenceApproach:
        '由 $P = UI$ 知电压变 $3$ 倍则电流降为 $\\frac{1}{3}$，故线损变为原来的 $\\left(\\frac{1}{3}\\right)^2 = \\frac{1}{9}$。',
    },
  },
  coachScript: {
    openingMessage:
      '远距离输电的核心口诀就是“电流平方决定线损”。直接代入 $P_{\\text{损}} = I^2 R$ 算一下吧！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '计算损耗功率比例',
        prompt: '输电线电阻不变，输电电流减小一半，损失的电功率变为原来的几分之几？选哪一项？',
        expectedKeywords: ['1/4', 'B'],
        successFeedback: '通关！$(1/2)^2 = 1/4$，选 B。',
        diagnostics: {
          missed_condition: '公式是 $P_{\\text{损}} = I^2 R$，不是与 $I$ 成正比。',
          wrong_model: '电流变为原来的 $\\frac{1}{2}$，平方后为 $\\frac{1}{4}$。',
          tool_conversion_stuck: '算 $\\left(\\frac{1}{2}\\right)^2$。',
          calculation_slip: '对应选项 B。',
        },
      },
    ],
    closingSummary: [
      '第一，远距离输电线上电阻的发热损耗恒为 $P_{\\text{损}} = I^2 R$。',
      '第二，电流降为原来的 $\\frac{1}{n}$，线损就降为原来的 $\\frac{1}{n^2}$。',
      '第三，切忌误用 $\\frac{U^2}{R}$（那里的 $U$ 是线压降而非总输电电压）。',
    ],
    variantQuestion:
      '如果输送功率不变、把输电电压提高到原来的 $3$ 倍，口述线损变成原来的几分之几？',
  },
}
