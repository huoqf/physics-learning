import type { GaokaoProblem } from '@/types/gaokao'

export const zhejiang2025_06_05: GaokaoProblem = {
  id: 'prob-2025-zhejiang-06-05',
  subject: 'physics',
  year: 2025,
  province: '浙江',
  paper: '浙江卷（6月）',
  questionNumber: 5,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: 'LC 振荡电路减小振荡周期的措施',
  topic: 'electromagnetic-induction',
  topicLabel: '电磁感应',
  knowledgeIds: ['electricity-6-1', 'electricity-1-4'],
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/浙江/2025年高考物理试卷（浙江）（6月）（教师版）.pdf',
  sourcePages: 'P2–P3',
  diagramId: 'prob-2025-zhejiang-06-05',
  stem:
    '如图所示的 $LC$ 振荡电路，能减小其电磁振荡周期的措施是（　　）\n\n' +
    'A. 线圈中插入铁芯\n' +
    'B. 线圈匝数增加\n' +
    'C. 电容器极板间插入电介质\n' +
    'D. 电容器极板间距增大',
  officialAnswer: 'D',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '经文档页面渲染逐页核阅本地 2025 6月浙江卷教师版 .pdf（P2–P3）+ 原扫描参考答案交叉核对确认。',
  targetAnimation: {
    animId: 'anim-lc-oscillation',
    presetParams: { scene: 0 },
    presetDescription: '载入 LC 振荡电路动画，对照周期公式 T = 2π√(LC)',
  },
  deconstruction: {
    onion: {
      baseModels: [{ name: 'LC 振荡周期与电容器决定式', textbookModule: '选择性必修二 · 电磁振荡', coreIdea: '$T = 2\\pi\\sqrt{LC}$；减小周期必须减小 $L$ 或 $C$。增大极板间距 $d$ 使 $C = \\frac{\\varepsilon_r S}{4\\pi kd}$ 减小！', knowledgeId: 'electricity-6-1', animId: 'anim-lc-oscillation', animParams: { scene: 0 }, animLabel: '打开 LC 振荡动画' }],
      stitchingPoints: ['四项只有 D 是减小 $C$，其余 A、B 增大 $L$，C 增大 $C$。'],
      disguises: ['选项用物理操作描述替代直接说“增大/减小 $L$、$C$”。'],
    },
    conditionTable: [{ signal: '减小电磁振荡周期 $T = 2\\pi\\sqrt{LC}$', triggeredModel: '电容/电感决定式', hiddenTrap: '插入铁芯、增加匝数均增大 $L$；插电介质增大 $C$', firstAction: '选 D（增大极板间距 $d$）' }],
    logicSteps: [{ id: 'step-1', title: '胜负手：逐项判断 L 与 C 的增减', scorePoint: '3 分', isDecisiveMove: true, motivation: '要减小 $T$ 就要减小 $L$ 或 $C$，只有拉大极板间距使 $C$ 变小！', derivation: '由 $T = 2\\pi\\sqrt{LC}$ 知需减小 $L$ 或 $C$。A、B 增大自感 $L$；C 增大介电常数使 $C$ 增大；D 增大极板间距 $d$ 使 $C = \\frac{\\varepsilon_r S}{4\\pi kd}$ 减小，从而周期减小。故选 D。' }],
    hintCards: [
      { level: 1, stage: '周期公式', prompt: '写出 $LC$ 振荡电路的周期公式。' },
      { level: 2, stage: '判断 L, C', prompt: '插铁芯、加匝数、插电介质分别让 $L$ 或 $C$ 变大还是变小？' },
      { level: 3, stage: '锁定', prompt: '增大极板间距 $d$ 让 $C$ 怎么变？选哪项？' },
    ],
    microVariant: { title: '微变式：若要增大振荡频率', statement: '若想增大该电路的电磁振荡频率，同样应采取哪个措施？', oralRequirement: '口述原因。', referenceApproach: '仍选 D！周期减小等价于频率增大。' },
  },
  coachScript: {
    openingMessage: '直接套 $T = 2\\pi\\sqrt{LC}$ 与 $C = \\frac{\\varepsilon_r S}{4\\pi kd}$！',
    checkpoints: [
      { id: 'cp-1', title: '选出减小周期的措施', prompt: '四个选项中哪一个能减小 $L$ 或 $C$？', expectedKeywords: ['D'], successFeedback: '通关！增大极板间距减小电容 $C$，周期减小，选 D！', diagnostics: { missed_condition: '插铁芯和加匝数都增大 $L$。', wrong_model: '极板间距 $d$ 在分母上。', tool_conversion_stuck: '对照 D 项。', calculation_slip: '核对字母 D。' } },
      { id: 'cp-2', title: '说明频率变化', prompt: '周期变小，振荡频率怎么变？', expectedKeywords: ['增大', '变大'], successFeedback: '精准！$f = 1/T$ 增大。', diagnostics: { missed_condition: '倒数关系。', wrong_model: '频率增大。', tool_conversion_stuck: '答“增大”。', calculation_slip: '答案是增大。' } },
    ],
    closingSummary: ['第一，$LC$ 振荡周期 $T = 2\\pi\\sqrt{LC}$。', '第二，插铁芯、加匝数增大 $L$；插电介质增大 $C$。', '第三，增大极板间距 $d$ 减小电容 $C$，从而减小周期。'],
    variantQuestion: '若把电容器两极板的正对面积减小，振荡周期会怎么变？',
  },
}
