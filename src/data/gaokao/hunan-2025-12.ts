import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2025_12: GaokaoProblem = {
  id: 'prob-2025-hunan-12',
  subject: 'physics',
  year: 2025,
  province: '湖南',
  paper: '湖南卷',
  questionNumber: 12,
  totalScore: 9,
  category: 'experiment',
  questionFormat: 'experiment',
  title: '导电水泥电阻率测量、电表内外接与压敏报警电路设计',
  topic: 'electrostatics-circuits',
  topicLabel: '静电场与电路',
  knowledgeIds: ['experiment-3-5', 'experiment-3-1', 'electricity-7-2'],
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖南/2025年高考物理试卷（湖南）（教师版）.pdf',
  sourcePages: 'P11–P12',
  diagramId: 'prob-2025-hunan-12',
  stem:
    '车辆运输中若存在超载现象，将带来安全隐患。由普通水泥和导电材料混合制成的导电水泥，可以用于监测道路超载问题。某小组对此进行探究。\n' +
    '（1）选择一块均匀的长方体导电水泥块样品，用多用电表粗测其电阻。将多用电表选择开关旋转到“$\\times 1\\text{ k}$”挡，正确操作后，指针位置如图 1 所示，则读数为 $\\underline{\\qquad}\\,\\Omega$。\n' +
    '（2）进一步提高实验精度，使用伏安法测量水泥块电阻，电源 $E$ 电动势 $6\\text{ V}$，内阻可忽略，电压表量程 $0\\sim 6\\text{ V}$，内阻约 $10\\text{ k}\\Omega$，电流表量程 $0\\sim 600\\,\\mu\\text{A}$，内阻约 $100\\,\\Omega$。实验中要求滑动变阻器采用分压接法，在图 2 中完成余下导线的连接。\n' +
    '（3）如图 2，测量水泥块的长为 $a$，宽为 $b$，高为 $c$。用伏安法测得水泥块电阻为 $R$，则电阻率 $\\rho = \\underline{\\qquad}$（用 $R$、$a$、$b$、$c$ 表示）。\n' +
    '（4）测得不同压力 $F$ 下的电阻 $R$，算出对应的电阻率 $\\rho$，作出 $\\rho\\text{-}F$ 图像如图 3 所示。\n' +
    '（5）基于以上结论，设计压力报警系统，电路如图 4 所示。报警器在两端电压大于或等于 $3\\text{ V}$ 时启动，$R_1$ 为水泥块，$R_2$ 为滑动变阻器，当 $R_2$ 的滑片处于某位置，$R_1$ 上压力大于或等于 $F_0$ 时，报警器启动。报警器应并联在 $\\underline{\\qquad}$ 两端（填“$R_1$”或“$R_2$”）。\n' +
    '（6）若电源 $E$ 使用时间过长，电动势变小，$R_1$ 上压力大于或等于 $F_1$ 时，报警器启动，则 $F_1$ $\\underline{\\qquad}$ $F_0$（填“大于”“小于”或“等于”）。',
  officialAnswer:
    '（1）$8000$；（2）采用分压接法 + 电流表内接法（电源正极接变阻器左下端，电压表正接线柱接变阻器右上/滑动端与电流表正端相连分支，水泥块右端接变阻器右下端）；（3）$\\frac{Rbc}{a}$；（5）$R_2$；（6）大于。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 湖南卷教师版 .pdf（P11–P12）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-multimeter-ohm',
    presetParams: { opMode: 1, multiplier: 1000, R_adjust: 0, Rx: 8000 },
    presetDescription: '载入多用电表欧姆挡仿真，观察 ×1k 挡位下 8000 Ω 对应的表盘指针位置',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '欧姆表读数规则',
          textbookModule: '必修三 · 多用电表的原理与使用',
          coreIdea: '欧姆表刻度从右向左读，示数 = 指针刻度值 × 倍率挡。',
          knowledgeId: 'experiment-3-5',
          animId: 'anim-multimeter-ohm',
          animParams: { opMode: 1, multiplier: 1000, R_adjust: 0, Rx: 8000 },
          animLabel: '打开多用电表动画',
        },
        {
          name: '大电阻内接法判据与电阻定律',
          textbookModule: '必修三 · 测量金属丝的电阻率',
          coreIdea: '比较待测电阻 $R_x$ 与 $\\sqrt{R_A R_V}$：$8000 > \\sqrt{100 \\times 10000} = 1000\\,\\Omega$，故必须采用电流表内接法；再由 $R = \\rho\\frac{a}{bc}$ 得 $\\rho = \\frac{Rbc}{a}$。',
          knowledgeId: 'experiment-3-1',
        },
        {
          name: '压敏传感器串联分压控制逻辑',
          textbookModule: '选择性必修二 · 传感器的应用',
          coreIdea: '压力越大 $R_1$ 越小 → 回路电流越大 → 定值部分 $R_2$ 分压越大，因此高阈值启动报警器必须并联在 $R_2$ 两端。',
          knowledgeId: 'electricity-7-2',
        },
      ],
      stitchingPoints: [
        '将粗测阻值（$8000\\,\\Omega$）直接用于判断伏安法内接，再结合 $\\rho\\text{-}F$ 负相关曲线设计超载报警电路并分析电源老化漂移。',
      ],
      disguises: [
        '图 2 水泥块为长方体，电流沿长边 $a$ 方向流入流出，截面积是 $bc$，不要看错长宽高对应关系。',
      ],
    },
    conditionTable: [
      {
        signal: '欧姆表“×1k”挡，表盘最上一行指在 8 处',
        triggeredModel: '欧姆表倍率读数',
        hiddenTrap: '切勿漏乘倍率 `1k` 或看成下方电压刻度',
        firstAction: '写 $8 \\times 1000\\,\\Omega = 8000\\,\\Omega$',
      },
      {
        signal: '$R_x \\approx 8000\\,\\Omega$，$R_A \\approx 100\\,\\Omega$，$R_V \\approx 10\\text{ k}\\Omega$',
        triggeredModel: '伏安法内/外接判据',
        hiddenTrap: '判断分界线是几何平均 $\\sqrt{R_A R_V} = 1000\\,\\Omega$',
        firstAction: '因 $R_x > \\sqrt{R_A R_V}$，采用**电流表内接法**',
      },
      {
        signal: '报警器在两端电压 $\\ge 3\\text{ V}$ 启动，要求 $F \\ge F_0$ 时报警',
        triggeredModel: '传感器串联分压动态分析',
        hiddenTrap: '由图 3 知 $F$ 增大时 $\\rho$ 减小即 $R_1$ 减小',
        firstAction: '选电压随 $F$ 增大而增大的元件 $R_2$ 并联报警器',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '（1）（2）（3）粗测读数、内接法连线与电阻率计算',
        scorePoint: '5 分',
        derivation:
          '（1）欧姆表指针指在刻度 $8$ 处，乘以倍率“$\\times 1\\text{ k}$”得粗测电阻 $R_x = 8000\\,\\Omega$。\n' +
          '（2）比较 $R_x$ 与临界阻值 $\\sqrt{R_A R_V} = \\sqrt{100 \\times 10000}\\,\\Omega = 1000\\,\\Omega$。因为 $R_x = 8000\\,\\Omega > 1000\\,\\Omega$（属于大电阻），应采用**电流表内接法**；结合题干要求，滑动变阻器采用**分压接法**。\n' +
          '（3）电流沿水泥块长度 $a$ 方向流过，横截面积为 $S = bc$。由电阻定律 $R = \\rho\\frac{a}{bc}$ 得：\n' +
          '$$\\rho = \\frac{Rbc}{a}$$',
      },
      {
        id: 'step-2',
        title: '（5）（6）胜负手：压敏报警分压选端与电源电动势衰减分析',
        scorePoint: '4 分',
        isDecisiveMove: true,
        motivation:
          '超载报警要求“压力越大，报警端电压越高”。先看图 3 确认 $F$ 增大时 $R_1$ 减小，那串联电路里分压变大的一定是 $R_2$！电源老化时同理用分压公式 $U_2 = \\frac{E}{1 + R_1/R_2}$ 一眼看穿。',
        derivation:
          '（5）由图 3 可知，压力 $F$ 越大，电阻率 $\\rho$ 越小，即水泥块电阻 $R_1$ 越小。在串联电路中，$R_1$ 减小时总电流增大，$R_2$ 两端电压增大（$R_1$ 两端电压减小）。要使压力达到或超过 $F_0$ 时报警器启动，应将报警器并联在 **$R_2$** 两端。\n' +
          '（6）电源电动势 $E$ 变小后，仍要使 $R_2$ 两端电压达到 $3\\text{ V}$ 启动报警，由串联分压关系：\n' +
          '$$U_2 = \\frac{R_2}{R_1 + R_2}E = \\frac{E}{\\frac{R_1}{R_2} + 1}$$\n' +
          '可知在 $E$ 减小的情况下，需要分母变小，即 $R_1$ 更小。又因为压力越大 $R_1$ 越小，所以需要更大的压力，即 $F_1$ **大于** $F_0$。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '内外接判据',
        prompt: '计算 $\\sqrt{R_A R_V} = \\sqrt{100 \\times 10000}$，和粗测值 $8000\\,\\Omega$ 比一比，应该内接还是外接？',
      },
      {
        level: 2,
        stage: '压敏单调性',
        prompt: '从图 3 的 $\\rho\\text{-}F$ 曲线看，压力 $F$ 增大时水泥块电阻 $R_1$ 是增大还是减小？串联的 $R_2$ 两端电压怎么变？',
      },
      {
        level: 3,
        stage: '电源老化',
        prompt: '电动势 $E$ 变小了，想让 $R_2$ 的分压 $U_2$ 仍达到 $3\\text{ V}$，$R_1$ 必须比原来更大还是更小？对应压力 $F_1$ 怎么变？',
      },
    ],
    microVariant: {
      title: '微变式：若希望在 E 变小后仍维持原报警阈值 F0',
      statement: '若电源电动势 $E$ 稍微变小后，仍希望压力达到 $F_0$ 时报警器就启动，应该将滑动变阻器 $R_2$ 的接入阻值调大还是调小？',
      oralRequirement: '口述调节方向与依据。',
      referenceApproach:
        '调大 $R_2$！因为 $U_2 = \\frac{E}{1 + R_1/R_2}$，在 $F_0$ 对应 $R_1$ 不变、$E$ 变小时，增大 $R_2$ 可使分母减小，从而把 $U_2$ 重新抬升到 $3\\text{ V}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道电学实验题非常实用：前半部分测导电水泥电阻率，后半部分设计超载报警电路。逐关推进！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '判别内外接法并求电阻率',
        prompt: '粗测阻值为 $8000\\,\\Omega$，$R_A \\approx 100\\,\\Omega, R_V \\approx 10\\text{ k}\\Omega$。该选电流表内接还是外接？电阻率 $\\rho$ 表达式是什么？',
        expectedKeywords: ['内接', 'Rbc/a'],
        successFeedback: '精准！$8000 > \\sqrt{100 \\times 10000} = 1000$，用内接法；$\\rho = \\frac{Rbc}{a}$。',
        diagnostics: {
          missed_condition: '注意水泥块是长边 $a$ 通电，截面积是 $bc$。',
          wrong_model: '大电阻内接法判据：$R_x > \\sqrt{R_A R_V}$。',
          tool_conversion_stuck: '由 $R = \\rho\\frac{L}{S}$ 代入 $L = a, S = bc$。',
          calculation_slip: '$\\rho = \\frac{Rbc}{a}$。',
        },
      },
      {
        id: 'cp-2',
        title: '确定报警器位置与电源老化影响',
        prompt: '图 3 中压力越大 $\\rho$ 越小（$R_1$ 越小）。报警器应并联在 $R_1$ 还是 $R_2$ 两端？电源电动势变小后，$F_1$ 大于还是小于 $F_0$？',
        expectedKeywords: ['R2', 'R_2', '大于'],
        successFeedback: '通关！报警器并 $R_2$，电动势变小后需 $R_1$ 更小，故 $F_1$ 大于 $F_0$！',
        diagnostics: {
          missed_condition: '报警器在两端电压 $\\ge 3\\text{ V}$ 时启动。',
          wrong_model: '$R_1$ 减小时电流增大，定值电阻 $R_2$ 的电压随之增大。',
          tool_conversion_stuck: '由 $U_2 = \\frac{E}{1 + R_1/R_2}$，$E$ 变小需 $R_1$ 更小才能保持 $U_2 = 3\\text{ V}$。',
          calculation_slip: '$R_1$ 越小对应的压力 $F_1$ 越大。',
        },
      },
    ],
    closingSummary: [
      '第一，伏安法选择内外接，牢记黄金分界线 $\\sqrt{R_A R_V}$，高于它选内接（大内偏大）。',
      '第二，电阻率公式 $R = \\rho\\frac{L}{S}$ 中，一定看清电流方向上的长度 $L$ 与垂直截面积 $S$。',
      '第三，串联压敏报警电路分析，抓住“目标电压随物理量增而增”和分压比式 $U_2 = \\frac{E}{1+R_1/R_2}$。',
    ],
    variantQuestion:
      '如果该导电水泥改为受压时电阻率增大（正压阻效应），报警器又应该并联在哪个元件两端？',
  },
}
