import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2026_12: GaokaoProblem = {
  id: 'prob-2026-guangdong-12',
  subject: 'physics',
  year: 2026,
  province: '广东',
  paper: '广东卷',
  questionNumber: 12,
  totalScore: 9,
  category: 'experiment',
  questionFormat: 'experiment',
  title: '棉花回潮率测试装置的弹簧劲度系数标定与等效替代法测电阻',
  topic: 'vibration-modern-experiment',
  topicLabel: '振动·近代·实验',
  knowledgeIds: ['mechanics-3-2', 'electricity-2-2', 'experiment-3-1'],
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/广东/2026年高考物理试卷（广东）（教师版）.pdf',
  sourcePages: 'P9–P10',
  diagramId: 'prob-2026-guangdong-12',
  stem:
    '棉花的回潮率可通过测量一定压力下棉花的电阻得到。某科技小组制作了利用该方法测量棉花回潮率的简易装置，如图 a。旋转螺杆压缩弹簧对棉花施加压力。由图 b 所示电路测量棉花的电阻 $R_c$，所用器材有：电源 $E$；微安表 $\\mu\\text{A}$；定值电阻 $R_0$；电阻箱 $R$；开关 $\\text{S}_1$ 和 $\\text{S}_2$；导线若干。\n' +
    '（1）弹簧劲度系数测量。\n' +
    '①将装有弹簧的绝缘压板放到水平桌面上，如图 c。用刻度尺测量并记录弹簧原长。\n' +
    '②在弹簧上端加一个砝码，待砝码 ______ 后读数，记录弹簧长度。\n' +
    '③依次增加砝码，重复步骤②。\n' +
    '④根据实验数据，描绘压力 $F$ 与弹簧压缩量 $x$ 的 $F\\text{-}x$ 图线，图线为直线，则图线的 ______ 表示弹簧劲度系数。\n' +
    '（2）棉花的电阻 $R_c$ 测量。\n' +
    '①称量装有弹簧和刻度尺的绝缘压板质量，记录质量。\n' +
    '②将某棉花样品装进装置中，装上绝缘压板，确保环形电极与棉花接触良好，固定顶盖，正确连接电路。\n' +
    '③闭合 $\\text{S}_1$ 和 $\\text{S}_2$，调节 $R$，使 $\\mu\\text{A}$ 指针偏转到某一合适位置。此时 $R$ 的示数如图 d，读数为 ______ $\\Omega$，记为 $R_1$。断开 $\\text{S}_1$ 和 $\\text{S}_2$。\n' +
    '④缓慢旋进螺杆压紧棉花，确保压力达到回潮率测量的要求。$\\text{S}_2$ 保持断开，闭合 $\\text{S}_1$，发现 $\\mu\\text{A}$ 示数变 ______，将 $R$ 的阻值 ______，使 $\\mu\\text{A}$ 指针偏转到与步骤③相同的位置。记录 $R$ 的示数 $R_2$。断开 $\\text{S}_1$，利用所测量的物理量，可得棉花的电阻表达式 $R_c =$ ______。\n' +
    '（3）利用定标曲线确定棉花的回潮率。',
  officialAnswer:
    '（1）平衡稳定（或静止），斜率；\n' +
    '（2）$29000$（或 $29000.0$），小，调小，$R_1 - R_2$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 广东卷教师版 .pdf（P9–P10）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-spring-force',
    presetParams: { mode: 0, k: 100, m: 1.5, kAtoms: 120, kRope: 150 },
    presetDescription: '载入胡克定律与弹簧弹力仿真，回顾 F = kx 的线性关系及图线斜率意义',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '胡克定律与 F-x 图像斜率',
          textbookModule: '必修一 · 重力与弹力',
          coreIdea: '砝码静止平衡时弹簧弹力等于砝码重力，由 $F = kx$ 可知 $F\\text{-}x$ 直线的斜率即为劲度系数 $k$。',
          knowledgeId: 'mechanics-3-2',
          animId: 'anim-spring-force',
          animParams: { mode: 0, k: 100, m: 1.5, kAtoms: 120, kRope: 150 },
          animLabel: '打开弹簧弹力动画',
        },
        {
          name: '等效替代法（安培表不变法）测电阻',
          textbookModule: '必修三 · 串联电路与电阻测量',
          coreIdea: '保持电源和微安表示数相同，说明前后两次电路总电阻严格相等，即 $R_1 = R_2 + R_c$。',
          knowledgeId: 'electricity-2-2',
        },
        {
          name: '电阻箱读数规则',
          textbookModule: '必修三 · 实验：测量电阻',
          coreIdea: '各旋钮示数乘对应倍率相加；图 d 中 $\\times 10000$ 档指 $2$，$\\times 1000$ 档指 $9$，其余指 $0$，总阻值 $29000\\,\\Omega$。',
          knowledgeId: 'experiment-3-1',
        },
      ],
      stitchingPoints: [
        '将力学标定（胡克定律测压力）与电学测量（等效替代法测高阻值棉花电阻）有机融合成一个实用农业传感器实验。',
      ],
      disguises: [
        '棉花电阻很高（达数万欧姆），因此采用微安表 $\\mu\\text{A}$ 和含 $\\times 10000$ 倍率的六旋钮电阻箱，利用开关 $\\text{S}_2$ 短路/接入 $R_c$ 实现无误差替代。',
      ],
    },
    conditionTable: [
      {
        signal: '弹簧上加砝码后读数，$F\\text{-}x$ 图线为直线',
        triggeredModel: '平衡态条件 + 胡克定律 $F = kx$',
        hiddenTrap: '读数前砝码仍在振动会导致弹力不等于重力',
        firstAction: '待“平衡稳定（或静止）”后读数，斜率表示 $k$',
      },
      {
        signal: '图 d 六旋钮电阻箱：$\\times 10000$ 指 $2$，$\\times 1000$ 指 $9$',
        triggeredModel: '电阻箱倍率相加',
        hiddenTrap: '看漏旋钮倍率导致少写或多写一个零',
        firstAction: '逐档列出 $2\\times 10000 + 9\\times 1000 = 29000\\,\\Omega$',
      },
      {
        signal: '$\\text{S}_2$ 从闭合变为断开，重新调 $R$ 使 $\\mu\\text{A}$ 指针复原',
        triggeredModel: '等效替代法总电阻相等',
        hiddenTrap: '把电阻箱读数加减关系写反为 $R_2 - R_1$',
        firstAction: '列 $R_1 = R_2 + R_c \\implies R_c = R_1 - R_2$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '力学部分：弹簧劲度系数标定',
        scorePoint: '3 分',
        derivation:
          '（1）②在弹簧上端加砝码后，须待砝码**平衡稳定（或静止）**后再读数，此时弹簧弹力才严格等于砝码重力。\n' +
          '④由胡克定律 $F = kx$ 可知，压力 $F$ 与弹簧压缩量 $x$ 的 $F\\text{-}x$ 直线图线的**斜率**表示弹簧劲度系数 $k$。',
      },
      {
        id: 'step-2',
        title: '胜负手：电阻箱读数与等效替代总电阻守恒',
        scorePoint: '6 分',
        isDecisiveMove: true,
        motivation:
          '等效替代法的灵魂就一句话：“微安表示数相同 = 回路总电阻相同”！先写出 $\\text{S}_2$ 闭合时总阻含 $R_1$，断开时总阻含 $R_2 + R_c$，不仅答案秒出，连 $R_0$ 和微安表内阻的影响都被天然消掉了！',
        derivation:
          '（2）③图 d 中电阻箱各旋钮示数分别为：$\\times 10000$ 档 $2$、$\\times 1000$ 档 $9$、其余档均为 $0$，故：\n' +
          '$$R_1 = 2\\times 10000 + 9\\times 1000 = 29000\\,\\Omega$$\n' +
          '（精确到 $\\times 0.1$ 档亦可写为 $29000.0\\,\\Omega$。）\n' +
          '④步骤④中 $\\text{S}_2$ 断开，棉花电阻 $R_c$ 串联接入电路，回路总电阻增大，故 $\\mu\\text{A}$ 示数变**小**。\n' +
          '要使 $\\mu\\text{A}$ 指针回到原位置（即回路总电阻不变），须将电阻箱 $R$ 的阻值**调小**。\n' +
          '等效后满足 $R_1 + R_0 + R_{\\mu A} = R_2 + R_c + R_0 + R_{\\mu A}$，整理得：\n' +
          '$$R_c = R_1 - R_2$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '力学平衡',
        prompt: '加砝码后要等到什么状态才能确保弹簧弹力等于砝码重力？$F = kx$ 中 $k$ 是图像的什么？',
      },
      {
        level: 2,
        stage: '电阻箱读数',
        prompt: '从图 d 最高位倍率 $\\times 10000$ 开始逐个读出旋钮对准的数字再相加。',
      },
      {
        level: 3,
        stage: '等效替代',
        prompt: '$\\text{S}_2$ 断开后棉花电阻 $R_c$ 串进回路，总电阻怎么变？要恢复原电流，$R$ 应调大还是调小？',
      },
    ],
    microVariant: {
      title: '微变式：电源内阻与微安表内阻是否影响测量结果',
      statement: '本实验等效替代法测得的 $R_c = R_1 - R_2$ 是否受到微安表内阻 $R_{\\mu A}$ 和定值电阻 $R_0$ 准确值的影响？',
      oralRequirement: '口述前后两次总电阻方程中哪些量被完全抵消。',
      referenceApproach:
        '不受影响。两次电流相同且电源电动势不变，故两次回路总电阻严格相等，方程两端的 $r$、$R_0$、$R_{\\mu A}$ 全部抵消。',
    },
  },
  coachScript: {
    openingMessage:
      '这道力电结合实验题把胡克定律与等效替代法测电阻串在了一起。先轻松拿下力学和读数两空！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '弹簧标定与电阻箱读数',
        prompt: '加砝码后待其处于什么状态再读数？$F\\text{-}x$ 直线的什么表示 $k$？图 d 电阻箱读数是多少 $\\Omega$？',
        expectedKeywords: ['静止', '斜率', '29000'],
        successFeedback: '精准！待平衡稳定（或静止），斜率表示 $k$，电阻箱读数为 $29000\\,\\Omega$。',
        diagnostics: {
          missed_condition: '读数时砝码不能在上下晃动。',
          wrong_model: '胡克定律 $F = kx$ 中 $k$ 为直线斜率。',
          tool_conversion_stuck: '按倍率计算 $2\\times 10000 + 9\\times 1000$。',
          calculation_slip: '总阻值为 $29000\\,\\Omega$。',
        },
      },
      {
        id: 'cp-2',
        title: '等效替代法测 R_c',
        prompt: '$\\text{S}_2$ 断开后 $\\mu\\text{A}$ 示数变“大”还是变“小”？要把 $R$ “调大”还是“调小”？写出 $R_c$ 表达式。',
        expectedKeywords: ['小', '调小', 'R1-R2'],
        successFeedback: '满分通关！示数变小、调小 $R$，由总电阻相等得 $R_c = R_1 - R_2$！',
        diagnostics: {
          missed_condition: '$\\text{S}_2$ 闭合时短路了 $R_c$，断开后 $R_c$ 串入回路。',
          wrong_model: '前后两次电流相等则总电阻相等：$R_1 = R_2 + R_c$。',
          tool_conversion_stuck: '移项即得 $R_c = R_1 - R_2$。',
          calculation_slip: '顺序是 $R_1 - R_2$。',
        },
      },
    ],
    closingSummary: [
      '第一，测弹簧劲度系数时必须等砝码静止平衡再读数，$F\\text{-}x$ 图线斜率即 $k$。',
      '第二，电阻箱读数要盯准最高倍率旋钮，逐档乘倍率相加即可。',
      '第三，等效替代法的核心是“电流表复原 = 总电阻不变”，能天然消除电源内阻与电表内阻的系统误差。',
    ],
    variantQuestion:
      '如果不知道定值电阻 $R_0$ 的准确阻值，口述它会影响 $R_c = R_1 - R_2$ 的测量结果吗？',
  },
}
