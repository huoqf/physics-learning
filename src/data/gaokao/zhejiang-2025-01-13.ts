import type { GaokaoProblem } from '@/types/gaokao'

export const zhejiang2025_01_13: GaokaoProblem = {
  id: 'prob-2025-zhejiang-01-13',
  subject: 'physics',
  year: 2025,
  province: '浙江',
  paper: '浙江卷（1月）',
  questionNumber: 13,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '圆形变化磁场感生电场：有效值、直导线与圆弧电动势',
  topic: 'electromagnetic-induction',
  topicLabel: '电磁感应',
  knowledgeIds: ['electricity-4-3', 'electricity-5-2'],
  difficulty: 5,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/浙江/2025年高考物理试卷（浙江）（1月）（教师版）.pdf',
  sourcePages: 'P8–P9',
  diagramId: 'prob-2025-zhejiang-01-13',
  stem:
    '如图 1 所示，在平面内存在一以 $O$ 为圆心、半径为 $r$ 的圆形区域，其中存在一方向垂直平面的匀强磁场，磁感应强度 $B$ 随时间变化如图 2 所示，周期为 $3t_0$。变化的磁场在空间产生感生电场，电场线为一系列以 $O$ 为圆心的同心圆，在同一电场线上，电场强度大小相同。在同一平面内，有以 $O$ 为圆心的半径为 $2r$ 的导电圆环Ⅰ，与磁场边界相切的半径为 $0.5r$ 的导电圆环Ⅱ，电阻均为 $R$，圆心 $O$ 对圆环Ⅱ上 $P$、$Q$ 两点的张角 $\\varphi = 30^\\circ$；另有一可视为无限长的直导线 $CD$。导电圆环间绝缘，且不计相互影响，则（　　）\n\n' +
    'A. 圆环Ⅰ中电流的有效值为 $\\frac{\\sqrt{3}\\pi r^2 B_0}{Rt_0}$\n' +
    'B. $t = 1.5t_0$ 时刻直导线 $CD$ 电动势为 $\\pi r^2 \\frac{B_0}{t_0}$\n' +
    'C. $t = 0.5t_0$ 时刻圆环Ⅱ中电流为 $\\frac{\\pi r^2 B_0}{12Rt_0}$\n' +
    'D. $t = 0.5t_0$ 时刻圆环Ⅱ上 $PQ$ 间电动势为 $\\frac{1}{12}\\pi r^2 \\frac{B_0}{t_0}$',
  officialAnswer: 'BD',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '经文档页面渲染逐页核阅本地 2025 1月浙江卷教师版 .pdf（P8–P9）+ 独立物理验算确认。',
  deconstruction: {
    onion: {
      baseModels: [
        { name: '感生电场电动势对称分配', textbookModule: '选择性必修二 · 法拉第电磁感应定律', coreIdea: '圆形磁场变化在外部激发同心感生电场，闭合环绕一圈总电动势恒为 $E = \\pi r^2 \\left|\\frac{\\Delta B}{\\Delta t}\\right|$；对称直线 $CD$ 或张角 $\\varphi$ 的圆弧按**角度比例 $\\frac{\\theta}{2\\pi}$** 分配电动势！', knowledgeId: 'electricity-4-3' },
        { name: '非正弦电流有效值', textbookModule: '选择性必修二 · 交变电流', coreIdea: '圆环Ⅰ在 $0\\sim t_0$、$2t_0\\sim 3t_0$ 电流为 $I_1$，在 $t_0\\sim 2t_0$ 电流为 $2I_1$，由 $I^2(3t_0) = I_1^2(2t_0) + (2I_1)^2 t_0$ 得 $I = \\sqrt{2}I_1$！', knowledgeId: 'electricity-5-2' },
      ],
      stitchingPoints: ['无限长直导线 $CD$ 从无穷远穿过到另一端无穷远，相对于圆心 $O$ 的张角正好是 $\\pi$（$180^\\circ$），所以电动势是总电动势的一半！'],
      disguises: ['圆环Ⅱ在磁场**外部**，穿过它的磁通量恒为 $0$，因此环中总感应电流为 $0$（C 错），但环上**某一段 $PQ$** 沿感生电场线方向依然存在非静电力电动势 $\\frac{30^\\circ}{360^\\circ}E = \\frac{1}{12}E$（D 对）！'],
    },
    conditionTable: [
      { signal: '$0\\sim t_0, 2t_0\\sim 3t_0$ 斜率 $B_0/t_0$；$t_0\\sim 2t_0$ 斜率 $2B_0/t_0$', triggeredModel: '分段有效值', hiddenTrap: '有效值是 $\\sqrt{(1+1+4)/3} = \\sqrt{2}$ 倍而非 $\\sqrt{3}$ 倍', firstAction: '排除 A' },
      { signal: '无限长直导线 $CD$（张角 $180^\\circ$）与圆弧 $PQ$（张角 $30^\\circ$）', triggeredModel: '闭合环路与张角比例分配', hiddenTrap: '圆环Ⅱ在磁场外无总电流，但局部导线仍有感生电动势', firstAction: '判 B 对、C 错、D 对' },
    ],
    logicSteps: [
      { id: 'step-1', title: '算有效值排除 A，并判别圆环Ⅱ总电流（C 错）', scorePoint: '2 分', derivation: 'A. 由 $E = \\pi r^2 \\left|\\frac{\\Delta B}{\\Delta t}\\right|$，设 $I_1 = \\frac{\\pi r^2 B_0}{Rt_0}$，则三段时间内电流大小分别为 $I_1, 2I_1, I_1$。由有效值定义：\n$$I^2 R(3t_0) = I_1^2 R(2t_0) + (2I_1)^2 R t_0 \\implies I = \\sqrt{2}I_1 = \\frac{\\sqrt{2}\\pi r^2 B_0}{Rt_0}$$\n故 A 错。\nC. 圆环Ⅱ位于磁场外部，磁通量恒为零，总电动势与感应电流恒为零，C 错。' },
      { id: 'step-2', title: '胜负手：对称张角法秒求 CD 与 PQ 间感生电动势（B、D 对）', scorePoint: '2 分', isDecisiveMove: true, motivation: '涡旋感生电场围绕 $O$ 点呈圆对称分布，任何一条“相对 $O$ 点张角为 $\\theta$ 的导线”上的感生电动势就是 $\\frac{\\theta}{360^\\circ} E_{\\text{总}}$（与它距离 $O$ 多远无关）！', derivation: 'B. $t = 1.5t_0$ 时 $\\left|\\frac{\\Delta B}{\\Delta t}\\right| = \\frac{2B_0}{t_0}$，总环路电动势 $E_{\\text{总}} = \\frac{2\\pi r^2 B_0}{t_0}$。在右侧补一条对称的无限长直导线 $C\'D\'$ 组成闭合大环，由对称性知每条直导线占一半电动势（张角 $180^\\circ$）：\n$$E_{CD} = \\frac{1}{2}E_{\\text{总}} = \\frac{\\pi r^2 B_0}{t_0}$$\n故 B 正确。\nD. $t = 0.5t_0$ 时环绕 $O$ 的总电动势 $E = \\frac{\\pi r^2 B_0}{t_0}$。因为同心圆感生电场线方向垂直径向，径向不产生电动势，故张角 $\\varphi = 30^\\circ$ 的任意曲线 $PQ$（含圆环Ⅱ上 $PQ$ 段）上的感生电动势为：\n$$E_{PQ} = \\frac{30^\\circ}{360^\\circ}E = \\frac{1}{12}\\pi r^2 \\frac{B_0}{t_0}$$\n故 D 正确。选 BD。' },
    ],
    hintCards: [
      { level: 1, stage: '算有效值', prompt: '一个周期 $3t_0$ 内，电流大小两段为 $I_1$、一段为 $2I_1$，平方平均再开方是 $\\sqrt{2}I_1$ 还是 $\\sqrt{3}I_1$？' },
      { level: 2, stage: '张角比例', prompt: '无限长直导线 $CD$ 对圆心 $O$ 的张角是多少度？占总电动势的几分之几？' },
      { level: 3, stage: '圆环Ⅱ局部', prompt: '圆环Ⅱ虽无总电流，但 $PQ$ 对圆心张角 $30^\\circ$，它上面的感生电动势是多少？' },
    ],
    microVariant: {
      title: '微变式：检查一根沿径向放置的直导线',
      statement: '若在圆形磁场外部沿**径向**（延长线过圆心 $O$）放一根金属棒，它两端会产生感生电动势吗？',
      oralRequirement: '口述原因。',
      referenceApproach: '不会！因为感生电场线是以 $O$ 为圆心的同心圆，始终垂直于径向金属棒，因此沿棒方向的非静电力做功为零。',
    },
  },
  coachScript: {
    openingMessage: '2025 浙江首考最惊艳的选择题！掌握“张角 $\\varphi/360^\\circ$ 分配感生电动势”，这题直接降维打击！',
    checkpoints: [
      { id: 'cp-1', title: '核验 A、C', prompt: '圆环Ⅰ电流有效值系数是 $\\sqrt{2}$ 还是 $\\sqrt{3}$？圆环Ⅱ在磁场外有总电流吗？', expectedKeywords: ['2', '没有'], successFeedback: '精准！$\\sqrt{(1+1+4)/3} = \\sqrt{2}$（A 错）；圆环Ⅱ磁通量恒为零，无电流（C 错）。', diagnostics: { missed_condition: '有效值平方平均：$(1^2 + 2^2 + 1^2)/3 = 2$。', wrong_model: '封闭圆环Ⅱ完全在磁场外。', tool_conversion_stuck: 'A 和 C 都错。', calculation_slip: '系数是 $\\sqrt{2}$。' } },
      { id: 'cp-2', title: '张角法判 B、D', prompt: '无限长直导线对 $O$ 张角 $180^\\circ$（占 $\\frac{1}{2}$），圆弧 $PQ$ 张角 $30^\\circ$（占 $\\frac{1}{12}$）。本题选哪两项？', expectedKeywords: ['BD'], successFeedback: '通关！选 BD！', diagnostics: { missed_condition: '$t=1.5t_0$ 时斜率为 $2B_0/t_0$，一半正好是 $B_0/t_0$。', wrong_model: '按张角比例分配感生电动势。', tool_conversion_stuck: '对照 B、D。', calculation_slip: '核对字母 BD。' } },
    ],
    closingSummary: ['第一，非正弦分段电流有效值按热效应定义式计算。', '第二，圆形对称变化磁场激发的感生电动势，只按导线对圆心 $O$ 的张角比例 $\\frac{\\theta}{360^\\circ}$ 分配。', '第三，位于磁场外部的圆环总电流为零，但环上任意一段局部依然存在感生电动势。'],
    variantQuestion: '如果把直导线 $CD$ 平移到离圆心 $O$ 更远的位置（仍在磁场外），$t = 1.5t_0$ 时它上面的电动势会变小吗？',
  },
}
