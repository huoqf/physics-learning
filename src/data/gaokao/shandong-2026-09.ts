import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2026_09: GaokaoProblem = {
  id: 'prob-2026-shandong-09',
  subject: 'physics',
  year: 2026,
  province: '山东',
  paper: '山东卷',
  questionNumber: 9,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '简谐横波波速、波长与任意时刻两质点速度位移比对',
  topic: 'vibration-modern-experiment',
  topicLabel: '振动·近代·实验',
  knowledgeIds: ['vibration-2-1'],
  masterModelId: 'model-harmonic-wave',
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/山东/2026年高考物理试卷（山东）（教师版）.pdf',
  sourcePages: 'P6–P7',
  diagramId: 'prob-2026-shandong-09',
  stem:
    '波源 $O$ 在 $t = 0$ 时开始振动，产生一列沿 $x$ 轴正方向传播的简谐横波。$t = 4\\text{ s}$ 时质点 $M$ 刚好开始振动，质点 $M$ 与 $N$ 的平衡位置相距 $5\\text{ m}$。某时刻的波形如图所示，下列说法正确的是（　　）\n\n' +
    'A. 波速为 $2\\text{ m/s}$\n' +
    'B. 波长为 $4\\text{ m}$\n' +
    'C. 从图示状态经过 $2\\text{ s}$，$M$ 和 $N$ 速度相同\n' +
    'D. 从图示状态经过 $3\\text{ s}$，$M$ 和 $N$ 偏离平衡位置的位移相同',
  officialAnswer: 'BD',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 山东卷教师版 .pdf（P6–P7）+ 公开原卷交叉核对 + 独立波形方程验算确认。',
  targetAnimation: {
    animId: 'anim-mechanical-wave',
    presetParams: { A: 2, f: 1, v: 2, mode: 0, showLinks: 1, showLambda: 1 },
    presetDescription: '载入机械波传播仿真，直观对比相位差 π/2 的两质点在振动中的速度与位移',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '波形图读取波长与波速公式',
          textbookModule: '选择性必修一 · 波的描述',
          coreIdea: '由图数出 $MN$ 包含 $\\frac{5}{4}\\lambda = 5\\text{ m}$ 得 $\\lambda = 4\\text{ m}$；再由 $x_{OM} = \\frac{1}{2}\\lambda = 2\\text{ m}$ 和 $t = 4\\text{ s}$ 得 $v = \\frac{x_{OM}}{t} = 0.5\\text{ m/s}$，$T = \\frac{\\lambda}{v} = 8\\text{ s}$。',
          knowledgeId: 'vibration-2-1',
          animId: 'anim-mechanical-wave',
          animParams: { A: 2, f: 1, v: 2, mode: 0, showLinks: 1, showLambda: 1 },
          animLabel: '打开机械波动画',
        },
        {
          name: '波平移法与质点振动相位比对',
          textbookModule: '选择性必修一 · 简谐运动与波',
          coreIdea: '波沿 $+x$ 方向传播，图示时刻 $M$ 在平衡位置向上振动，$N$ 在波谷，二者相位差为 $\\frac{\\pi}{2}$；再过 $3\\text{ s} = \\frac{3}{8}T$，两者恰好对称位于正位移处 $\\frac{\\sqrt{2}}{2}A$。',
          knowledgeId: 'vibration-2-1',
        },
      ],
      stitchingPoints: [
        '把“波形图空间距离 $5\\text{ m}$”与“起振传播时间 $4\\text{ s}$”串联算出 $v, T$，再把时间平移 $\\Delta t = 2\\text{ s}, 3\\text{ s}$ 映射到两质点的瞬时状态。',
      ],
      disguises: [
        '图示并非 $t = 4\\text{ s}$ 刚传到 $M$ 的那一刻（因为 $N$ 已在波谷振动），而是之后的“某时刻”，只需用它读波长与 $OM$ 距离！',
      ],
    },
    conditionTable: [
      {
        signal: '图示 $M$（平衡位置）到 $N$（波谷）间距 $5\\text{ m}$',
        triggeredModel: '数波形段长：$\\frac{5}{4}\\lambda = 5\\text{ m}$',
        hiddenTrap: '少看或多数 $\\frac{1}{4}$ 个波长',
        firstAction: '解出 $\\lambda = 4\\text{ m}$ 与 $x_{OM} = \\frac{1}{2}\\lambda = 2\\text{ m}$',
      },
      {
        signal: '$t = 4\\text{ s}$ 时质点 $M$ 刚好开始振动',
        triggeredModel: '$v = \\frac{x_{OM}}{t}$ 与 $T = \\frac{\\lambda}{v}$',
        hiddenTrap: '把 $5\\text{ m}$ 除以 $4\\text{ s}$ 算错波速',
        firstAction: '算 $v = \\frac{2}{4} = 0.5\\text{ m/s}$，$T = \\frac{4}{0.5} = 8\\text{ s}$',
      },
      {
        signal: '经过 $2\\text{ s}$（$T/4$）与 $3\\text{ s}$（$3T/8$）',
        triggeredModel: '振动方程 / 相位圆',
        hiddenTrap: '混淆 $3\\text{ s}$ 时位移相同但速度相反',
        firstAction: '写 $y_M = A\\sin(\\frac{\\pi}{4}t)$，$y_N = A\\sin(\\frac{\\pi}{4}t - \\frac{\\pi}{2})$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '由波形图与起振时间求出 λ、v、T（判 A、B）',
        scorePoint: '基础参数',
        derivation:
          'B．由波形图可知，$M$ 到 $N$ 之间恰好包含 $1\\frac{1}{4}$ 个波长，即 $\\frac{5}{4}\\lambda = 5\\text{ m}$，解得 $\\lambda = 4\\text{ m}$，故 B 正确。\n' +
          'A．由图知 $O$ 到 $M$ 为半个波长，$x_{OM} = \\frac{1}{2}\\lambda = 2\\text{ m}$。因 $t = 4\\text{ s}$ 时波刚好传到 $M$，故波速为：\n' +
          '$$v = \\frac{x_{OM}}{t} = \\frac{2}{4}\\,\\text{m/s} = 0.5\\,\\text{m/s}$$\n' +
          '故 A 错误。周期为 $T = \\frac{\\lambda}{v} = \\frac{4}{0.5}\\,\\text{s} = 8\\,\\text{s}$。',
      },
      {
        id: 'step-2',
        title: '胜负手：写出 M、N 振动方程精准判定 2 s 与 3 s 状态（判 C、D）',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '像 $3\\text{ s} = \\frac{3}{8}T$ 这种非四分之一整数倍时刻，光靠肉眼平移容易看歪；直接写出 $M$、$N$ 振动方程代入 $t = 3\\text{ s}$，两个 $\\frac{\\sqrt{2}}{2}A$ 一眼确认！',
        derivation:
          '波沿 $+x$ 方向传播，图示时刻质点 $M$ 位于平衡位置且向上振动，质点 $N$ 位于波谷（$y = -A$）。取图示时刻为计时起点，圆频率 $\\omega = \\frac{2\\pi}{T} = \\frac{\\pi}{4}\\text{ rad/s}$，则：\n' +
          '$$y_M = A\\sin\\left(\\frac{\\pi}{4}t\\right), \\quad y_N = A\\sin\\left(\\frac{\\pi}{4}t - \\frac{\\pi}{2}\\right)$$\n' +
          'C．当 $t = 2\\text{ s}$（即 $\\frac{T}{4}$）时，$M$ 位于波峰（速度为 $0$），$N$ 位于平衡位置向上振动（速度最大），速度不同，C 错误。\n' +
          'D．当 $t = 3\\text{ s}$（即 $\\frac{3T}{8}$）时：\n' +
          '$$y_M = A\\sin\\frac{3\\pi}{4} = \\frac{\\sqrt{2}}{2}A, \\quad y_N = A\\sin\\frac{\\pi}{4} = \\frac{\\sqrt{2}}{2}A$$\n' +
          '两质点偏离平衡位置的位移相同，故 D 正确。故选 BD。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '数波长',
        prompt: '仔细数一数 $M$ 和 $N$ 之间有几个完整波形，再加几个四分之一波长？',
      },
      {
        level: 2,
        stage: '求波速和周期',
        prompt: '$O$ 到 $M$ 是半个波长，$t = 4\\text{ s}$ 传到 $M$。算出波速 $v$ 和周期 $T$。',
      },
      {
        level: 3,
        stage: '代振动方程',
        prompt: '写出 $y_M = A\\sin(\\frac{\\pi}{4}t)$ 与 $y_N = A\\sin(\\frac{\\pi}{4}t - \\frac{\\pi}{2})$，分别代入 $t = 2\\text{ s}$ 和 $3\\text{ s}$ 对比。',
      },
    ],
    microVariant: {
      title: '微变式：经过 3 s 时 M、N 的速度关系',
      statement: '在从图示状态经过 $3\\text{ s}$ 的时刻，质点 $M$ 和质点 $N$ 的速度大小和方向有什么关系？',
      oralRequirement: '口述两质点此刻正分别向哪个方向运动。',
      referenceApproach:
        '$M$ 相位为 $\\frac{3\\pi}{4}$（已过波峰正在向下返回），$N$ 相位为 $\\frac{\\pi}{4}$（正在向上接近波峰），二者速度大小相等、方向相反。',
    },
  },
  coachScript: {
    openingMessage:
      '这道机械波多选题非常经典，先把 $\\lambda, v, T$ 算准，再用振动方程直接检验 $t=2\\text{ s}$ 和 $3\\text{ s}$！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '求波长、波速与周期',
        prompt: '$MN = \\frac{5}{4}\\lambda = 5\\text{ m}$，$x_{OM} = \\frac{1}{2}\\lambda$ 且 $4\\text{ s}$ 传到 $M$。求 $\\lambda$、$v$、$T$。',
        expectedKeywords: ['4', '0.5', '8'],
        successFeedback: '精准！$\\lambda = 4\\text{ m}$（B 对），$v = 0.5\\text{ m/s}$（A 错），$T = 8\\text{ s}$。',
        diagnostics: {
          missed_condition: '$O$ 到 $M$ 只有半个波长 $2\\text{ m}$。',
          wrong_model: '波速 $v = \\frac{x_{OM}}{t}$，周期 $T = \\frac{\\lambda}{v}$。',
          tool_conversion_stuck: '由 $\\frac{5}{4}\\lambda = 5$ 得 $\\lambda = 4\\text{ m}$。',
          calculation_slip: '$v = 2/4 = 0.5\\text{ m/s}$，$T = 4/0.5 = 8\\text{ s}$。',
        },
      },
      {
        id: 'cp-2',
        title: '比对 2 s 与 3 s 状态',
        prompt: '代入 $y_M = A\\sin(\\frac{\\pi}{4}t)$ 和 $y_N = A\\sin(\\frac{\\pi}{4}t - \\frac{\\pi}{2})$，在 $3\\text{ s}$ 时两者位移相同吗？选哪两项？',
        expectedKeywords: ['相同', 'BD'],
        successFeedback: '通关！$t = 3\\text{ s}$ 时 $y_M = y_N = \\frac{\\sqrt{2}}{2}A$，最终答案是 BD！',
        diagnostics: {
          missed_condition: '图示时刻 $M$ 在平衡位置向上，$N$ 在波谷。',
          wrong_model: '$\\sin\\frac{3\\pi}{4} = \\sin\\frac{\\pi}{4} = \\frac{\\sqrt{2}}{2}$。',
          tool_conversion_stuck: '把 $t = 3$ 代入两个正弦式计算。',
          calculation_slip: '多选题正确答案为 BD。',
        },
      },
    ],
    closingSummary: [
      '第一，波形图先精准数段长求 $\\lambda$，再用 $v = \\frac{x_{OM}}{t}$ 和 $T = \\frac{\\lambda}{v}$ 锁定三基本量。',
      '第二，遇到 $\\frac{3}{8}T$ 等非整数倍四分之一周期时刻，写振动方程代入比目测平移稳得多。',
      '第三，牢记 $\\sin\\frac{3\\pi}{4} = \\sin\\frac{\\pi}{4}$，相位关于 $\\frac{\\pi}{2}$ 对称时位移相同、速度等大反向。',
    ],
    variantQuestion:
      '在 $t = 3\\text{ s}$ 这同一时刻，口述质点 $M$ 和质点 $N$ 的速度方向是相同还是相反？',
  },
}
