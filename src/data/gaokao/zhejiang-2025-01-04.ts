import type { GaokaoProblem } from '@/types/gaokao'

export const zhejiang2025_01_04: GaokaoProblem = {
  id: 'prob-2025-zhejiang-01-04',
  subject: 'physics',
  year: 2025,
  province: '浙江',
  paper: '浙江卷（1月）',
  questionNumber: 4,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '三点电荷电场线与等势线分布及电场力做功比较',
  topic: 'electrostatics-circuits',
  topicLabel: '电场与电路',
  knowledgeIds: ['electricity-1-5', 'electricity-1-6'],
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/浙江/2025年高考物理试卷（浙江）（1月）（教师版）.pdf',
  sourcePages: 'P2–P3',
  diagramId: 'prob-2025-zhejiang-01-04',
  stem:
    '三个点电荷的电场线和等势线如图所示，其中的 $d$、$e$ 与 $e$、$f$ 两点间的距离相等，则（　　）\n\n' +
    'A. $a$ 点电势高于 $b$ 点电势\n' +
    'B. $a$、$c$ 两点的电场强度相同\n' +
    'C. $d$、$f$ 间电势差为 $d$、$e$ 间电势差的两倍\n' +
    'D. 从 $a$ 到 $b$ 与从 $f$ 到 $b$，电场力对电子做功相等',
  officialAnswer: 'D',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '经文档页面渲染逐页核阅本地 2025 1月浙江卷教师版 .pdf（P2–P3）+ 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-field-lines',
    presetParams: { topology: 1, qSource: 2, showFieldLines: 1, showEquipotentials: 1 },
    presetDescription: '载入电场线与等势面动画，观察同一等势面上各点电势相等及电场线疏密规律',
  },
  deconstruction: {
    onion: {
      baseModels: [
        { name: '电场线与等势面性质', textbookModule: '必修三 · 电势能和电势', coreIdea: '沿电场线方向电势降低；同一等势面上任意两点电势相等，故 $W = qU$ 与路径无关且只看初末等势面。', knowledgeId: 'electricity-1-5', animId: 'anim-field-lines', animParams: { topology: 1, qSource: 2, showFieldLines: 1, showEquipotentials: 1 }, animLabel: '打开电场线与等势面动画' },
      ],
      stitchingPoints: ['通过辨认 $a$ 和 $f$ 在同一等势面上，直接得出 $U_{ab} = U_{fb}$ 与电场力做功相等。'],
      disguises: ['C 项用“$de = ef$”诱骗学生在非匀强电场中误套 $U = Ed$ 得出两倍关系。'],
    },
    conditionTable: [
      { signal: '$a$ 与 $f$ 在同一条等势线上', triggeredModel: '电场力做功 $W = qU$', hiddenTrap: '电场线疏密不等，非匀强电场不能用 $U_{df} = 2U_{de}$', firstAction: '判 $W_{ab} = W_{fb}$，选 D' },
    ],
    logicSteps: [
      { id: 'step-1', title: '胜负手：确认 a、f 等势并排除非匀强两倍陷阱', scorePoint: '3 分', isDecisiveMove: true, motivation: '电场力做功只看初末电势差，看到 $a$、$f$ 在同一条等势线上直接选 D！', derivation: 'A. 电场线由高电势指向低电势，图中 $b$ 点等势面高于 $a$ 点，A 错。\nB. $a, c$ 场强方向不同，B 错。\nC. 从 $d\\to e\\to f$ 电场线变疏场强变小，虽 $de = ef$ 但 $U_{ef} < U_{de}$，故 $U_{df} < 2U_{de}$，C 错。\nD. $a$ 与 $f$ 位于同一等势面上，$U_{ab} = U_{fb}$，由 $W = qU$ 知电场力对电子做功相等，D 正确。故选 D。' },
    ],
    hintCards: [
      { level: 1, stage: '场强矢量', prompt: '比较 $a, c$ 两点电场强度时，除了大小还要看什么？' },
      { level: 2, stage: '非匀强', prompt: '$d\\to e\\to f$ 方向上电场线变疏还是变密？$U_{df}$ 等于 $2U_{de}$ 吗？' },
      { level: 3, stage: '等势面', prompt: '找一找图中 $a$ 和 $f$ 是不是落在同一条等势线上？' },
    ],
    microVariant: {
      title: '微变式：从 a 移到 f 电场力做功多少？',
      statement: '若把电子沿图中曲线从 $a$ 点移到 $f$ 点，电场力做功多少？',
      oralRequirement: '口述原因与数值。',
      referenceApproach: '零！因为 $a, f$ 在同一等势面上，$U_{af} = 0$，故 $W_{af} = qU_{af} = 0$。',
    },
  },
  coachScript: {
    openingMessage: '非匀强电场图判读三宝：顺线降电势、疏弱密强、同面不做功！',
    checkpoints: [
      { id: 'cp-1', title: '排 C 判 D', prompt: '由于 $d\\to e\\to f$ 电场变弱，$U_{df}$ 和 $2U_{de}$ 谁大？$a$ 和 $f$ 在同一等势面上，本题选哪个？', expectedKeywords: ['D'], successFeedback: '通关！$U_{ab} = U_{fb}$，电场力对电子做功相等，选 D！', diagnostics: { missed_condition: '非匀强电场不能直接乘 2。', wrong_model: '顺着 $a$ 所在的等势圈能追踪到 $f$ 点。', tool_conversion_stuck: '对照 D 项。', calculation_slip: '核对字母 D。' } },
      { id: 'cp-2', title: '验证矢量性', prompt: '$a, c$ 场强大小即使相等，能说电场强度相同吗？', expectedKeywords: ['不能'], successFeedback: '精准！电场强度是矢量，方向不同就不能说相同。', diagnostics: { missed_condition: '方向不同。', wrong_model: '矢量相同需大小和方向都相同。', tool_conversion_stuck: '答“不能”。', calculation_slip: '答案是不能。' } },
    ],
    closingSummary: ['第一，沿电场线方向电势降低。', '第二，电场线越疏场强越小，等距两点电势差越小。', '第三，电场力做功只看初末等势面，与路径无关。'],
    variantQuestion: '若将正电荷而非电子分别从 $a, f$ 移到 $b$，电场力做功仍相等吗？',
  },
}
