import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2025_12: GaokaoProblem = {
  id: 'prob-2025-guangdong-12',
  subject: 'physics',
  year: 2025,
  province: '广东',
  paper: '广东卷',
  questionNumber: 12,
  totalScore: 8,
  category: 'experiment',
  questionFormat: 'experiment',
  title: '涡流制动演示装置：限流电路量程、电流表读数与 B-I 斜率',
  topic: 'electromagnetic-induction',
  topicLabel: '电磁感应与交变电流',
  knowledgeIds: ['electricity-4-9', 'electricity-2-2', 'electricity-2-3'],
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/广东/2025年高考物理试卷（广东）（教师版）.pdf',
  sourcePages: 'P9–P11',
  diagramId: 'prob-2025-guangdong-12',
  stem:
    '科技小组制作的涡流制动演示装置由电磁铁和圆盘控制部分组成。图 a 是电磁铁磁感应强度的测量电路。所用器材有：电源 $E$（电动势 $15\\text{ V}$，内阻不计）；电流表 $\\text{A}$（量程有 $0.6\\text{ A}$ 和 $3\\text{ A}$，内阻不计）；滑动变阻器 $R_P$（最大阻值 $100\\,\\Omega$）；定值电阻 $R_0$（阻值 $10\\,\\Omega$）；开关 $\\text{S}$；磁传感器和测试仪；电磁铁（线圈电阻 $16\\,\\Omega$）；导线若干。图 b 是实物图，图中电机和底座相固定，圆形铝盘和电机转轴相固定。\n' +
    '请完成下列实验操作和计算。\n' +
    '（1）量程选择和电路连接。\n' +
    '① 由器材参数可得电路中的最大电流为 $\\underline{\\qquad}\\text{ A}$（结果保留 $2$ 位有效数字），为减小测量误差，电流表的量程选择 $0.6\\text{ A}$ 挡。\n' +
    '② 图 b 中已正确连接了部分电路，请在虚线框中完成 $R_P$、$R_0$ 和 $\\text{A}$ 间的实物图连线。\n' +
    '（2）磁感应强度 $B$ 和电流 $I$ 关系测量。\n' +
    '① 将图 a 中的磁传感器置于电磁铁中心，滑动变阻器 $R_P$ 的滑片 $P$ 置于 $b$ 端。置于 $b$ 端目的是使电路中的电流 $\\underline{\\qquad}$，保护电路安全。\n' +
    '② 将滑片 $P$ 缓慢滑到某一位置，闭合 $\\text{S}$。此时 $\\text{A}$ 的示数如图 c 所示，读数为 $\\underline{\\qquad}\\text{ A}$。分别记录测试仪示数 $B$ 和 $I$，断开 $\\text{S}$。\n' +
    '③ 保持磁传感器位置不变，重复步骤②。\n' +
    '④ 如图 d 是根据部分实验数据描绘的 $B\\text{-}I$ 图线，其斜率为 $\\underline{\\qquad}\\text{ mT/A}$（结果保留 $2$ 位有效数字）。\n' +
    '（3）制动时间 $t$ 测量。利用图 b 所示装置测量了 $t$，结果表明 $B$ 越大，$t$ 越小。',
  officialAnswer:
    '（1）① $0.58$；② 按限流接法将 $R_0$ 右端连至 $R_P$ 左下接线柱 $a$，$R_P$ 滑片上接线柱连至电流表 $0.6\\text{ A}$ 正接线柱（电流表负接线柱已连电磁铁）；（2）① 最小；② $0.48$；④ $30$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 广东卷教师版 .pdf（P9–P11）+ 原扫描参考答案卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-self-induction-eddy',
    presetParams: { mode: 2, E: 15, B: 1.0, isSlotted: 0 },
    presetDescription: '载入涡流与电磁阻尼动画，观察强磁场中完整铝盘受涡流阻尼快速制动的过程',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '闭合电路最大电流与限流接法',
          textbookModule: '必修三 · 闭合电路欧姆定律',
          coreIdea: '滑动变阻器阻值为 $0$ 时总电阻最小为 $R_0 + R_{\\text{线}} = 26\\,\\Omega$，故最大电流 $I_{\\max} = \\frac{15}{26}\\text{ A} \\approx 0.58\\text{ A}$；滑片置于最大阻值端 $b$ 可使初始电流最小。',
          knowledgeId: 'electricity-2-3',
        },
        {
          name: '涡流电磁阻尼与 B-I 线性标定',
          textbookModule: '选择性必修二 · 涡流、电磁阻尼与电磁驱动',
          coreIdea: '铝盘在磁场中转动切割磁感线产生涡流，受安培阻力制动；$B$ 越大，感应电动势、涡流与阻力矩越大，制动时间 $t$ 越小。',
          knowledgeId: 'electricity-4-9',
          animId: 'anim-self-induction-eddy',
          animParams: { mode: 2, E: 15, B: 1.0, isSlotted: 0 },
          animLabel: '打开涡流与电磁阻尼动画',
        },
      ],
      stitchingPoints: [
        '将限流式串联回路的最大电流估算、电表 0.6 A 档精确读数与实验图线斜率读取串成一道完整电学实验题。',
      ],
      disguises: [
        '第（1）①问容易漏算电磁铁线圈自身内阻 $16\\,\\Omega$（只除 $R_0 = 10\\,\\Omega$ 得出错误电流）。',
      ],
    },
    conditionTable: [
      {
        signal: '$E = 15\\text{ V}$，内阻不计；$R_0 = 10\\,\\Omega$，线圈电阻 $16\\,\\Omega$',
        triggeredModel: '闭合电路欧姆定律算最大电流',
        hiddenTrap: '别漏掉电磁铁线圈电阻 $16\\,\\Omega$',
        firstAction: '$I_{\\max} = \\frac{15}{10 + 16}\\text{ A} \\approx 0.58\\text{ A}$',
      },
      {
        signal: '电流表选 $0.6\\text{ A}$ 量程，指针指在 0.4 后第 4 小格',
        triggeredModel: '0.6 A 量程读数（分度值 0.02 A）',
        hiddenTrap: '看下方 $0\\sim 0.6$ 刻度，不要错读成 $2.4\\text{ A}$',
        firstAction: '$0.4 + 4 \\times 0.02 = 0.48\\text{ A}$',
      },
      {
        signal: '图 d 的 $B\\text{-}I$ 直线纵轴起点为 $4.0\\text{ mT}$、横轴起点为 $0.1\\text{ A}$',
        triggeredModel: '非零起点图像斜率计算',
        hiddenTrap: '严禁用单点坐标 $B/I$ 直接算斜率，必须用两点差 $\\Delta B / \\Delta I$',
        firstAction: '取格点 $(0.18, 5.6)$ 与 $(0.50, 15.2)$ 算 $k = \\frac{15.2 - 5.6}{0.50 - 0.18} = 30\\text{ mT/A}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '（1）① 最大电流与限流接法保护',
        scorePoint: '4 分',
        derivation:
          '① 当滑动变阻器 $R_P$ 接入阻值为 $0$ 时，电路中电流最大。串联总电阻为 $R_0 + R_{\\text{线}} = 10\\,\\Omega + 16\\,\\Omega = 26\\,\\Omega$，故：\n' +
          '$$I_{\\max} = \\frac{E}{R_0 + R_{\\text{线}}} = \\frac{15}{26}\\,\\text{A} \\approx 0.58\\,\\text{A}$$\n' +
          '② 按图 a 的限流接法，从 $R_0$ 右端连至 $R_P$ 左下接线柱 $a$，再从 $R_P$ 上端滑片接线柱连至电流表 $0.6\\text{ A}$ 接线柱（图中电流表负接线柱已连接电磁铁）。\n' +
          '（2）① 滑片置于 $b$ 端时，$R_P$ 接入阻值最大（$100\\,\\Omega$），闭合开关瞬间电路中电流**最小**，保护电路安全。',
      },
      {
        id: 'step-2',
        title: '（2）②④ 胜负手：0.6 A 档精确读数与非零起点斜率',
        scorePoint: '4 分',
        isDecisiveMove: true,
        motivation:
          '看图 d 第一眼就要发现坐标轴不是从 $(0, 0)$ 开始！必须找两个落在网格交叉处的精确点算 $\\Delta B / \\Delta I$，才能稳稳算出 `30`。',
        derivation:
          '② 电流表选用 $0\\sim 0.6\\text{ A}$ 量程，分度值为 $0.02\\text{ A}$。指针指在 $0.4\\text{ A}$ 后第 $4$ 小格处，故读数为 $0.48\\text{ A}$。\n' +
          '④ 在图 d 的 $B\\text{-}I$ 直线上读取两个清晰坐标点，例如 $(0.18\\text{ A}, 5.6\\text{ mT})$ 和 $(0.50\\text{ A}, 15.2\\text{ mT})$，则斜率为：\n' +
          '$$k = \\frac{15.2 - 5.6}{0.50 - 0.18}\\,\\text{mT/A} = \\frac{9.6}{0.32}\\,\\text{mT/A} = 30\\,\\text{mT/A}$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '串联总阻',
        prompt: '计算电路最大电流时，除了定值电阻 $R_0 = 10\\,\\Omega$，还要加上哪个元件的电阻？',
      },
      {
        level: 2,
        stage: '分度值读数',
        prompt: '电流表选 $0.6\\text{ A}$ 量程时，每一小格代表多少安培？指针在 `0.4` 右边几格？',
      },
      {
        level: 3,
        stage: '两点算斜率',
        prompt: '图 d 纵轴从 `4.0` 开始、横轴从 `0.1` 开始！取直线上的两个点用 $\\frac{B_2 - B_1}{I_2 - I_1}$ 算斜率。',
      },
    ],
    microVariant: {
      title: '微变式：把圆形铝盘换成径向开槽铝盘',
      statement: '若将实验中的完整圆形铝盘换成沿半径方向开了许多缝隙的铝盘（其他条件不变），制动时间 $t$ 会变长还是变短？',
      oralRequirement: '口述物理原因。',
      referenceApproach:
        '变长！径向开槽切断了大范围涡流的闭合回路，使涡流显著减弱，电磁阻尼力矩变小，制动时间明显变长。',
    },
  },
  coachScript: {
    openingMessage:
      '这道涡流制动实验题细节很清晰：别漏线圈电阻、认准 0.6 A 量程、算斜率用两点差！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '计算电路最大电流',
        prompt: '电源 $E=15\\text{ V}$，定值电阻 $R_0=10\\,\\Omega$，电磁铁线圈电阻 $16\\,\\Omega$。算电路最大电流（保留 2 位有效数字）。',
        expectedKeywords: ['0.58'],
        successFeedback: '精准！$I_{\\max} = 15 / (10 + 16) = 15/26 \\approx 0.58\\text{ A}$。',
        diagnostics: {
          missed_condition: '电磁铁线圈自身有电阻 $16\\,\\Omega$，必须和 $R_0$ 相加。',
          wrong_model: '最大电流出现在滑动变阻器阻值为 $0$ 时。',
          tool_conversion_stuck: '算 $15 / 26 \\approx 0.5769$。',
          calculation_slip: '保留 2 位有效数字得 `0.58`。',
        },
      },
      {
        id: 'cp-2',
        title: '读电流表并算 B-I 斜率',
        prompt: '0.6 A 档指针在 0.4 后第 4 小格，读数是多少？图 d 中取两点 $(0.18, 5.6)$ 与 $(0.50, 15.2)$，斜率是多少 $\\text{mT/A}$？',
        expectedKeywords: ['0.48', '30'],
        successFeedback: '通关！电流表读数 $0.48\\text{ A}$，$B\\text{-}I$ 斜率 $30\\text{ mT/A}$！',
        diagnostics: {
          missed_condition: '图 d 坐标轴不是从零开始，必须用两点差算斜率。',
          wrong_model: '0.6 A 量程分度值为 $0.02\\text{ A}$。',
          tool_conversion_stuck: '算 $(15.2 - 5.6) / (0.50 - 0.18) = 9.6 / 0.32$。',
          calculation_slip: '$9.6 / 0.32 = 30$。',
        },
      },
    ],
    closingSummary: [
      '第一，估算电路最大电流时必须把所有串联电阻（含线圈自身内阻）全部算入。',
      '第二，0.6 A 量程电流表每小格为 $0.02\\text{ A}$，读数直接到百分位。',
      '第三，坐标轴非零起点的图像求斜率，一律取两点算 $\\Delta y / \\Delta x$。',
    ],
    variantQuestion:
      '如果将完整铝盘换成相同尺寸的塑料圆盘，闭合电磁铁开关后还能观察到明显的涡流制动吗？',
  },
}
