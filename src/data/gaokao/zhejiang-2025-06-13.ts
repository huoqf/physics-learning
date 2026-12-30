import type { GaokaoProblem } from '@/types/gaokao'

export const zhejiang2025_06_13: GaokaoProblem = {
  id: 'prob-2025-zhejiang-06-13',
  subject: 'physics',
  year: 2025,
  province: '浙江',
  paper: '浙江卷（6月）',
  questionNumber: 13,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '月球北极水平发射最短周期椭圆轨道：焦点几何与机械能',
  topic: 'circular-gravitation',
  topicLabel: '圆周与天体',
  knowledgeIds: ['mechanics-6-1', 'mechanics-6-3', 'mechanics-6-5'],
  masterModelId: 'model-gravitational-orbit',
  difficulty: 5,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/浙江/2025年高考物理试卷（浙江）（6月）（教师版）.pdf',
  sourcePages: 'P8–P10',
  diagramId: 'prob-2025-zhejiang-06-13',
  stem:
    '月球有类似于地球的南北两极和纬度。如图所示，月球半径为 $R$，表面重力加速度为 $g_{\\text{月}}$，不考虑月球自转。从月球北极正上方水平发射一物体，要求落在纬度 $\\varphi = 60^\\circ$ 的 $M$ 处，其运动轨迹为椭圆的一部分。假设月球质量集中在球心 $O$ 点，如果物体沿椭圆运动的周期最短，则（　　）\n\n' +
    'A. 发射点离月面的高度 $h = \\frac{\\sqrt{3}}{4}R$\n' +
    'B. 物体沿椭圆运动的周期为 $\\frac{3\\pi}{4}\\sqrt{\\frac{3R}{g_{\\text{月}}}}$\n' +
    'C. 此椭圆两焦点之间的距离为 $\\frac{\\sqrt{3}}{2}R$\n' +
    'D. 若水平发射的速度为 $v$，发射高度为 $h$，则物体落到 $M$ 处的速度 $\\sqrt{v^2 + 2g_{\\text{月}}h}$',
  officialAnswer: 'BC',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '经文档页面渲染逐页核阅本地 2025 6月浙江卷教师版 .pdf（P8–P10）+ 原扫描参考答案交叉核对确认。',
  targetAnimation: {
    animId: 'anim-kepler',
    presetParams: { a: 4, e: 0.58, mass: 1, mode: 0 },
    presetDescription: '载入开普勒定律动画（高偏心率椭圆），观察椭圆两焦点定义与半长轴决定周期规律',
  },
  deconstruction: {
    onion: {
      baseModels: [
        { name: '椭圆焦点极值几何（MO\' ⊥ OO\'）', textbookModule: '必修二 · 行星的运动', coreIdea: '月心 $O$ 是椭圆一个焦点，对称性决定另一焦点 $O\'$ 在极轴上！由 $2a = OM + O\'M = R + O\'M$ 可知，当 **$O\'M \\perp OO\'$** 时 $O\'M$ 最短、半长轴 $a$ 最小、周期最短！', knowledgeId: 'mechanics-6-1', animId: 'anim-kepler', animParams: { a: 4, e: 0.58, mass: 1, mode: 0 }, animLabel: '打开开普勒定律动画' },
        { name: '开普勒第三定律与黄金代换', textbookModule: '必修二 · 宇宙航行', coreIdea: '$a = \\frac{R + R\\cos 60^\\circ}{2} = \\frac{3}{4}R$，焦距 $2c = OO\' = R\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}R$；代入 $T = 2\\pi\\sqrt{\\frac{a^3}{g_{\\text{月}}R^2}}$ 得 B！', knowledgeId: 'mechanics-6-3' },
      ],
      stitchingPoints: ['一道极罕见的“椭圆光学反射/几何极值”天体压轴多选：周期最短 $\\iff$ 半长轴 $a$ 最小 $\\iff$ $O\'M$ 垂线段最短！'],
      disguises: ['D 项用近地面匀强重力场公式 $\\sqrt{v^2 + 2g_{\\text{月}}h}$ 偷换平方反比引力势能（实际应为 $\\sqrt{v^2 + \\frac{2g_{\\text{月}}hR}{R+h}}$）！'],
    },
    conditionTable: [
      { signal: '北极正上方水平发射（即椭圆长轴端点），落于纬度 $\\varphi = 60^\\circ$', triggeredModel: '椭圆焦点对称极值', hiddenTrap: '$\\angle MOM_{\\text{北}} = 90^\\circ - 60^\\circ = 30^\\circ$（看图 $\\varphi$ 是与赤道夹角，故 $\\angle MOO\' = 30^\\circ$）', firstAction: '由 $O\'M \\perp OO\'$ 得 $OO\' = R\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}R$，$O\'M = R\\sin 30^\\circ = \\frac{R}{2}$' },
    ],
    logicSteps: [
      { id: 'step-1', title: '胜负手：由垂线段最短锁定第二焦点 O\'，一次解出 a、2c、h、T', scorePoint: '4 分', isDecisiveMove: true, motivation: '北极正上方水平发射说明发射点是椭圆顶点，另一焦点 $O\'$ 必在南北极轴上！要让 $2a = R + O\'M$ 最短，只需过 $M$ 作极轴的垂线，垂足就是 $O\'$！', derivation: '月心 $O$ 为椭圆一焦点，另一焦点 $O\'$ 在极轴上。因纬度 $\\varphi = 60^\\circ$，故 $\\angle MOO\' = 90^\\circ - 60^\\circ = 30^\\circ$。\n周期最短等价于半长轴 $a$ 最小。由椭圆定义 $2a = OM + O\'M = R + O\'M$，当 **$O\'M \\perp OO\'$** 时 $O\'M$ 取最小值：\n$$O\'M = R\\sin 30^\\circ = \\frac{1}{2}R, \\quad 2c = OO\' = R\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}R$$\n故 **C 正确**。\n从而半长轴 $a = \\frac{R + R/2}{2} = \\frac{3}{4}R$，半焦距 $c = \\frac{\\sqrt{3}}{4}R$。\n发射点离月面高度 $h = (a + c) - R = \\frac{3 + \\sqrt{3}}{4}R - R = \\frac{\\sqrt{3} - 1}{4}R$，**A 错**。\n由开普勒第三定律及黄金代换 $GM = g_{\\text{月}}R^2$ 得：\n$$T = 2\\pi\\sqrt{\\frac{a^3}{g_{\\text{月}}R^2}} = 2\\pi\\sqrt{\\frac{27R^3}{64g_{\\text{月}}R^2}} = \\frac{3\\pi}{4}\\sqrt{\\frac{3R}{g_{\\text{月}}}}$$\n故 **B 正确**。\nD. 大尺度下落重力加速度不恒定，由引力势能守恒得 $v_M = \\sqrt{v^2 + \\frac{2g_{\\text{月}}hR}{R+h}} < \\sqrt{v^2 + 2g_{\\text{月}}h}$，**D 错**。选 BC。' },
    ],
    hintCards: [
      { level: 1, stage: '找第二焦点', prompt: '月心 $O$ 是一个焦点，北极正上方水平发射说明发射点是长轴端点，另一个焦点 $O\'$ 在哪条直线上？' },
      { level: 2, stage: '垂线段最短', prompt: '$2a = R + O\'M$，什么情况下点 $M$ 到极轴上点 $O\'$ 的距离最短？' },
      { level: 3, stage: '算 a 与 2c', prompt: '已知 $\\angle MOO\' = 30^\\circ$，算出 $2c = R\\cos 30^\\circ$ 和 $a = \\frac{R + R\\sin 30^\\circ}{2}$，再代开普勒第三定律！' },
    ],
    microVariant: { title: '微变式：检查 h > 0 的几何必然性', statement: '算出 $h = \\frac{\\sqrt{3} - 1}{4}R \\approx 0.183R$，如果改为在纬度 $0^\\circ$（赤道）要求周期最短，发射点高度是多少？', oralRequirement: '口述推理。', referenceApproach: '赤道处 $\\angle MOO\' = 90^\\circ$，垂足 $O\'$ 与 $O$ 重合（$c = 0$），$O\'M = R$，故 $a = R$、$h = 0$（恰好为近月圆轨道）！' },
  },
  coachScript: {
    openingMessage: '2025 浙江 6 月选考最惊艳的几何天体压轴选择！抓住“$O\'M \\perp OO\'$ 垂线段最短”直接秒通！',
    checkpoints: [
      { id: 'cp-1', title: '算两焦点距离 2c 与半长轴 a', prompt: '当 $O\'M \\perp OO\'$ 且 $\\angle MOO\' = 30^\\circ$ 时，两焦点距 $2c = OO\'$ 和半长轴 $a$ 各是多少个 $R$？', expectedKeywords: ['√3/2', '3/4'], successFeedback: '精准！$2c = \\frac{\\sqrt{3}}{2}R$（C 对），$a = \\frac{3}{4}R$。', diagnostics: { missed_condition: '北极与纬度 $60^\\circ$ 的夹角是 $30^\\circ$。', wrong_model: '$2a = R + R\\sin 30^\\circ = 1.5R$。', tool_conversion_stuck: '$OO\' = R\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}R$。', calculation_slip: '核对 3/4 和 √3/2。' } },
      { id: 'cp-2', title: '核验 B、D 并选答案', prompt: '大尺度引力变化不能用 $\\sqrt{v^2 + 2g_{\\text{月}}h}$（D 错），代入 $a = \\frac{3}{4}R$ 得 B 对。本题选哪两项？', expectedKeywords: ['BC'], successFeedback: '满分通关！选 BC！', diagnostics: { missed_condition: 'A 项算出来是 $\\frac{\\sqrt{3}-1}{4}R$。', wrong_model: 'D 项漏了分母 $(R+h)/R$。', tool_conversion_stuck: '对照 B、C。', calculation_slip: '核对字母 BC。' } },
    ],
    closingSummary: ['第一，水平发射点是椭圆顶点，另一焦点必在过月心且垂直发射速度的直线上。', '第二，最短周期等价于半长轴最小，利用“垂线段最短”一秒确定第二焦点位置。', '第三，大尺度天体下落不可用匀强重力势能 $mgh$，必须用引力势能表达式。'],
    variantQuestion: '在 C 项确定 $a = \\frac{3}{4}R$ 后，发射高度 $h$ 等于 $a + c - R$ 还是 $a - c - R$？',
  },
}
