import type { GaokaoProblem } from '@/types/gaokao'

export const zhejiang2025_01_19: GaokaoProblem = {
  id: 'prob-2025-zhejiang-01-19',
  subject: 'physics',
  year: 2025,
  province: '浙江',
  paper: '浙江卷（1月）',
  questionNumber: 19,
  totalScore: 12,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '恒流源菱形正方形线框出磁场：线性安培力、功冲量与简谐等时',
  topic: 'electromagnetic-induction',
  topicLabel: '电磁感应',
  knowledgeIds: ['electricity-4-4', 'mechanics-7-3', 'vibration-1-1'],
  masterModelId: 'model-induction-single-rod',
  difficulty: 5,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/浙江/2025年高考物理试卷（浙江）（1月）（教师版）.pdf',
  sourcePages: 'P16–P17',
  diagramId: 'prob-2025-zhejiang-01-19',
  stem:
    '如图所示，接有恒流源的正方形线框边长 $\\sqrt{2}L$、质量 $m$、电阻 $R$，放在光滑水平地面上，线框部分处于垂直地面向下、磁感应强度为 $B$ 的匀强磁场中。以磁场边界 $CD$ 上一点为坐标原点，水平向右建立 $Ox$ 轴，线框中心和一条对角线始终位于 $Ox$ 轴上。开关 $S$ 断开，线框保持静止，不计空气阻力。\n' +
    '（1）线框中心位于 $x = 0$，闭合开关 $S$ 后，线框中电流大小为 $I$，求\n' +
    '① 闭合开关 $S$ 瞬间，线框受到的安培力大小；\n' +
    '② 线框中心运动至 $x = \\frac{L}{2}$ 过程中，安培力做功及冲量；\n' +
    '③ 线框中心运动至 $x = \\frac{L}{2}$ 时，恒流源提供的电压；\n' +
    '（2）线框中心分别位于 $x = 0$ 和 $x = \\frac{L}{2}$，闭合开关 $S$ 后，线框中电流大小为 $I$，线框中心分别运动到 $x = L$ 所需时间分别为 $t_1$ 和 $t_2$，求 $t_1 - t_2$。',
  officialAnswer:
    '（1）① $2BIL$；② $W = \\frac{3}{4}BIL^2$，冲量 $\\sqrt{\\frac{3IBm}{2}}L$；③ $U = BL^2\\sqrt{\\frac{3IB}{2m}} + IR$；（2）$t_1 - t_2 = 0$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '经文档页面渲染逐页核阅本地 2025 1月浙江卷教师版 .pdf（P16–P17）+ 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-simple-harmonic',
    presetParams: { A: 2, mass: 1, k: 4, phiDeg: 0, mode: 0, showGraph: 1, showHelper: 0 },
    presetDescription: '载入简谐运动动画，理解线性回复力 F = 2BI(L - x) 下从不同振幅释放到平衡位置的时间完全相等',
  },
  deconstruction: {
    onion: {
      baseModels: [
        { name: '恒流源线性安培力（F = 2BI(L - x)）', textbookModule: '选择性必修二 · 安培力', coreIdea: '线框边长 $\\sqrt{2}L$ 故半对角线为 $L$；中心在 $x$ 处时垂直 $Ox$ 的有效切割长度为 $2(L - x)$，安培力大小随 $x$ 线性减小：$F_{\\text{安}} = 2BI(L - x)$！', knowledgeId: 'electricity-4-4' },
        { name: '类比弹簧简谐运动等时性', textbookModule: '选择性必修一 · 简谐运动', coreIdea: '令 $x\' = L - x$，则 $F = 2BIx\' = kx\'$！无论从 $x = 0$（振幅 $L$）还是 $x = L/2$（振幅 $L/2$）静止释放，到达平衡位置 $x = L$ 的时间**恒等于四分之一周期 $T/4$**！', knowledgeId: 'vibration-1-1', animId: 'anim-simple-harmonic', animParams: { A: 2, mass: 1, k: 4, phiDeg: 0, mode: 0, showGraph: 1, showHelper: 0 }, animLabel: '打开简谐运动动画' },
      ],
      stitchingPoints: ['因为是“恒流源”，电流 $I$ 始终不变，反电动势 $E = BL_{\\text{有效}}v$ 不影响电流大小，只决定恒流源必须抬升的端电压 $U = E + IR$！'],
      disguises: ['第（1）②问直接求“安培力冲量”，别傻算 $F\\text{-}t$ 积分！用动量定理 $I_{\\text{冲}} = mv - 0$，一秒算出 $\\sqrt{\\frac{3IBm}{2}}L$！'],
    },
    conditionTable: [
      { signal: '正方形边长 $\\sqrt{2}L$，对角线沿 $Ox$，接恒流源 $I$', triggeredModel: '线性安培力', hiddenTrap: '有效长度为 $2(L - x)$，在 $x = 0$ 为 $2L$，在 $x = L/2$ 为 $L$', firstAction: '写出 $F(x) = 2BI(L - x)$' },
      { signal: '求 $x=0$ 和 $x=L/2$ 静止出发到 $x=L$ 的时间差 $t_1 - t_2$', triggeredModel: '简谐运动等时性', hiddenTrap: '两段都是从最大位移静止释放到平衡位置 $x = L$，各用 $T/4$', firstAction: '答 $t_1 - t_2 = 0$' },
    ],
    logicSteps: [
      { id: 'step-1', title: '（1）线性安培力、梯形面积求功、动量定理求冲量与电压', scorePoint: '8 分', derivation: '① 正方形边长 $\\sqrt{2}L$，故对角线长 $2L$。$x = 0$ 时磁场内有效长度为 $2L$，安培力 $F_0 = 2BIL$。\n② 运动至 $x$ 处有效长度为 $2(L - x)$，安培力 $F(x) = 2BI(L - x)$。在 $x = 0$ 到 $x = \\frac{L}{2}$ 过程中，安培力由 $2BIL$ 线性减至 $BIL$，由 $F\\text{-}x$ 梯形面积得安培力做功：\n$$W = \\frac{2BIL + BIL}{2}\\cdot\\frac{L}{2} = \\frac{3}{4}BIL^2$$\n由动能定理 $W = \\frac{1}{2}mv^2$ 得 $v = L\\sqrt{\\frac{3IB}{2m}}$。\n由动量定理，安培力冲量为：\n$$I_{\\text{冲}} = mv = \\sqrt{\\frac{3IBm}{2}}L$$\n③ $x = \\frac{L}{2}$ 时有效长度 $L_{\\text{有效}} = L$，反电动势 $E = BLv$。由能量守恒 $UI = BILv + I^2 R$ 得恒流源电压：\n$$U = BLv + IR = BL^2\\sqrt{\\frac{3IB}{2m}} + IR$$' },
      { id: 'step-2', title: '（2）胜负手：类比简谐运动证明 t₁ - t₂ = 0', scorePoint: '4 分', isDecisiveMove: true, motivation: '看到 $F = 2BI(L - x)$ 就是一个标准弹簧胡克定律 $F = kx\'$（劲度系数 $k = 2BI$，平衡位置 $x = L$）！简谐运动周期与振幅无关，两次到达平衡位置时间严格相等！', derivation: '以 $x = L$ 为平衡位置，令 $x\' = L - x$，线框所受安培力满足 $F = 2BIx\' = kx\'$（等效劲度系数 $k = 2BI$），指向平衡位置 $x = L$，故线框做简谐运动。\n其周期为 $T = 2\\pi\\sqrt{\\frac{m}{k}} = 2\\pi\\sqrt{\\frac{m}{2BI}}$，与振幅无关。\n两次分别从 $x = 0$（振幅 $L$）与 $x = \\frac{L}{2}$（振幅 $\\frac{L}{2}$）静止释放，到达平衡位置 $x = L$ 所需时间均为 $t_1 = t_2 = \\frac{T}{4}$，故：\n$$t_1 - t_2 = 0$$' },
    ],
    hintCards: [
      { level: 1, stage: '有效长度', prompt: '正方形边长 $\\sqrt{2}L$，中心在 $x$ 处时，位于磁场边界 $CD$ 左侧的那一段垂直 $Ox$ 的有效弦长是多少？' },
      { level: 2, stage: '功与冲量', prompt: '用 $F\\text{-}x$ 梯形面积算功 $W$；用动能定理求 $v$，再用动量定理 $mv$ 求冲量！' },
      { level: 3, stage: '简谐等时', prompt: '把 $F = 2BI(L - x)$ 类比成弹簧弹力 $F = kx\'$，周期与初始振幅有关吗？' },
    ],
    microVariant: {
      title: '微变式：求线框完全离开磁场后的最大速度',
      statement: '若线框从 $x = 0$ 静止释放，运动到刚离开磁场 $x = L$ 处时，速度大小是多少？',
      oralRequirement: '口述计算结果。',
      referenceApproach: '总功为直角三角形面积 $W = \\frac{1}{2}(2BIL)L = BIL^2 = \\frac{1}{2}mv_m^2 \\implies v_m = L\\sqrt{\\frac{2BI}{m}}$。',
    },
  },
  coachScript: {
    openingMessage: '2025 浙江首考电磁感应压轴神题：恒流源 + 菱形线框 = 标准简谐振子！',
    checkpoints: [
      { id: 'cp-1', title: '安培力、功与冲量', prompt: '$x = 0$ 时安培力是 $2BIL$，$x = L/2$ 时是 $BIL$。算出这段安培力做功 $W$ 和冲量 $I_{\\text{冲}}$。', expectedKeywords: ['3/4', '3IBm'], successFeedback: '精准！$W = \\frac{3}{4}BIL^2$，冲量 $mv = \\sqrt{\\frac{3IBm}{2}}L$！', diagnostics: { missed_condition: '$\\text{位移是 } L/2$。', wrong_model: '用梯形面积算功，再用动量定理 $mv$ 算冲量。', tool_conversion_stuck: '$\\frac{2+1}{2}\\times\\frac{1}{2} = \\frac{3}{4}$。', calculation_slip: '核对系数 3/4 和 3/2。' } },
      { id: 'cp-2', title: '简谐等时性', prompt: '从 $x = 0$ 和 $x = L/2$ 出发到达 $x = L$ 都是四分之一周期，$t_1 - t_2$ 等于多少？', expectedKeywords: ['0'], successFeedback: '满分通关！简谐运动周期与振幅无关，$t_1 - t_2 = 0$！', diagnostics: { missed_condition: '平衡位置在 $x = L$。', wrong_model: '等效劲度系数 $k = 2BI$。', tool_conversion_stuck: '$T/4 - T/4 = 0$。', calculation_slip: '答案是 0。' } },
    ],
    closingSummary: ['第一，恒流源电路中电流 $I$ 恒定，电压由 $U = E_{\\text{反}} + IR$ 自动调节。', '第二，线性变力做功用梯形面积，动量定理 $mv$ 一秒绕开复杂的 $F\\text{-}t$ 积分。', '第三，遇到 $F = C(L - x)$ 立刻识别为简谐运动，周期与振幅无关！'],
    variantQuestion: '如果将恒流源换成恒压源 $U$（其他条件不变），线框还会做简谐运动吗？',
  },
}
