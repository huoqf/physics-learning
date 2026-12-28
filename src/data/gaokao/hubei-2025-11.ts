import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2025_11: GaokaoProblem = {
  id: 'prob-2025-hubei-11',
  subject: 'physics',
  year: 2025,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 11,
  totalScore: 8,
  category: 'experiment',
  questionFormat: 'experiment',
  title: '智能手机与电流传感器测干电池电动势和内阻实验',
  topic: 'vibration-modern-experiment',
  topicLabel: '振动·近代·实验',
  knowledgeIds: ['experiment-1-2', 'electricity-2-3', 'electricity-2-5'],
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2025年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P10–P12',
  diagramId: 'prob-2025-hubei-11',
  stem:
    '某实验小组为测量一节干电池的电动势 $E$ 和内阻 $r$，设计了如图（a）所示电路，所用器材如下：干电池、智能手机、电流传感器、定值电阻 $R_0$、电阻箱、开关、导线等。按电路图连接电路，将智能手机与电流传感器通过蓝牙无线连接，闭合开关 $\\text{S}$，逐次改变电阻箱的阻值 $R$，用智能手机记录对应的电流传感器测得的电流 $I$。回答下列问题：\n' +
    '（1）$R_0$ 在电路中起 ______（填“保护”或“分流”）作用。\n' +
    '（2）$\\frac{1}{I}$ 与 $E$、$r$、$R$、$R_0$ 的关系式为 $\\frac{1}{I} =$ ______。\n' +
    '（3）根据记录数据作出 $\\frac{1}{I}\\text{-}R$ 图像，如图（b）所示。已知 $R_0 = 9.0\\ \\Omega$，可得 $E =$ ______ $\\text{V}$（保留三位有效数字），$r =$ ______ $\\Omega$（保留两位有效数字）。\n' +
    '（4）电流传感器的电阻对本实验干电池内阻的测量结果 ______（填“有”或“无”）影响。',
  officialAnswer:
    '（1）保护；\n' +
    '（2）$\\frac{R}{E} + \\frac{R_0 + r}{E}$；\n' +
    '（3）$1.47$，$1.3$；\n' +
    '（4）有。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025年高考物理试卷（湖北）（解析卷）.docx（P10–P12）+ 公开原卷交叉核对 + 闭合电路欧姆定律与图像斜率截距独立验算确认。',
  targetAnimation: {
    animId: 'anim-experiment-er',
    presetParams: { switchClosed: 1, wiring: 0, showReal: 0, showEquivalent: 0, R_slider: 10 },
    presetDescription:
      '载入测定电源电动势与内阻实验仿真，对比串联电阻内阻误差溯源与线性化处理思路',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '安阻法测电源电动势与内阻（线性化）',
          textbookModule: '必修三 · 电能 能量守恒定律',
          coreIdea:
            '由闭合电路欧姆定律 $E = I(R + R_0 + r)$ 变形为 $\\frac{1}{I} = \\frac{1}{E}R + \\frac{R_0 + r}{E}$，使图像斜率 $k = \\frac{1}{E}$、纵截距 $b = \\frac{R_0 + r}{E}$。',
          knowledgeId: 'experiment-1-2',
          animId: 'anim-experiment-er',
          animParams: { switchClosed: 1, wiring: 0, showReal: 0, showEquivalent: 0, R_slider: 10 },
          animLabel: '打开测 E、r 实验仿真',
        },
        {
          name: '闭合电路欧姆定律与系统误差分析',
          textbookModule: '必修三 · 闭合电路的欧姆定律',
          coreIdea:
            '若电流传感器内阻 $r_{\\text{传}}$ 不可忽略，则回路总电阻变为 $R + R_0 + r + r_{\\text{传}}$，导致测得内阻 $r_{\\text{测}} = r_{\\text{真}} + r_{\\text{传}}$ 偏大。',
          knowledgeId: 'electricity-2-3',
        },
        {
          name: '图像斜率与纵截距反推物理量',
          textbookModule: '必修三 · 实验：测电源电动势和内阻',
          coreIdea:
            '准确读出直线两端格点 $(0, 7)$ 与 $(25, 24)$，先用斜率求 $E$，再把 $E$ 和 $R_0 = 9.0\\ \\Omega$ 代入纵截距求 $r$，并严格按要求保留有效数字。',
          knowledgeId: 'electricity-2-5',
        },
      ],
      stitchingPoints: [
        '通过串联定值电阻 $R_0 = 9.0\\ \\Omega$ 既防止电阻箱调零时短路烧毁设备，又等效“增大”了电源内阻，使截距足够大、作图更清晰；同时注意 $r_{\\text{传}}$ 会直接并入截距造成系统误差。',
      ],
      disguises: [
        '用“智能手机+蓝牙电流传感器”的新器材包装传统安阻法；图（b）纵轴原点不是 $0$ 而是 $5$，读点时要细心数格！',
      ],
    },
    conditionTable: [
      {
        signal: '$R_0$ 与电阻箱 $R$、电流传感器串联',
        triggeredModel: '串联限流保护电路',
        hiddenTrap: '分流电阻必须**并联**，本题 $R_0$ 是串联在干路中的',
        firstAction: '第（1）空填“保护”',
      },
      {
        signal: '作 $\\frac{1}{I}\\text{-}R$ 图像，横轴 $R$，纵轴 $\\frac{1}{I}$',
        triggeredModel: '闭合电路欧姆定律线性化',
        hiddenTrap: '不要把 $R_0$ 漏掉；斜率是 $\\frac{1}{E}$ 而非 $E$',
        firstAction: '从 $E = I(R + R_0 + r)$ 一步变形出 $\\frac{1}{I} = \\frac{R}{E} + \\frac{R_0 + r}{E}$',
      },
      {
        signal: '图（b）纵轴从 $5$ 开始，直线过 $(0, 7)$ 与 $(25, 24)$',
        triggeredModel: '两点求斜率 + 纵截距反解',
        hiddenTrap: '注意有效数字位数要求：$E$ 保留**三位**，$r$ 保留**两位**',
        firstAction: '算 $k = \\frac{24 - 7}{25 - 0} = \\frac{17}{25}\\text{ V}^{-1}$，再求 $E = \\frac{25}{17}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）（2）问：保护作用与线性化关系式',
        scorePoint: '4 分',
        derivation:
          '（1）定值电阻 $R_0$ 与电阻箱串联在主回路中，防止电阻箱阻值调得过小时电路电流过大而损坏器材，因此起**保护**作用。\n' +
          '（2）由闭合电路欧姆定律 $E = I(R + R_0 + r)$，两边同除以 $IE$ 并整理得：\n' +
          '$$\\frac{1}{I} = \\frac{R}{E} + \\frac{R_0 + r}{E}$$',
      },
      {
        id: 'step-2',
        title: '第（3）问胜负手：精准读取图线端点计算 E 和 r',
        scorePoint: '2 分',
        isDecisiveMove: true,
        motivation:
          '图（b）的纵轴从 $5$ 起步，不要凭感觉目测截距！老老实实数格读取 $(0, 7)$ 和 $(25, 24)$ 两个端点，先算斜率得 $E$，再代入截距扣掉 $R_0 = 9.0\\ \\Omega$。',
        derivation:
          '由（2）可知 $\\frac{1}{I}\\text{-}R$ 图像的斜率 $k = \\frac{1}{E}$，纵轴截距 $b = \\frac{R_0 + r}{E}$。\n' +
          '由图（b）读取直线经过 $(0,\\,7)$ 与 $(25,\\,24)$，故：\n' +
          '$$\\frac{1}{E} = \\frac{24 - 7}{25 - 0}\\text{ V}^{-1} = 0.68\\text{ V}^{-1} \\implies E = \\frac{25}{17}\\text{ V} \\approx 1.47\\text{ V}$$\n' +
          '再由纵截距 $\\frac{R_0 + r}{E} = 7\\text{ A}^{-1}$ 得：\n' +
          '$$r = 7E - R_0 = 7 \\times \\frac{25}{17}\\ \\Omega - 9.0\\ \\Omega \\approx 10.29\\ \\Omega - 9.0\\ \\Omega \\approx 1.3\\ \\Omega$$',
      },
      {
        id: 'step-3',
        title: '第（4）问：电流传感器内阻导致系统误差',
        scorePoint: '2 分',
        derivation:
          '若电流传感器存在内阻 $r_{\\text{传}}$，则闭合电路欧姆定律变为 $E = I(R + R_0 + r + r_{\\text{传}})$，即：\n' +
          '$$\\frac{1}{I} = \\frac{R}{E} + \\frac{R_0 + r + r_{\\text{传}}}{E}$$\n' +
          '图像斜率不变（$E$ 无系统误差），但纵截距增大，测得的电源内阻 $r_{\\text{测}} = r_{\\text{真}} + r_{\\text{传}}$ 偏大，因此电流传感器的电阻对干电池内阻测量结果**有**影响。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '看图（a），定值电阻 $R_0$ 是串联还是并联在电路中？串联电阻箱实验中它通常起什么作用？',
      },
      {
        level: 2,
        stage: '公式线性化',
        prompt: '写出包含 $E, I, R, R_0, r$ 的闭合电路欧姆定律，两边同除以 $IE$ 就能得到 $\\frac{1}{I}$ 关于 $R$ 的一次函数。',
      },
      {
        level: 3,
        stage: '图像读数与误差',
        prompt: '图（b）纵轴起点是 $5$！读出 $(0, 7)$ 和 $(25, 24)$ 算出 $E$（三位有效数字）和 $r$（两位有效数字），再把 $r_{\\text{传}}$ 加进分母看截距变不变。',
      },
    ],
    microVariant: {
      title: '微变式：电流传感器内阻对电动势 E 有影响吗？',
      statement: '若电流传感器内阻 $r_{\\text{传}}$ 不可忽略，它对本实验测得的电动势 $E$ 有无影响？',
      oralRequirement: '口述 $\\frac{1}{I}\\text{-}R$ 图像斜率是否变化及结论。',
      referenceApproach:
        '图像斜率仍为 $k = \\frac{1}{E}$，不包含 $r_{\\text{传}}$，因此对电动势 $E$ 的测量结果**无**影响（仅使内阻 $r_{\\text{测}} = r + r_{\\text{传}}$ 偏大）。',
    },
  },
  coachScript: {
    openingMessage:
      '这道 2025 湖北电学实验题是经典的“安阻法”变装，先快速拿下第（1）（2）问：$R_0$ 起什么作用？$\\frac{1}{I}$ 的表达式怎么写？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '作用与关系式推导',
        prompt: '串联在电路里的 $R_0$ 起“保护”还是“分流”作用？写出 $\\frac{1}{I}$ 与 $E, r, R, R_0$ 的关系式。',
        expectedKeywords: ['保护', 'R0'],
        successFeedback: '很稳！$R_0$ 起保护作用，且 $\\frac{1}{I} = \\frac{R}{E} + \\frac{R_0 + r}{E}$。',
        diagnostics: {
          missed_condition: '$R_0$ 是串联在干路中的，不是并联分流。',
          wrong_model: '闭合电路欧姆定律：$E = I(R + R_0 + r)$。',
          tool_conversion_stuck: '两边同时除以 $IE$，把 $\\frac{R}{E}$ 拆出来。',
          calculation_slip: '核对分子项：别漏掉 $R_0$。',
        },
      },
      {
        id: 'cp-2',
        title: '斜率截距求 E 与 r',
        prompt: '图（b）直线过 $(0, 7)$ 与 $(25, 24)$，已知 $R_0 = 9.0\\ \\Omega$。算出 $E$（三位有效数字）和 $r$（两位有效数字）各是多少？',
        expectedKeywords: ['1.47', '1.3'],
        successFeedback: '计算满分！$E = 1.47\\text{ V}$，$r = 1.3\\ \\Omega$。',
        diagnostics: {
          missed_condition: '图（b）纵轴起点是 $5$ 不是 $0$，第一点是 $(0, 7)$，第二点是 $(25, 24)$。',
          wrong_model: '斜率 $k = \\frac{1}{E} = \\frac{24-7}{25}$，截距 $b = \\frac{R_0+r}{E} = 7$。',
          tool_conversion_stuck: '先求 $E = 25/17 \\approx 1.47\\text{ V}$，再算 $r = 7E - 9.0$。',
          calculation_slip: '注意保留位数：$E$ 三位（1.47），$r$ 两位（1.3）。',
        },
      },
      {
        id: 'cp-3',
        title: '传感器内阻误差分析',
        prompt: '电流传感器有电阻时，对干电池内阻 $r$ 的测量结果“有”还是“无”影响？',
        expectedKeywords: ['有'],
        successFeedback: '全部通关！因为 $r_{\\text{测}} = r_{\\text{真}} + r_{\\text{传}}$ 偏大，所以“有”影响。',
        diagnostics: {
          missed_condition: '题目问的是对“内阻”测量结果的影响，不是电动势。',
          wrong_model: '传感器与电池串联，其内阻会直接并入纵截距的等效内阻中。',
          tool_conversion_stuck: '看 $\\frac{R_0 + r + r_{\\text{传}}}{E}$ 这一项，多了一个 $r_{\\text{传}}$。',
          calculation_slip: '只需填“有”或“无”：答案是“有”。',
        },
      },
    ],
    closingSummary: [
      '第一，安阻法线性化永远写成 $\\frac{1}{I} = \\frac{1}{E}R + \\frac{R_0 + r}{E}$，斜率为 $1/E$。',
      '第二，读坐标图像先看坐标轴起点是否为零，并严守有效数字位数要求。',
      '第三，电流传感器内阻不影响电动势 $E$，但会使测得的内阻 $r_{\\text{测}} = r + r_{\\text{传}}$ 偏大。',
    ],
    variantQuestion: '若电流传感器内阻不可忽略，口述它对电动势 $E$ 的测量结果有没有影响？',
  },
}
