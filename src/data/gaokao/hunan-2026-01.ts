import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2026_01: GaokaoProblem = {
  id: 'prob-2026-hunan-01',
  subject: 'physics',
  year: 2026,
  province: '湖南',
  paper: '湖南卷',
  questionNumber: 1,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '舰载机第 2 s 内 v-t 图像斜率与加速度计算',
  topic: 'kinematics-dynamics',
  topicLabel: '运动与力学',
  knowledgeIds: ['mechanics-1-4', 'mechanics-2-4'],
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖南/2026年高考物理试卷（湖南）（教师版）.pdf',
  sourcePages: 'P1',
  diagramId: 'prob-2026-hunan-01',
  stem:
    '某舰载机起飞时，在第 $2\\text{ s}$ 内的 $v\\text{-}t$ 图像如图所示，该段时间内舰载机加速度的大小为（　　）\n\n' +
    'A. $10\\text{ m/s}^2$\n' +
    'B. $20\\text{ m/s}^2$\n' +
    'C. $30\\text{ m/s}^2$\n' +
    'D. $40\\text{ m/s}^2$',
  officialAnswer: 'B. $20\\text{ m/s}^2$',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 湖南卷教师版 .pdf（P1）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-uniform-acceleration',
    presetParams: { v0: 0, a: 2, t: 0, advancedMode: 0, areaMode: 1 },
    presetDescription: '载入匀变速直线运动仿真，观察速度-时间图像斜率与加速度的对应关系',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '加速度的定义式',
          textbookModule: '必修一 · 速度变化快慢的描述——加速度',
          coreIdea: '加速度等于速度变化量与发生这一变化所用时间的比值：$a = \\frac{\\Delta v}{\\Delta t}$。',
          knowledgeId: 'mechanics-1-4',
          animId: 'anim-uniform-acceleration',
          animParams: { v0: 0, a: 2, t: 0, advancedMode: 0, areaMode: 1 },
          animLabel: '打开匀变速直线运动动画',
        },
        {
          name: 'v-t 图像的斜率物理意义',
          textbookModule: '必修一 · 匀变速直线运动的速度与时间的关系',
          coreIdea: '$v\\text{-}t$ 图线的斜率即表示物体的加速度，倾斜直线对应匀变速直线运动。',
          knowledgeId: 'mechanics-2-4',
        },
      ],
      stitchingPoints: [
        '将舰载机起飞情境转化为 $t \\in [1\\text{ s}, 2\\text{ s}]$ 的 $v\\text{-}t$ 图像斜率计算。',
      ],
      disguises: [
        '“第 $2\\text{ s}$ 内”的时间间隔是 $\\Delta t = 1\\text{ s}$，容易误读成 $2\\text{ s}$；纵轴起点为 $0$，初速度是 $30\\text{ m/s}$ 而非 $0$。',
      ],
    },
    conditionTable: [
      {
        signal: '第 $2\\text{ s}$ 内的 $v\\text{-}t$ 图像',
        triggeredModel: '时间间隔识别',
        hiddenTrap: '误把“第 $2\\text{ s}$ 内”当成“前 $2\\text{ s}$ 内”，导致 $\\Delta t$ 取错为 $2\\text{ s}$',
        firstAction: '圈出横轴起止时刻 $t_1 = 1\\text{ s}$、$t_2 = 2\\text{ s}$',
      },
      {
        signal: '图线两端点 $(1, 30)$、$(2, 50)$',
        triggeredModel: '加速度定义式 $a = \\frac{\\Delta v}{\\Delta t}$',
        hiddenTrap: '漏减初速度 $30\\text{ m/s}$，直接用 $50$ 除以时间',
        firstAction: '写出 $\\Delta v = 50 - 30 = 20\\text{ m/s}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：准确读取第 2 s 内的 Δv 与 Δt',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '图像题最怕看错时间间隔或漏掉非零初速度，直接标出线段两端点坐标 $(1, 30)$ 和 $(2, 50)$，就能把 $\\Delta v$ 和 $\\Delta t$ 一次读准。',
        derivation:
          '第 $2\\text{ s}$ 内指 $t_1 = 1\\text{ s}$ 到 $t_2 = 2\\text{ s}$ 的时间段，时间间隔 $\\Delta t = 2 - 1 = 1\\text{ s}$。\n' +
          '对应速度从 $v_1 = 30\\text{ m/s}$ 增至 $v_2 = 50\\text{ m/s}$，速度变化量 $\\Delta v = 50 - 30 = 20\\text{ m/s}$。\n' +
          '由加速度定义式得：\n' +
          '$$a = \\frac{\\Delta v}{\\Delta t} = \\frac{50 - 30}{2 - 1}\\,\\text{m/s}^2 = 20\\,\\text{m/s}^2$$\n' +
          '故选 B。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '读图辨析',
        prompt: '“第 $2\\text{ s}$ 内”在横轴上是从哪一秒到哪一秒？时间间隔 $\\Delta t$ 是多少？',
      },
      {
        level: 2,
        stage: '初末速度',
        prompt: '在 $t = 1\\text{ s}$ 和 $t = 2\\text{ s}$ 时，舰载机的速度分别是多少？',
      },
      {
        level: 3,
        stage: '公式求解',
        prompt: '用 $a = \\frac{\\Delta v}{\\Delta t}$ 计算这段直线的斜率，对照选项得出答案。',
      },
    ],
    microVariant: {
      title: '微变式：第 2 s 内位移大小',
      statement: '仍根据该 $v\\text{-}t$ 图像，求舰载机在第 $2\\text{ s}$ 内的位移大小。',
      oralRequirement: '口述利用图像面积或平均速度计算位移的思路。',
      referenceApproach:
        '$v\\text{-}t$ 图线与时间轴围成的梯形面积即为位移：$x = \\frac{30 + 50}{2} \\times 1\\,\\text{m} = 40\\,\\text{m}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道起手题考查 $v\\text{-}t$ 图像最核心的读数能力：先别急着除，请把图线两端点的坐标 $(t, v)$ 读出来。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '读取时间间隔与速度变化量',
        prompt: '第 $2\\text{ s}$ 内是从 $t_1 = 1\\text{ s}$ 到 $t_2 = 2\\text{ s}$，请算出 $\\Delta v$ 和 $\\Delta t$ 分别是多少？',
        expectedKeywords: ['20', '1'],
        successFeedback: '非常准确！$\\Delta v = 50 - 30 = 20\\text{ m/s}$，$\\Delta t = 1\\text{ s}$。',
        diagnostics: {
          missed_condition: '“第 $2\\text{ s}$ 内”只有 $1\\text{ s}$，不是 $2\\text{ s}$。',
          wrong_model: '初速度为 $30\\text{ m/s}$，末速度为 $50\\text{ m/s}$，变化量要相减。',
          tool_conversion_stuck: '写 $\\Delta v = v_2 - v_1$，$\\Delta t = t_2 - t_1$。',
          calculation_slip: '$50 - 30 = 20$，$2 - 1 = 1$。',
        },
      },
      {
        id: 'cp-2',
        title: '求加速度并选选项',
        prompt: '用 $a = \\frac{\\Delta v}{\\Delta t}$ 算出加速度大小，对应哪个选项？',
        expectedKeywords: ['20', 'B'],
        successFeedback: '通关！$a = 20\\text{ m/s}^2$，故选 B。',
        diagnostics: {
          missed_condition: '题目问的是加速度大小，单位为 $\\text{m/s}^2$。',
          wrong_model: '$v\\text{-}t$ 图线斜率等于加速度，而不是纵坐标直接除以横坐标。',
          tool_conversion_stuck: '代入 $a = 20 / 1$ 即可。',
          calculation_slip: '核对选项字母：$20\\text{ m/s}^2$ 对应 B。',
        },
      },
    ],
    closingSummary: [
      '第一，审清“第 $n$ 秒内”的时间间隔恒为 $1\\text{ s}$，对应 $[n-1, n]$。',
      '第二，$v\\text{-}t$ 图像斜率等于加速度，必须用 $\\frac{v_2 - v_1}{t_2 - t_1}$ 计算。',
      '第三，读图时先看坐标轴起点和初速度是否非零，避免直接套用 $v/t$。',
    ],
    variantQuestion:
      '如果题目改为求舰载机在第 $2\\text{ s}$ 内的位移大小，口述你准备怎么算？',
  },
}
