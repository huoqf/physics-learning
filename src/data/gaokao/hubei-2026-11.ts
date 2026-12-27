import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2026_11: GaokaoProblem = {
  id: 'prob-2026-hubei-11',
  subject: 'physics',
  year: 2026,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 11,
  totalScore: 8,
  category: 'experiment',
  questionFormat: 'experiment',
  title: '伏安滑片法测圆柱形铅笔芯电阻率与 U-IL 图像斜率处理',
  topic: 'vibration-modern-experiment',
  topicLabel: '振动·近代·实验',
  knowledgeIds: ['experiment-3-1', 'electricity-2-1'],
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/2026/2026年高考湖北卷物理高考真题（网络 收集版）（原卷版）.docx',
  sourcePages: 'P5–P6',
  diagramId: 'prob-2026-hubei-11',
  stem:
    '在测量铅笔芯电阻率的实验中，实验器材有：待测圆柱形铅笔芯、电压表 $\\text{V}$、电流表 $\\text{A}$、电阻箱 $R_0$、干电池、刻度尺、螺旋测微器、开关 $\\text{S}$、滑片 $P$ 及导线等。实验电路图如图（a）所示，$B$、$C$ 为铅笔芯的两端，滑片 $P$ 在 $B$、$C$ 间左右滑动。\n' +
    '（1）用螺旋测微器测量铅笔芯的直径 $d$，其示数如图（b）所示，可知 $d =$ ______ $\\text{mm}$。\n' +
    '（2）适当选择电阻箱 $R_0$ 的阻值，移动滑片 $P$ 到某位置，测量 $B$、$P$ 间的长度 $L$，闭合开关 $\\text{S}$，记录电压表的示数 $U$，电流表的示数 $I$，则该铅笔芯电阻率的表达式为 $\\rho =$ ______（用 $U$、$I$、$d$ 和 $L$ 表示）。\n' +
    '（3）多次改变滑片 $P$ 的位置，记录对应的 $L$、$U$、$I$，由实验数据绘制出的 $U\\text{-}IL$ 图如图（c）所示。由此可得该铅笔芯的电阻率 $\\rho =$ ______ $\\Omega\\cdot\\text{m}$（$\\pi$ 取 $3.14$，保留两位有效数字）。\n' +
    '（4）干电池使用一段时间后，其内阻增大，对电阻率的测量结果 ______（填“有”或“无”）影响。',
  officialAnswer:
    '（1）$0.500$；\n' +
    '（2）$\\frac{\\pi U d^2}{4IL}$；\n' +
    '（3）$6.4\\times 10^{-6}$；\n' +
    '（4）无。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 湖北原卷版 .docx（P5–P6）与解析版 .docx（P11–P13）+ 公开原卷交叉核对 + 螺旋测微器估读、U-IL 斜率与电池内阻误差分析独立验算确认。',
  targetAnimation: {
    animId: 'anim-experiment-resistivity',
    presetParams: { L: 0.5, d_mm: 0.5, wiring: 0, R_slider: 20, showTheoretical: 1 },
    presetDescription:
      '载入测量电阻率实验仿真（直径 d=0.50 mm、电流表外接法），体会线性化作图求电阻率的核心思路',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '测量导体电阻率实验原理',
          textbookModule: '必修三 · 电能 能量守恒定律',
          coreIdea:
            '用螺旋测微器测直径 $d$，刻度尺测有效长度 $L$，伏安法测 $BP$ 段电阻 $R = \\frac{U}{I}$，联立电阻定律得出 $\\rho = \\frac{\\pi U d^2}{4IL}$。',
          knowledgeId: 'experiment-3-1',
          animId: 'anim-experiment-resistivity',
          animParams: { L: 0.5, d_mm: 0.5, wiring: 0, R_slider: 20, showTheoretical: 1 },
          animLabel: '打开测电阻率实验动画',
        },
        {
          name: '欧姆定律与图像斜率线性化',
          textbookModule: '必修三 · 电路及其应用',
          coreIdea:
            '把多元关系改写为 $U = \\frac{4\\rho}{\\pi d^2}(IL)$，用过原点直线的斜率反推 $\\rho$，同时注意单位换算（$\\text{mm} \\to \\text{m}$ 与 $10^{-3}\\text{ A}\\cdot\\text{m}$）。',
          knowledgeId: 'electricity-2-1',
        },
      ],
      stitchingPoints: [
        '通过移动滑片 $P$ 改变 $L$ 时，外电路电阻与总电流 $I$ 也同步改变，因此直接作 $U\\text{-}L$ 图不是直线；把自变量打包成乘积 $IL$ 后，$U\\text{-}IL$ 图立刻变回过原点的直线！',
      ],
      disguises: [
        '螺旋测微器刚好停在半毫米线外侧对齐 $0$ 刻度，容易漏读 $0.5\\text{ mm}$ 或少写末位估读 $0$；图（c）横轴隐藏了 $10^{-3}\\text{ A}\\cdot\\text{m}$ 的数量级。',
      ],
    },
    conditionTable: [
      {
        signal: '图（b）固定套筒露出半毫米刻线，可动刻度 $0$ 对齐',
        triggeredModel: '螺旋测微器读数规则（估读到 $0.001\\text{ mm}$）',
        hiddenTrap: '易误读为 $0.000\\text{ mm}$ 或少写估读位写成 $0.5\\text{ mm}$',
        firstAction: '固定刻度 $0.5\\text{ mm} + 0.0 \\times 0.01\\text{ mm} = 0.500\\text{ mm}$',
      },
      {
        signal: '图（c）给出 $U\\text{-}IL$ 图像，横轴单位 $10^{-3}\\text{ A}\\cdot\\text{m}$',
        triggeredModel: '公式线性化求斜率 $k = \\frac{4\\rho}{\\pi d^2}$',
        hiddenTrap: '算斜率时忘乘 $10^{-3}$，或代 $d$ 时忘把 $\\text{mm}$ 换算为 $\\text{m}$',
        firstAction: '取图线端点 $(70\\times 10^{-3},\\,2.3)$ 求斜率 $k$',
      },
      {
        signal: '干电池使用一段时间后内阻 $r$ 增大',
        triggeredModel: '系统误差溯源',
        hiddenTrap: '误以为电池老化导致电流变小就会使测得的电阻率变大',
        firstAction: '检查表达式 $\\rho = \\frac{\\pi d^2}{4}\\cdot\\frac{U}{IL}$ 中是否含 $E$ 或 $r$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）（2）问：螺旋测微器估读与电阻率表达式',
        scorePoint: '4 分',
        derivation:
          '（1）固定套筒上 $0.5\\text{ mm}$ 半毫米刻线已露出，可动刻度对齐 $0.0$ 格，注意估读到千分位：\n' +
          '$$d = 0.5\\text{ mm} + 0.0\\times 0.01\\text{ mm} = 0.500\\text{ mm}$$\n' +
          '（2）由欧姆定律 $R_{BP} = \\frac{U}{I}$ 和电阻定律 $R_{BP} = \\rho\\frac{L}{S}$，其中横截面积 $S = \\pi\\left(\\frac{d}{2}\\right)^2 = \\frac{\\pi d^2}{4}$，联立得：\n' +
          '$$\\rho = \\frac{\\pi U d^2}{4IL}$$',
      },
      {
        id: 'step-2',
        title: '第（3）问胜负手：把 $U\\text{-}IL$ 直线斜率与单位数量级一次算清',
        scorePoint: '2 分',
        isDecisiveMove: true,
        motivation:
          '如果只盯住横轴读数 $70$ 忘了旁边的 $10^{-3}$，算出的电阻率会直接差一千倍！先写清函数关系 $U = \\frac{4\\rho}{\\pi d^2}(IL)$，再把所有物理量统一化成国际单位代入。',
        derivation:
          '由（2）变形得 $U = \\frac{4\\rho}{\\pi d^2}\\,(IL)$，故 $U\\text{-}IL$ 图像的斜率 $k = \\frac{4\\rho}{\\pi d^2}$。\n' +
          '由图（c）读出直线过 $(0,0)$ 与 $(70\\times 10^{-3}\\text{ A}\\cdot\\text{m},\\,2.3\\text{ V})$，故：\n' +
          '$$\\frac{4\\rho}{\\pi d^2} = \\frac{2.3}{70\\times 10^{-3}}\\ \\Omega/\\text{m}$$\n' +
          '代入 $\\pi = 3.14$、$d = 5.00\\times 10^{-4}\\text{ m}$：\n' +
          '$$\\rho = \\frac{3.14 \\times (5.00\\times 10^{-4})^2}{4} \\times \\frac{2.3}{0.070}\\ \\Omega\\cdot\\text{m} \\approx 6.45\\times 10^{-6}\\ \\Omega\\cdot\\text{m} \\approx 6.4\\times 10^{-6}\\ \\Omega\\cdot\\text{m}$$',
      },
      {
        id: 'step-3',
        title: '第（4）问：干电池内阻增大不影响测量结果',
        scorePoint: '2 分',
        derivation:
          '干电池内阻 $r$ 增大仅会减小总电流 $I$，但电压表测得的 $U$ 与电流表测得的 $I$ 按同一比例减小，待测段电阻的测量值 $R_{\\text{测}} = \\frac{U}{I}$ 仅由铅笔芯自身阻值（及电压表内阻分流）决定，与电源内阻 $r$ 无关，因此对电阻率的测量结果**无**影响。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '仔细看图（b）固定套筒基准线下面那条短竖线！那是 $0.5\\text{ mm}$ 半毫米刻线，别忘了加上，并且要写到小数点后三位。',
      },
      {
        level: 2,
        stage: '公式推导',
        prompt: '圆柱体横截面积用直径 $d$ 表示是 $S = \\frac{\\pi d^2}{4}$，代进 $\\frac{U}{I} = \\rho\\frac{L}{S}$ 反解 $\\rho$。',
      },
      {
        level: 3,
        stage: '斜率单位防坑',
        prompt: '把表达式改写为 $U = k(IL)$，注意图（c）横轴单位是 $10^{-3}\\text{ A}\\cdot\\text{m}$，算 $d^2$ 时要先把 $0.500\\text{ mm}$ 化成 $5.00\\times 10^{-4}\\text{ m}$。',
      },
    ],
    microVariant: {
      title: '微变式：若电路改为电流表内接法',
      statement:
        '若将图（a）中电压表右端改接在电流表外侧（内接法），其他操作不变，干电池内阻增大是否仍对测量结果无影响？',
      oralRequirement: '口述内接法测得的系统误差来源以及是否与电源内阻 $r$ 有关。',
      referenceApproach:
        '内接法测得电阻为 $R_{BP} + R_A$，会偏大；但这个系统误差仅来自电流表内阻 $R_A$，依然与干电池内阻 $r$ 无关，所以内阻增大仍无影响。',
    },
  },
  coachScript: {
    openingMessage:
      '这道电学实验题很经典，先抓稳最容易白丢分的读数：请你看图（b）螺旋测微器，读出铅笔芯直径 $d$（记得看半毫米刻线和估读位）！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '螺旋测微器读数',
        prompt: '固定刻度露出了 $0.5\\text{ mm}$ 刻线，可动刻度 $0$ 与基准线对齐。$d$ 是多少 $\\text{mm}$？',
        expectedKeywords: ['0.500'],
        successFeedback: '非常规范！$0.500\\text{ mm}$，三位小数估读满分。',
        diagnostics: {
          missed_condition: '别漏掉固定套筒下方露出的 $0.5\\text{ mm}$ 半毫米刻线。',
          wrong_model: '螺旋测微器读数 = 固定刻度（含半毫米） + 可动刻度格数 × $0.01\\text{ mm}$。',
          tool_conversion_stuck: '本题可动刻度对齐 0 格，需要估读一位到千分位。',
          calculation_slip: '写成三位小数：$0.500\\text{ mm}$。',
        },
      },
      {
        id: 'cp-2',
        title: '表达式与斜率求电阻率',
        prompt: '请写出用 $U, I, d, L$ 表示的 $\\rho$，并利用图（c）斜率 $\\frac{2.3}{70\\times 10^{-3}}$ 算出电阻率（保留两位有效数字）。',
        expectedKeywords: ['6.4'],
        successFeedback: '算得很准！$\\rho = \\frac{\\pi U d^2}{4IL}$，斜率反推得 $6.4\\times 10^{-6}\\ \\Omega\\cdot\\text{m}$。',
        diagnostics: {
          missed_condition: '图（c）横轴标的是 $10^{-3}\\text{ A}\\cdot\\text{m}$，算斜率时别漏掉 $10^{-3}$。',
          wrong_model: '横截面积 $S = \\frac{\\pi d^2}{4}$，所以 $U = \\frac{4\\rho}{\\pi d^2}(IL)$。',
          tool_conversion_stuck: '先把 $d = 0.500\\text{ mm}$ 化成 $5.00\\times 10^{-4}\\text{ m}$ 再平方。',
          calculation_slip: '$\\frac{3.14\\times 2.5\\times 10^{-7}}{4}\\times \\frac{2.3}{0.070}\\approx 6.45\\times 10^{-6}$。',
        },
      },
      {
        id: 'cp-3',
        title: '电源内阻变化误差判断',
        prompt: '干电池使用久了内阻变大，对电阻率测量结果“有”还是“无”影响？',
        expectedKeywords: ['无'],
        successFeedback: '全部通关！$U$ 和 $I$ 同比例变小，比值 $U/I$ 和斜率与电源内阻 $r$ 无关。',
        diagnostics: {
          missed_condition: '题目问的是“电阻率测量结果”，不是电流大小。',
          wrong_model: '无论内阻多大，伏安法测的是铅笔芯电阻 $U/I$，表达式里不含 $r$。',
          tool_conversion_stuck: '看 $\\rho = \\frac{\\pi d^2}{4}\\cdot\\frac{U}{IL}$，里面没有电源电动势和内阻。',
          calculation_slip: '只需填“有”或“无”：答案是“无”。',
        },
      },
    ],
    closingSummary: [
      '第一，螺旋测微器必须盯紧半毫米刻线，并牢记估读到小数点后第三位（$0.001\\text{ mm}$）。',
      '第二，斜率计算先核对坐标轴单位数量级（本题 $10^{-3}\\text{ A}\\cdot\\text{m}$ 与 $\\text{mm}\\to\\text{m}$）。',
      '第三，只要测量表达式里不含电源内阻 $r$，电池老化减小电流就不会影响电阻率测量。',
    ],
    variantQuestion:
      '如果把电压表改成内接法，口述电池内阻变大是否仍对结果无影响？',
  },
}
