import type { GaokaoProblem } from '@/types/gaokao'

export const zhejiang2025_06_02: GaokaoProblem = {
  id: 'prob-2025-zhejiang-06-02',
  subject: 'physics',
  year: 2025,
  province: '浙江',
  paper: '浙江卷（6月）',
  questionNumber: 2,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '神舟十九号返回舱着陆：质点、引力、超重与平均速度',
  topic: 'kinematics-dynamics',
  topicLabel: '运动与力学',
  knowledgeIds: ['mechanics-1-1', 'mechanics-1-3', 'mechanics-4-4', 'mechanics-6-2'],
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/浙江/2025年高考物理试卷（浙江）（6月）（教师版）.pdf',
  sourcePages: 'P1',
  stem:
    '2025 年 4 月 30 日，“神舟十九号载人飞船”返回舱安全着陆，宇航员顺利出舱。在其返回过程中，下列说法正确的是（　　）\n\n' +
    'A. 研究返回舱运行轨迹时，可将其视为质点\n' +
    'B. 随着返回舱不断靠近地面，地球对其引力逐渐减小\n' +
    'C. 返回舱落地前，反推发动机点火减速，宇航员处于失重状态\n' +
    'D. 用返回舱的轨迹长度和返回时间，可计算其平均速度的大小',
  officialAnswer: 'A',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '经文档页面渲染逐页核阅本地 2025 6月浙江卷教师版 .pdf（P1）+ 原扫描参考答案交叉核对确认。',
  deconstruction: {
    onion: {
      baseModels: [{ name: '运动学与动力学基础概念辨析', textbookModule: '必修一 · 运动学与牛顿定律', coreIdea: '研究轨迹时可视为质点；靠近地球引力增大；反推减速向下加速度向上为超重；路程/时间为平均速率。', knowledgeId: 'mechanics-1-1' }],
      stitchingPoints: ['四项分别对应质点、万有引力、超失重与平均速度/速率。'],
      disguises: ['D 项把“轨迹长度（路程）”偷换用于算“平均速度”。'],
    },
    conditionTable: [{ signal: '研究返回舱运行轨迹', triggeredModel: '质点判据', hiddenTrap: '反推减速向下时加速度向上（超重）', firstAction: '选 A' }],
    logicSteps: [{ id: 'step-1', title: '胜负手：逐项回扣四个核心定义', scorePoint: '3 分', isDecisiveMove: true, motivation: '四个最经典的基础概念，逐条核验一秒选 A！', derivation: 'A. 研究运行轨迹时返回舱尺寸远小于轨迹长度，可视为质点，A 正确。\nB. 靠近地面 $r$ 减小，地球引力增大，B 错。\nC. 反推减速向下时加速度向上，处于超重状态，C 错。\nD. 轨迹长度是路程，除以时间得到的是平均速率而非平均速度，D 错。故选 A。' }],
    hintCards: [
      { level: 1, stage: '质点', prompt: '研究返回舱从太空到地面的运行轨迹时，需要关心它的形状吗？' },
      { level: 2, stage: '超失重', prompt: '向下运动且反推点火**减速**时，加速度方向向上还是向下？' },
      { level: 3, stage: '平均速度', prompt: '平均速度是用位移除以时间，还是用路程（轨迹长度）除以时间？' },
    ],
    microVariant: { title: '微变式：返回舱打开降落伞匀速下降', statement: '若返回舱匀速下降，宇航员处于超重、失重还是平衡状态？', oralRequirement: '口述状态。', referenceApproach: '平衡状态（既不超重也不失重），加速度为零。' },
  },
  coachScript: {
    openingMessage: '航天背景基础概念辨析题，快速排查！',
    checkpoints: [
      { id: 'cp-1', title: '辨析 C 和 D', prompt: '向下反推减速时宇航员超重还是失重？轨迹长度除以时间是平均速度还是平均速率？', expectedKeywords: ['超重', '速率'], successFeedback: '精准！加速度向上为超重，路程/时间是平均速率。', diagnostics: { missed_condition: '减速向下即加速度向上。', wrong_model: '平均速度用位移，平均速率用路程。', tool_conversion_stuck: '排 C、D。', calculation_slip: '超重、平均速率。' } },
      { id: 'cp-2', title: '选选项', prompt: '本题选哪个字母？', expectedKeywords: ['A'], successFeedback: '通关！选 A！', diagnostics: { missed_condition: '研究轨迹时尺寸可忽略。', wrong_model: 'B 引力应增大。', tool_conversion_stuck: '选 A。', calculation_slip: '核对字母 A。' } },
    ],
    closingSummary: ['第一，研究宏观轨迹时物体可视为质点。', '第二，向下减速时加速度向上，物体处于超重状态。', '第三，路程除以时间是平均速率，位移除以时间才是平均速度。'],
    variantQuestion: '返回舱在太空轨道绕地球做匀速圆周运动时，宇航员处于完全失重还是超重？',
  },
}
