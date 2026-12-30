import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2026_11: GaokaoProblem = {
  id: 'prob-2026-hunan-11',
  subject: 'physics',
  year: 2026,
  province: '湖南',
  paper: '湖南卷',
  questionNumber: 11,
  totalScore: 7,
  category: 'experiment',
  questionFormat: 'experiment',
  title: '手机视频分析法“用单摆测量重力加速度”的周期读取与摆长误差',
  topic: 'vibration-modern-experiment',
  topicLabel: '振动·近代·实验',
  knowledgeIds: ['experiment-2-4', 'vibration-1-2'],
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖南/2026年高考物理试卷（湖南）（教师版）.pdf',
  sourcePages: 'P7–P8',
  diagramId: 'prob-2026-hunan-11',
  stem:
    '某同学借助视频分析软件进行“用单摆测量重力加速度”的实验，步骤如下：\n' +
    '（1）准备好单摆，用支架将手机竖直放置。\n' +
    '（2）打开手机录像，将单摆拉离平衡位置 $4^\\circ$ 摆角由静止释放。\n' +
    '回答下列问题：\n' +
    '（3）将录制的视频导入软件进行分析，得到摆球的 $v\\text{-}t$ 图像，拟合后如图 1 所示，可知此单摆的周期 $T$ 为 ______ $\\text{s}$。\n' +
    '（4）如图 2 所示，用刻度尺测量单摆摆长，该同学将刻度尺竖直放置，刻度尺 $0$ 刻度线与单摆悬点对齐，读出 ______（填“$a$”“$b$”或“$c$”）位置的读数，该读数即为摆长 $l$。\n' +
    '（5）重力加速度 $g =$ ______（用题中给出的字母“$T$”和“$l$”表示）。\n' +
    '（6）该同学发现所得实验结果小于当地重力加速度，可能的原因是刻度尺 $0$ 刻度线 ______（填“高于”或“低于”）悬点。',
  officialAnswer:
    '（3）$0.6\\pi$；\n' +
    '（4）$b$；\n' +
    '（5）$\\frac{4\\pi^2 l}{T^2}$；\n' +
    '（6）低于。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 湖南卷教师版 .pdf（P7–P8）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-simple-pendulum',
    presetParams: { L: 1.5, theta0: 8, phiDeg: 0, mode: 0, showGraph: 1, showHelper: 1 },
    presetDescription: '载入单摆仿真并开启图像视图，直观观察单摆速度-时间图像一个完整周期的波形特征',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '用单摆测量重力加速度',
          textbookModule: '选择性必修一 · 实验：用单摆测量重力加速度',
          coreIdea: '单摆小角度摆动周期 $T = 2\\pi\\sqrt{\\frac{l}{g}}$，摆长 $l$ 为悬点到摆球球心的距离，反解得 $g = \\frac{4\\pi^2 l}{T^2}$。',
          knowledgeId: 'experiment-2-4',
          animId: 'anim-simple-pendulum',
          animParams: { L: 1.5, theta0: 8, phiDeg: 0, mode: 0, showGraph: 1, showHelper: 1 },
          animLabel: '打开单摆运动动画',
        },
        {
          name: '简谐运动的 v-t 图像读周期',
          textbookModule: '选择性必修一 · 单摆',
          coreIdea: '单摆完成一次全振动对应 $v\\text{-}t$ 图上一个完整的正弦波形（连续三个同向/反向过零点之间为半周期的 2 倍）。',
          knowledgeId: 'vibration-1-2',
        },
      ],
      stitchingPoints: [
        '借助手机视频拟合出的 $v\\text{-}t$ 图像替代传统秒表测周期，再结合摆长定义与系统误差溯源考查实验闭环能力。',
      ],
      disguises: [
        '第（6）问通过“刻度尺 0 刻度线偏离悬点”改变读数基准，若 0 刻度线低于悬点，读出的摆长 $l$ 偏小，从而使 $g$ 测量值偏小。',
      ],
    },
    conditionTable: [
      {
        signal: '图 1 中 $v\\text{-}t$ 曲线依次在 $0, 0.3\\pi, 0.6\\pi, 0.9\\pi, 1.2\\pi\\text{ s}$ 处过零',
        triggeredModel: '全振动周期定义',
        hiddenTrap: '误把半个周期 $0.3\\pi\\text{ s}$ 当成周期',
        firstAction: '取一个完整正弦波：$T = 0.6\\pi\\text{ s}$',
      },
      {
        signal: '图 2 中 $a$ 在球顶、$b$ 在球心、$c$ 在球底',
        triggeredModel: '单摆摆长定义',
        hiddenTrap: '误读摆线长度 $a$ 或悬点到球底距离 $c$',
        firstAction: '摆长必须读到球心位置 $b$',
      },
      {
        signal: '测得 $g$ 小于真实值，问刻度尺 0 刻度线位置',
        triggeredModel: '误差分析（$g = \\frac{4\\pi^2 l}{T^2}$）',
        hiddenTrap: '直觉把“高于”和“低于”想反',
        firstAction: '$g$ 偏小 $\\Rightarrow l_{\\text{测}}$ 偏小 $\\Rightarrow$ 尺子整体下移（0 刻度线低于悬点）',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '读取周期 T 与摆长测量点 b',
        scorePoint: '4 分',
        derivation:
          '（3）由图 1 的 $v\\text{-}t$ 图像可知，从 $t = 0$ 到 $t = 0.6\\pi\\text{ s}$ 恰好完成一个完整的正弦波形（$0 \\to 0.3\\pi$ 为正半周，$0.3\\pi \\to 0.6\\pi$ 为负半周），故周期 $T = 0.6\\pi\\text{ s}$。\n' +
          '（4）单摆摆长等于悬点到摆球球心的距离。图 2 中 $0$ 刻度线已与悬点对齐，故应读出球心位置 **$b$** 处的示数。',
      },
      {
        id: 'step-2',
        title: '胜负手：由公式反解 g 并正向推导 0 刻度线偏移误差',
        scorePoint: '3 分',
        isDecisiveMove: true,
        motivation:
          '判断误差别靠猜，拿一支笔当刻度尺往下一滑就明白了：0 刻度线低于悬点，球心对应的刻度数字自然变小，测出的 $l$ 偏小，算出的 $g$ 就跟着偏小。',
        derivation:
          '（5）由单摆周期公式 $T = 2\\pi\\sqrt{\\frac{l}{g}}$ 两边平方得 $T^2 = \\frac{4\\pi^2 l}{g}$，解得：\n' +
          '$$g = \\frac{4\\pi^2 l}{T^2}$$\n' +
          '（6）若实验测得的 $g$ 小于当地重力加速度，由上式可知摆长测量值 $l_{\\text{测}}$ 偏小。在摆球位置不变的情况下，说明刻度尺的 $0$ 刻度线**低于**悬点（即漏量了一段靠近悬点的摆线）。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '周期识别',
        prompt: '在图 1 中，$t = 0$ 到 $0.3\\pi\\text{ s}$ 只是上半个正弦波，完整的一次全振动周期是多少？',
      },
      {
        level: 2,
        stage: '摆长定义',
        prompt: '单摆的摆长是“悬点到球顶”“悬点到球心”还是“悬点到球底”？对应图 2 中的哪个字母？',
      },
      {
        level: 3,
        stage: '误差溯源',
        prompt: '由 $g = \\frac{4\\pi^2 l}{T^2}$ 可知，$g$ 偏小说明 $l$ 测小了。想象把尺子的 $0$ 刻度往下挪，读数会变大还是变小？',
      },
    ],
    microVariant: {
      title: '微变式：若漏算小球半径',
      statement: '若某同学直接读取图 2 中 $a$ 位置的读数作为摆长代入公式，测得的重力加速度会偏大还是偏小？',
      oralRequirement: '口述 $l_{\\text{测}}$ 与真实摆长的大小关系及对 $g$ 的影响。',
      referenceApproach:
        '$a$ 是球顶，读数少了小球半径 $r$，导致 $l_{\\text{测}}$ 偏小，故测得的 $g = \\frac{4\\pi^2 l}{T^2}$ 偏小。',
    },
  },
  coachScript: {
    openingMessage:
      '这道力学实验题很基础，拿满 7 分的关键是别把半周期当周期，也别把尺子上下偏移想反。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '读取周期与摆长位置',
        prompt: '看图 1 的 $v\\text{-}t$ 图，一个完整周期 $T$ 是多少 $\\text{s}$？图 2 中应读 $a$、$b$ 还是 $c$ 位置？',
        expectedKeywords: ['0.6π', 'b'],
        successFeedback: '非常稳！$T = 0.6\\pi\\text{ s}$，摆长读到球心 $b$。',
        diagnostics: {
          missed_condition: '注意完整波形包含一个正半波和一个负半波。',
          wrong_model: '摆长定义为悬点到摆球球心的距离。',
          tool_conversion_stuck: '从 $t = 0$ 数到第二次同向过零点 $0.6\\pi\\text{ s}$。',
          calculation_slip: '$T = 0.6\\pi\\text{ s}$，位置选 $b$。',
        },
      },
      {
        id: 'cp-2',
        title: '推导 g 与误差原因',
        prompt: '由 $T = 2\\pi\\sqrt{\\frac{l}{g}}$ 写出 $g$ 的表达式。若测得 $g$ 偏小，尺子 $0$ 刻度线是“高于”还是“低于”悬点？',
        expectedKeywords: ['4π', '低于'],
        successFeedback: '满分通关！$g = \\frac{4\\pi^2 l}{T^2}$，尺子 $0$ 刻度线低于悬点会导致 $l$ 测小、$g$ 偏小。',
        diagnostics: {
          missed_condition: '$g$ 偏小且 $T$ 准确，说明 $l$ 的测量值偏小。',
          wrong_model: '把尺子整体下移（$0$ 刻度低于悬点），悬点与 $0$ 刻度之间漏算了一截。',
          tool_conversion_stuck: '对周期公式两边平方得 $g = \\frac{4\\pi^2 l}{T^2}$。',
          calculation_slip: '表达式含 $\\pi^2$，误差填“低于”。',
        },
      },
    ],
    closingSummary: [
      '第一，在 $v\\text{-}t$ 图像上读周期必须数完整的正+负一个波形，切忌把半周期误当周期。',
      '第二，单摆摆长永远是从悬点量到球心，记牢 $g = \\frac{4\\pi^2 l}{T^2}$。',
      '第三，尺子 $0$ 刻度线低于悬点会漏量一段长度，$l$ 偏小导致 $g$ 测量值偏小。',
    ],
    variantQuestion:
      '如果同学不小心读了球顶 $a$ 位置作为摆长，口述测出的 $g$ 会偏大还是偏小？',
  },
}
