import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2026_07: GaokaoProblem = {
  id: 'prob-2026-shandong-07',
  subject: 'physics',
  year: 2026,
  province: '山东',
  paper: '山东卷',
  questionNumber: 7,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '分区圆形匀强磁场旋转金属棒方波交流有效值与周期',
  topic: 'electromagnetic-induction',
  topicLabel: '电磁感应',
  knowledgeIds: ['electricity-4-4', 'electricity-5-2'],
  masterModelId: 'model-transformer-transmission',
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/山东/2026年高考物理试卷（山东）（教师版）.pdf',
  sourcePages: 'P4–P5',
  diagramId: 'prob-2026-shandong-07',
  stem:
    '图甲是某交流发电机的原理图，在 $Oxy$ 坐标系中，以 $O$ 为圆心的上、下两个半圆区域内分别充满垂直 $Oxy$ 面向外和向里的匀强磁场，磁感应强度大小均为 $B_1 = B_0$，金属棒一端始终位于 $O$ 点，绕 $O$ 点在 $Oxy$ 面内以恒定角速度 $\\omega$ 转动，产生有效值为 $E_{\\text{甲}}$、周期为 $T_{\\text{甲}}$ 的交变电动势。如图乙所示，现将一、四象限磁场方向分别变为垂直 $Oxy$ 面向里和向外，整个圆形区域磁感应强度大小变为 $B_2 = 4B_0$，且金属棒转动角速度变为 $2\\omega$，产生有效值为 $E_{\\text{乙}}$、周期为 $T_{\\text{乙}}$ 的交变电动势。则（　　）\n\n' +
    'A. $E_{\\text{乙}} = 4E_{\\text{甲}}$、$T_{\\text{乙}} = \\frac{1}{2}T_{\\text{甲}}$\n' +
    'B. $E_{\\text{乙}} = 8E_{\\text{甲}}$、$T_{\\text{乙}} = \\frac{1}{2}T_{\\text{甲}}$\n' +
    'C. $E_{\\text{乙}} = 4E_{\\text{甲}}$、$T_{\\text{乙}} = \\frac{1}{4}T_{\\text{甲}}$\n' +
    'D. $E_{\\text{乙}} = 8E_{\\text{甲}}$、$T_{\\text{乙}} = \\frac{1}{4}T_{\\text{甲}}$',
  officialAnswer: 'D',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 山东卷教师版 .pdf（P4–P5）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-ac-values',
    presetParams: { mode: 0, waveform: 0, Im: 5, R: 10, Idc: 3, duty: 0.5, showTheoretical: 0 },
    presetDescription: '载入交变电流有效值仿真，对比方波交流电有效值等于其峰值的特性',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '旋转导体棒切割感应电动势',
          textbookModule: '选择性必修二 · 导线切割磁感线',
          coreIdea: '长为 $L$ 的金属棒绕一端以角速度 $\\omega$ 在匀强磁场 $B$ 中旋转切割，感应电动势大小恒为 $E = \\frac{1}{2}BL^2\\omega$。',
          knowledgeId: 'electricity-4-4',
        },
        {
          name: '对称方波交流电的有效值与周期',
          textbookModule: '选择性必修二 · 交变电流的描述',
          coreIdea: '甲、乙两图电动势方向周期性翻转但大小恒定，均为对称方波交流电，有效值严格等于幅值 $E_{\\text{甲}} = E_{\\text{甲}m}$、$E_{\\text{乙}} = E_{\\text{乙}m}$。',
          knowledgeId: 'electricity-5-2',
          animId: 'anim-ac-values',
          animParams: { mode: 0, waveform: 0, Im: 5, R: 10, Idc: 3, duty: 0.5, showTheoretical: 0 },
          animLabel: '打开交变电流有效值动画',
        },
      ],
      stitchingPoints: [
        '磁场分区从“两半圆反向”变为“四象限交替反向”，使旋转角仅转 $\\pi$ 即完成一次正负完整周期变化，叠加角速度翻倍共使周期缩短为 $\\frac{1}{4}$。',
      ],
      disguises: [
        '容易只顾着角速度翻倍把周期误判为 $\\frac{1}{2}T_{\\text{甲}}$，漏掉了磁场象限交替让每圈包含 $2$ 个交流周期！',
      ],
    },
    conditionTable: [
      {
        signal: '图甲上/下半圆反向，图乙四象限交替反向，角速度 $\\omega \\to 2\\omega$',
        triggeredModel: '周期 = 完成一次完整正负变化的时间',
        hiddenTrap: '忽略图乙每转一圈电动势变向 $4$ 次（$2$ 个周期）',
        firstAction: '写 $T_{\\text{甲}} = \\frac{2\\pi}{\\omega}$，$T_{\\text{乙}} = \\frac{\\pi}{2\\omega}$',
      },
      {
        signal: '$B$ 由 $B_0 \\to 4B_0$，$\\omega$ 由 $\\omega \\to 2\\omega$',
        triggeredModel: '$E = \\frac{1}{2}BL^2\\omega$（正比于 $B\\omega$）',
        hiddenTrap: '担心方波有效值要不要除以 $\\sqrt{2}$',
        firstAction: '直接算比值 $\\frac{E_{\\text{乙}}}{E_{\\text{甲}}} = \\frac{4B_0 \\cdot 2\\omega}{B_0 \\cdot \\omega} = 8$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：同时核对“磁场分区翻倍”与“角速度翻倍”对周期的影响',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '图甲转满一圈（$2\\pi$）才经历一次向外+一次向里，是一个交流周期；图乙四个象限交替，每转半圈（$\\pi$）就完成一次向外+向里！再加上角速度变成 $2\\omega$，周期直接除以 $4$。',
        derivation:
          '图甲中金属棒转动 $2\\pi$ 经历一次完整正负变化，周期为：\n' +
          '$$T_{\\text{甲}} = \\frac{2\\pi}{\\omega}$$\n' +
          '图乙中四象限磁场方向交替（二、四象限向外，一、三象限向里），金属棒每转动 $\\pi$ 即完成一次完整周期性变化，且角速度为 $2\\omega$，故周期为：\n' +
          '$$T_{\\text{乙}} = \\frac{\\pi}{2\\omega} = \\frac{1}{4}T_{\\text{甲}}$$',
      },
      {
        id: 'step-2',
        title: '计算旋转切割方波电动势的有效值之比',
        scorePoint: '结果求解',
        derivation:
          '甲、乙两图中金属棒在各区内均以恒定角速度切割匀强磁场，产生的均为正负幅值相等的矩形方波电动势，其有效值等于各自最大值：\n' +
          '$$E_{\\text{甲}} = \\frac{1}{2}B_0\\omega L^2, \\quad E_{\\text{乙}} = \\frac{1}{2}(4B_0)(2\\omega)L^2 = 4B_0\\omega L^2$$\n' +
          '故 $E_{\\text{乙}} = 8E_{\\text{甲}}$。故选 D。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '数完整周期',
        prompt: '在图乙中，金属棒从 $x$ 轴正半轴出发绕一圈，电动势的正负变化会重复几次？每转多少弧度算一个周期？',
      },
      {
        level: 2,
        stage: '算周期比',
        prompt: '图乙角速度变为 $2\\omega$，且转 $\\pi$ 就是一周期，写出 $T_{\\text{乙}}$ 与 $T_{\\text{甲}}$ 的比值。',
      },
      {
        level: 3,
        stage: '算电动势比',
        prompt: '旋转切割公式为 $E = \\frac{1}{2}BL^2\\omega$。当 $B$ 变 $4$ 倍、$\\omega$ 变 $2$ 倍时，有效值变为几倍？',
      },
    ],
    microVariant: {
      title: '微变式：若图乙中一、二、三、四象限磁场仍交替但角速度保持 ω',
      statement: '若仅把图甲改为图乙的四象限交替磁场且 $B$ 改为 $4B_0$，而转动角速度保持 $\\omega$ 不变，周期和有效值各变为图甲的几倍？',
      oralRequirement: '口述各自倍数关系。',
      referenceApproach:
        '磁场分区加倍使周期减半 $T\' = \\frac{1}{2}T_{\\text{甲}}$；有效值只与 $B\\omega$ 有关，故 $E\' = 4E_{\\text{甲}}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道旋转切割交流电题非常漂亮，记住两个独立放大器：磁场分区变密缩短周期，乘积 $B\\omega$ 决定幅值！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '求周期比与有效值比',
        prompt: '图乙转过 $\\pi$ 弧度就是一周期且角速度为 $2\\omega$，求 $T_{\\text{乙}}/T_{\\text{甲}}$。同时由 $E=\\frac{1}{2}BL^2\\omega$ 求 $E_{\\text{乙}}/E_{\\text{甲}}$，选哪一项？',
        expectedKeywords: ['8', '1/4', 'D'],
        successFeedback: '通关！$T_{\\text{乙}} = \\frac{1}{4}T_{\\text{甲}}$，$E_{\\text{乙}} = 8E_{\\text{甲}}$，选 D！',
        diagnostics: {
          missed_condition: '图乙四个象限磁场方向交替，转一圈包含两个完整交流周期。',
          wrong_model: '方波有效值等于幅值，与 $B\\omega$ 成正比。',
          tool_conversion_stuck: '$T_{\\text{乙}} = \\frac{\\pi}{2\\omega} = \\frac{1}{4}\\cdot\\frac{2\\pi}{\\omega}$；$4 \\times 2 = 8$。',
          calculation_slip: '唯一正确的选项是 D。',
        },
      },
    ],
    closingSummary: [
      '第一，旋转金属棒切割匀强磁场电动势大小恒为 $E = \\frac{1}{2}BL^2\\omega$，对称方波有效值等于最大值。',
      '第二，判断交流周期一定要数“相邻同相点”，磁场分成 $2k$ 个交替区时转一圈含 $k$ 个周期。',
      '第三，比例题把 $E \\propto B\\omega$、$T \\propto \\frac{1}{k\\omega}$ 分开计算最不易漏因子。',
    ],
    variantQuestion:
      '如果保持图甲角速度 $\\omega$ 不变，只把磁场换成图乙的四象限交替（$B = 4B_0$），口述周期和有效值各变几倍？',
  },
}
