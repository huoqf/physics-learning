import type { GaokaoProblem } from '@/types/gaokao'

export const zhejiang2025_06_10: GaokaoProblem = {
  id: 'prob-2025-zhejiang-06-10',
  subject: 'physics',
  year: 2025,
  province: '浙江',
  paper: '浙江卷（6月）',
  questionNumber: 10,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '金属丝驻波在磁场中振动切割磁感线与最大输出功率',
  topic: 'electromagnetic-induction',
  topicLabel: '电磁感应',
  knowledgeIds: ['vibration-2-1', 'electricity-4-4', 'electricity-5-2', 'electricity-2-3'],
  difficulty: 4,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/浙江/2025年高考物理试卷（浙江）（6月）（教师版）.pdf',
  sourcePages: 'P6–P7',
  diagramId: 'prob-2025-zhejiang-06-10',
  stem:
    '如图甲所示，有一根长 $1\\text{ m}$、两端固定紧绷的金属丝，通过导线连接示波器。在金属丝中点处放置一蹄形磁铁，在中点附近 $1.00\\text{ cm}$ 范围内产生 $B = 10^{-3}\\text{ T}$、方向垂直金属丝的匀强磁场（其他区域磁场忽略不计）。现用一激振器使金属丝发生垂直于磁场方向的上下振动，稳定后形成如图乙所示的不同时刻的波形，其中最大振幅 $A = 0.5\\text{ cm}$。若振动频率为 $f$，则振动最大速度 $v = 2\\pi fA$。已知金属丝接入电路的电阻 $r = 0.5\\,\\Omega$，示波器显示输入信号的频率为 $150\\text{ Hz}$。下列说法正确的是（　　）\n\n' +
    'A. 金属丝上波的传播速度为 $\\frac{3}{2}\\pi\\text{ m/s}$\n' +
    'B. 金属丝产生的感应电动势最大值约为 $\\frac{3}{2}\\pi \\times 10^{-3}\\text{ V}$\n' +
    'C. 若将示波器换成可变电阻，则金属丝的最大输出功率约为 $\\frac{9}{16}\\pi^2 \\times 10^{-10}\\text{ W}$\n' +
    'D. 若让激振器产生沿金属丝方向的振动，其他条件不变，则金属丝中点的振幅为零',
  officialAnswer: 'C',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '经文档页面渲染逐页核阅本地 2025 6月浙江卷教师版 .pdf（P6–P7）+ 原扫描参考答案交叉核对确认。',
  deconstruction: {
    onion: {
      baseModels: [
        { name: '三波腹驻波波长与简谐最大速度', textbookModule: '选择性必修一 · 机械波', coreIdea: '图乙显示金属丝上有 $3$ 个波腹，即 $1\\text{ m} = \\frac{3}{2}\\lambda \\implies \\lambda = \\frac{2}{3}\\text{ m}$，波速 $v = \\lambda f = 100\\text{ m/s}$。', knowledgeId: 'vibration-2-1' },
        { name: '交流有效值与电源最大输出功率', textbookModule: '选择性必修二 · 交变电流 + 必修三 · 闭合电路', coreIdea: '切割长度 $L = 0.01\\text{ m}$，电动势最大值 $E_m = BL(2\\pi fA) = \\frac{3}{2}\\pi\\times 10^{-5}\\text{ V}$；内外电阻相等时最大输出功率 $P_{\\max} = \\frac{E_{\\text{有}}^2}{4r} = \\frac{E_m^2}{8r} = \\frac{9}{16}\\pi^2\\times 10^{-10}\\text{ W}$！', knowledgeId: 'electricity-2-3' },
      ],
      stitchingPoints: ['一道极漂亮的电磁-机械波交叉题：驻波给波形、磁场给切割电动势、正弦有效值除以 $\\sqrt{2}$ 再配 $P_{\\max} = E^2/(4r)$！'],
      disguises: ['B 项故意把 `1.00 cm = 0.01 m` 漏除以 100，得出放大 100 倍的 $\\frac{3}{2}\\pi\\times 10^{-3}\\text{ V}$！'],
    },
    conditionTable: [
      { signal: '$L_{\\text{磁}} = 1.00\\text{ cm}, B = 10^{-3}\\text{ T}, A = 0.5\\text{ cm}, f = 150\\text{ Hz}$', triggeredModel: '切割电动势最大值', hiddenTrap: '全部换成米：$L = 10^{-2}\\text{ m}, A = 5\\times 10^{-3}\\text{ m}$', firstAction: '$v_m = 2\\pi fA = 1.5\\pi\\text{ m/s}$，$E_m = \\frac{3}{2}\\pi\\times 10^{-5}\\text{ V}$' },
      { signal: '求换可变电阻后的最大输出功率（内阻 $r = 0.5\\,\\Omega$）', triggeredModel: '有效值 + $P_{\\max} = E^2/(4r)$', hiddenTrap: '务必用有效值 $E = E_m/\\sqrt{2}$，故 $P_{\\max} = E_m^2/(8r)$', firstAction: '$\\frac{(1.5\\pi\\times 10^{-5})^2}{8\\times 0.5} = \\frac{9}{16}\\pi^2\\times 10^{-10}\\text{ W}$' },
    ],
    logicSteps: [
      { id: 'step-1', title: '胜负手：统一米制算 E_m，再用 E_m²/(8r) 一行得 C', scorePoint: '3 分', isDecisiveMove: true, motivation: '记住正弦交流源最大输出功率公式 $P_{\\max} = \\frac{E_{\\text{有}}^2}{4r} = \\frac{E_m^2}{8r}$，算准单位 $10^{-5}\\text{ V}$ 直接选 C！', derivation: 'A. 图乙有 3 个波腹，波长 $\\lambda = \\frac{2}{3}L = \\frac{2}{3}\\text{ m}$，波速 $v = \\lambda f = \\frac{2}{3}\\times 150 = 100\\text{ m/s}$，A 错。\nB. 中点最大速度 $v_m = 2\\pi fA = 2\\pi\\times 150\\times 0.005 = \\frac{3}{2}\\pi\\text{ m/s}$，切割长度 $L = 0.01\\text{ m}$，故 $E_m = BLv_m = \\frac{3}{2}\\pi\\times 10^{-5}\\text{ V}$，B 错。\nC. 正弦交流电动势有效值 $E = \\frac{E_m}{\\sqrt{2}}$，外电阻 $R = r = 0.5\\,\\Omega$ 时输出功率最大：\n$$P_{\\max} = \\frac{E^2}{4r} = \\frac{E_m^2}{8r} = \\frac{\\frac{9}{4}\\pi^2\\times 10^{-10}}{8\\times 0.5}\\,\\text{W} = \\frac{9}{16}\\pi^2\\times 10^{-10}\\,\\text{W}$$\nC 正确。\nD. 若沿金属丝方向形成纵波，两端固定是波节，基频中点为波腹而非波节，振幅不为零，D 错。故选 C。' },
    ],
    hintCards: [
      { level: 1, stage: '驻波波长', prompt: '1 m 长的金属丝上有 3 个波腹，一个波长是多少米？波速是多少？' },
      { level: 2, stage: '电动势峰值', prompt: '注意单位换算：$L = 0.01\\text{ m}, A = 0.005\\text{ m}$，算出 $E_m = BL(2\\pi fA)$。' },
      { level: 3, stage: '最大输出功率', prompt: '交流电源外接电阻等于内阻时输出功率最大，代入 $P_{\\max} = \\frac{E_m^2}{8r}$！' },
    ],
    microVariant: { title: '微变式：检查 R = r 时最大功率分母', statement: '为什么用峰值 $E_m$ 计算正弦交流电源的最大输出功率时公式是 $\\frac{E_m^2}{8r}$ 而不是 $\\frac{E_m^2}{4r}$？', oralRequirement: '口述推导。', referenceApproach: '因为有效值 $E = E_m/\\sqrt{2}$，平方后多出一个除以 $2$，故 $E^2/(4r) = E_m^2/(8r)$。' },
  },
  coachScript: {
    openingMessage: '浙江 6 月压轴单选！一步步核对单位、峰值、有效值与最大输出功率。',
    checkpoints: [
      { id: 'cp-1', title: '算电动势最大值 E_m', prompt: '已知 $B=10^{-3}\\text{ T}, L=0.01\\text{ m}, A=0.005\\text{ m}, f=150\\text{ Hz}$，算 $E_m = BL(2\\pi fA)$。', expectedKeywords: ['10^-5', '3/2'], successFeedback: '精准！$E_m = \\frac{3}{2}\\pi\\times 10^{-5}\\text{ V}$，B 项放大了 100 倍错！', diagnostics: { missed_condition: '把两个 cm 都换算成 m。', wrong_model: '$v_m = 1.5\\pi\\text{ m/s}$。', tool_conversion_stuck: '$10^{-3}\\times 10^{-2} = 10^{-5}$。', calculation_slip: '核对指数 $-5$。' } },
      { id: 'cp-2', title: '求最大输出功率并选选项', prompt: '用 $P_{\\max} = \\frac{E_m^2}{8r}$（$r = 0.5\\,\\Omega$）算出最大输出功率并选选项。', expectedKeywords: ['C'], successFeedback: '通关！$\\frac{9}{16}\\pi^2\\times 10^{-10}\\text{ W}$，选 C！', diagnostics: { missed_condition: '注意 $8 \\times 0.5 = 4$。', wrong_model: '用有效值平方除以 $4r$。', tool_conversion_stuck: '对照选项 C。', calculation_slip: '核对字母 C。' } },
    ],
    closingSummary: ['第一，两端固定驻波含 $n$ 个波腹时 $L = n\\lambda/2$。', '第二，厘米换米是电磁感应小题第一防坑红线。', '第三，正弦交流源最大输出功率 $P_{\\max} = \\frac{E_{\\text{有}}^2}{4r} = \\frac{E_m^2}{8r}$。'],
    variantQuestion: '如果激振频率调到原来的 $2$ 倍（振幅不变），金属丝的最大输出功率变为原来的几倍？',
  },
}
