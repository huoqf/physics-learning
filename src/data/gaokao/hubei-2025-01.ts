import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2025_01: GaokaoProblem = {
  id: 'prob-2025-hubei-01',
  subject: 'physics',
  year: 2025,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 1,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: 'PET 显像核素氟 18 衰变方程与半衰期判别',
  topic: 'vibration-modern-experiment',
  topicLabel: '振动·近代·实验',
  knowledgeIds: ['nuclear-1-2', 'nuclear-1-4'],
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2025年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P1',
  stem:
    'PET（正电子发射断层成像）是核医学科重要的影像学诊断工具，其检查原理是将含放射性同位素（如 ${}_{9}^{18}\\text{F}$）的物质注入人体参与人体代谢，从而达到诊断的目的。${}_{9}^{18}\\text{F}$ 的衰变方程为 ${}_{9}^{18}\\text{F} \\to \\text{X} + {}_{+1}^{0}\\text{e} + {}_{0}^{0}\\nu$，其中 ${}_{0}^{0}\\nu$ 是中微子。已知 ${}_{9}^{18}\\text{F}$ 的半衰期是 $110\\text{ min}$。下列说法正确的是（　　）\n\n' +
    'A. $\\text{X}$ 为 ${}_{8}^{17}\\text{O}$\n' +
    'B. 该反应为核聚变反应\n' +
    'C. $1\\text{ g}$ ${}_{9}^{18}\\text{F}$ 经 $110\\text{ min}$ 剩下 $0.5\\text{ g}$ ${}_{9}^{18}\\text{F}$\n' +
    'D. 该反应产生的 ${}_{0}^{0}\\nu$ 在磁场中会发生偏转',
  officialAnswer: 'C',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025年高考物理试卷（湖北）（解析卷）.docx（P1）+ 公开原卷交叉核对 + 独立核反应守恒与半衰期验算确认。',
  targetAnimation: {
    animId: 'anim-nuclear-half-life',
    presetParams: { halfLife: 4.0, initCount: 100 },
    presetDescription:
      '载入放射性原子核半衰期仿真，观察经过一个半衰期后剩余未衰变核素质量减半的统计规律',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '原子核衰变与半衰期',
          textbookModule: '选择性必修三 · 原子核',
          coreIdea:
            '半衰期 $\\tau$ 是大量放射性原子核有半数发生衰变所需的时间，经过 $n$ 个半衰期后剩余未衰变质量 $m = m_0\\left(\\frac{1}{2}\\right)^n$。',
          knowledgeId: 'nuclear-1-2',
          animId: 'anim-nuclear-half-life',
          animParams: { halfLife: 4.0, initCount: 100 },
          animLabel: '打开半衰期仿真',
        },
        {
          name: '核反应质量数与电荷数守恒',
          textbookModule: '选择性必修三 · 原子核',
          coreIdea:
            '衰变方程左右两侧质量数之和相等、电荷数之和相等；正电子 ${}_{+1}^{0}\\text{e}$ 与中微子 ${}_{0}^{0}\\nu$ 质量数均为 $0$，因此 $\\text{X}$ 质量数仍为 $18$、电荷数为 $8$。',
          knowledgeId: 'nuclear-1-4',
        },
      ],
      stitchingPoints: [
        '以医学影像 PET 为情境外壳，把“双守恒求未知核”“衰变与聚变辨析”“半衰期定义”“中微子是否带电受洛伦兹力”四个基础点打包在一道单选题里。',
      ],
      disguises: [
        '选项 A 刻意把 ${}_{8}^{18}\\text{O}$ 写成 ${}_{8}^{17}\\text{O}$，考查是否误减了质量数；选项 D 借用不常见的中微子符号 ${}_{0}^{0}\\nu$，其实左下角 $0$ 已经直接说明它不带电。',
      ],
    },
    conditionTable: [
      {
        signal: '衰变方程 ${}_{9}^{18}\\text{F} \\to \\text{X} + {}_{+1}^{0}\\text{e} + {}_{0}^{0}\\nu$',
        triggeredModel: '质量数守恒 + 电荷数守恒',
        hiddenTrap: '正电子 ${}_{+1}^{0}\\text{e}$ 电荷数为 $+1$、质量数为 $0$，切勿将质量数误减 $1$',
        firstAction: '写下 $18 = A + 0 + 0$ 与 $9 = Z + 1 + 0$，得 $\\text{X}$ 为 ${}_{8}^{18}\\text{O}$',
      },
      {
        signal: '单个原子核自发放出正电子转化为另一种原子核',
        triggeredModel: '放射性衰变（$\\beta^+$ 衰变）与核聚变区分',
        hiddenTrap: '核聚变是轻核结合成较重核，不是单核自发衰变',
        firstAction: '直接判定选项 B 错误',
      },
      {
        signal: '半衰期 $110\\text{ min}$，$1\\text{ g}$ 经过 $110\\text{ min}$',
        triggeredModel: '半衰期公式 $m = m_0(1/2)^{t/T}$',
        hiddenTrap: '半衰期针对的是**大量**原子核剩余未衰变的 ${}_{9}^{18}\\text{F}$，并非总质量减半',
        firstAction: '计算 $t/T = 1$，剩下 $0.5\\text{ g}$ ${}_{9}^{18}\\text{F}$',
      },
      {
        signal: '中微子符号 ${}_{0}^{0}\\nu$ 在磁场中是否偏转',
        triggeredModel: '洛伦兹力产生条件（带电且运动）',
        hiddenTrap: '只有带电粒子在磁场中才受洛伦兹力',
        firstAction: '看左下角电荷数 $0$，判定不带电、不偏转',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '双守恒判定未知核 X 与反应类型',
        scorePoint: '选项 A、B',
        derivation:
          '由质量数守恒得 $A = 18 - 0 - 0 = 18$，由电荷数守恒得 $Z = 9 - 1 - 0 = 8$，故 $\\text{X}$ 为 ${}_{8}^{18}\\text{O}$，选项 A 错误。\n' +
          '该反应是单个原子核自发转变为另一原子核并放出正电子，属于放射性衰变（$\\beta^+$ 衰变），不是轻核结合成重核的核聚变，选项 B 错误。',
      },
      {
        id: 'step-2',
        title: '胜负手：半衰期定义与中微子电性核验',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '遇到陌生粒子符号时，不要被名字吓住——角标就是物理说明书。左下角为 $0$ 直接说明中微子不带电；再结合 $110\\text{ min}$ 恰好等于一个半衰期，即可稳选 C。',
        derivation:
          '${}_{9}^{18}\\text{F}$ 的半衰期为 $110\\text{ min}$，$1\\text{ g}$ ${}_{9}^{18}\\text{F}$ 经 $110\\text{ min}$ 即一个半衰期后，剩余未衰变的 ${}_{9}^{18}\\text{F}$ 质量为 $1\\text{ g}\\times\\frac{1}{2} = 0.5\\text{ g}$，选项 C 正确。\n' +
          '中微子 ${}_{0}^{0}\\nu$ 的电荷数为 $0$，不带电，在磁场中不受洛伦兹力作用，不会发生偏转，选项 D 错误。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先核对衰变方程 ${}_{9}^{18}\\text{F} \\to \\text{X} + {}_{+1}^{0}\\text{e} + {}_{0}^{0}\\nu$ 左上角与左下角之和，写出 $\\text{X}$ 的质量数和电荷数。',
      },
      {
        level: 2,
        stage: '概念区分',
        prompt: '回忆核聚变与放射性衰变的定义差异：左边只有一个 ${}_{9}^{18}\\text{F}$ 核，这属于哪一类？',
      },
      {
        level: 3,
        stage: '半衰期与洛伦兹力',
        prompt: '题目给的 $110\\text{ min}$ 刚好等于几个半衰期？中微子 ${}_{0}^{0}\\nu$ 的电荷数是多少？',
      },
    ],
    microVariant: {
      title: '微变式：经过 220 min 后剩余多少？',
      statement: '若 $2\\text{ g}$ ${}_{9}^{18}\\text{F}$ 经过 $220\\text{ min}$，还剩下多少克 ${}_{9}^{18}\\text{F}$？',
      oralRequirement: '口述经过了几个半衰期以及剩余质量计算过程。',
      referenceApproach:
        '$220\\text{ min}$ 为 $2$ 个半衰期，故剩余未衰变的 ${}_{9}^{18}\\text{F}$ 质量为 $2\\times\\left(\\frac{1}{2}\\right)^2 = 0.5\\text{ g}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道 2025 湖北开场题以 PET 显像为背景，考的都是核物理最基础的概念。先帮我用质量数与电荷数守恒算出 $\\text{X}$ 是什么核？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '双守恒求 X',
        prompt: '在 ${}_{9}^{18}\\text{F} \\to \\text{X} + {}_{+1}^{0}\\text{e} + {}_{0}^{0}\\nu$ 中，$\\text{X}$ 的质量数和电荷数分别是多少？',
        expectedKeywords: ['18', '8'],
        successFeedback: '很准！$\\text{X}$ 是 ${}_{8}^{18}\\text{O}$，所以选项 A 写成 17 错啦。',
        diagnostics: {
          missed_condition: '正电子 ${}_{+1}^{0}\\text{e}$ 和中微子 ${}_{0}^{0}\\nu$ 的左上角质量数都是 0。',
          wrong_model: '核反应左右两侧左上角质量数之和相等、左下角电荷数之和相等。',
          tool_conversion_stuck: '分别算 $18 - 0 - 0$ 和 $9 - 1 - 0$。',
          calculation_slip: '核对减法：质量数 18，电荷数 8。',
        },
      },
      {
        id: 'cp-2',
        title: '判断半衰期与偏转',
        prompt: '$1\\text{ g}$ ${}_{9}^{18}\\text{F}$ 经一个半衰期剩多少？中微子 ${}_{0}^{0}\\nu$ 在磁场中偏转吗？最终选哪个选项？',
        expectedKeywords: ['0.5', 'C'],
        successFeedback: '稳稳通关！剩 $0.5\\text{ g}$，中微子不带电不偏转，答案是 C。',
        diagnostics: {
          missed_condition: '看清中微子符号左下角是 0，说明不带电。',
          wrong_model: '经过 1 个半衰期剩余未衰变核素质量变为原来的一半；只有带电粒子才受洛伦兹力。',
          tool_conversion_stuck: '110 min 正好是 1 个半衰期，所以剩余质量 $m = 1\\times\\frac{1}{2}\\text{ g}$。',
          calculation_slip: '核对选项字母：剩余 $0.5\\text{ g}$ 对应选项 C。',
        },
      },
    ],
    closingSummary: [
      '第一，遇到新核素或陌生粒子，先读左下角电荷数与左上角质量数。',
      '第二，核聚变是轻核结合成较重核，单核自发放出正电子属于放射性衰变（$\\beta^+$ 衰变）。',
      '第三，半衰期是指大量某种放射性原子核有半数发生衰变的时间，不带电粒子在磁场中不偏转。',
    ],
    variantQuestion: '如果 $2\\text{ g}$ ${}_{9}^{18}\\text{F}$ 经过 $220\\text{ min}$，口述还剩下多少克 ${}_{9}^{18}\\text{F}$？',
  },
}
