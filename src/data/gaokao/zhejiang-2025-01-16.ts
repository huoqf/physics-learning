import type { GaokaoProblem } from '@/types/gaokao'

export const zhejiang2025_01_16: GaokaoProblem = {
  id: 'prob-2025-zhejiang-01-16',
  subject: 'physics',
  year: 2025,
  province: '浙江',
  paper: '浙江卷（1月）',
  questionNumber: 16,
  totalScore: 5,
  category: 'experiment',
  questionFormat: 'experiment',
  title: '热敏电阻温度特性测量：分压滑阻选择、计算与半偏法方案',
  topic: 'electrostatics-circuits',
  topicLabel: '电场与电路',
  knowledgeIds: ['electricity-7-1', 'electricity-2-2'],
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/浙江/2025年高考物理试卷（浙江）（1月）（教师版）.pdf',
  sourcePages: 'P12–P13',
  diagramId: 'prob-2025-zhejiang-01-16',
  stem:
    '某同学研究半导体热敏电阻（其室温电阻约为几百欧姆）$R_t$ 的阻值随温度规律，设计了如图所示电路。器材有：电源 $E$（$4.5\\text{ V}$，$0.5\\,\\Omega$），电压表（$3\\text{ V}$，$50\\text{ k}\\Omega$），滑动变阻器 $R$（A：“$0\\sim 10\\,\\Omega$”或 B：“$0\\sim 100\\,\\Omega$”），电阻箱 $R_1$（$0\\sim 99999.9\\,\\Omega$），开关、导线若干。\n' +
    '（1）要使 $cd$ 两端电压 $U_0$ 在实验过程中基本不变，滑动变阻器选 $\\underline{\\qquad}$（选填“A”或“B”）；\n' +
    '（2）正确连线，实验操作如下：\n' +
    '① 滑动变阻器滑片 $P$ 移到最左端，电阻箱调至合适阻值，合上开关 $S_1$；\n' +
    '② 开关 $S_2$ 切换到 $a$，调节滑片 $P$ 使电压表示数为 $U_0 = 2.50\\text{ V}$；再将开关 $S_2$ 切换到 $b$，电阻箱调至 $R_1 = 200.0\\,\\Omega$，记录电压表示数 $U_1 = 1.40\\text{ V}$、调温箱温度 $t_1 = 20^\\circ\\text{C}$。则温度 $t_1$ 下 $R_t = \\underline{\\qquad}\\,\\Omega$（保留三位有效数字）；\n' +
    '③ 保持 $R_1$、滑片 $P$ 位置和开关 $S_2$ 状态不变，升高调温箱温度，记录调温箱温度和相应电压表示数，得到不同温度下 $R_t$ 的阻值。\n' +
    '（3）请根据题中给定的电路且滑片 $P$ 位置保持不变，给出另一种测量电阻 $R_t$ 的简要方案。',
  officialAnswer:
    '（1）A；（2）$157$；（3）半偏法：开关 $S_2$ 先接 $a$，将 $R_1$ 调到零，记录电压值 $U$；再将开关 $S_2$ 接到 $b$，调节 $R_1$，使电压表示数为 $\\frac{U}{2}$，记录此时电阻箱读数 $R_1$，即为 $R_t$ 的阻值。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '经文档页面渲染逐页核阅本地 2025 1月浙江卷教师版 .pdf（P12–P13）+ 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-sensors',
    presetParams: { sensorType: 1, illuminance: 50, temperature: 20, magneticB: 0.5, currentI: 1, carrierType: 0, capacitorGap: 5, rFixed: 200 },
    presetDescription: '载入传感器原理动画（热敏电阻模式），观察电阻随温度变化的串联分压测量规律',
  },
  deconstruction: {
    onion: {
      baseModels: [
        { name: '分压滑阻稳压选型与串联分压计算', textbookModule: '选择性必修二 · 常见传感器', coreIdea: '分压电路要使输出电压 $U_0$ 几乎不受负载变化影响，必须选**总阻值小得多**的滑动变阻器（A：$0\\sim 10\\,\\Omega$）；串联分压给出 $R_t = \\frac{U_0 - U_1}{U_1}R_1$。', knowledgeId: 'electricity-7-1', animId: 'anim-sensors', animParams: { sensorType: 1, illuminance: 50, temperature: 20, magneticB: 0.5, currentI: 1, carrierType: 0, capacitorGap: 5, rFixed: 200 }, animLabel: '打开传感器原理动画' },
      ],
      stitchingPoints: ['第（3）问巧妙要求“利用同一电路设计另一种方案”，直接把 $U_1$ 调到正好等于 $U_0/2$（半偏法）即可直接读出 $R_t = R_1$！'],
      disguises: ['第（2）②问中 $S_2$ 接 $a$ 测总电压 $U_0 = 2.50\\text{ V}$，接 $b$ 测 $R_1$ 分压 $U_1 = 1.40\\text{ V}$，不要把 $R_t$ 与 $R_1$ 分压写反！'],
    },
    conditionTable: [
      { signal: '要使 $cd$ 两端电压 $U_0$ 基本不变', triggeredModel: '分压接法滑阻选小', hiddenTrap: '小阻值滑阻 A（$0\\sim 10\\,\\Omega$）稳压性能最好', firstAction: '填 A' },
      { signal: '$U_0 = 2.50\\text{ V}, U_1 = 1.40\\text{ V}, R_1 = 200.0\\,\\Omega$', triggeredModel: '串联分压公式', hiddenTrap: '保留三位有效数字', firstAction: '$R_t = \\frac{2.50-1.40}{1.40}\\times 200 = 157\\,\\Omega$' },
    ],
    logicSteps: [
      { id: 'step-1', title: '胜负手：小阻值稳压 + 分压算阻 + 半偏法直读', scorePoint: '5 分', isDecisiveMove: true, motivation: '稳压分压必选小滑阻；半偏法让电阻箱直接平分总电压，读数就是待测阻值！', derivation: '（1）分压式接法中滑动变阻器阻值越小，并联负载变化对分压影响越小，故选 **A**。\n（2）$R_t$ 两端电压为 $U_0 - U_1 = 1.10\\text{ V}$，由串联分压得：\n$$R_t = \\frac{U_0 - U_1}{U_1}R_1 = \\frac{2.50 - 1.40}{1.40} \\times 200.0\\,\\Omega \\approx \\mathbf{157}\\,\\Omega$$\n（3）采用**半偏法**：开关 $S_2$ 先接 $a$，将 $R_1$ 调到零，记录电压表示数 $U$；再将 $S_2$ 接到 $b$，调节电阻箱 $R_1$，使电压表示数为 $\\frac{U}{2}$，此时电阻箱读数 $R_1$ 即为 $R_t$ 的阻值。' },
    ],
    hintCards: [
      { level: 1, stage: '滑阻选择', prompt: '想让分压端电压 $U_0$ 几乎不受右侧负载阻值变化的影响，滑阻应选小的（A）还是大的（B）？' },
      { level: 2, stage: '串联计算', prompt: '用 $\\frac{2.50 - 1.40}{1.40} \\times 200$ 算出 $R_t$（保留三位有效数字）。' },
      { level: 3, stage: '半偏法', prompt: '如果调节 $R_1$ 让电压表示数刚好变为总电压的一半，此时 $R_1$ 和 $R_t$ 什么关系？' },
    ],
    microVariant: {
      title: '微变式：检查电压表内阻引起的系统误差',
      statement: '由于电压表内阻 $50\\text{ k}\\Omega$ 并非无穷大，用半偏法测得的 $R_1$ 会比真实值 $R_t$ 略大还是略小？',
      oralRequirement: '口述分析。',
      referenceApproach: '略偏大！因为电压表与 $R_1$ 并联后的总阻值等于 $R_t$，并联值小于 $R_1$，故 $R_1 > R_t$（实际测得读数略偏大）。',
    },
  },
  coachScript: {
    openingMessage: '热敏电阻测量实验题：抓牢“分压选小滑阻、串联算比值、半偏法直读”三个得分点！',
    checkpoints: [
      { id: 'cp-1', title: '选滑阻与算 R_t', prompt: '为使 $U_0$ 基本不变应选 A 还是 B？代入数据算出 $R_t$（保留三位有效数字）。', expectedKeywords: ['A', '157'], successFeedback: '精准！选 A（小阻值），$R_t = 157\\,\\Omega$！', diagnostics: { missed_condition: '小滑阻分压更稳。', wrong_model: '$R_t = \\frac{U_0 - U_1}{U_1}R_1$。', tool_conversion_stuck: '$1.10 / 1.40 \\times 200 = 157.1$。', calculation_slip: '保留三位有效数字为 157。' } },
      { id: 'cp-2', title: '半偏法核心动作', prompt: '将 $S_2$ 接到 $b$ 后，调节 $R_1$ 使电压表示数等于总电压的多少即可直接读出 $R_t$？', expectedKeywords: ['一半', 'U/2', '2'], successFeedback: '通关！调到 $U/2$ 时 $R_1 = R_t$！', diagnostics: { missed_condition: '串联两电阻平分电压时阻值相等。', wrong_model: '调至一半即半偏法。', tool_conversion_stuck: '答“一半”或 `U/2`。', calculation_slip: '答案是一半。' } },
    ],
    closingSummary: ['第一，分压电路要稳定输出电压，滑动变阻器必选总阻值小的。', '第二，单电压表串联测阻法记住 $R_x = \\frac{U_0 - U_1}{U_1}R_1$。', '第三，电压表半偏法让 $U_1 = U/2$，可直接读取电阻箱示数。'],
    variantQuestion: '若实验时电压表内阻只有 $1\\text{ k}\\Omega$ 而非 $50\\text{ k}\\Omega$，测得的 $R_t$ 误差会变大还是变小？',
  },
}
