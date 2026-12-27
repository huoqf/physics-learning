import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2026_01: GaokaoProblem = {
  id: 'prob-2026-hubei-01',
  subject: 'physics',
  year: 2026,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 1,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '商用堆生产钇 90 玻璃微球的核反应守恒判别',
  topic: 'vibration-modern-experiment',
  topicLabel: '振动·近代·实验',
  knowledgeIds: ['nuclear-1-4'],
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/2026/2026年高考湖北卷物理高考真题（网络 收集版）（原卷版）.docx',
  sourcePages: 'P1',
  stem:
    '2025 年 6 月，我国成功掌握商用堆生产钇 90（${}_{39}^{90}\\text{Y}$）玻璃微球的技术，可实现批量化生产。在核反应堆中，${}_{39}^{90}\\text{Y}$ 由核反应 ${}_{39}^{a}\\text{Y} + {}_{b}^{1}\\text{X} \\to {}_{39}^{90}\\text{Y}$ 生成，则（　　）\n\n' +
    'A. $\\text{X}$ 是质子\n' +
    'B. $\\text{X}$ 是电子\n' +
    'C. $a = 90$\n' +
    'D. $b = 0$',
  officialAnswer: 'D. $b = 0$',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 湖北原卷版 .docx（P1）与解析版 .docx（P1）+ 公开原卷交叉核对 + 核反应质量数与电荷数守恒独立验算确认。',
  targetAnimation: {
    animId: 'anim-nuclear-reaction',
    presetParams: { mode: 1, reactionType: 1 },
    presetDescription:
      '载入核反应仿真，对比反应前后质量数与电荷数严格守恒及中子触发过程',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '核反应质量数与电荷数守恒',
          textbookModule: '选择性必修三 · 原子核',
          coreIdea:
            '任何核反应方程都同时满足“左上角质量数总和相等、左下角电荷数总和相等”，据此可唯一确定未知核素或粒子。',
          knowledgeId: 'nuclear-1-4',
          animId: 'anim-nuclear-reaction',
          animParams: { mode: 1, reactionType: 1 },
          animLabel: '打开核反应仿真',
        },
      ],
      stitchingPoints: [
        '把科技热点“商用堆生产钇 90 玻璃微球”作为外壳，内核就是最基础的双守恒列式求 $a$、$b$ 并识别粒子 $\\text{X}$。',
      ],
      disguises: [
        '用同位素符号 ${}_{39}^{a}\\text{Y}$ 和未知粒子 ${}_{b}^{1}\\text{X}$ 制造陌生感；实际上左边与右边的元素符号都是 $\\text{Y}$，电荷数立刻就能口算出 $b = 0$。',
      ],
    },
    conditionTable: [
      {
        signal: '核反应 ${}_{39}^{a}\\text{Y} + {}_{b}^{1}\\text{X} \\to {}_{39}^{90}\\text{Y}$',
        triggeredModel: '质量数守恒 + 电荷数守恒',
        hiddenTrap: '把反应物电荷数 $39$ 与质量数 $a$ 上下看反，或误以为反应前后核子种类不变',
        firstAction: '分别写出左上角 $a + 1 = 90$ 与左下角 $39 + b = 39$',
      },
      {
        signal: '选项同时考察 $\\text{X}$ 的粒子身份与 $a$、$b$ 数值',
        triggeredModel: '常见基本粒子符号（${}_{1}^{1}\\text{H}$、${}_{0}^{1}\\text{n}$、${}_{-1}^{0}\\text{e}$）',
        hiddenTrap: '质子电荷数为 $1$、电子质量数为 $0$，切勿混淆',
        firstAction: '解出 $a = 89$、$b = 0$，对应 ${}_{0}^{1}\\text{X}$ 为中子 ${}_{0}^{1}\\text{n}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：双守恒直接锁定 a 与 b',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '看到陌生的放射性医用核素别紧张，先找左右两边相同的核符号 ${}_{39}\\text{Y}$，利用左上角和左下角两条守恒方程就能瞬间拆解出全部未知量。',
        derivation:
          '由质量数守恒：$a + 1 = 90 \\implies a = 89$，故 C 错误。\n' +
          '由电荷数守恒：$39 + b = 39 \\implies b = 0$，故 D 正确。',
      },
      {
        id: 'step-2',
        title: '粒子身份核对：排除 A、B',
        scorePoint: '选项核验',
        derivation:
          '未知粒子为 ${}_{0}^{1}\\text{X}$，即质量数为 $1$、电荷数为 $0$ 的中子（${}_{0}^{1}\\text{n}$），不是质子（${}_{1}^{1}\\text{H}$）也不是电子（${}_{-1}^{0}\\text{e}$），故 A、B 均错误。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '忽略科技背景，只盯住核反应方程 ${}_{39}^{a}\\text{Y} + {}_{b}^{1}\\text{X} \\to {}_{39}^{90}\\text{Y}$ 的左上角和左下角数字。',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '根据质量数守恒列出 $a$ 的方程，再根据电荷数守恒列出 $b$ 的方程，分别解出 $a$ 与 $b$。',
      },
      {
        level: 3,
        stage: '身份确认',
        prompt: '把解出的 $b$ 代回 ${}_{b}^{1}\\text{X}$，对照质子 ${}_{1}^{1}\\text{H}$、中子 ${}_{0}^{1}\\text{n}$、电子 ${}_{-1}^{0}\\text{e}$ 核验四个选项。',
      },
    ],
    microVariant: {
      title: '微变式：若产物改为 ${}_{40}^{90}\\text{Zr}$',
      statement:
        '若核反应改为 ${}_{39}^{89}\\text{Y} + {}_{b}^{1}\\text{X} \\to {}_{40}^{90}\\text{Zr}$，求 $b$ 并判断 $\\text{X}$ 是什么粒子。',
      oralRequirement: '口述电荷数方程与粒子名称。',
      referenceApproach:
        '电荷数守恒 $39 + b = 40 \\implies b = 1$，质量数守恒 $89 + 1 = 90$，故 ${}_{1}^{1}\\text{X}$ 为质子 ${}_{1}^{1}\\text{H}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道送分起手题只考一个核心规则：核反应的双守恒。你先写出左上角质量数和左下角电荷数的两个方程，分别算出 $a$ 和 $b$ 吗？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '双守恒求 a 和 b',
        prompt: '根据 ${}_{39}^{a}\\text{Y} + {}_{b}^{1}\\text{X} \\to {}_{39}^{90}\\text{Y}$，请算出 $a$ 和 $b$ 的值。',
        expectedKeywords: ['89', '0'],
        successFeedback: '非常稳！$a = 89$、$b = 0$，D 选项直接锁定。',
        diagnostics: {
          missed_condition: '注意左边和右边都是 39 号元素 $\\text{Y}$，电荷数已经相等。',
          wrong_model: '核反应遵循质量数（左上角）与电荷数（左下角）分别守恒。',
          tool_conversion_stuck: '列式：$a + 1 = 90$，以及 $39 + b = 39$。',
          calculation_slip: '核对减法：$90 - 1 = 89$，$39 - 39 = 0$。',
        },
      },
      {
        id: 'cp-2',
        title: '识别粒子 X',
        prompt: '那 ${}_{0}^{1}\\text{X}$ 是什么粒子？最终选哪个选项？',
        expectedKeywords: ['中子', 'D'],
        successFeedback: '漂亮通关！${}_{0}^{1}\\text{n}$ 是中子，选 D。',
        diagnostics: {
          missed_condition: '质量数为 1、电荷数为 0，不带电但有核子数。',
          wrong_model: '质子电荷数为 1，电子质量数为 0 且电荷数为 -1，都不符合 ${}_{0}^{1}\\text{X}$。',
          tool_conversion_stuck: '记住三种常见粒子：质子 ${}_{1}^{1}\\text{H}$、中子 ${}_{0}^{1}\\text{n}$、电子 ${}_{-1}^{0}\\text{e}$。',
          calculation_slip: '重新对照选项字母：$b = 0$ 对应选项 D。',
        },
      },
    ],
    closingSummary: [
      '第一，遇到新材料或核技术背景，先剥离文字外壳，直接提取核反应方程。',
      '第二，核反应方程左右两边的左上角（质量数）和左下角（电荷数）必须分别相等。',
      '第三，熟悉质子 ${}_{1}^{1}\\text{H}$、中子 ${}_{0}^{1}\\text{n}$、电子 ${}_{-1}^{0}\\text{e}$ 的标准书写。',
    ],
    variantQuestion:
      '如果产物变成 ${}_{40}^{90}\\text{Zr}$，口述此时 ${}_{b}^{1}\\text{X}$ 是什么粒子？',
  },
}
