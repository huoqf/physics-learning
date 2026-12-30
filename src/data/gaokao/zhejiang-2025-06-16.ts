import type { GaokaoProblem } from '@/types/gaokao'

export const zhejiang2025_06_16: GaokaoProblem = {
  id: 'prob-2025-zhejiang-06-16',
  subject: 'physics',
  year: 2025,
  province: '浙江',
  paper: '浙江卷（6月）',
  questionNumber: 16,
  totalScore: 11,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '斜面+传送带滑痕+可动半圆弧轨道最高点压力',
  topic: 'energy-momentum',
  topicLabel: '功、能与动量',
  knowledgeIds: ['mechanics-4-7', 'mechanics-8-6-1', 'mechanics-5-6'],
  masterModelId: 'model-conveyor-belt',
  difficulty: 4,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/浙江/2025年高考物理试卷（浙江）（6月）（教师版）.pdf',
  sourcePages: 'P13–P14',
  diagramId: 'prob-2025-zhejiang-06-16',
  stem:
    '某兴趣小组设计了一传送装置，其竖直截面如图所示。$AB$ 是倾角为 $30^\\circ$ 的斜轨道，$BC$ 是以恒定速率 $v_0$ 顺时针转动的水平传送带，紧靠 $C$ 端有半径为 $R$、质量为 $M$ 置于光滑水平面上的可动半圆弧轨道，水平面和传送带 $BC$ 处于同一高度，各连接处平滑过渡。现有一质量为 $m$ 的物块，从轨道 $AB$ 上与 $B$ 相距 $L$ 的 $P$ 点由静止下滑，经传送带末端 $C$ 点滑入圆弧轨道。物块与传送带间的动摩擦因数为 $\\mu$，其余接触面均光滑。已知 $R = 0.36\\text{ m}$，$L = 1.6\\text{ m}$，$v_0 = 5\\text{ m/s}$，$m = 0.2\\text{ kg}$，$M = 1.8\\text{ kg}$，$\\mu = 0.25$。不计空气阻力，物块可视为质点，传送带足够长。求物块\n' +
    '（1）滑到 $B$ 点处的速度大小；\n' +
    '（2）从 $B$ 点运动到 $C$ 点过程中摩擦力对其做的功；\n' +
    '（3）在传送带上滑动过程中产生的滑痕长度；\n' +
    '（4）即将离开圆弧轨道最高点的瞬间，受到轨道的压力大小。',
  officialAnswer: '（1）$4\\text{ m/s}$；（2）$0.9\\text{ J}$；（3）$0.2\\text{ m}$；（4）$3\\text{ N}$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '经文档页面渲染逐页核阅本地 2025 6月浙江卷教师版 .pdf（P13–P14）+ 原扫描参考答案交叉核对确认。',
  targetAnimation: {
    animId: 'anim-conveyor',
    presetParams: { conveyorMode: 0, vBelt: 5, v0: 4, mu: 0.25, L: 3 },
    presetDescription: '载入水平传送带动画，直观观察初速 4 m/s 物块加速至与传送带共速 5 m/s 的滑痕过程',
  },
  deconstruction: {
    onion: {
      baseModels: [
        { name: '水平传送带共速加速与划痕', textbookModule: '必修一 · 传送带模型', coreIdea: '物块滑上传送带初速 $4\\text{ m/s} < v_0 = 5\\text{ m/s}$，以 $a = \\mu g = 2.5\\text{ m/s}^2$ 匀加速 $0.4\\text{ s}$ 共速；划痕长度 $\\Delta x = \\frac{v_0 - v}{2}t = 0.2\\text{ m}$。', knowledgeId: 'mechanics-4-7', animId: 'anim-conveyor', animParams: { conveyorMode: 0, vBelt: 5, v0: 4, mu: 0.25, L: 3 }, animLabel: '打开传送带动画' },
        { name: '可动半圆槽最高点（相对速度算向心力！）', textbookModule: '选择性必修一 · 弧形槽与滑块', coreIdea: '物块滑至最高点时水平动量守恒且机械能守恒，算出 $v_1 = -2.2\\text{ m/s}, v_2 = 0.8\\text{ m/s}$。**极易错点**：向心力必须用物块相对于圆弧槽的**相对速度** $v_{\\text{相对}} = v_2 - v_1 = 3.0\\text{ m/s}$！', knowledgeId: 'mechanics-8-6-1' },
      ],
      stitchingPoints: ['四问层层递进，最核心的杀招在最后一问：可动半圆轨道最高点的向心加速度公式必须代入相对速度 $|v_1 - v_2| = 3\\text{ m/s}$！'],
      disguises: ['二次方程解出两组根（$v_1 = 3.2\\text{ m/s}, v_2 = 0.2\\text{ m/s}$ 与 $v_1 = -2.2\\text{ m/s}, v_2 = 0.8\\text{ m/s}$），前者表示尚未穿过最高点（还在上行加速槽），只有后者符合“即将离开最高点（物块向左、槽向右）”！'],
    },
    conditionTable: [
      { signal: '$L = 1.6\\text{ m}, \\theta = 30^\\circ, v_0 = 5\\text{ m/s}, \\mu = 0.25$', triggeredModel: '动能定理 + 传送带', hiddenTrap: '传送带足够长，必加速到 $5\\text{ m/s}$ 共速', firstAction: '$v_B = 4\\text{ m/s}$，$W_f = 0.9\\text{ J}$，$\\Delta x = 0.2\\text{ m}$' },
      { signal: '半径 $R = 0.36\\text{ m}$ 可动半圆槽，最高点压力', triggeredModel: '动量守恒 + 机械能守恒 + 相对向心力', hiddenTrap: '必须用**相对速度** $v_{\\text{相对}} = 3\\text{ m/s}$ 算 $F + mg = m\\frac{v_{\\text{相对}}^2}{R}$！', firstAction: '解 $v_1 = -2.2, v_2 = 0.8 \\implies F = 3\\text{ N}$' },
    ],
    logicSteps: [
      { id: 'step-1', title: '（1）（2）（3）斜面下滑与传送带加速三连算', scorePoint: '6 分', derivation: '（1）由 $mgL\\sin 30^\\circ = \\frac{1}{2}mv_B^2$ 得 $v_B = \\sqrt{2\\times 10\\times 1.6\\times 0.5} = \\mathbf{4\\text{ m/s}}$。\n（2）传送带足够长，物块加速至共速 $v_0 = 5\\text{ m/s}$，由动能定理：\n$$W_f = \\frac{1}{2}mv_0^2 - \\frac{1}{2}mv_B^2 = 0.1\\times(25 - 16) = \\mathbf{0.9\\text{ J}}$$\n（3）物块加速度 $a = \\mu g = 2.5\\text{ m/s}^2$，共速时间 $t = \\frac{5 - 4}{2.5} = 0.4\\text{ s}$，滑痕长度为相对位移：\n$$\\Delta x = v_0 t - \\frac{v_0 + v_B}{2}t = \\frac{5 - 4}{2}\\times 0.4 = \\mathbf{0.2\\text{ m}}$$' },
      { id: 'step-2', title: '（4）胜负手：可动半圆轨道最高点必须用相对速度算压力！', scorePoint: '5 分', isDecisiveMove: true, motivation: '半圆轨道自己也在以 $v_2 = 0.8\\text{ m/s}$ 向右跑！物块贴着它内壁做圆周运动，圆心跟着槽一起动，所以向心力公式里必须用相对速度 $v_{\\text{相对}} = v_2 - v_1 = 3.0\\text{ m/s}$！', derivation: '物块从 $C$ 点滑入至最高点，水平动量守恒、机械能守恒（设向右为正）：\n$$mv_0 = mv_1 + Mv_2 \\implies 1 = 0.2v_1 + 1.8v_2$$\n$$\\frac{1}{2}mv_0^2 = \\frac{1}{2}mv_1^2 + \\frac{1}{2}Mv_2^2 + 2mgR \\implies 2.5 = 0.1v_1^2 + 0.9v_2^2 + 1.44$$\n联立解得 $v_1 = -2.2\\text{ m/s}$（向左）、$v_2 = 0.8\\text{ m/s}$（向右）（另一组 $v_1 = 3.2, v_2 = 0.2$ 不符合物块沿右半圆槽逆时针到达最高点向左滑出的实际，舍去）。\n在最高点，物块相对轨道的速度大小为 $|v_2 - v_1| = 3.0\\text{ m/s}$，由牛顿第二定律：\n$$F + mg = m\\frac{(v_2 - v_1)^2}{R} = 0.2\\times\\frac{3^2}{0.36} = 5\\,\\text{N} \\implies F = 5 - 2 = \\mathbf{3\\text{ N}}$$' },
    ],
    hintCards: [
      { level: 1, stage: '传送带', prompt: '物块到 $B$ 点速度是 $4\\text{ m/s}$，低于传送带 $5\\text{ m/s}$。用动能定理求 $W_f$，用相对位移求滑痕 $\\Delta x$。' },
      { level: 2, stage: '双守恒', prompt: '物块进入可动半圆轨道时，水平动量守恒和机械能守恒联立出哪两个速度？' },
      { level: 3, stage: '相对速度防坑', prompt: '轨道本身在以 $v_2 = 0.8\\text{ m/s}$ 向右运动！在最高点求压力 $F$ 时，向心加速度必须用相对速度还是绝对速度？' },
    ],
    microVariant: { title: '微变式：检查若不慎误用绝对速度 v₁ = -2.2 m/s', statement: '如果在最高点误把绝对速度 $2.2\\text{ m/s}$ 代入 $F + mg = mv^2/R$，算出的压力是多少？', oralRequirement: '口述对比。', referenceApproach: '$0.2 \\times 4.84 / 0.36 - 2 = 0.69\\text{ N}$，与真实值 $3\\text{ N}$ 相差巨大！' },
  },
  coachScript: {
    openingMessage: '2025 浙江 6 月第 16 题是经典的“斜轨+传送带+可动半圆槽”综合大题！重点防住第（4）问的相对速度陷阱。',
    checkpoints: [
      { id: 'cp-1', title: '前两段三连算', prompt: '分别算出 $v_B$、摩擦力做功 $W_f$ 和传送带滑痕长度 $\\Delta x$。', expectedKeywords: ['4', '0.9', '0.2'], successFeedback: '精准！$v_B = 4\\text{ m/s}$，$W_f = 0.9\\text{ J}$，$\\Delta x = 0.2\\text{ m}$。', diagnostics: { missed_condition: '共速时间为 0.4 s。', wrong_model: '$\\Delta x = \\frac{5-4}{2}\\times 0.4 = 0.2\\text{ m}$。', tool_conversion_stuck: '$W_f = 0.1(25-16) = 0.9\\text{ J}$。', calculation_slip: '核对 4、0.9、0.2。' } },
      { id: 'cp-2', title: '最高点相对速度求压力', prompt: '最高点物块速度 $v_1 = -2.2\\text{ m/s}$，轨道速度 $v_2 = 0.8\\text{ m/s}$，相对速度为 $3.0\\text{ m/s}$。求轨道压力 $F$！', expectedKeywords: ['3'], successFeedback: '满分通关！$F = 0.2\\times\\frac{9}{0.36} - 2 = 3\\text{ N}$！', diagnostics: { missed_condition: '相对速度是 $0.8 - (-2.2) = 3.0\\text{ m/s}$。', wrong_model: '重力 $mg = 2\\text{ N}$ 向下，与压力同向。', tool_conversion_stuck: '$5 - 2 = 3\\text{ N}$。', calculation_slip: '答案是 3 N。' } },
    ],
    closingSummary: ['第一，水平传送带划痕长度等于相对位移 $\\Delta x = \\frac{|v_0 - v_B|}{2}t_{\\text{共}}$。', '第二，可动轨道内的圆周运动向心力公式，永远必须代入**相对轨道的速度**！', '第三，最高点方程解出两组根时，必须结合运动方向物理意义舍去不合理解。'],
    variantQuestion: '如果半圆轨道被固定在水平地面上（$M \\to \\infty$），物块以 $5\\text{ m/s}$ 滑入后到达最高点的压力会比 $3\\text{ N}$ 更大还是更小？',
  },
}
