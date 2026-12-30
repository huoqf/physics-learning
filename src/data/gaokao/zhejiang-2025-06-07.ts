import type { GaokaoProblem } from '@/types/gaokao'

export const zhejiang2025_06_07: GaokaoProblem = {
  id: 'prob-2025-zhejiang-06-07',
  subject: 'physics',
  year: 2025,
  province: '浙江',
  paper: '浙江卷（6月）',
  questionNumber: 7,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '风光互补环保路灯：风能功率三次方、减排与储能续航',
  topic: 'energy-momentum',
  topicLabel: '功、能与动量',
  knowledgeIds: ['mechanics-7-2'],
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/浙江/2025年高考物理试卷（浙江）（6月）（教师版）.pdf',
  sourcePages: 'P4–P5',
  diagramId: 'prob-2025-zhejiang-06-07',
  stem:
    '如图所示，风光互补环保路灯的主要构件有：风力发电机，单晶硅太阳能板，额定电压 $48\\text{ V}$、容量 $200\\text{ A}\\cdot\\text{h}$ 的储能电池，功率 $60\\text{ W}$ 的 LED 灯。已知该路灯平均每天照明 $10\\text{ h}$；$1\\text{ kg}$ 标准煤完全燃烧可发电 $2.8$ 度，排放二氧化碳 $2.6\\text{ kg}$。则（　　）\n\n' +
    'A. 风力发电机的输出功率与风速的平方成正比\n' +
    'B. 太阳能板上接收到的辐射能全部转换成电能\n' +
    'C. 该路灯正常运行 $6$ 年，可减少二氧化碳排放量约 $1.2 \\times 10^6\\text{ kg}$\n' +
    'D. 储能电池充满电后，即使连续一周无风且阴雨，路灯也能正常工作',
  officialAnswer: 'D',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '经文档页面渲染逐页核阅本地 2025 6月浙江卷教师版 .pdf（P4–P5）+ 原扫描参考答案交叉核对确认。',
  targetAnimation: {
    animId: 'anim-energy-flow',
    presetParams: { scene: 0, pv: 60, load: 60, cap: 9.6, head: 10, vol: 10, fuelEff: 0.3, evEff: 0.8 },
    presetDescription: '载入能源与光伏储能动画，体会储能电池容量与连续供电天数的估算关系',
  },
  deconstruction: {
    onion: {
      baseModels: [{ name: '风能柱模型与电池储能计算', textbookModule: '必修二 · 功率与能源', coreIdea: '风能功率 $P = \\frac{1}{2}\\rho S v^3$ 与风速**三次方**成正比；电池储存电能 $E = UQ = 48\\text{ V}\\times 200\\text{ A}\\cdot\\text{h} = 9.6\\text{ kW}\\cdot\\text{h}$，大于一周耗电量 $4.2\\text{ kW}\\cdot\\text{h}$！', knowledgeId: 'mechanics-7-2', animId: 'anim-energy-flow', animParams: { scene: 0, pv: 60, load: 60, cap: 9.6, head: 10, vol: 10, fuelEff: 0.3, evEff: 0.8 }, animLabel: '打开光伏储能动画' }],
      stitchingPoints: ['估算 `48 V × 200 A·h = 9.6 kW·h` 与 `60 W × 7 × 10 h = 4.2 kW·h` 对比续航。'],
      disguises: ['C 项 $6$ 年总耗电仅 `1314 度`，对应二氧化碳约 `1220 kg`，与 $1.2\\times 10^6\\text{ kg}$ 相差整整 1000 倍！'],
    },
    conditionTable: [{ signal: '$48\\text{ V}, 200\\text{ A}\\cdot\\text{h}$；LED 灯 $60\\text{ W}$ 每天 $10\\text{ h}$', triggeredModel: '电能计算 $W = UQ$ 与 $W = Pt$', hiddenTrap: 'C 项单位差 1000 倍（kg vs g）', firstAction: '算 $9.6 > 4.2$，选 D' }],
    logicSteps: [{ id: 'step-1', title: '胜负手：算准储能 9.6 kW·h > 一周耗电 4.2 kW·h', scorePoint: '3 分', isDecisiveMove: true, motivation: '风能功率正比于 $v^3$，太阳能不可能 100% 转化，C 项差 1000 倍，算完 D 项一秒通关！', derivation: 'A. 空气柱动能功率 $P = \\frac{1}{2}\\rho\\pi r^2 v^3$，与风速三次方成正比，A 错。\nB. 太阳能板存在能量损耗，不可能全部转化为电能，B 错。\nC. 6 年耗电 $W = 0.06\\times 6\\times 365\\times 10 = 1314\\text{ kW}\\cdot\\text{h}$，减排 $\\text{CO}_2 \\approx \\frac{1314}{2.8}\\times 2.6 \\approx 1220\\text{ kg}$，C 错。\nD. 电池电能 $E = 48\\times 200\\text{ W}\\cdot\\text{h} = 9.6\\text{ kW}\\cdot\\text{h}$，连续一周耗电 $0.06\\times 7\\times 10 = 4.2\\text{ kW}\\cdot\\text{h} < 9.6\\text{ kW}\\cdot\\text{h}$，故可正常工作，D 正确。故选 D。' }],
    hintCards: [
      { level: 1, stage: '风能公式', prompt: '风力发电功率是与风速的平方还是三次方成正比？' },
      { level: 2, stage: '算储能', prompt: '把 $48\\text{ V}$ 乘以 $200\\text{ A}\\cdot\\text{h}$，电池充满电有多少度电（$\\text{kW}\\cdot\\text{h}$）？' },
      { level: 3, stage: '算周耗电', prompt: '$60\\text{ W}$ 的灯连续 7 天、每天 10 小时消耗多少度电？够用吗？' },
    ],
    microVariant: { title: '微变式：估算充满电最多支持几天无风阴雨？', statement: '忽略电池放电损耗，充满电后最多能支持连续几天正常工作？', oralRequirement: '口述结果。', referenceApproach: '每天耗电 $0.6\\text{ kW}\\cdot\\text{h}$，$9.6 / 0.6 = 16$ 天！' },
  },
  coachScript: {
    openingMessage: '实用能源估算题！重点算清储能 $E = UQ$ 和一周耗电 $W = Pt$。',
    checkpoints: [
      { id: 'cp-1', title: '算电池储能与周耗电', prompt: '储能电池充满电有多少 $\\text{kW}\\cdot\\text{h}$？连续一周每天 $10\\text{ h}$ 耗电多少 $\\text{kW}\\cdot\\text{h}$？', expectedKeywords: ['9.6', '4.2'], successFeedback: '精准！$9.6 > 4.2$，完全够用，选 D！', diagnostics: { missed_condition: '$1\\text{ kW}\\cdot\\text{h} = 1000\\text{ W}\\cdot\\text{h}$。', wrong_model: '$48 \\times 200 = 9600\\text{ W}\\cdot\\text{h} = 9.6\\text{ kW}\\cdot\\text{h}$。', tool_conversion_stuck: '$0.06 \\times 70 = 4.2$。', calculation_slip: '核对 9.6 和 4.2。' } },
      { id: 'cp-2', title: '确认选项', prompt: '风力发电功率与风速几次方成正比？本题选哪个字母？', expectedKeywords: ['三', '3', 'D'], successFeedback: '通关！三次方，选 D！', diagnostics: { missed_condition: '流体柱动能 $\\propto v\\cdot v^2 = v^3$。', wrong_model: '选 D。', tool_conversion_stuck: '对照 D。', calculation_slip: '核对字母 D。' } },
    ],
    closingSummary: ['第一，风力发电空气柱模型功率 $P = \\frac{1}{2}\\rho S v^3$，与风速三次方成正比。', '第二，电池储存总电能 $E = UQ$（单位 $\\text{W}\\cdot\\text{h}$），除以 $1000$ 即为“度”。', '第三，估算减排题先看数量级（$1220\\text{ kg}$ vs $1.2\\times 10^6\\text{ kg}$），瞬间排错。'],
    variantQuestion: '若风速从 $4\\text{ m/s}$ 增至 $8\\text{ m/s}$，理论风能输入功率会增大为原来的几倍？',
  },
}
