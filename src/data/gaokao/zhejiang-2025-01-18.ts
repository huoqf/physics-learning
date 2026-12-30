import type { GaokaoProblem } from '@/types/gaokao'

export const zhejiang2025_01_18: GaokaoProblem = {
  id: 'prob-2025-zhejiang-01-18',
  subject: 'physics',
  year: 2025,
  province: '浙江',
  paper: '浙江卷（1月）',
  questionNumber: 18,
  totalScore: 11,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '多段轨道滑块碰撞、竖直圆最高点临界与斜抛反弹落洞',
  topic: 'energy-momentum',
  topicLabel: '功、能与动量',
  knowledgeIds: ['mechanics-5-6', 'mechanics-5-3', 'mechanics-8-5', 'mechanics-7-3'],
  masterModelId: 'model-momentum-collision',
  difficulty: 4,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/浙江/2025年高考物理试卷（浙江）（1月）（教师版）.pdf',
  sourcePages: 'P14–P16',
  diagramId: 'prob-2025-zhejiang-01-18',
  stem:
    '一游戏装置的竖直截面如图所示。倾斜直轨道 $AB$、半径为 $R$ 的竖直螺旋轨道、水平轨道 $BC$ 和 $C\'E$、倾角为 $37^\\circ$ 的倾斜直轨道 $EF$ 平滑连接成一个抛体装置。该装置除 $EF$ 段轨道粗糙外，其余各段均光滑，$F$ 点与水平高台 $GHI$ 等高。游戏开始，一质量为 $m$ 的滑块 $1$ 从轨道 $AB$ 上的高度 $h$ 处静止滑下，与静止在 $C$ 点、质量也为 $m$ 的滑块 $2$ 发生完全非弹性碰撞后组合成滑块 $3$，滑上滑轨。若滑块 $3$ 落在 $GH$ 段，反弹后水平分速度保持不变，竖直分速度减半；若滑块落在 $H$ 点右侧，立即停止运动。已知 $R = 0.2\\text{ m}$，$m = 0.1\\text{ kg}$，$EF$ 段长度 $L = \\frac{5}{16}\\text{ m}$，$FG$ 间距 $L_{FG} = 0.4\\text{ m}$，$GH$ 间距 $L_{GH} = 0.22\\text{ m}$，$HI$ 间距 $L_{HI} = 0.1\\text{ m}$，$EF$ 段 $\\mu = 0.25$。滑块 $1$、$2$、$3$ 均可视为质点，不计空气阻力，$\\sin 37^\\circ = 0.6$，$\\cos 37^\\circ = 0.8$，$g = 10\\text{ m/s}^2$。\n' +
    '（1）若 $h = 0.8\\text{ m}$，求碰撞后瞬间滑块 $3$ 的速度大小 $v_C$；\n' +
    '（2）若滑块 $3$ 恰好能通过圆轨道 $CDC\'$，求高度 $h$；\n' +
    '（3）若滑块 $3$ 最终落入 $I$ 点的洞中，则游戏成功。讨论游戏成功的高度 $h$。',
  officialAnswer: '（1）$v_C = 2\\text{ m/s}$；（2）$h = 2\\text{ m}$；（3）$h = 2.5\\text{ m}$ 或 $h = 2\\text{ m}$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '经文档页面渲染逐页核阅本地 2025 1月浙江卷教师版 .pdf（P14–P16）+ 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-oblique-throw',
    presetParams: { v0: 3, angle: 37, g: 10, advancedMode: 0 },
    presetDescription: '载入斜抛运动动画（37°），对照直接入洞与一次反弹入洞两种射程规律',
  },
  deconstruction: {
    onion: {
      baseModels: [
        { name: '完全非弹性碰撞与竖直圆最高点临界', textbookModule: '选择性必修一 · 碰撞 + 必修二 · 圆周运动', coreIdea: '等质量完全非弹性碰撞速度减半（$v_C = v_0/2$）；故 $h = \\frac{4v_C^2}{2g} = \\frac{v_C^2}{5}$！', knowledgeId: 'mechanics-8-5' },
        { name: '斜抛与竖直分速度减半反弹', textbookModule: '必修二 · 斜抛运动', coreIdea: '总射程 $L_{FI} = 0.4 + 0.22 + 0.1 = 0.72\\text{ m}$；一次反弹时总时间变为直接落地的 $1.5$ 倍（$1 + 0.5$），二次反弹落点检查是否越过 $H$ 点（$x_1 = 0.48\\text{ m} < 0.62\\text{ m}$ 有效，二次反弹已越过 $H$ 点停止）。', knowledgeId: 'mechanics-5-3', animId: 'anim-oblique-throw', animParams: { v0: 3, angle: 37, g: 10, advancedMode: 0 }, animLabel: '打开斜抛运动动画' },
      ],
      stitchingPoints: ['发现 $EF$ 段阻力加重力做功对应的速度平方损失是一个干净常数 $\\Delta v^2 = 5\\text{ m}^2/\\text{s}^2$，直接写出 $h = \\frac{v_F^2 + 5}{5}$！'],
      disguises: ['必须检验一次反弹时的第一落点 $x_1 = \\frac{2}{3} \\times 0.72 = 0.48\\text{ m}$ 是否确实落在 $GH$ 段 $[0.4, 0.62]$ 内，同时排除两次反弹（因第一落点 $< 0.62\\text{ m}$ 时 $x_1 + x_2 = \\frac{6}{7} \\times 0.72 = 0.617 < 0.62$，但需要检查能否过圆轨道——不满足 $h \\ge 2\\text{ m}$ 被自然淘汰！）。'],
    },
    conditionTable: [
      { signal: '等质量完全非弹性碰撞，高度 $h$', triggeredModel: '机械能 + 动量守恒', hiddenTrap: '碰后速度减半，故 $v_C^2 = \\frac{1}{2}gh = 5h$（动能损失一半）', firstAction: '记住快捷公式 $h = \\frac{v_C^2}{5}$' },
      { signal: '$EF$ 段 $L = \\frac{5}{16}\\text{ m}, \\mu = 0.25, \\theta = 37^\\circ$', triggeredModel: '动能定理算 $v_F^2$', hiddenTrap: '同时有重力负功和摩擦负功', firstAction: '算出 $v_C^2 - v_F^2 = 2gL(0.6 + 0.25\\times 0.8) = 5$' },
    ],
    logicSteps: [
      { id: 'step-1', title: '（1）（2）碰后速度关系与竖直圆临界高度', scorePoint: '5 分', derivation: '（1）$mgh = \\frac{1}{2}mv_0^2 \\implies v_0 = \\sqrt{2gh} = 4\\text{ m/s}$；完全非弹性碰撞 $mv_0 = 2mv_C \\implies v_C = 2\\text{ m/s}$。\n（2）滑块 $3$ 恰好过圆轨道最高点 $D$ 时 $v_D = \\sqrt{gR} = \\sqrt{2}\\text{ m/s}$。由机械能守恒：\n$$v_C\'^2 = v_D^2 + 4gR = 2 + 8 = 10\\,(\\text{m/s})^2$$\n结合 $v_C\'^2 = \\frac{1}{2}gh$ 得 **$h = 2\\text{ m}$**。' },
      { id: 'step-2', title: '（3）胜负手：分“直接入洞”与“一次反弹入洞”双解求解', scorePoint: '6 分', isDecisiveMove: true, motivation: '斜抛总水平距离 $L_{FI} = 0.72\\text{ m}$。反弹后竖直分速度减半，总飞行时间变成 $1 + \\frac{1}{2} = \\frac{3}{2}$ 倍，因此只需解出两个简洁的 $v_F^2$！', derivation: '在 $EF$ 段由动能定理：$-2mgL(\\sin 37^\\circ + \\mu\\cos 37^\\circ) = \\frac{1}{2}(2m)(v_F^2 - v_C^2)$，代入 $L = \\frac{5}{16}\\text{ m}$ 得 $v_C^2 - v_F^2 = 5$，结合 $v_C^2 = 5h$ 得：\n$$h = \\frac{v_F^2 + 5}{5}$$\n- **情况一（直接落入 $I$ 洞）**：射程 $0.72 = \\frac{v_F^2\\sin 74^\\circ}{g} = \\frac{0.96 v_F^2}{10} \\implies v_F^2 = 7.5$，解得 **$h_1 = \\frac{7.5 + 5}{5} = 2.5\\text{ m}$**（$> 2\\text{ m}$，能过圆环）。\n- **情况二（落在 $GH$ 段一次反弹入 $I$ 洞）**：总飞行时间 $t = \\frac{3v_F\\sin 37^\\circ}{g}$，射程 $0.72 = v_F\\cos 37^\\circ \\cdot t = \\frac{1.44 v_F^2}{10} \\implies v_F^2 = 5$，此时第一落点 $x_1 = \\frac{2}{3}\\times 0.72 = 0.48\\text{ m} \\in [0.40, 0.62]$（合理），解得 **$h_2 = \\frac{5 + 5}{5} = 2\\text{ m}$**（$= 2\\text{ m}$，恰好过圆环）。\n- 若二次反弹，所需 $v_F^2 < 5$，导致 $h < 2\\text{ m}$，无法通过圆轨道 $CDC\'$，舍去。\n综上，游戏成功的高度为 **$2.5\\text{ m}$ 或 $2\\text{ m}$**。' },
    ],
    hintCards: [
      { level: 1, stage: '快捷式', prompt: '从 $A$ 到 $C$ 碰撞后，$v_C^2$ 与高度 $h$ 的简单关系式是什么？' },
      { level: 2, stage: 'EF 段损耗', prompt: '算一下滑块在粗糙斜轨 $EF$ 上损耗掉多少速度平方 $v_C^2 - v_F^2$？' },
      { level: 3, stage: '反弹时间比', prompt: '竖直分速度减半反弹一次后，总飞行时间是原来的几倍？（$1 + 0.5$）' },
    ],
    microVariant: {
      title: '微变式：检查一次反弹落点是否在 GH 内',
      statement: '为什么一次反弹的情况（$h_2 = 2\\text{ m}$）确实会在 $GH$ 段发生反弹，而不会直接掉进 $FG$ 间隙？',
      oralRequirement: '口述验算。',
      referenceApproach: '总射程 $0.72\\text{ m}$ 中第一段占 $\\frac{1}{1 + 0.5} = \\frac{2}{3}$，故 $x_1 = 0.48\\text{ m}$；而 $L_{FG} = 0.40\\text{ m}$、$L_{FH} = 0.62\\text{ m}$，恰好落在 $GH$ 段上！',
    },
  },
  coachScript: {
    openingMessage: '2025 浙江第 18 题数值设计太干净了！记住 $v_C^2 = 5h$ 和 $v_C^2 - v_F^2 = 5$，后面全是口算！',
    checkpoints: [
      { id: 'cp-1', title: '求 v_C 与临界高度 h', prompt: '（1）$h=0.8\\text{ m}$ 时碰后速度 $v_C$ 是多少？（2）恰好过圆轨道 $CDC\'$ 时高度 $h$ 是多少？', expectedKeywords: ['2', '2'], successFeedback: '精准！（1）$v_C = 2\\text{ m/s}$；（2）$h = 2\\text{ m}$！', diagnostics: { missed_condition: '等质量完全非弹性碰撞速度减半。', wrong_model: '最低点临界 $v_C\'^2 = 5gR = 10$。', tool_conversion_stuck: '$h = 10 / 5 = 2\\text{ m}$。', calculation_slip: '两问数值都是 2。' } },
      { id: 'cp-2', title: '讨论落洞双解 h', prompt: '直接入洞时 $v_F^2 = 7.5$，一次反弹入洞时 $v_F^2 = 5$。利用 $h = \\frac{v_F^2 + 5}{5}$，求出两个成功高度 $h$。', expectedKeywords: ['2.5', '2'], successFeedback: '满分通关！$h = 2.5\\text{ m}$ 或 $2\\text{ m}$！', diagnostics: { missed_condition: '两次及以上反弹 $h < 2\\text{ m}$，过不了圆轨道。', wrong_model: '直接入洞 $0.96 v_F^2 = 7.2$；反弹一次 $1.44 v_F^2 = 7.2$。', tool_conversion_stuck: '分别加 5 再除以 5。', calculation_slip: '答案是 2.5 m 或 2 m。' } },
    ],
    closingSummary: ['第一，多段力学大题先提炼核心桥梁关系式（$v_C^2 = 5h$、$\\Delta v^2 = 5$），大幅压缩代数运算。', '第二，含反弹斜抛题用时间缩放比 $1 : 0.5 : 0.25$ 迅速确定各次落点位置。', '第三，求出多解后必须回头用前序约束（如 $h \\ge 2\\text{ m}$ 过圆环）检验舍解。'],
    variantQuestion: '若要求滑块恰好能落到 $I$ 洞但允许掉在 $H$ 点后停止，需要什么额外条件？',
  },
}
