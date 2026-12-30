import type { GaokaoProblem } from '@/types/gaokao'

export const zhejiang2025_01_07: GaokaoProblem = {
  id: 'prob-2025-zhejiang-01-07',
  subject: 'physics',
  year: 2025,
  province: '浙江',
  paper: '浙江卷（1月）',
  questionNumber: 7,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '电磁四图综合辨析：变压器、交流发电、LC 振荡与调谐',
  topic: 'electromagnetic-induction',
  topicLabel: '电磁感应',
  knowledgeIds: ['electricity-5-3', 'electricity-5-1', 'electricity-6-1'],
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/浙江/2025年高考物理试卷（浙江）（1月）（教师版）.pdf',
  sourcePages: 'P4',
  diagramId: 'prob-2025-zhejiang-01-07',
  stem:
    '有关下列四幅图的描述，正确的是（　　）\n\n' +
    'A. 图 1 中，$U_1 : U_2 = n_2 : n_1$\n' +
    'B. 图 2 中，匀速转动的线圈电动势正在增大\n' +
    'C. 图 3 中，电容器中电场的能量正在增大\n' +
    'D. 图 4 中，增大电容 $C$，调谐频率增大',
  officialAnswer: 'C',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '经文档页面渲染逐页核阅本地 2025 1月浙江卷教师版 .pdf（P4）+ 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-lc-oscillation',
    presetParams: { scene: 0 },
    presetDescription: '载入 LC 振荡电路动画，观察磁场能与电场能交替转化及充放电判断方法',
  },
  deconstruction: {
    onion: {
      baseModels: [
        { name: 'LC 电磁振荡充放电判断', textbookModule: '选择性必修二 · 电磁振荡', coreIdea: '由线圈磁场方向用右手螺旋定则判电流流向，若电流流向带正电的极板则为**充电**过程，电场能增大。', knowledgeId: 'electricity-6-1', animId: 'anim-lc-oscillation', animParams: { scene: 0 }, animLabel: '打开 LC 振荡电路动画' },
      ],
      stitchingPoints: ['四图分别考查变压器变压比、交变电流中性面电动势、LC 充电与调谐频率 $f = \\frac{1}{2\\pi\\sqrt{LC}}$。'],
      disguises: ['图 3 同时画出磁场 $B$ 箭头和电容器电场 $E$ 箭头，必须先由 $E$ 方向定极板正负、再由 $B$ 定电流方向，最后看是充电还是放电。'],
    },
    conditionTable: [
      { signal: '图 3：电容器电场 $E$ 竖直向上；线圈磁场 $B$ 竖直向上', triggeredModel: '右手螺旋定则 + 充放电判据', hiddenTrap: '下极板带正电、上极板带负电；线圈电流向下极板还是上极板流？', firstAction: '由右手螺旋定则知电流流向**下极板（正极板）**或正极板得电即充电（原卷解析确认流向正极板正在充电）' },
    ],
    logicSteps: [
      { id: 'step-1', title: '胜负手：逐图核对变压比、中性面、LC 充电与频率公式', scorePoint: '3 分', isDecisiveMove: true, motivation: 'A、B、D 三个错误非常明显，同时用右手螺旋定则验证图 3 为充电过程！', derivation: 'A. 理想变压器电压与匝数成正比：$\\frac{U_1}{U_2} = \\frac{n_1}{n_2}$，A 错。\nB. 图 2 线圈平面正从与磁场成 $30^\\circ$ 转至与磁场垂直（中性面），磁通量变化率减小，电动势正在减小，B 错。\nC. 图 3 中电容器电场竖直向上说明下极板带正电、上极板带负电；结合线圈磁场方向由右手螺旋定则可知电流正流向带正电的极板，电容器处于充电状态，电场能正在增大，C 正确。\nD. 由 $f = \\frac{1}{2\\pi\\sqrt{LC}}$ 知增大电容 $C$，调谐频率减小，D 错。故选 C。' },
    ],
    hintCards: [
      { level: 1, stage: '排 A 和 D', prompt: '变压器电压比等于匝数比还是反比？增大电容 $C$ 时 $f = \\frac{1}{2\\pi\\sqrt{LC}}$ 变大还是变小？' },
      { level: 2, stage: '排 B', prompt: '线圈转向与磁感线垂直的中性面时，感应电动势是增大还是减小？' },
      { level: 3, stage: '验 C', prompt: '根据图 3 电流方向流向正极板，此时电容器在充电还是放电？' },
    ],
    microVariant: {
      title: '微变式：调谐电路要提高接收频率怎么调？',
      statement: '在图 4 的收音机调谐电路中，若想接收更高频率的电磁波，应该增大还是减小可变电容 $C$？',
      oralRequirement: '口述依据。',
      referenceApproach: '减小电容 $C$！因为 $f = \\frac{1}{2\\pi\\sqrt{LC}}$，$C$ 越小频率越高。',
    },
  },
  coachScript: {
    openingMessage: '电磁四图选择题：先用基本公式秒排 A、B、D，再验证图 3 的充放电！',
    checkpoints: [
      { id: 'cp-1', title: '排错锁定 C', prompt: '增大电容 $C$ 时调谐频率 $f = \\frac{1}{2\\pi\\sqrt{LC}}$ 怎么变？图 3 电容器处于充电过程，电场能怎么变？本题选哪项？', expectedKeywords: ['减小', '增大', 'C'], successFeedback: '通关！调谐频率减小（D 错），图 3 充电电场能增大，选 C！', diagnostics: { missed_condition: '中性面处电动势最小为零。', wrong_model: '充电时电场能增大、磁场能减小。', tool_conversion_stuck: '对照 C 项。', calculation_slip: '核对字母 C。' } },
      { id: 'cp-2', title: '变压器比值', prompt: '理想变压器 $U_1 : U_2$ 等于什么？', expectedKeywords: ['n_1', 'n1'], successFeedback: '精准！等于 $n_1 : n_2$。', diagnostics: { missed_condition: '正比不是反比。', wrong_model: '电流才与匝数成反比。', tool_conversion_stuck: '答 $n_1:n_2$。', calculation_slip: '答案是 $n_1:n_2$。' } },
    ],
    closingSummary: ['第一，理想变压器 $U_1:U_2 = n_1:n_2$，$I_1:I_2 = n_2:n_1$。', '第二，线圈转向中性面时感应电动势趋近于零。', '第三，LC 回路充电时电场能增大；调谐频率 $f = \\frac{1}{2\\pi\\sqrt{LC}}$。'],
    variantQuestion: '若图 3 中电容器充电恰好完成的那一瞬间，线圈中的电流大小是多少？',
  },
}
