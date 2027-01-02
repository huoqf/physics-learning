import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2025_09: GaokaoProblem = {
  id: 'prob-2025-shandong-09',
  subject: 'physics',
  year: 2025,
  province: '山东',
  paper: '山东卷',
  questionNumber: 9,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '两列反向简谐横波波长计算与 t = 6 s 质点振动方向',
  topic: 'vibration-modern-experiment',
  topicLabel: '振动·近代·实验',
  knowledgeIds: ['vibration-2-1'],
  masterModelId: 'model-harmonic-wave',
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/山东/2025年高考物理试卷（山东）（教师版）.pdf',
  sourcePages: 'P5',
  diagramId: 'prob-2025-shandong-09',
  stem:
    '均匀介质中分别沿 $x$ 轴负向和正向传播的甲、乙两列简谐横波，振幅均为 $2\\text{ cm}$，波速均为 $1\\text{ m/s}$，$M$、$N$ 为介质中的质点。$t = 0$ 时刻的波形图如图所示，$M$、$N$ 的位移均为 $1\\text{ cm}$。下列说法正确的是（　　）\n\n' +
    'A. 甲波的周期为 $6\\text{ s}$\n' +
    'B. 乙波的波长为 $6\\text{ m}$\n' +
    'C. $t = 6\\text{ s}$ 时，$M$ 向 $y$ 轴正方向运动\n' +
    'D. $t = 6\\text{ s}$ 时，$N$ 向 $y$ 轴负方向运动',
  officialAnswer: 'BD',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 山东卷教师版 .pdf（P5）+ 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-mechanical-wave',
    presetParams: { A: 2, f: 0.25, v: 1 },
    presetDescription: '载入机械波形成与传播动画，对照同侧法判断波形移动与质点振动方向',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '正弦波形相位定位求波长',
          textbookModule: '选择性必修一 · 机械波的描述',
          coreIdea: '振幅 $A = 2\\text{ cm}$、位移 $y = 1\\text{ cm} = A/2$ 对应相位为 $\\frac{\\pi}{6}$（距最近零点 $\\frac{\\lambda}{12}$），故乙波可见段长度 $4\\text{ m} = \\frac{\\lambda_\\text{乙}}{2} + 2\\cdot\\frac{\\lambda_\\text{乙}}{12} = \\frac{2}{3}\\lambda_\\text{乙} \\implies \\lambda_\\text{乙} = 6\\text{ m}$！',
          knowledgeId: 'vibration-2-1',
          animId: 'anim-mechanical-wave',
          animParams: { A: 2, f: 0.25, v: 1 },
          animLabel: '打开机械波动画',
        },
      ],
      stitchingPoints: ['用 $t = 6\\text{ s}$ 刚好等于 $1.5T_{\\text{甲}}$（反相）与 $1.0T_{\\text{乙}}$（同相），结合同侧法直接判出 $M, N$ 均向 $-y$ 方向运动。'],
      disguises: ['乙波在 $x = 6\\text{ m}$ 处截断在 $y = 1\\text{ cm}$ 而非平衡位置，若肉眼当成 $\\lambda/2 = 4\\text{ m}$ 就会算成 $8\\text{ m}$ 掉进陷阱！'],
    },
    conditionTable: [
      {
        signal: '甲波从 $x=-6$ 到 $-2$ 完整一个波长；$v = 1\\text{ m/s}$',
        triggeredModel: '波长与周期公式',
        hiddenTrap: '甲波向左（$-x$）传播，乙波向右（$+x$）传播',
        firstAction: '$\\lambda_\\text{甲} = 4\\text{ m} \\implies T_\\text{甲} = 4\\text{ s}$',
      },
      {
        signal: '乙波从 $x=2$ 到 $6$，$N(6, 1\\text{ cm})$，振幅 $2\\text{ cm}$',
        triggeredModel: '半振幅对应 $\\lambda/12$ 相位',
        hiddenTrap: '从 $x=2$（$y=1$ 下降）到 $x=6$（$y=1$ 上升）恰好跨过 $\\frac{2}{3}\\lambda_\\text{乙}$',
        firstAction: '解 $\\frac{2}{3}\\lambda_\\text{乙} = 4\\text{ m} \\implies \\lambda_\\text{乙} = 6\\text{ m}, T_\\text{乙} = 6\\text{ s}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：用 A/2 对应 λ/12 相位精准算出乙波波长 6 m',
        scorePoint: '2 分',
        isDecisiveMove: true,
        motivation: '振幅 $2\\text{ cm}$ 而端部位移是 $1\\text{ cm} = \\frac{1}{2}A$，立刻想起 $\\sin 30^\\circ = \\frac{1}{2}$ 对应 $\\frac{1}{12}$ 波长！两个 $\\frac{\\lambda}{12}$ 加上中间半个波长就是 $\\frac{2}{3}\\lambda = 4\\text{ m}$。',
        derivation:
          '甲波完整波长 $\\lambda_{\\text{甲}} = (-2) - (-6) = 4\\text{ m}$，由 $v = 1\\text{ m/s}$ 得 $T_{\\text{甲}} = \\frac{\\lambda_{\\text{甲}}}{v} = 4\\text{ s}$，A 错误。\n' +
          '乙波振幅 $A = 2\\text{ cm}$，在 $x = 2\\text{ m}$ 和 $x = 6\\text{ m}$ 处位移均为 $1\\text{ cm} = \\frac{A}{2}$。由于 $\\sin\\frac{\\pi}{6} = \\frac{1}{2}$，两端距各自最近平衡位置均为 $\\frac{\\lambda_{\\text{乙}}}{12}$。中间为完整的半个波谷，故：\n' +
          '$$6 - 2 = \\frac{\\lambda_{\\text{乙}}}{2} + 2\\times\\frac{\\lambda_{\\text{乙}}}{12} = \\frac{2}{3}\\lambda_{\\text{乙}} \\implies \\lambda_{\\text{乙}} = 6\\,\\text{m}$$\n' +
          '故 B 正确，且 $T_{\\text{乙}} = \\frac{6}{1}\\text{ s} = 6\\text{ s}$。',
      },
      {
        id: 'step-2',
        title: '同侧法判别 t = 6 s 时 M、N 的振动方向',
        scorePoint: '2 分',
        derivation:
          '- 甲波向左传播，由同侧法知 $t = 0$ 时 $M$（位于上升坡左侧）向 $y$ 轴正方向运动。经过 $t = 6\\text{ s} = 1.5T_{\\text{甲}}$，速度方向与 $t = 0$ 时相反，即向 **$y$ 轴负方向**运动，C 错误。\n' +
          '- 乙波向右传播，由同侧法知 $t = 0$ 时 $N$（位于波谷右侧上升坡）向 $y$ 轴负方向运动。经过 $t = 6\\text{ s} = 1.0T_{\\text{乙}}$，质点回到原状态，仍向 **$y$ 轴负方向**运动，D 正确。\n' +
          '故选 BD。',
      },
    ],
    hintCards: [
      { level: 1, stage: '甲波周期', prompt: '从图上读出甲波一个完整波长的长度，除以波速 $1\\text{ m/s}$ 得 $T_{\\text{甲}}$。' },
      { level: 2, stage: '乙波半振幅', prompt: '位移 $1\\text{ cm}$ 恰好是振幅 $2\\text{ cm}$ 的一半，对应的相位距最近零点是多少个波长？' },
      { level: 3, stage: '同侧法', prompt: '$6\\text{ s}$ 分别是 $T_{\\text{甲}}$ 的 $1.5$ 倍和 $T_{\\text{乙}}$ 的 $1$ 倍，用同侧法判断 $t = 0$ 时的方向再翻转/保持。' },
    ],
    microVariant: {
      title: '微变式：两列波改为相向传播时在 x = 0 处相遇时刻',
      statement: '在 $t = 0$ 时刻，甲波波前在 $x = -2\\text{ m}$，乙波波前在 $x = 2\\text{ m}$，两波波速均为 $1\\text{ m/s}$。若改为甲波沿 $+x$ 方向、乙波沿 $-x$ 方向相向传播，它们最早在什么时刻相遇？',
      oralRequirement: '口述相遇时刻与位置。',
      referenceApproach: '改为相向传播后，相对速度为 $2\\text{ m/s}$，间距 $4\\text{ m}$，故在 $t = 2\\text{ s}$ 时相遇于原点 $x = 0$ 处！（原题中甲向左、乙向右，两波背向远离永不相遇。）',
    },
  },
  coachScript: {
    openingMessage: '乙波两端截在 $y = 1\\text{ cm} = \\frac{1}{2}A$ 处，这是最爱考的“半振幅对应 $\\lambda/12$”技巧！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '计算甲波周期与乙波波长',
        prompt: '甲波波长 $4\\text{ m}$、波速 $1\\text{ m/s}$，$T_{\\text{甲}}$ 是多少？乙波从 $x=2$ 到 $6$ 跨过 $\\frac{2}{3}\\lambda_{\\text{乙}}$，$\\lambda_{\\text{乙}}$ 是多少？',
        expectedKeywords: ['4', '6'],
        successFeedback: '精准！$T_{\\text{甲}} = 4\\text{ s}$，$\\lambda_{\\text{乙}} = 6\\text{ m}$。',
        diagnostics: {
          missed_condition: '$\\sin 30^\\circ = 1/2$，故 $1\\text{ cm}$ 处距平衡位置为 $\\lambda/12$。',
          wrong_model: '$\\lambda_{\\text{乙}}/2 + 2\\times \\lambda_{\\text{乙}}/12 = 2\\lambda_{\\text{乙}}/3 = 4\\text{ m}$。',
          tool_conversion_stuck: '解 $\\frac{2}{3}\\lambda = 4$。',
          calculation_slip: '$4 \\times 3 / 2 = 6\\text{ m}$。',
        },
      },
      {
        id: 'cp-2',
        title: '判 t = 6 s 时 M、N 方向',
        prompt: '$t = 6\\text{ s} = 1.5T_{\\text{甲}} = 1.0T_{\\text{乙}}$，结合同侧法判断 $M$ 和 $N$ 分别向 $+y$ 还是 $-y$ 运动，并选答案。',
        expectedKeywords: ['BD'],
        successFeedback: '通关！$M$ 和 $N$ 在 $t = 6\\text{ s}$ 时均向 $y$ 轴负方向运动，选 BD！',
        diagnostics: {
          missed_condition: '甲波向左传播，乙波向右传播，用同侧法判准 $t = 0$ 的初方向。',
          wrong_model: '经过 $1.5T$ 振动方向反向，经过 $1T$ 振动方向不变。',
          tool_conversion_stuck: '对照 B、D 两项。',
          calculation_slip: '核对选项字母为 BD。',
        },
      },
    ],
    closingSummary: [
      '第一，波形图中遇到 $y = \\pm A/2$ 的特殊点，立刻想到距最近平衡位置为 $\\lambda/12$。',
      '第二，同侧法判质点方向时一定看清波是向左传还是向右传。',
      '第三，经过整数个周期状态不变，经过半奇数个周期速度与位移同时反向。',
    ],
    variantQuestion: '如果问 $t = 0$ 时刻乙波上 $N$ 质点再经过多久第一次到达平衡位置？',
  },
}
