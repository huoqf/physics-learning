import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2026_14: GaokaoProblem = {
  id: 'prob-2026-shandong-14',
  subject: 'physics',
  year: 2026,
  province: '山东',
  paper: '山东卷',
  questionNumber: 14,
  totalScore: 8,
  category: 'experiment',
  questionFormat: 'experiment',
  title: '光传感器双缝干涉测激光波长实验',
  topic: 'vibration-modern-experiment',
  topicLabel: '振动·近代·实验',
  knowledgeIds: ['experiment-3-4', 'wave-optics-1-1'],
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/山东/2026年高考物理试卷（山东）（教师版）.pdf',
  sourcePages: 'P12–P13',
  diagramId: 'prob-2026-shandong-14',
  stem:
    '某实验小组用光传感器做双缝干涉实验并测量光的波长 $\\lambda$。\n' +
    '（1）如图甲所示，将激光光源、间距 $d = 0.50\\text{ mm}$ 的双缝和光传感器依次安装在光具座上，打开光源，调整光路，此过程中应避免激光直接射入眼睛，因为激光具有 ______（填“亮度高”或“相干性好”）的特点。\n' +
    '（2）调整光路后，各器件位置如图甲所示，双缝到光传感器的距离 $l =$ ______ $\\text{cm}$。\n' +
    '（3）连接光传感器至计算机，得到干涉条纹的光强分布如图乙所示。测得 $A$ 区域的宽度为 $2.40\\text{ mm}$，则条纹间距 $\\Delta x =$ ______ $\\text{mm}$（保留两位有效数字）。\n' +
    '（4）利用公式 $\\lambda =$ ______（用 $l$、$d$ 和 $\\Delta x$ 表示），某同学计算得该激光的波长 $\\lambda$ 为 $640\\text{ nm}$，此波长的光为电磁波中的 ______（填“红外线”“可见光”或“紫外线”）。',
  officialAnswer:
    '（1）亮度高；\n' +
    '（2）$31.25$；\n' +
    '（3）$0.40$；\n' +
    '（4）$\\frac{d}{l}\\Delta x$，可见光。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 山东卷教师版 .pdf（P12–P13）+ 公开原卷交叉核对 + 独立双缝干涉公式验算确认（(0.50e-3 / 0.3125) × 0.40e-3 = 640 nm）。',
  targetAnimation: {
    animId: 'anim-experiment-double-slit',
    presetParams: { wavelength: 640, slitDistance: 0.5, screenDistance: 1.0 },
    presetDescription: '载入双缝干涉测波长实验仿真（λ=640 nm 红光），观察条纹间距与 l、d、λ 的关系',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '双缝干涉测光的波长实验',
          textbookModule: '选择性必修一 · 实验：用双缝干涉测量光的波长',
          coreIdea: '条纹间距公式 $\\Delta x = \\frac{l}{d}\\lambda$，反解得 $\\lambda = \\frac{d}{l}\\Delta x$；数条纹间距时数的是“波峰之间的间隔数”而非波峰总数。',
          knowledgeId: 'experiment-3-4',
          animId: 'anim-experiment-double-slit',
          animParams: { wavelength: 640, slitDistance: 0.5, screenDistance: 1.0 },
          animLabel: '打开双缝干涉实验动画',
        },
        {
          name: '激光特性与电磁波谱波段',
          textbookModule: '选择性必修一 · 激光 / 选择性必修二 · 电磁波谱',
          coreIdea: '激光能量高度集中（亮度高）会灼伤视网膜；可见光波长范围约为 $400 \\sim 760\\text{ nm}$，$640\\text{ nm}$ 为红光（可见光）。',
          knowledgeId: 'wave-optics-1-1',
        },
      ],
      stitchingPoints: [
        '用计算机光强分布曲线取代传统测量头目镜，仍以“读取 $l$、数间隔算 $\\Delta x$、代公式求 $\\lambda$”为主线。',
      ],
      disguises: [
        '第（3）问 $A$ 区域跨过 $7$ 个亮纹峰，实际包含的是 $6$ 个条纹间距，最容易多除以 $7$！',
      ],
    },
    conditionTable: [
      {
        signal: '避免激光直射眼睛',
        triggeredModel: '激光能量集中、亮度高',
        hiddenTrap: '误填“相干性好”',
        firstAction: '填“亮度高”',
      },
      {
        signal: '图甲：双缝在 $12.00\\text{ cm}$，传感器在 $43.25\\text{ cm}$',
        triggeredModel: '刻度尺读数作差',
        hiddenTrap: '忘记减双缝坐标 $12.00\\text{ cm}$',
        firstAction: '算 $l = 43.25 - 12.00 = 31.25\\text{ cm}$',
      },
      {
        signal: '图乙 $A$ 区域宽度 $2.40\\text{ mm}$，内含 $6$ 个相邻亮峰间隔',
        triggeredModel: '$\\Delta x = \\frac{x_A}{6}$',
        hiddenTrap: '把亮峰个数 $7$ 当作间隔数 $6$',
        firstAction: '算 $\\Delta x = \\frac{2.40}{6} = 0.40\\text{ mm}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '激光特性、刻度尺读取 l 与数间隔算 Δx',
        scorePoint: '5 分',
        derivation:
          '（1）激光在极小空间和短时间内集中很大能量，具有**亮度高**的特点，直射眼睛会损伤视网膜。\n' +
          '（2）由图甲光具座刻度尺读出双缝位置 $x_1 = 12.00\\text{ cm}$，光传感器位置 $x_2 = 43.25\\text{ cm}$，故：\n' +
          '$$l = x_2 - x_1 = 43.25 - 12.00 = 31.25\\,\\text{cm}$$\n' +
          '（3）由图乙可知，$A$ 区域覆盖 $7$ 条亮纹中心，包含 **$6$** 个相邻条纹间距，故：\n' +
          '$$\\Delta x = \\frac{2.40}{6}\\,\\text{mm} = 0.40\\,\\text{mm}$$',
      },
      {
        id: 'step-2',
        title: '胜负手：变形公式并校验波长 640 nm 属于可见光',
        scorePoint: '3 分',
        isDecisiveMove: true,
        motivation:
          '记住经典公式 $\\Delta x = \\frac{l}{d}\\lambda$ 后，把 $l/d$ 倒过来就是 $\\lambda = \\frac{d}{l}\\Delta x$；还可以立刻用 $l=0.3125\\text{ m}, d=0.50\\text{ mm}, \\Delta x=0.40\\text{ mm}$ 验算，正好等于 $640\\text{ nm}$！',
        derivation:
          '（4）由双缝干涉条纹间距公式 $\\Delta x = \\frac{l}{d}\\lambda$ 反解得：\n' +
          '$$\\lambda = \\frac{d}{l}\\Delta x$$\n' +
          '代入验算：$\\lambda = \\frac{0.50\\times 10^{-3}}{0.3125} \\times 0.40\\times 10^{-3}\\,\\text{m} = 6.40\\times 10^{-7}\\,\\text{m} = 640\\,\\text{nm}$。\n' +
          '可见光波长范围约为 $400 \\sim 760\\text{ nm}$，故 $640\\text{ nm}$ 属于**可见光**（红光）。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '激光危害',
        prompt: '激光能灼伤眼睛是因为能量高度集中，这对应题目括号里的哪个词？',
      },
      {
        level: 2,
        stage: '数间隔不数峰',
        prompt: '从第 $1$ 个亮峰到第 $7$ 个亮峰之间有几个条纹间距？用 $2.40\\text{ mm}$ 除以它。',
      },
      {
        level: 3,
        stage: '公式与波段',
        prompt: '从 $\\Delta x = \\frac{l}{d}\\lambda$ 解出 $\\lambda$；可见光范围约为 $400 \\sim 760\\text{ nm}$，$640\\text{ nm}$ 属于哪个波段？',
      },
    ],
    microVariant: {
      title: '微变式：若将红光激光换成绿光激光',
      statement: '保持双缝间距 $d$ 和缝屏距离 $l$ 不变，将 $640\\text{ nm}$ 的红光激光换成约 $532\\text{ nm}$ 的绿光激光，条纹间距 $\\Delta x$ 会变宽还是变窄？',
      oralRequirement: '口述 $\\lambda$ 减小对 $\\Delta x$ 的影响。',
      referenceApproach:
        '由 $\\Delta x = \\frac{l}{d}\\lambda$ 可知波长 $\\lambda$ 变短，相邻条纹间距 $\\Delta x$ 变窄（条纹更密）。',
    },
  },
  coachScript: {
    openingMessage:
      '这道光学实验题非常友好，唯一容易粗心的地方是数条纹间隔数（植树问题：7 棵树只有 6 段间距）！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '完成 (1)(2)(3) 读数',
        prompt: '避免激光直射眼睛是因为它什么特点？由图甲读出 $l$，图乙 $A$ 宽 $2.40\\text{ mm}$ 含 $6$ 个间距，求 $\\Delta x$。',
        expectedKeywords: ['亮度高', '31.25', '0.40'],
        successFeedback: '精准！亮度高，$l = 31.25\\text{ cm}$，$\\Delta x = 0.40\\text{ mm}$。',
        diagnostics: {
          missed_condition: '双缝在 $12.00\\text{ cm}$ 处，要与传感器读数 $43.25\\text{ cm}$ 相减。',
          wrong_model: '激光能量集中表现为“亮度高”。',
          tool_conversion_stuck: '间隔数为 $6$，故 $\\Delta x = 2.40 / 6 = 0.40\\text{ mm}$。',
          calculation_slip: '保留两位有效数字写成 $0.40$。',
        },
      },
      {
        id: 'cp-2',
        title: '写出 λ 公式并判断波段',
        prompt: '写出用 $l, d, \\Delta x$ 表示的 $\\lambda$，并判断 $640\\text{ nm}$ 属于哪种电磁波。',
        expectedKeywords: ['d', 'l', '可见光'],
        successFeedback: '满分通关！$\\lambda = \\frac{d}{l}\\Delta x$，$640\\text{ nm}$ 属于可见光（红光）。',
        diagnostics: {
          missed_condition: '可见光波长范围为 $400 \\sim 760\\text{ nm}$。',
          wrong_model: '由 $\\Delta x = \\frac{l}{d}\\lambda$ 反解得 $\\lambda = \\frac{d}{l}\\Delta x$。',
          tool_conversion_stuck: '把分子分母倒置即可。',
          calculation_slip: '波段填“可见光”。',
        },
      },
    ],
    closingSummary: [
      '第一，双缝干涉实验核心公式：$\\Delta x = \\frac{l}{d}\\lambda$，反解得 $\\lambda = \\frac{d}{l}\\Delta x$。',
      '第二，数条纹间距牢记“植树问题”：$n$ 条亮纹之间只有 $(n-1)$ 个间距。',
      '第三，记住可见光大致范围 $400 \\sim 760\\text{ nm}$（紫光约 $400$、红光约 $700$）。',
    ],
    variantQuestion:
      '如果把 $640\\text{ nm}$ 的红光换成 $532\\text{ nm}$ 的绿光，口述条纹间距会变宽还是变窄？',
  },
}
