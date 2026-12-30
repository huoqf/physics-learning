import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2026_02: GaokaoProblem = {
  id: 'prob-2026-hunan-02',
  subject: 'physics',
  year: 2026,
  province: '湖南',
  paper: '湖南卷',
  questionNumber: 2,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '原子核 α 衰变守恒规律、穿透能力与双 α 衰变方程',
  topic: 'vibration-modern-experiment',
  topicLabel: '振动·近代·实验',
  knowledgeIds: ['nuclear-1-2', 'nuclear-1-1'],
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖南/2026年高考物理试卷（湖南）（教师版）.pdf',
  sourcePages: 'P1',
  stem:
    '关于原子核衰变，下列说法正确的是（　　）\n\n' +
    'A. 原子核发生 $\\alpha$ 衰变时，电荷数增大\n' +
    'B. 原子核发生 $\\alpha$ 衰变时，质量数增大\n' +
    'C. 衰变产生的 $\\alpha$ 粒子穿透能力强，可以穿透几厘米厚的铅板\n' +
    'D. 理论研究表明，${}_{86}^{216}\\text{Rn}$（氡核）可能在一次衰变过程中放出两个 $\\alpha$ 粒子，则其衰变方程为 ${}_{86}^{216}\\text{Rn} \\to 2{}_{2}^{4}\\text{He} + {}_{82}^{208}\\text{Pb}$',
  officialAnswer: 'D',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 湖南卷教师版 .pdf（P1）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-nuclear-decay',
    presetParams: { mode: 1, fieldType: 0, showObstacles: 1 },
    presetDescription: '载入天然放射线偏转与挡板实验仿真，直观对比 α、β、γ 射线的穿透能力差异',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '原子核 α 衰变与双守恒',
          textbookModule: '选择性必修三 · 放射性元素的衰变',
          coreIdea: '发生一次 $\\alpha$ 衰变放出 ${}_{2}^{4}\\text{He}$，母核电荷数减 $2$、质量数减 $4$；衰变方程左右电荷数与质量数分别守恒。',
          knowledgeId: 'nuclear-1-2',
          animId: 'anim-nuclear-decay',
          animParams: { mode: 1, fieldType: 0, showObstacles: 1 },
          animLabel: '打开天然放射线动画',
        },
        {
          name: '三种天然射线的穿透与电离能力',
          textbookModule: '选择性必修三 · 原子核的组成',
          coreIdea: '$\\alpha$ 粒子电离能力最强、穿透能力最弱（一张白纸即可挡住）；$\\gamma$ 射线穿透能力最强，能穿透几厘米铅板。',
          knowledgeId: 'nuclear-1-1',
        },
      ],
      stitchingPoints: [
        '把基础守恒规则与前沿“双 $\\alpha$ 衰变”假设结合，检验学生能否独立配平非典型衰变方程。',
      ],
      disguises: [
        'D 选项给出“一次放出两个 $\\alpha$ 粒子”的新奇表述，本质仍只是电荷数减 $4$、质量数减 $8$。',
      ],
    },
    conditionTable: [
      {
        signal: '$\\alpha$ 衰变时电荷数、质量数变化',
        triggeredModel: '核反应双守恒',
        hiddenTrap: '把“放出粒子”误记成电荷数或质量数增大',
        firstAction: '写 ${}_{Z}^{A}\\text{X} \\to {}_{Z-2}^{A-4}\\text{Y} + {}_{2}^{4}\\text{He}$',
      },
      {
        signal: '$\\alpha$ 粒子穿透几厘米厚铅板',
        triggeredModel: '三种射线穿透能力对比',
        hiddenTrap: '混淆电离能力与穿透能力（二者顺序恰相反）',
        firstAction: '记住穿透能力 $\\alpha < \\beta < \\gamma$，几厘米铅板对应 $\\gamma$ 射线',
      },
      {
        signal: '${}_{86}^{216}\\text{Rn} \\to 2{}_{2}^{4}\\text{He} + {}_{82}^{208}\\text{Pb}$',
        triggeredModel: '系数与上下标双重核对',
        hiddenTrap: '算两个 $\\alpha$ 粒子时漏乘系数 $2$',
        firstAction: '核对左下角 $2\\times 2 + 82 = 86$ 与左上角 $2\\times 4 + 208 = 216$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '辨析 A、B、C：衰变方向与射线穿透力',
        scorePoint: '选项排除',
        derivation:
          '$\\alpha$ 衰变放出的 $\\alpha$ 粒子为 ${}_{2}^{4}\\text{He}$。由守恒规律，衰变后子核的电荷数减少 $2$、质量数减少 $4$，故 A、B 错误。\n' +
          '$\\alpha$ 粒子电离能力很强、穿透能力极弱，一张白纸就能挡住；能穿透几厘米厚铅板的是 $\\gamma$ 射线，故 C 错误。',
      },
      {
        id: 'step-2',
        title: '胜负手：双 α 衰变方程系数双守恒核验',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '看到“理论研究表明”的新情境不要慌，任何核衰变方程都必须满足电荷数与质量数守恒，特别别忘了给两个 $\\alpha$ 粒子的上下标乘以系数 $2$。',
        derivation:
          '左边电荷数为 $86$，右边电荷数为 $2 \\times 2 + 82 = 86$；\n' +
          '左边质量数为 $216$，右边质量数为 $2 \\times 4 + 208 = 216$。\n' +
          '电荷数与质量数均守恒，故 D 正确。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '粒子符号',
        prompt: '$\\alpha$ 粒子的符号是什么？母核放出它后，电荷数和质量数是变大还是变小？',
      },
      {
        level: 2,
        stage: '穿透能力',
        prompt: '$\\alpha$、$\\beta$、$\\gamma$ 三种射线中，谁穿透能力最弱、谁最能穿铅板？',
      },
      {
        level: 3,
        stage: '双守恒验算',
        prompt: '把 D 选项右边 $2{}_{2}^{4}\\text{He}$ 的电荷数和质量数分别乘以 $2$，再与 ${}_{82}^{208}\\text{Pb}$ 相加对比左边。',
      },
    ],
    microVariant: {
      title: '微变式：同时放出 1 个 α 和 1 个 β 粒子',
      statement: '若 ${}_{86}^{216}\\text{Rn}$ 在某次连续衰变中放出 $1$ 个 $\\alpha$ 粒子和 $1$ 个 $\\beta$ 粒子，求生成新核的电荷数与质量数。',
      oralRequirement: '口述电荷数与质量数的加减运算。',
      referenceApproach:
        '$\\beta$ 粒子为 ${}_{-1}^{0}\\text{e}$，电荷数 $Z = 86 - 2 - (-1) = 85$，质量数 $A = 216 - 4 - 0 = 212$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道近代物理基础题把 $\\alpha$ 衰变规律、射线穿透力和双 $\\alpha$ 衰变方程放一起考。先检查 A、B、C 哪处概念写反了？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '判断 A、B、C 的正误',
        prompt: '放出一个 $\\alpha$ 粒子（${}_{2}^{4}\\text{He}$）时，原子核的电荷数和质量数怎么变？穿透几厘米铅板的是哪种射线？',
        expectedKeywords: ['减少', 'γ'],
        successFeedback: '准确！电荷数减 2、质量数减 4；能穿透几厘米铅板的是 $\\gamma$ 射线，所以 A、B、C 都错。',
        diagnostics: {
          missed_condition: '注意 A、B 说的是“增大”，而放出粒子会让母核数字减小。',
          wrong_model: '记住 $\\alpha$ 粒子电离最强、穿透最弱，一张纸即可挡住。',
          tool_conversion_stuck: '写出 ${}_{Z}^{A}\\text{X} \\to {}_{Z-2}^{A-4}\\text{Y} + {}_{2}^{4}\\text{He}$ 即可看清增减。',
          calculation_slip: '电荷数减 2、质量数减 4；穿透最强的是 $\\gamma$ 射线。',
        },
      },
      {
        id: 'cp-2',
        title: '核验 D 选项双守恒',
        prompt: '核对 ${}_{86}^{216}\\text{Rn} \\to 2{}_{2}^{4}\\text{He} + {}_{82}^{208}\\text{Pb}$ 右边的电荷数总和与质量数总和分别是多少？',
        expectedKeywords: ['86', '216'],
        successFeedback: '通关！左边和右边都是 86 与 216，双守恒严格成立，选 D。',
        diagnostics: {
          missed_condition: '别忘了两个 $\\alpha$ 粒子前面的系数 $2$。',
          wrong_model: '衰变方程必须同时满足电荷数和质量数守恒。',
          tool_conversion_stuck: '分别算 $2\\times 2 + 82$ 和 $2\\times 4 + 208$。',
          calculation_slip: '$4 + 82 = 86$，$8 + 208 = 216$。',
        },
      },
    ],
    closingSummary: [
      '第一，一次 $\\alpha$ 衰变电荷数减 $2$、质量数减 $4$，一次 $\\beta$ 衰变电荷数加 $1$、质量数不变。',
      '第二，三种射线的电离能力 $\\alpha > \\beta > \\gamma$，穿透能力恰相反 $\\alpha < \\beta < \\gamma$。',
      '第三，碰到新颖的多粒子衰变假设，直接用系数乘上下标核对双守恒即可。',
    ],
    variantQuestion:
      '如果母核连续放出 $1$ 个 $\\alpha$ 粒子和 $1$ 个 $\\beta$ 粒子，口述新核的电荷数和质量数各变化多少？',
  },
}
