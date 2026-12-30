import type { GaokaoProblem } from '@/types/gaokao'

export const zhejiang2025_06_06: GaokaoProblem = {
  id: 'prob-2025-zhejiang-06-06',
  subject: 'physics',
  year: 2025,
  province: '浙江',
  paper: '浙江卷（6月）',
  questionNumber: 6,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '双橡皮绳桌面拉动物块：受力分析与动能定理求变力功',
  topic: 'energy-momentum',
  topicLabel: '功、能与动量',
  knowledgeIds: ['mechanics-7-3'],
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/浙江/2025年高考物理试卷（浙江）（6月）（教师版）.pdf',
  sourcePages: 'P3–P4',
  diagramId: 'prob-2025-zhejiang-06-06',
  stem:
    '如图所示，两根相同的橡皮绳，一端连接质量为 $m$ 的物块，另一端固定在水平桌面上的 $A$、$B$ 两点。物块处于 $AB$ 连线的中点 $C$ 时，橡皮绳为原长。现将物块沿 $AB$ 中垂线水平拉至桌面上的 $O$ 点静止释放。已知 $CO$ 距离为 $L$，物块与桌面间的动摩擦因数为 $\\mu$，橡皮绳始终处于弹性限度内，不计空气阻力，则释放后（　　）\n\n' +
    'A. 物块做简谐运动\n' +
    'B. 物块只受到重力、橡皮绳弹力和摩擦力的作用\n' +
    'C. 若 $\\angle AOB = 90^\\circ$ 时每根橡皮绳的弹力为 $F$，则物块所受合力大小为 $\\sqrt{2}F$\n' +
    'D. 若物块第一次到达 $C$ 点的速度为 $v_0$，此过程中橡皮绳对物块做的功 $W = \\frac{1}{2}mv_0^2 + \\mu mgL$',
  officialAnswer: 'D',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '经文档页面渲染逐页核阅本地 2025 6月浙江卷教师版 .pdf（P3–P4）+ 原扫描参考答案交叉核对确认。',
  deconstruction: {
    onion: {
      baseModels: [{ name: '动能定理求变力功', textbookModule: '必修二 · 动能和动能定理', coreIdea: '橡皮绳弹力是复杂变力，但由动能定理 $W - \\mu mgL = \\frac{1}{2}mv_0^2 - 0$ 一行算出 $W = \\frac{1}{2}mv_0^2 + \\mu mgL$！', knowledgeId: 'mechanics-7-3' }],
      stitchingPoints: ['用“忽略支持力（B错）”“忽略摩擦力（C错）”“有恒定摩擦阻力不满足简谐回复力（A错）”排除前三项，动能定理直出 D。'],
      disguises: ['B 项漏了桌面支持力，C 项漏减滑动摩擦力 $\\mu mg$。'],
    },
    conditionTable: [{ signal: '从 $O$ 静止释放至 $C$（位移 $L$）速度为 $v_0$', triggeredModel: '动能定理', hiddenTrap: '别漏掉桌面支持力与摩擦力', firstAction: '$W = \\frac{1}{2}mv_0^2 + \\mu mgL$，选 D' }],
    logicSteps: [{ id: 'step-1', title: '胜负手：排 A/B/C 并用动能定理一行得 D', scorePoint: '3 分', isDecisiveMove: true, motivation: '问变力（橡皮绳）做功，永远优先列动能定理！', derivation: 'A. 存在恒定滑动摩擦力且两绳合弹力非线性，不是简谐运动，A 错。\nB. 物块还受桌面竖直向上的支持力，B 错。\nC. 两绳弹力合力为 $\\sqrt{2}F$，但还需减去滑动摩擦力 $\\mu mg$，C 错。\nD. 从 $O$ 到 $C$ 由动能定理 $W - \\mu mgL = \\frac{1}{2}mv_0^2$ 得 $W = \\frac{1}{2}mv_0^2 + \\mu mgL$，D 正确。故选 D。' }],
    hintCards: [
      { level: 1, stage: '受力检查', prompt: 'B 项说只受重力、弹力和摩擦力，漏了哪个力？' },
      { level: 2, stage: '合力检查', prompt: 'C 项的 $\\sqrt{2}F$ 只是两根橡皮绳的合力，还少减了哪个力？' },
      { level: 3, stage: '动能定理', prompt: '写出从 $O$ 到 $C$ 的动能定理求解 $W$。' },
    ],
    microVariant: { title: '微变式：检查若桌面光滑（μ = 0）', statement: '若桌面光滑，物块越过 $C$ 点后向左运动时橡皮绳会对它做什么功？', oralRequirement: '口述功的正负。', referenceApproach: '负功！越过 $C$ 点后橡皮绳再次被拉长，弹力向右拉住向左运动的物块。' },
  },
  coachScript: {
    openingMessage: '橡皮绳是变力，求它做的功直接列动能定理！',
    checkpoints: [
      { id: 'cp-1', title: '排 B、C 选 D', prompt: '从 $O$ 到 $C$（位移 $L$）由动能定理算出橡皮绳做功 $W$，本题选哪项？', expectedKeywords: ['D'], successFeedback: '通关！$W = \\frac{1}{2}mv_0^2 + \\mu mgL$，选 D！', diagnostics: { missed_condition: 'B 漏支持力，C 漏摩擦力。', wrong_model: '$W - \\mu mgL = \\frac{1}{2}mv_0^2$。', tool_conversion_stuck: '对照 D 项。', calculation_slip: '核对字母 D。' } },
      { id: 'cp-2', title: '说明 B 项漏力', prompt: 'B 项漏写了哪个力？', expectedKeywords: ['支持力'], successFeedback: '精准！漏了桌面的支持力。', diagnostics: { missed_condition: '物块压在水平桌面上。', wrong_model: '答支持力。', tool_conversion_stuck: '支持力。', calculation_slip: '答案是支持力。' } },
    ],
    closingSummary: ['第一，求变力做功首选动能定理，无需关心过程细节。', '第二，受力分析别漏接触面支持力。', '第三，存在滑动摩擦阻尼时物体不做简谐运动。'],
    variantQuestion: '若物块第一次到达 $C$ 点后继续向左运动，它的速度最大值出现在 $C$ 点还是 $C$ 点右侧？',
  },
}
