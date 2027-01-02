import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2025_18: GaokaoProblem = {
  id: 'prob-2025-shandong-18',
  subject: 'physics',
  year: 2025,
  province: '山东',
  paper: '山东卷',
  questionNumber: 18,
  totalScore: 16,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '倾斜轨道线框匀速穿竖直磁场与时空双变磁场动量定理',
  topic: 'electromagnetic-induction',
  topicLabel: '电磁感应',
  knowledgeIds: ['electricity-4-3', 'electricity-4-7', 'mechanics-8-3'],
  masterModelId: 'model-induction-single-rod',
  difficulty: 5,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/山东/2025年高考物理试卷（山东）（教师版）.pdf',
  sourcePages: 'P16–P18',
  diagramId: 'prob-2025-shandong-18',
  stem:
    '如图所示，平行轨道的间距为 $L$，轨道平面与水平面夹角为 $\\alpha$，二者的交线与轨道垂直，以轨道上 $O$ 点为坐标原点，沿轨道向下为 $x$ 轴正方向建立坐标系。轨道之间存在区域Ⅰ、Ⅱ，区域Ⅰ（$-2L \\le x < -L$）内充满磁感应强度大小为 $B$、方向竖直向上的匀强磁场；区域Ⅱ（$x \\ge 0$）内充满方向垂直轨道平面向上的磁场，磁感应强度大小 $B_1 = k_1 t + k_2 x$，$k_1$ 和 $k_2$ 均为大于零的常量，该磁场可视为由随时间 $t$ 均匀增加的匀强磁场和随 $x$ 轴坐标均匀增加的磁场叠加而成。将质量为 $m$、边长为 $L$、电阻为 $R$ 的匀质正方形闭合金属框 $epqf$ 放置在轨道上，$pq$ 边与轨道垂直，由静止释放。已知轨道绝缘、光滑、足够长且不可移动，磁场上、下边界均与 $x$ 轴垂直，整个过程中金属框不发生形变，重力加速度大小为 $g$，不计自感。\n' +
    '（1）若金属框从开始进入到完全离开区域Ⅰ的过程中匀速运动，求金属框匀速运动的速率 $v$ 和释放时 $pq$ 边与区域Ⅰ上边界的距离 $s$；\n' +
    '（2）金属框沿轨道下滑，当 $ef$ 边刚进入区域Ⅱ时开始计时（$t = 0$），此时金属框的速率为 $v_0$，若 $k_1 = \\frac{mgR\\sin\\alpha}{k_2 L^4}$，求从开始计时到金属框达到平衡状态的过程中，$ef$ 边移动的距离 $d$。',
  officialAnswer:
    '（1）$v = \\frac{mgR\\tan\\alpha}{B^2 L^2 \\cos\\alpha}$，$s = \\frac{m^2 g R^2 \\sin\\alpha}{2B^4 L^4 \\cos^4\\alpha}$；（2）$d = \\frac{mRv_0}{k_2^2 L^4}$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 山东卷教师版 .pdf（P16–P18）+ 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-induction-loop-field',
    presetParams: { dimensionPreset: 0, domainAxis: 0, loopWidth: 1, fieldWidth: 1, constantSpeed: 4, magneticB: 1 },
    presetDescription: '载入电磁感应线框模型动画，对比匀强磁场中单边切割与双边差值安培力过程',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '竖直磁场斜面单边切割平衡',
          textbookModule: '选择性必修二 · 电磁感应线框模型',
          coreIdea: '磁场竖直向上时有效切割速度分量是 $v\\cos\\alpha$，安培力方向**水平向左**，其沿斜面分力为 $F_{\\text{安}}\\cos\\alpha = \\frac{B^2 L^2 v\\cos^2\\alpha}{R} = mg\\sin\\alpha$！',
          knowledgeId: 'electricity-4-7',
          animId: 'anim-induction-loop-field',
          animParams: { dimensionPreset: 0, domainAxis: 0, loopWidth: 1, fieldWidth: 1, constantSpeed: 4, magneticB: 1 },
          animLabel: '打开电磁感应线框动画',
        },
        {
          name: '时空双变磁场感生+动生叠加与微元动量定理',
          textbookModule: '选择性必修二 · 法拉第电磁感应定律 + 选必一 · 动量定理',
          coreIdea: '线框总电动势 $E\' = \\frac{\\Delta\\Phi}{\\Delta t} = (k_1 + k_2 v)L^2$；净安培力 $F_{\\text{安}} = \\Delta B \\cdot I\' L = k_2 L^2 I\' = \\frac{k_2 k_1 L^4}{R} + \\frac{k_2^2 L^4 v}{R}$。代入 $k_1$ 后第一项刚好抵消重力分力 $mg\\sin\\alpha$，剩下纯粹阻尼力 $-\\frac{k_2^2 L^4}{R}v$！',
          knowledgeId: 'electricity-4-3',
        },
      ],
      stitchingPoints: ['第（2）问是神仙级消元：感生部分 $k_1$ 产生的恒定安培力恰好精准抵消重力下滑分力 $mg\\sin\\alpha$，使线框满足 $m\\Delta v = -\\frac{k_2^2 L^4}{R}\\Delta x$，累加直接秒出 $d = \\frac{mRv_0}{k_2^2 L^4}$！'],
      disguises: ['第（1）问磁场是**竖直向上**而非垂直斜面，导致速度投影与安培力投影各乘一个 $\\cos\\alpha$，最后分母出现 $\\cos^2\\alpha$ 与 $\\cos^4\\alpha$！'],
    },
    conditionTable: [
      {
        signal: '区域Ⅰ磁场**竖直向上**，轨道倾角 $\\alpha$',
        triggeredModel: '有效切割分量与安培力斜向投影',
        hiddenTrap: '乘两次 $\\cos\\alpha$：电动势 $E = BLv\\cos\\alpha$，沿斜面阻尼 $F_\\parallel = BIL\\cos\\alpha$',
        firstAction: '写 $\\frac{B^2 L^2 v\\cos^2\\alpha}{R} = mg\\sin\\alpha$',
      },
      {
        signal: '$B_1 = k_1 t + k_2 x$，且 $k_1 = \\frac{mgR\\sin\\alpha}{k_2 L^4}$',
        triggeredModel: '总磁通量变化率 + 双边安培力差',
        hiddenTrap: '注意净安培力来自前后边磁场差 $\\Delta B = k_2 L$，时间项 $k_1 t$ 和 $k_2 s$ 全部抵消',
        firstAction: '写 $E\' = (k_1 + k_2 v)L^2$ 与 $F_{\\text{安}} = k_2 L^2 \\frac{E\'}{R}$，再累加微元动量定理',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：竖直磁场两次 cosα 投影求 v 与 s',
        scorePoint: '6 分',
        derivation:
          '区域Ⅰ磁场竖直向上，金属框沿轨道下滑时只有一条边切割磁感线，垂直磁感线的有效速度为 $v\\cos\\alpha$，故：\n' +
          '$$E = BLv\\cos\\alpha, \\quad I = \\frac{E}{R} = \\frac{BLv\\cos\\alpha}{R}$$\n' +
          '由左手定则知安培力方向**水平向左**（沿水平方向），沿轨道向上的分力平衡重力下滑分力：\n' +
          '$$BIL\\cos\\alpha = mg\\sin\\alpha \\implies v = \\frac{mgR\\sin\\alpha}{B^2 L^2 \\cos^2\\alpha} = \\frac{mgR\\tan\\alpha}{B^2 L^2 \\cos\\alpha}$$\n' +
          '进入磁场前仅重力做功，由动能定理 $mgs\\sin\\alpha = \\frac{1}{2}mv^2$ 得：\n' +
          '$$s = \\frac{v^2}{2g\\sin\\alpha} = \\frac{m^2 g R^2 \\sin\\alpha}{2B^4 L^4 \\cos^4\\alpha}$$',
      },
      {
        id: 'step-2',
        title: '第（2）问胜负手：化简净安培力抵消重力分力，微元动量定理秒出 d',
        scorePoint: '10 分',
        isDecisiveMove: true,
        motivation: '别被 $B_1 = k_1 t + k_2 x$ 吓到！在任意瞬间设 $ef$ 边位置为 $x$，前边 $pq$ 在 $x + L$，磁通量变化率直接给出 $E\' = (k_1 + k_2 v)L^2$，双边安培力一相减，$k_1 t$ 和 $k_2 x$ 全蒸发了！',
        derivation:
          '当 $ef$ 边位置为 $x$ 时，$pq$ 边位置为 $x + L$。在微小时间 $\\Delta t$ 内，$ef$ 边前进 $\\Delta x = v\\Delta t$，线框总磁通量变化率为（感生 + 动生叠加）：\n' +
          '$$E\' = \\frac{\\Delta\\Phi}{\\Delta t} = k_1 L^2 + k_2 L^2\\frac{\\Delta x}{\\Delta t} = (k_1 + k_2 v)L^2$$\n' +
          '回路感应电流 $I\' = \\frac{E\'}{R} = \\frac{(k_1 + k_2 v)L^2}{R}$。\n' +
          '$pq$ 边与 $ef$ 边所受安培力方向相反，线框受到沿轨道向上的净安培力大小为：\n' +
          '$$F_{\\text{安}} = \\left[(k_1 t + k_2(x+L)) - (k_1 t + k_2 x)\\right]I\'L = k_2 L^2 I\' = \\frac{k_1 k_2 L^4}{R} + \\frac{k_2^2 L^4 v}{R}$$\n' +
          '将题目条件 $k_1 = \\frac{mgR\\sin\\alpha}{k_2 L^4}$ 代入得：\n' +
          '$$F_{\\text{安}} = mg\\sin\\alpha + \\frac{k_2^2 L^4 v}{R}$$\n' +
          '当线框达到平衡状态时合外力为零，即 $F_{\\text{安}} = mg\\sin\\alpha$，此时线框速度恰好减为 **$v = 0$**。\n' +
          '对下滑全过程任取微小时间 $\\Delta t$ 列动量定理：\n' +
          '$$(mg\\sin\\alpha - F_{\\text{安}})\\Delta t = m\\Delta v \\implies -\\frac{k_2^2 L^4}{R}(v\\Delta t) = m\\Delta v$$\n' +
          '对全过程累加（从 $v_0$ 减到 $0$，总位移为 $d$）：\n' +
          '$$-\\frac{k_2^2 L^4 d}{R} = 0 - mv_0 \\implies d = \\frac{mRv_0}{k_2^2 L^4}$$',
      },
    ],
    hintCards: [
      { level: 1, stage: '两次 cosα', prompt: '区域Ⅰ磁场是**竖直向上**的，算出有效切割速度与安培力沿斜面的分力各要乘什么三角函数？' },
      { level: 2, stage: '总电动势', prompt: '磁场 $B_1 = k_1 t + k_2 x$ 同时随时间和位置线性增加，写出总感应电动势 $E\'$。' },
      { level: 3, stage: '净安培力', prompt: '前后两条边磁感应强度差恒为 $\\Delta B = k_2 L$，写出 $F_{\\text{安}}$ 并代入 $k_1$！' },
      { level: 4, stage: '微元累加', prompt: '化简后 $mg\\sin\\alpha$ 刚好抵消！只剩 $-\\frac{k_2^2 L^4}{R}v\\Delta t = m\\Delta v$，累加即得 $d$。' },
    ],
    microVariant: {
      title: '微变式：检查若 k₁ 略小于题目给定值',
      statement: '若第（2）问中 $k_1$ 变为题目给定值的一半，线框最终达到平衡状态时是静止还是匀速下滑？',
      oralRequirement: '口述平衡速度表达式。',
      referenceApproach: '匀速下滑！由 $mg\\sin\\alpha = \\frac{1}{2}mg\\sin\\alpha + \\frac{k_2^2 L^4 v}{R}$ 得最终收尾速率 $v = \\frac{mgR\\sin\\alpha}{2k_2^2 L^4}$。',
    },
  },
  coachScript: {
    openingMessage: '2025 山东压轴第 18 题难度拉满但结构极美！看穿“感生抵消重力、动生纯阻尼刹车”，你就能一举通关！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '求区域Ⅰ匀速速率 v',
        prompt: '磁场竖直向上，有效切割速度为 $v\\cos\\alpha$，水平安培力沿斜面的分力为 $BIL\\cos\\alpha$。解出 $v$。',
        expectedKeywords: ['tan', 'cos'],
        successFeedback: '精准！$v = \\frac{mgR\\tan\\alpha}{B^2 L^2 \\cos\\alpha}$，$s = \\frac{m^2 g R^2 \\sin\\alpha}{2B^4 L^4 \\cos^4\\alpha}$。',
        diagnostics: {
          missed_condition: '竖直磁场下需要乘两次 $\\cos\\alpha$，分母出现 $\\cos^2\\alpha$。',
          wrong_model: '平衡方程：$\\frac{B^2 L^2 v\\cos^2\\alpha}{R} = mg\\sin\\alpha$。',
          tool_conversion_stuck: '把 $\\frac{\\sin\\alpha}{\\cos^2\\alpha}$ 写成 $\\frac{\\tan\\alpha}{\\cos\\alpha}$。',
          calculation_slip: '核对指数。',
        },
      },
      {
        id: 'cp-2',
        title: '求净安培力与移动距离 d',
        prompt: '把 $k_1 = \\frac{mgR\\sin\\alpha}{k_2 L^4}$ 代入 $F_{\\text{安}} = \\frac{k_1 k_2 L^4}{R} + \\frac{k_2^2 L^4 v}{R}$ 后，平衡速度是多少？微元动量定理累加出 $d$。',
        expectedKeywords: ['0', 'mRv_0'],
        successFeedback: '满分通关！平衡速度为 $0$，移动距离 $d = \\frac{mRv_0}{k_2^2 L^4}$！',
        diagnostics: {
          missed_condition: '第一项正好等于 $mg\\sin\\alpha$，与重力下滑分力抵消！',
          wrong_model: '只剩阻尼力 $-\\frac{k_2^2 L^4 v}{R}$，速度减至 $0$。',
          tool_conversion_stuck: '对 $-\\frac{k_2^2 L^4}{R}(v\\Delta t) = m\\Delta v$ 全程累加。',
          calculation_slip: '$d = \\frac{mRv_0}{k_2^2 L^4}$。',
        },
      },
    ],
    closingSummary: [
      '第一，磁场与运动斜面不垂直时，电动势投影一次、安培力投影一次，共乘两次余弦。',
      '第二，时空双变磁场 $B = k_1 t + k_2 x$ 下，双边磁感应强度差只看空间项 $k_2 L$。',
      '第三，只要合力化简为 $-C\\cdot v$ 的纯粹线性阻尼，微元动量定理累加直接给出 $d = \\frac{mv_0}{C}$！',
    ],
    variantQuestion: '在（2）问的金属框达到静止后，由于时间 $t$ 仍在增加，感生电动势和电流会变为零吗？',
  },
}
