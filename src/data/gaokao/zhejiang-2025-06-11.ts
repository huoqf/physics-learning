import type { GaokaoProblem } from '@/types/gaokao'

export const zhejiang2025_06_11: GaokaoProblem = {
  id: 'prob-2025-zhejiang-06-11',
  subject: 'physics',
  year: 2025,
  province: '浙江',
  paper: '浙江卷（6月）',
  questionNumber: 11,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '热二定律、相对论时间延缓、感生电场与电阻传感器',
  topic: 'vibration-modern-experiment',
  topicLabel: '振动·近代·实验',
  knowledgeIds: ['thermodynamics-3-2', 'electricity-4-3', 'electricity-7-1'],
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/浙江/2025年高考物理试卷（浙江）（6月）（教师版）.pdf',
  sourcePages: 'P7–P8',
  stem:
    '下列说法正确的是（　　）\n\n' +
    'A. 热量能自发地从低温物体传到高温物体\n' +
    'B. 按照相对论的时间延缓效应，低速运动的微观粒子寿命比高速运动时更长\n' +
    'C. 变压器原线圈中电流产生的变化磁场，在副线圈中激发感生电场，从而产生电动势\n' +
    'D. 热敏电阻和电阻应变片两种传感器，都是通过测量电阻，确定与之相关的非电学量',
  officialAnswer: 'CD',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '经文档页面渲染逐页核阅本地 2025 6月浙江卷教师版 .pdf（P7–P8）+ 原扫描参考答案交叉核对确认。',
  deconstruction: {
    onion: {
      baseModels: [
        { name: '热力学第二定律与相对论时间延缓', textbookModule: '选必三 · 热二 + 必修二 · 相对论时空观', coreIdea: '热量不能自发从低温传向高温；高速运动时钟变慢，故高速粒子寿命比低速更长。', knowledgeId: 'thermodynamics-3-2' },
        { name: '感生电场与电阻式传感器原理', textbookModule: '选必二 · 电磁感应与传感器', coreIdea: '变压器副线圈通过变化磁场激发感生电场产生电动势；热敏电阻测温度、应变片测形变/力，均通过测电阻反推非电学量。', knowledgeId: 'electricity-7-1' },
      ],
      stitchingPoints: ['四项覆盖四本教材核心概念，逐条对照教材原文即可零失误。'],
      disguises: ['B 项故意把“高速运动粒子寿命更长（动钟变慢）”写反成“低速更长”。'],
    },
    conditionTable: [{ signal: '四项教材基础表述辨析', triggeredModel: '新教材核心概念', hiddenTrap: '高速粒子相对地面寿命更长（时间延缓效应）', firstAction: '排 A、B，选 CD' }],
    logicSteps: [{ id: 'step-1', title: '胜负手：逐项核验热二、动钟变慢、感生电场与传感器', scorePoint: '4 分', isDecisiveMove: true, motivation: '紧扣教材标准表述，尤其注意时间延缓是“动钟变慢、高速寿命更长”！', derivation: 'A. 违背热力学第二定律（克劳修斯表述），A 错。\nB. 由时间延缓效应（动钟变慢），高速运动的微观粒子在实验室系寿命更长，低速时更短，B 错。\nC. 变压器原线圈变化电流产生变化磁场，在副线圈中激发感生电场从而产生感应电动势，C 正确。\nD. 热敏电阻（测温度）和电阻应变片（测力/形变）均将非电学量转换为电阻变化进行测量，D 正确。故选 CD。' }],
    hintCards: [
      { level: 1, stage: '热二定律', prompt: '热量能否**自发**地从低温物体传到高温物体？' },
      { level: 2, stage: '动钟变慢', prompt: '运动越快的时钟走得越慢，那么高速粒子的寿命相对地面观测者是变长还是变短？' },
      { level: 3, stage: '传感器', prompt: '热敏电阻和应变片都是把非电学量转换成什么电学量？' },
    ],
    microVariant: { title: '微变式：若问“高速 μ 子为何能穿透大气层到达地面”', statement: '请用相对论时间延缓效应解释宇宙射线产生的高速 μ 子为何能大量到达地面？', oralRequirement: '口述一句话解释。', referenceApproach: '在地面参考系中高速 μ 子内部时间变慢（寿命大幅延长），因此能在衰变前飞抵地面。' },
  },
  coachScript: {
    openingMessage: '四本教材概念拼盘多选题！稳扎稳打排 A、B 锁 CD。',
    checkpoints: [
      { id: 'cp-1', title: '辨析时间延缓', prompt: '按时间延缓效应，高速运动微观粒子寿命比低速时更长还是更短？', expectedKeywords: ['长'], successFeedback: '精准！动钟变慢，高速运动时寿命更长（B 错）。', diagnostics: { missed_condition: '高速时钟走得慢。', wrong_model: '寿命更长。', tool_conversion_stuck: '答“更长”。', calculation_slip: '答案是更长。' } },
      { id: 'cp-2', title: '选出全部正确项', prompt: '排除 A、B 后本题选哪两项？', expectedKeywords: ['CD'], successFeedback: '通关！选 CD！', diagnostics: { missed_condition: '变压器副线圈靠感生电场生电。', wrong_model: 'C 和 D 均正确。', tool_conversion_stuck: '选 CD。', calculation_slip: '核对字母 CD。' } },
    ],
    closingSummary: ['第一，热力学第二定律表明热传递有方向性，不能自发从低温传向高温。', '第二，时间延缓效应即“动钟变慢”，高速粒子寿命更长。', '第三，电阻式传感器把温度、力等非电学量转化为电阻变化。'],
    variantQuestion: '电容式位移传感器是通过测量哪个电学量来确定位移的？',
  },
}
