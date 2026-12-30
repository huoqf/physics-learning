import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2026_12: GaokaoProblem = {
  id: 'prob-2026-hunan-12',
  subject: 'physics',
  year: 2026,
  province: '湖南',
  paper: '湖南卷',
  questionNumber: 12,
  totalScore: 10,
  category: 'experiment',
  questionFormat: 'experiment',
  title: '同极相对磁场与霍尔元件测量微小位移实验',
  topic: 'vibration-modern-experiment',
  topicLabel: '振动·近代·实验',
  knowledgeIds: ['electricity-7-1', 'electricity-3-2'],
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖南/2026年高考物理试卷（湖南）（教师版）.pdf',
  sourcePages: 'P8–P10',
  diagramId: 'prob-2026-hunan-12',
  stem:
    '某探究小组用霍尔元件设计了一个测量微小位移的实验装置。\n' +
    '（1）将螺旋测微器通过铜杆连接霍尔元件。霍尔元件伸入两块磁感应强度相同、同极相对放置的磁体间隙中，并处于两磁体中心竖直线上。以中心竖直线为 $z$ 轴，其示意图如图 1 所示；霍尔元件上的导线与外部工作电路连接，其示意图如图 2 所示。\n' +
    '（2）将电压表接在霍尔元件的 ______（填“$a$、$b$”或“$c$、$d$”）两端，闭合开关 $\\text{S}$，测量其霍尔电压，电压表指针如图 3 所示，此时电压为 ______ $\\text{mV}$。\n' +
    '（3）旋转螺旋测微器的旋钮，使霍尔元件沿 $z$ 轴移动至霍尔电压为 $0$ 处，该处磁感应强度为 $0$，此时的螺旋测微器读数如图 4 所示，该读数为 ______ $\\text{mm}$。\n' +
    '（4）保持电流不变，旋转螺旋测微器的旋钮，读出霍尔元件在不同位置的霍尔电压，得到 $10$ 组数据如下表所示。\n\n' +
    '| 序号 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |\n' +
    '| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n' +
    '| $z/\\text{mm}$ | 11.670 | 11.960 | 12.302 | 12.633 | 12.952 | 13.270 | 13.594 | 13.930 | 14.246 | 14.585 |\n' +
    '| $U/\\text{mV}$ | 9 | 16 | 25 | 35 | 42 | 48 | 57 | 67 | 74 | 81 |\n\n' +
    '（5）在图 5 中描出第 $4$、$5$ 组测量数据的坐标点，并作出 $z\\text{-}U$ 图像。\n' +
    '（6）用此装置测量微小位移。取下螺旋测微器，将待测物体与铜杆连接，待测物体在 $z$ 轴方向移动，其位移与霍尔元件的位移相等。某次测量中待测物体移动前电压表示数为 $20\\text{ mV}$，移动后电压表示数为 $60\\text{ mV}$，根据图像，此过程中物体位移的大小为 ______ $\\text{mm}$（保留 $2$ 位小数）。',
  officialAnswer:
    '（2）$c$、$d$，$50$；\n' +
    '（3）$11.350$；\n' +
    '（5）在图 5 中描出 $(35, 12.633)$ 与 $(42, 12.952)$ 两点并作出过数据点分布中心的直线；\n' +
    '（6）$1.55$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 湖南卷教师版 .pdf（P8–P10）+ 公开原卷交叉核对 + 独立物理验算确认（10 组数据线性回归斜率约 0.0402 mm/mV，40 mV 对应位移约 1.61 mm，与教师版作图读数 1.55 mm 均在合理误差范围内）。',
  targetAnimation: {
    animId: 'anim-sensors',
    presetParams: { sensorType: 2, magneticB: 1.0, currentI: 0.8, carrierType: 0 },
    presetDescription: '载入霍尔元件传感器仿真，观察电流、磁场与霍尔电压三者互相垂直的方向关系',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '霍尔效应原理',
          textbookModule: '选择性必修二 · 传感器及其工作原理',
          coreIdea: '工作电流、磁场与霍尔电压三者两两垂直；当电流 $I$ 沿 $a\\to b$、磁场沿 $z$ 轴方向时，霍尔电压出现在垂直侧面 $c$、$d$ 两端。',
          knowledgeId: 'electricity-7-1',
          animId: 'anim-sensors',
          animParams: { sensorType: 2, magneticB: 1.0, currentI: 0.8, carrierType: 0 },
          animLabel: '打开霍尔元件仿真',
        },
        {
          name: '螺旋测微器估读与线性图像求位移',
          textbookModule: '选择性必修二 · 洛伦兹力',
          coreIdea: '螺旋测微器固定刻度含半毫米刻线且须估读到 $0.001\\text{ mm}$；在 $z\\text{-}U$ 线性图像上读取 $U_1=20\\text{ mV}$ 和 $U_2=60\\text{ mV}$ 对应纵坐标之差。',
          knowledgeId: 'electricity-3-2',
        },
      ],
      stitchingPoints: [
        '将“两块同极相对磁体形成线性梯度磁场”与“霍尔电压正比于 $B$”结合，实现把微小位移 $\\Delta z$ 线性转化为电压变化 $\\Delta U$。',
      ],
      disguises: [
        '图 3 毫伏表每大格 $20\\text{ mV}$ 分 $10$ 小格（最小分度 $2\\text{ mV}$），指针正好在 $40$ 与 $60$ 正中即 $50\\text{ mV}$；图 4 螺旋测微器主尺刚过 $11\\text{ mm}$ 未露出 $11.5\\text{ mm}$。',
      ],
    },
    conditionTable: [
      {
        signal: '图 2 中工作电流从 $a$、$b$ 端通入，磁场沿 $z$ 轴方向',
        triggeredModel: '霍尔电压正交方向',
        hiddenTrap: '把电压表误接到通入工作电流的 $a$、$b$ 两端',
        firstAction: '选与电流和磁场均垂直的 $c$、$d$ 两端',
      },
      {
        signal: '图 4 螺旋测微器主尺过 $11$ 未露 $11.5$，可动刻度对 $35.0$',
        triggeredModel: '螺旋测微器读数规则',
        hiddenTrap: '少写末尾估读 $0$ 写成 $11.35$',
        firstAction: '读 $11 + 35.0 \\times 0.01 = 11.350\\text{ mm}$',
      },
      {
        signal: '表中有 10 组 $(z, U)$ 数据，求 $20\\text{ mV} \\to 60\\text{ mV}$ 的位移',
        triggeredModel: '作图拟合直线并读差值',
        hiddenTrap: '直接拿单点数据硬减而忽略直线拟合的平滑作用',
        firstAction: '在图 5 补描 $(35, 12.633)$、$(42, 12.952)$ 连成直线，读 $z(60)-z(20)$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '霍尔电压接线端、毫伏表与螺旋测微器读数',
        scorePoint: '5 分',
        derivation:
          '（2）由霍尔效应原理，霍尔电压出现在同时垂直于工作电流（$a$、$b$ 方向）与磁场（$z$ 方向）的两侧面，故电压表应接在 **$c$、$d$** 两端。\n' +
          '图 3 电压表量程 $0\\sim 100\\text{ mV}$，每大格 $20\\text{ mV}$ 共 $10$ 小格，分度值为 $2\\text{ mV}$，指针正指 $40$ 与 $60$ 中间，示数为 **$50\\text{ mV}$**。\n' +
          '（3）图 4 螺旋测微器固定刻度露出 $11\\text{ mm}$（未露出 $11.5\\text{ mm}$ 半毫米刻线），可动刻度 $35.0$ 格对齐基准线，故读数为：\n' +
          '$$z_0 = 11\\text{ mm} + 35.0 \\times 0.01\\text{ mm} = 11.350\\text{ mm}$$',
      },
      {
        id: 'step-2',
        title: '胜负手：补点作直线并用 z-U 图像读出位移 Δz',
        scorePoint: '5 分',
        isDecisiveMove: true,
        motivation:
          '第（6）问直接利用自己画出的 $z\\text{-}U$ 拟合直线，分别读取 $U_1 = 20\\text{ mV}$ 与 $U_2 = 60\\text{ mV}$ 对应的 $z_1$、$z_2$ 作差，比任意挑两个离散数据点更稳定。',
        derivation:
          '（5）将第 4 组 $(35,\\,12.633)$ 和第 5 组 $(42,\\,12.952)$ 描在图 5 坐标网格中，用直尺作一条直线，使绝大多数数据点分布在直线上或均匀分布在直线两侧。\n' +
          '（6）由教师版拟合直线读出：当 $U_1 = 20\\text{ mV}$ 时 $z_1 = 12.15\\text{ mm}$；当 $U_2 = 60\\text{ mV}$ 时 $z_2 = 13.70\\text{ mm}$。\n' +
          '因此物体位移大小为：\n' +
          '$$\\Delta z = z_2 - z_1 = 13.70 - 12.15 = 1.55\\text{ mm}$$\n' +
          '（独立验算：对 10 组数据做最小二乘线性拟合得斜率约 $0.0402\\text{ mm/mV}$，对应 $40\\text{ mV}$ 压差的位移约 $1.61\\text{ mm}$，手工连线作图读数在 $1.54\\sim 1.62\\text{ mm}$ 范围内均属合理容差。）',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '霍尔接线',
        prompt: '霍尔效应中，电流、磁场、霍尔电压两两垂直。电流走 $a$、$b$，电压表该接哪两个端点？',
      },
      {
        level: 2,
        stage: '仪表读数',
        prompt: '图 3 毫伏表每小格代表 $2\\text{ mV}$；图 4 螺旋测微器主尺没露出 $11.5\\text{ mm}$ 刻线，别忘了小数点后保留三位。',
      },
      {
        level: 3,
        stage: '图像读差值',
        prompt: '先补描第 4、5 组点并画一条居中直线，再分别读出 $U = 20\\text{ mV}$ 和 $U = 60\\text{ mV}$ 处的 $z$ 值相减。',
      },
    ],
    microVariant: {
      title: '微变式：若仅增大工作电流 I',
      statement: '保持磁体位置不变，若将霍尔元件的工作电流 $I$ 增大为原来的 $2$ 倍，则 $z\\text{-}U$ 图像的斜率将如何变化？',
      oralRequirement: '口述 $U_H$ 与 $I$、$B$ 的正比关系及对 $z\\text{-}U$ 斜率的影响。',
      referenceApproach:
        '霍尔电压 $U_H = \\frac{IB}{nqd}$，同一位置 $B$ 相同，$I$ 翻倍使 $U_H$ 翻倍，因此位移 $\\Delta z$ 与 $\\Delta U$ 的比值（即 $z\\text{-}U$ 图斜率）变为原来的一半，灵敏度提高。',
    },
  },
  coachScript: {
    openingMessage:
      '这道传感器实验题把霍尔效应、仪表读数和作图处理一网打尽。先抓稳最前面的三个送分空！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '霍尔接线与毫伏表读数',
        prompt: '工作电流走 $a$、$b$，电压表应接哪两端？图 3 指针指在 $40$ 和 $60$ 正中，电压是多少 $\\text{mV}$？',
        expectedKeywords: ['c', 'd', '50'],
        successFeedback: '准确！接 $c$、$d$ 两端，毫伏表示数为 $50\\text{ mV}$。',
        diagnostics: {
          missed_condition: '工作电流已经接在 $a$、$b$ 两端，霍尔电压在侧面产生。',
          wrong_model: '电流、磁场、霍尔电压三者两两垂直。',
          tool_conversion_stuck: '电压表每小格 $2\\text{ mV}$，正中刻度是 $50\\text{ mV}$。',
          calculation_slip: '应填 $c$、$d$ 与 $50$。',
        },
      },
      {
        id: 'cp-2',
        title: '螺旋测微器读数',
        prompt: '图 4 螺旋测微器主尺过了 $11\\text{ mm}$ 未露 $11.5\\text{ mm}$，可动刻度对 $35.0$，读数是多少 $\\text{mm}$？',
        expectedKeywords: ['11.350'],
        successFeedback: '规范！三位小数估读 $11.350\\text{ mm}$。',
        diagnostics: {
          missed_condition: '注意必须估读到千分位（$0.001\\text{ mm}$）。',
          wrong_model: '读数 = 固定刻度 + 可动刻度 × $0.01\\text{ mm}$。',
          tool_conversion_stuck: '$11 + 35.0 \\times 0.01 = 11.350\\text{ mm}$。',
          calculation_slip: '末尾的 $0$ 不能省略，写成 $11.350$。',
        },
      },
      {
        id: 'cp-3',
        title: '由 z-U 图求位移',
        prompt: '从拟合直线读出 $U = 20\\text{ mV}$ 对应 $12.15\\text{ mm}$，$U = 60\\text{ mV}$ 对应 $13.70\\text{ mm}$，位移大小是多少？',
        expectedKeywords: ['1.55'],
        successFeedback: '满分通关！$\\Delta z = 13.70 - 12.15 = 1.55\\text{ mm}$！',
        diagnostics: {
          missed_condition: '题目问的是“位移的大小”，结果保留两位小数。',
          wrong_model: '须用两个电压对应的 $z$ 坐标相减。',
          tool_conversion_stuck: '直接算 $13.70 - 12.15$。',
          calculation_slip: '差值为 $1.55\\text{ mm}$。',
        },
      },
    ],
    closingSummary: [
      '第一，霍尔元件遵循“电流、磁场、电压”三维两两垂直，电压表绝不与电流端共端。',
      '第二，螺旋测微器读数先看半毫米刻线露没露，末位必须写到小数点后三位。',
      '第三，利用拟合直线读差值 $\\Delta z = z_2 - z_1$，可以有效平滑单次测量的偶然误差。',
    ],
    variantQuestion:
      '如果把霍尔元件的工作电流增大一倍，口述 $z\\text{-}U$ 图像的斜率怎么变？装置灵敏度提高了还是降低了？',
  },
}
