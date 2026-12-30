import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2023_12: GaokaoProblem = {
  id: 'prob-2023-hubei-12',
  subject: 'physics',
  year: 2023,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 12,
  totalScore: 9,
  category: 'experiment',
  questionFormat: 'experiment',
  title: '测定干电池电动势和内阻及电流表内阻综合实验',
  topic: 'electrostatics-circuits',
  topicLabel: '电学实验：测电动势与内阻',
  knowledgeIds: ['experiment-1-2', 'electricity-2-5', 'electricity-2-3'],
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2023年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P14–P17',
  diagramId: 'prob-2023-hubei-12',
  stem:
    '某实验小组为测量干电池的电动势和内阻，设计了如图（a）所示电路，所用器材如下：\n电压表（量程 $0\\sim 3\\,\\text{V}$，内阻很大）；\n电流表（量程 $0\\sim 0.6\\,\\text{A}$）；\n电阻箱（阻值 $0\\sim 999.9\\,\\Omega$）；\n干电池一节、开关一个和导线若干。\n\n（1）根据图（a），完成图（b）中的实物图连线__________。\n（2）调节电阻箱到最大阻值，闭合开关。逐次改变电阻箱的电阻，记录其阻值 $R$、相应的电流表示数 $I$ 和电压表示数 $U$。根据记录数据作出的 $U\\text{-}I$ 图像如图（c）所示，则干电池的电动势为__________$\\,\\text{V}$（保留 3 位有效数字）、内阻为__________$\\,\\Omega$（保留 2 位有效数字）。\n（3）该小组根据记录数据进一步探究，作出 $\\frac{1}{I}\\text{-}R$ 图像如图（d）所示。利用图（d）中图像的纵轴截距，结合（2）问得到的电动势与内阻，还可以求出电流表内阻为__________$\\,\\Omega$（保留 2 位有效数字）。\n（4）由于电压表内阻不是无穷大，本实验干电池内阻的测量值__________（填“偏大”或“偏小”）。',
  officialAnswer:
    '（1）实物补连两根导线：电阻箱右接线柱→电流表“−”接线柱，电压表“+”接线柱→开关左接线柱（与电流表“+”同节点）；（2）1.58，0.64；（3）2.5；（4）偏小',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '2023 年湖北高考物理第 12 题，经文档页面渲染逐页核阅本地 2023 湖北卷解析卷 .docx（P14–P17）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-experiment-er',
    presetParams: {
      switchClosed: 1,
      wiring: 0,
      showReal: 1,
      showEquivalent: 1,
      R_slider: 10,
    },
    presetDescription:
      '载入测定电源电动势与内阻实验仿真（电流表相对于电源外接法），对比理想与真实电表下的等效电源及测量偏差',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '伏安法测电动势与内阻（外接法）',
          textbookModule: '必修三 · 电能 能量守恒定律（必做实验）',
          coreIdea:
            '电压表并联在电源与开关两端（相对电源外接），理想情况下满足 $U = E - Ir$，纵截距为 $E$，斜率绝对值为 $r$。',
          knowledgeId: 'experiment-1-2',
          animId: 'anim-experiment-er',
          animParams: {
            switchClosed: 1,
            wiring: 0,
            showReal: 1,
            showEquivalent: 1,
            R_slider: 10,
          },
          animLabel: '打开测电动势与内阻动画',
        },
        {
          name: '安阻法线性化与电压表分流等效电源',
          textbookModule: '必修三 · 闭合电路的欧姆定律',
          coreIdea:
            '将 $E = I(R + R_A + r)$ 变形为 $\\frac{1}{I} = \\frac{1}{E}R + \\frac{R_A + r}{E}$，从纵截距可反解电流表内阻 $R_A$；电压表分流等价于电源与 $R_V$ 并联，导致测得 $r_{\\text{测}} < r$。',
          knowledgeId: 'electricity-2-3',
        },
      ],
      stitchingPoints: [
        '同一套实验装置同时记录 $(U, I, R)$ 三组读数，用 $U\\text{-}I$ 图像定 $(E, r)$，再用 $\\frac{1}{I}\\text{-}R$ 图像纵截距把电流表内阻 $R_A$ 一起榨取出来。',
      ],
      disguises: [
        '实物图（b）已画好 4 条导线，只需补连最后 2 条，切忌把电压表“+”接线柱误接到电池“+”极（否则开关断开时电压表仍带电，不符图 a）。',
      ],
    },
    conditionTable: [
      {
        signal: '图（a）中电压表接在开关左侧节点与电源负极之间',
        triggeredModel: '开关控制整个外电路与电压表',
        hiddenTrap: '电流流入电表正接线柱、流出负接线柱；电阻箱右侧需接电流表“−”接线柱',
        firstAction: '补连两线：电阻箱右端→电流表“−”；电压表“+”→开关左端',
      },
      {
        signal: '图（c）$U\\text{-}I$ 图像（纵轴从 $1.35\\,\\text{V}$ 开始）',
        triggeredModel: '$U = E - Ir$',
        hiddenTrap: '计算斜率时务必用远端两点 $(0, 1.58)$ 和 $(0.33, 1.37)$，别误把 $1.35$ 当纵轴原点！',
        firstAction: '读 $E = 1.58\\,\\text{V}$，算 $r = \\frac{1.58 - 1.37}{0.33} \\approx 0.64\\,\\Omega$',
      },
      {
        signal: '图（d）$\\frac{1}{I}\\text{-}R$ 图像纵轴截距为 $2.0\\,\\text{A}^{-1}$',
        triggeredModel: '$\\frac{1}{I} = \\frac{1}{E}R + \\frac{R_A + r}{E}$',
        hiddenTrap: '纵截距里包含的是 $(R_A + r)$ 而不是只有 $R_A$，算出 $R_A + r$ 后必须减去 $r$',
        firstAction: '列 $\\frac{R_A + r}{E} = 2.0$，代入 $E = 1.58, r = 0.64$ 得 $R_A \\approx 2.5\\,\\Omega$',
      },
      {
        signal: '电压表内阻不是无穷大',
        triggeredModel: '等效电源法（并联分流）',
        hiddenTrap: '电流表测得的是干路电流减电压表分流，测得的等效内阻是 $r$ 与 $R_V$ 的并联值',
        firstAction: '由 $r_{\\text{测}} = \\frac{r R_V}{r + R_V} < r$ 判定“偏小”',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '对照原理图补全实物图连线（第 1 问）',
        scorePoint: '2 分',
        derivation:
          '检查图（b）已有的 4 条导线：电池“−”→电阻箱左端、电池“−”→电压表“−”、电池“+”→开关右端、开关左端→电流表“+”。\n还需补连 2 条导线：\n1. 将**电阻箱另一端（右接线柱）**连至**电流表“−”接线柱**（串联主回路闭合）；\n2. 将**电压表“+”接线柱**连至**开关左接线柱**（与电流表“+”处于同一等势节点，满足开关同时控制电压表）。',
      },
      {
        id: 'step-2',
        title: '由 U-I 图像求电动势与内阻（第 2 问）',
        scorePoint: '3 分',
        derivation:
          '由闭合电路欧姆定律得 $U = E - Ir$。\n- 纵轴截距即为干电池电动势：$E = 1.58\\,\\text{V}$（保留 3 位有效数字）；\n- 图线斜率的绝对值为内阻，取直线上相距较远的两点 $(0,\\,1.58\\,\\text{V})$ 与 $(0.33\\,\\text{A},\\,1.37\\,\\text{V})$：\n$$r = \\left|\\frac{\\Delta U}{\\Delta I}\\right| = \\frac{1.58 - 1.37}{0.33}\\,\\Omega \\approx 0.64\\,\\Omega$$\n（保留 2 位有效数字）。',
      },
      {
        id: 'step-3',
        title: '胜负手：由 1/I-R 图像纵截距反求电流表内阻（第 3 问）',
        scorePoint: '2 分',
        isDecisiveMove: true,
        motivation:
          '平时做实验常把电流表内阻忽略掉，这里反过来利用 $\\frac{1}{I}\\text{-}R$ 直线纵截距同时包含 $R_A$ 和 $r$ 的特点，结合上一问已经求出的 $E$ 和 $r$，一步就把 $R_A$ 解了出来！',
        derivation:
          '由闭合电路欧姆定律 $E = I(R + R_A + r)$，两侧同取倒数变形为：\n$$\\frac{1}{I} = \\frac{1}{E}\\cdot R + \\frac{R_A + r}{E}$$\n由图（d）读出纵轴截距为 $2.0\\,\\text{A}^{-1}$，故：\n$$\\frac{R_A + r}{E} = 2.0\\,\\text{A}^{-1} \\implies R_A = 2.0 \\times E - r$$\n代入 $E = 1.58\\,\\text{V}$、$r = 0.64\\,\\Omega$：\n$$R_A = 2.0 \\times 1.58 - 0.64 = 3.16 - 0.64 = 2.52\\,\\Omega \\approx 2.5\\,\\Omega$$',
      },
      {
        id: 'step-4',
        title: '电压表非理想引起的系统误差分析（第 4 问）',
        scorePoint: '2 分',
        derivation:
          '由于电压表内阻 $R_V$ 不是无穷大，电流表测量的是通过电阻箱的电流 $I$，小于干路总电流 $I_{\\text{总}} = I + \\frac{U}{R_V}$。由闭合电路欧姆定律：\n$$U = E - \\left(I + \\frac{U}{R_V}\\right)r \\implies U = \\frac{R_V}{R_V + r}E - I\\cdot \\frac{r R_V}{R_V + r}$$\n因此把电源和电压表整体视为等效电源时，测得的内阻等于真实内阻 $r$ 与电压表内阻 $R_V$ 的并联值：\n$$r_{\\text{测}} = \\frac{r R_V}{r + R_V} < r$$\n故干电池内阻的测量值**偏小**。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先顺着图（a）的电流方向核对图（b）：哪些导线已经连上了？还有哪两个接线柱悬空？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '由 $U = E - Ir$ 从图（c）读 $E$ 和 $r$ 时，注意纵轴最低刻度是 $1.35\\,\\text{V}$ 不是 $0$！',
      },
      {
        level: 3,
        stage: '收尾自检',
        prompt: '第（3）问把 $E = I(R + R_A + r)$ 写成 $\\frac{1}{I}$ 关于 $R$ 的一次函数，截距里别忘了同时包含 $R_A$ 和 $r$。',
      },
    ],
    microVariant: {
      title: '微变式：第（4）问若改为讨论电动势测量值',
      statement: '在同样的电路（图 a）下，由于电压表内阻不是无穷大，干电池电动势的测量值 $E_{\\text{测}}$ 与真实值相比怎么变化？',
      oralRequirement: '口述：当外电路断开（$I = 0$）时，电压表示数是等于 $E$ 还是小于 $E$？',
      referenceApproach:
        '当电流表示数 $I = 0$（电阻箱无穷大）时，电压表依然和电源构成闭合回路并分得路端电压 $E_{\\text{测}} = \\frac{R_V}{R_V + r}E < E$，故电动势测量值同样**偏小**。',
    },
  },
  coachScript: {
    openingMessage:
      '这道电学实验题把伏安法和安阻法合二为一，既考实物连线又考双图像读数和系统误差分析。我们先搞定实物图和 $U\\text{-}I$ 图像！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '补连实物图与读 U-I 图像',
        prompt: '图（b）还需补哪两条线？从图（c）读出电动势 $E$（3 位有效数字）和内阻 $r$（2 位有效数字）各是多少？',
        expectedKeywords: ['1.58', '0.64', '电流表', '开关'],
        successFeedback: '非常稳！补连“电阻箱→电流表−”与“电压表+→开关左端”；由图（c）得 $E = 1.58\\,\\text{V}$、$r \\approx 0.64\\,\\Omega$。',
        diagnostics: {
          missed_condition: '图（a）里电压表在开关左侧控制范围内，所以电压表“+”要接开关左端（与电流表“+”同节点）。',
          wrong_model: '根据 $U = E - Ir$，纵截距是 $E$，斜率绝对值才是 $r$；注意图（c）纵轴从 $1.35\\,\\text{V}$ 起。',
          tool_conversion_stuck: '取直线上 $(0, 1.58)$ 和 $(0.33, 1.37)$ 两点算 $r = \\frac{1.58 - 1.37}{0.33}$。',
          calculation_slip: '$0.21 \\div 0.33 \\approx 0.636$，保留两位有效数字为 $0.64\\,\\Omega$。',
        },
      },
      {
        id: 'cp-2',
        title: '反求电流表内阻与误差分析',
        prompt: '图（d）纵截距为 $2.0\\,\\text{A}^{-1}$，结合 $E=1.58, r=0.64$ 算出 $R_A$（2 位有效数字）；内阻测量值偏大还是偏小？',
        expectedKeywords: ['2.5', '偏小'],
        successFeedback: '满分通关！$R_A = 2.0 \\times 1.58 - 0.64 = 2.52 \\approx 2.5\\,\\Omega$；由于电压表分流，测得的是 $r$ 与 $R_V$ 并联值，故内阻测量值**偏小**。',
        diagnostics: {
          missed_condition: '记得 $\\frac{1}{I}\\text{-}R$ 的纵截距是 $\\frac{R_A + r}{E}$，别漏减电源内阻 $r$。',
          wrong_model: '电压表非理想时可将电压表与电源看成等效电源，并联后的等效内阻小于原内阻 $r$。',
          tool_conversion_stuck: '由 $E = I(R + R_A + r)$ 化为 $\\frac{1}{I} = \\frac{1}{E}R + \\frac{R_A + r}{E}$，令截距等于 $2.0$。',
          calculation_slip: '$2.0 \\times 1.58 = 3.16$，再减去 $0.64$ 得 $2.52$，保留两位有效数字为 $2.5\\,\\Omega$。',
        },
      },
    ],
    closingSummary: [
      '实物连线先核对开关控制范围与电表正负接线柱，绝不把电压表“+”跨过开关直连电池“+”。',
      '双图像协同：用 $U\\text{-}I$ 图像定 $(E, r)$，再用 $\\frac{1}{I}\\text{-}R$ 截距 $\\frac{R_A+r}{E}$ 解出电流表内阻 $R_A$。',
      '本电路属于电流表相对电源外接法，电压表分流使 $E_{\\text{测}}$ 与 $r_{\\text{测}}$（等于 $r \\parallel R_V$）双双**偏小**。',
    ],
    variantQuestion: '若把电流表改接到电压表并联支路内侧（相对电源内接法），测得的电源内阻测量值会偏大还是偏小？为什么？',
  },
}
