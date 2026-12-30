import type { GaokaoProblem } from '@/types/gaokao'

export const zhejiang2025_01_03: GaokaoProblem = {
  id: 'prob-2025-zhejiang-01-03',
  subject: 'physics',
  year: 2025,
  province: '浙江',
  paper: '浙江卷（1月）',
  questionNumber: 3,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '举重抓举双臂受力、作用力反作用力与超重判断',
  topic: 'kinematics-dynamics',
  topicLabel: '运动与力学',
  knowledgeIds: ['mechanics-3-5', 'mechanics-4-3', 'mechanics-4-4'],
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/浙江/2025年高考物理试卷（浙江）（1月）（教师版）.pdf',
  sourcePages: 'P1–P2',
  diagramId: 'prob-2025-zhejiang-01-03',
  stem:
    '中国运动员以 $121\\text{ 公斤}$ 的成绩获得 2024 年世界举重锦标赛抓举金牌，举起杠铃稳定时的状态如图所示。重力加速度 $g = 10\\text{ m/s}^2$，下列说法正确的是（　　）\n\n' +
    'A. 双臂夹角越大受力越小\n' +
    'B. 杠铃对每只手臂作用力大小为 $605\\text{ N}$\n' +
    'C. 杠铃对手臂的压力和手臂对杠铃的支持力是一对平衡力\n' +
    'D. 在加速举起杠铃过程中，地面对人的支持力大于人与杠铃总重力',
  officialAnswer: 'D',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '经文档页面渲染逐页核阅本地 2025 1月浙江卷教师版 .pdf（P1–P2）+ 独立物理验算确认。',
  deconstruction: {
    onion: {
      baseModels: [
        { name: '等大分力合成与夹角关系', textbookModule: '必修一 · 力的合成与分解', coreIdea: '合力 $G = 1210\\text{ N}$ 一定，两臂夹角越大，每只手臂分力 $F = \\frac{G}{2\\cos\\theta} > 605\\text{ N}$ 越大。', knowledgeId: 'mechanics-3-5' },
        { name: '超重现象与牛顿第三定律', textbookModule: '必修一 · 超重与失重', coreIdea: '加速举起时系统加速度向上，处于超重状态，地面支持力大于总重力。', knowledgeId: 'mechanics-4-4' },
      ],
      stitchingPoints: ['一道举重情境同时考查分力夹角、平衡力与相互作用力区分及超重判断。'],
      disguises: ['B 项直接用 $1210/2 = 605\\text{ N}$，故意忽略双臂是斜向张开而不是竖直平行的。'],
    },
    conditionTable: [
      { signal: '双臂倾斜托住 $121\\text{ kg}$ 杠铃', triggeredModel: '共点力平衡', hiddenTrap: '$\\cos\\theta < 1 \\implies F > 605\\text{ N}$', firstAction: '排除 A、B' },
      { signal: '加速举起过程', triggeredModel: '超重', hiddenTrap: '压力和支持力作用在不同物体上，是相互作用力不是平衡力', firstAction: '排除 C，选 D' },
    ],
    logicSteps: [
      { id: 'step-1', title: '胜负手：逐项回扣分力公式、相互作用力与超重', scorePoint: '3 分', isDecisiveMove: true, motivation: '合力一定夹角越大分力越大；加速向上必超重。', derivation: 'A. 双臂受力合力恒为 $1210\\text{ N}$，夹角越大分力越大，A 错。\nB. 设手臂与竖直夹角为 $\\theta$，$2F\\cos\\theta = 1210\\text{ N}$，因 $\\cos\\theta < 1$ 故 $F > 605\\text{ N}$，B 错。\nC. 杠铃对手臂的压力与手臂对杠铃的支持力作用在两个物体上，是一对作用力与反作用力，C 错。\nD. 加速举起过程中加速度向上，人与杠铃整体超重，地面对人的支持力大于总重力，D 正确。故选 D。' },
    ],
    hintCards: [
      { level: 1, stage: '夹角', prompt: '合力一定时，两分力夹角越大，单个分力越大还是越小？' },
      { level: 2, stage: '平衡力判据', prompt: '平衡力和相互作用力的最大区别是什么？（作用在几个物体上？）' },
      { level: 3, stage: '超重', prompt: '加速举起杠铃时加速度向上，地面支持力大于还是小于总重力？' },
    ],
    microVariant: {
      title: '微变式：两臂夹角 120° 时的单臂拉力',
      statement: '若双臂夹角恰好为 $120^\\circ$（每臂与竖直成 $60^\\circ$），杠铃对每只手臂的作用力多大？',
      oralRequirement: '口述结果。',
      referenceApproach: '$2F\\cos 60^\\circ = G \\implies F = G = 1210\\text{ N}$。',
    },
  },
  coachScript: {
    openingMessage: '举重题同时考三个必修一基础点：夹角分力、相互作用力、超重！',
    checkpoints: [
      { id: 'cp-1', title: '判 A、B、C', prompt: '合力 $1210\\text{ N}$ 一定时，双臂夹角越大受力越大还是越小？杠铃对手臂压力和手臂对杠铃支持力是平衡力吗？', expectedKeywords: ['越大', '不是'], successFeedback: '精准！夹角越大受力越大，那是一对相互作用力。', diagnostics: { missed_condition: '双臂不是竖直的，故 $F > 605\\text{ N}$。', wrong_model: '作用在不同物体上的力是相互作用力。', tool_conversion_stuck: '记 $F = G/(2\\cos\\theta)$。', calculation_slip: '核对判断。' } },
      { id: 'cp-2', title: '锁死答案', prompt: '加速向上举起时系统超重，本题选哪个选项？', expectedKeywords: ['D'], successFeedback: '通关！选 D！', diagnostics: { missed_condition: '加速度向上为超重。', wrong_model: '支持力大于总重力。', tool_conversion_stuck: '对照 D 项。', calculation_slip: '核对字母 D。' } },
    ],
    closingSummary: ['第一，合力一定时，两等大分力夹角越大分力越大。', '第二，平衡力同体，作用力与反作用力异体。', '第三，加速向上为超重，支持力大于重力。'],
    variantQuestion: '运动员举稳后向下蹲缓冲减速下降时，处于超重还是失重状态？',
  },
}
