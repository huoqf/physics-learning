import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2026_01: GaokaoProblem = {
  id: 'prob-2026-shandong-01',
  subject: 'physics',
  year: 2026,
  province: '山东',
  paper: '山东卷',
  questionNumber: 1,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '钍-铀核燃料转换中间核素双核反应守恒判别',
  topic: 'vibration-modern-experiment',
  topicLabel: '振动·近代·实验',
  knowledgeIds: ['nuclear-1-4'],
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/山东/2026年高考物理试卷（山东）（教师版）.pdf',
  sourcePages: 'P1',
  stem:
    '我国钍资源丰富并成功实现了钍-铀核燃料转换，开辟了核燃料供应的新途径。转换过程的中间核素 ${}_{91}^{233}\\text{Pa}$ 可能会经历两种核反应，反应式为 ${}_{91}^{233}\\text{Pa} + \\text{X} \\to {}_{91}^{234}\\text{Pa}$，${}_{91}^{233}\\text{Pa} \\to {}_{92}^{233}\\text{U} + \\text{Y}$，则 $\\text{X}$、$\\text{Y}$ 分别是（　　）\n\n' +
    'A. ${}_{-1}^{0}\\text{e}$、${}_{0}^{1}\\text{n}$\n' +
    'B. ${}_{0}^{1}\\text{n}$、${}_{1}^{1}\\text{H}$\n' +
    'C. ${}_{0}^{1}\\text{n}$、${}_{-1}^{0}\\text{e}$\n' +
    'D. ${}_{-1}^{0}\\text{e}$、${}_{1}^{1}\\text{H}$',
  officialAnswer: 'C. ${}_{0}^{1}\\text{n}$、${}_{-1}^{0}\\text{e}$',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 山东卷教师版 .pdf（P1）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-nuclear-reaction',
    presetParams: { mode: 1, reactionType: 1 },
    presetDescription: '载入核反应仿真，回顾反应前后质量数与电荷数分别守恒的规律',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '核反应质量数与电荷数守恒',
          textbookModule: '选择性必修三 · 原子核',
          coreIdea: '反应方程左右两侧的质量数（左上角）之和与电荷数（左下角）之和必须分别相等。',
          knowledgeId: 'nuclear-1-4',
          animId: 'anim-nuclear-reaction',
          animParams: { mode: 1, reactionType: 1 },
          animLabel: '打开核反应仿真',
        },
      ],
      stitchingPoints: [
        '将中子俘获与 $\\beta$ 衰变两条核反应并排放在“钍-铀转换”科技背景中，考查基本粒子符号识别。',
      ],
      disguises: [
        '选项 A 将 $\\text{X}$ 与 $\\text{Y}$ 的顺序故意对调，须按先后顺序一一对应。',
      ],
    },
    conditionTable: [
      {
        signal: '${}_{91}^{233}\\text{Pa} + \\text{X} \\to {}_{91}^{234}\\text{Pa}$',
        triggeredModel: '双守恒求 $\\text{X}$',
        hiddenTrap: '把质量数与电荷数上下看反',
        firstAction: '算 $A_X = 234 - 233 = 1$，$Z_X = 91 - 91 = 0$，得中子 ${}_{0}^{1}\\text{n}$',
      },
      {
        signal: '${}_{91}^{233}\\text{Pa} \\to {}_{92}^{233}\\text{U} + \\text{Y}$',
        triggeredModel: '双守恒求 $\\text{Y}$',
        hiddenTrap: '漏掉负号写成质子 ${}_{1}^{1}\\text{H}$',
        firstAction: '算 $A_Y = 233 - 233 = 0$，$Z_Y = 91 - 92 = -1$，得电子 ${}_{-1}^{0}\\text{e}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：逐式使用双守恒锁定 X 与 Y 的上下标',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '见到陌生重核素直接剥离元素名称，只盯住反应箭头两侧的左上角和左下角数字，两条减法立刻锁死粒子身份。',
        derivation:
          '对第一个反应 ${}_{91}^{233}\\text{Pa} + \\text{X} \\to {}_{91}^{234}\\text{Pa}$：\n' +
          '质量数守恒：$233 + A_X = 234 \\implies A_X = 1$；电荷数守恒：$91 + Z_X = 91 \\implies Z_X = 0$，故 $\\text{X}$ 为中子 ${}_{0}^{1}\\text{n}$。\n' +
          '对第二个反应 ${}_{91}^{233}\\text{Pa} \\to {}_{92}^{233}\\text{U} + \\text{Y}$：\n' +
          '质量数守恒：$233 = 233 + A_Y \\implies A_Y = 0$；电荷数守恒：$91 = 92 + Z_Y \\implies Z_Y = -1$，故 $\\text{Y}$ 为电子 ${}_{-1}^{0}\\text{e}$。\n' +
          '故选 C。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '识别 X',
        prompt: '第一个反应前后电荷数都是 $91$，质量数增加了 $1$，则 $\\text{X}$ 的上下标是多少？',
      },
      {
        level: 2,
        stage: '识别 Y',
        prompt: '第二个反应质量数没变，电荷数从 $91$ 变成了 $92$，则 $\\text{Y}$ 的电荷数是多少？',
      },
      {
        level: 3,
        stage: '核对顺序',
        prompt: '对照中子 ${}_{0}^{1}\\text{n}$ 与电子 ${}_{-1}^{0}\\text{e}$ 的先后顺序，确认正确选项。',
      },
    ],
    microVariant: {
      title: '微变式：若 ²³⁴Pa 再次发生 β⁻ 衰变',
      statement: '写出 ${}_{91}^{234}\\text{Pa}$ 发生一次 $\\beta$ 衰变生成铀同位素的方程。',
      oralRequirement: '口述生成核的电荷数与质量数。',
      referenceApproach:
        '电荷数加 $1$ 变为 $92$，质量数不变仍为 $234$，即 ${}_{91}^{234}\\text{Pa} \\to {}_{92}^{234}\\text{U} + {}_{-1}^{0}\\text{e}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道核反应起手题只考两条铁律：左上角质量数守恒、左下角电荷数守恒。请分别写出 X 和 Y！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '确定 X 和 Y 的身份',
        prompt: '由两个核反应方程算出 $\\text{X}$ 和 $\\text{Y}$ 的上下标，它们各是什么粒子？选哪个选项？',
        expectedKeywords: ['中子', '电子', 'C'],
        successFeedback: '通关！$\\text{X}$ 是中子 ${}_{0}^{1}\\text{n}$，$\\text{Y}$ 是电子 ${}_{-1}^{0}\\text{e}$，选 C。',
        diagnostics: {
          missed_condition: '注意选项 A 的顺序与题目要求相反。',
          wrong_model: '核反应左右质量数之和相等、电荷数之和相等。',
          tool_conversion_stuck: '$Z_Y = 91 - 92 = -1$，对应电子 ${}_{-1}^{0}\\text{e}$。',
          calculation_slip: '$\\text{X}$ 为 ${}_{0}^{1}\\text{n}$，$\\text{Y}$ 为 ${}_{-1}^{0}\\text{e}$，选 C。',
        },
      },
    ],
    closingSummary: [
      '第一，处理核反应方程先剥离科技背景，直接对左上角和左下角列守恒式。',
      '第二，电荷数为 $0$、质量数为 $1$ 是中子 ${}_{0}^{1}\\text{n}$；电荷数为 $-1$、质量数为 $0$ 是电子 ${}_{-1}^{0}\\text{e}$。',
      '第三，最后务必回头核对选项中粒子的先后顺序。',
    ],
    variantQuestion:
      '如果 ${}_{91}^{234}\\text{Pa}$ 再发生一次 $\\beta$ 衰变，口述生成核的质量数和电荷数。',
  },
}
