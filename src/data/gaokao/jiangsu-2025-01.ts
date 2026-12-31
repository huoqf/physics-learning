import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2025_01: GaokaoProblem = {
  id: 'prob-2025-jiangsu-01',
  subject: 'physics',
  year: 2025,
  province: '江苏',
  paper: '江苏卷',
  questionNumber: 1,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '辅助驾驶紧急制动的匀减速加速度大小',
  topic: 'kinematics-dynamics',
  topicLabel: '运动与动力学',
  knowledgeIds: ['mechanics-1-4', 'mechanics-2-1'],
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/江苏/2025年高考物理试卷（江苏）（教师版）.pdf',
  sourcePages: 'P1',
  stem:
    '新能源汽车在辅助驾驶系统测试时，感应到前方有障碍物立刻制动，做匀减速直线运动。$2\\,\\text{s}$ 内速度由 $12\\,\\text{m/s}$ 减至 $0$。该过程中加速度大小为（　　）\n\n' +
    'A. $2\\,\\text{m/s}^2$\n' +
    'B. $4\\,\\text{m/s}^2$\n' +
    'C. $6\\,\\text{m/s}^2$\n' +
    'D. $8\\,\\text{m/s}^2$',
  officialAnswer: 'C. $6\\,\\text{m/s}^2$',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 江苏卷教师版 .pdf（P1）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-uniform-acceleration',
    presetParams: { v0: 12, a: -6, t: 0, advancedMode: 0 },
    presetDescription: '载入匀变速直线运动仿真，观察初速度 12 m/s、加速度 -6 m/s² 的减速过程',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '加速度定义式与匀变速直线运动速度公式',
          textbookModule: '必修第一册 · 匀变速直线运动',
          coreIdea: '匀变速直线运动中 $a = \\frac{v - v_0}{t}$，问“大小”时取绝对值。',
          knowledgeId: 'mechanics-1-4',
          animId: 'anim-uniform-acceleration',
          animParams: { v0: 12, a: -6, t: 0, advancedMode: 0 },
          animLabel: '打开匀变速直线运动动画',
        },
      ],
      stitchingPoints: ['将生活情境“紧急制动至静止”直接翻译为 $v_0 = 12\\,\\text{m/s}$、$v = 0$、$t = 2\\,\\text{s}$。'],
      disguises: ['“辅助驾驶系统测试”仅是情境外壳，实质为一步速度-时间公式计算。'],
    },
    conditionTable: [
      {
        signal: '$2\\,\\text{s}$ 内速度由 $12\\,\\text{m/s}$ 减至 $0$',
        triggeredModel: '$v = v_0 + at$',
        hiddenTrap: '只求“加速度大小”，需对负值取绝对值',
        firstAction: '写 $a = \\frac{0 - 12}{2}\\,\\text{m/s}^2 = -6\\,\\text{m/s}^2$，再取大小',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '代入速度-时间公式求加速度大小',
        scorePoint: '4 分',
        isDecisiveMove: true,
        motivation: '已知初速度、末速度和时间，直接选用 $v = v_0 + at$ 最简洁。',
        derivation:
          '取初速度方向为正方向，则 $v_0 = 12\\,\\text{m/s}$，$v = 0$，$t = 2\\,\\text{s}$。由 $v = v_0 + at$ 得：\n' +
          '$$a = \\frac{v - v_0}{t} = \\frac{0 - 12}{2}\\,\\text{m/s}^2 = -6\\,\\text{m/s}^2$$\n' +
          '负号表示加速度方向与初速度方向相反，故加速度大小为 $6\\,\\text{m/s}^2$，选 C。',
      },
    ],
    hintCards: [
      { level: 1, stage: '提取物理量', prompt: '题目给出的初速度、末速度和时间分别是多少？' },
      { level: 2, stage: '选公式', prompt: '已知 $v_0, v, t$ 求 $a$，用哪一个匀变速直线运动公式？' },
      { level: 3, stage: '看清设问', prompt: '算出负号代表方向相反，题目问的是加速度“大小”，应选哪个选项？' },
    ],
    microVariant: {
      title: '微变式：若改为 $4\\,\\text{s}$ 内刹停',
      statement: '初速度仍为 $12\\,\\text{m/s}$，若制动时间变为 $4\\,\\text{s}$ 停下，加速度大小是多少？',
      oralRequirement: '口述计算结果。',
      referenceApproach: '$|a| = 12 / 4 = 3\\,\\text{m/s}^2$。',
    },
  },
  coachScript: {
    openingMessage: '热身第一题！看准初速度、末速度和制动时间，一步公式拿下。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '计算加速度大小',
        prompt: '$2\\,\\text{s}$ 内速度从 $12\\,\\text{m/s}$ 减到 $0$，加速度大小是多少？选哪项？',
        expectedKeywords: ['6', 'C'],
        successFeedback: '通关！加速度大小为 $6\\,\\text{m/s}^2$，选 C！',
        diagnostics: {
          missed_condition: '末速度为 $0$，时间 $t = 2\\,\\text{s}$。',
          wrong_model: '使用 $a = (v - v_0)/t$。',
          tool_conversion_stuck: '计算 $|0 - 12| / 2$。',
          calculation_slip: '核对 $12 / 2 = 6$，对应 C。',
        },
      },
    ],
    closingSummary: [
      '第一，加速度大小等于速度变化量的大小与时间的比值。',
      '第二，匀减速运动中 $a$ 的负号表示方向与初速度相反。',
      '第三，审题时注意区分“加速度”与“加速度大小”。',
    ],
    variantQuestion: '若制动时间变为 $3\\,\\text{s}$，口述加速度大小。',
  },
}
