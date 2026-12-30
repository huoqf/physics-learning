import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2025_17: GaokaoProblem = {
  id: 'prob-2025-shandong-17',
  subject: 'physics',
  year: 2025,
  province: '山东',
  paper: '山东卷',
  questionNumber: 17,
  totalScore: 14,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '可动弧形槽水平动量守恒、粘连与弹簧解锁最大弹性势能',
  topic: 'energy-momentum',
  topicLabel: '功、能与动量',
  knowledgeIds: ['mechanics-8-4', 'mechanics-8-6-1', 'mechanics-8-6-2'],
  masterModelId: 'model-curved-slot',
  difficulty: 4,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/山东/2025年高考物理试卷（山东）（教师版）.pdf',
  sourcePages: 'P15–P16',
  diagramId: 'prob-2025-shandong-17',
  stem:
    '如图所示，内有弯曲光滑轨道的方形物体置于光滑水平面上，$P$、$Q$ 分别为轨道的两个端点且位于同一高度，$P$ 处轨道的切线沿水平方向，$Q$ 处轨道的切线沿竖直方向。小物块 $a$、$b$ 用轻弹簧连接置于光滑水平面上，$b$ 被锁定。一质量 $m = 0.5\\text{ kg}$ 的小球自 $Q$ 点正上方 $h = 2\\text{ m}$ 处自由下落，无能量损失地滑入轨道，并从 $P$ 点水平抛出，恰好击中 $a$，与 $a$ 粘在一起且不弹起。当弹簧拉力达到 $F = 15\\text{ N}$ 时，$b$ 解除锁定开始运动。已知 $a$ 的质量 $m_a = 1\\text{ kg}$，$b$ 的质量 $m_b = 0.75\\text{ kg}$，方形物体的质量 $M = 4.5\\text{ kg}$，重力加速度大小 $g = 10\\text{ m/s}^2$，弹簧的劲度系数 $k = 50\\text{ N/m}$，整个过程弹簧均在弹性限度内，弹性势能表达式 $E_p = \\frac{1}{2}kx^2$（$x$ 为弹簧的形变量），所有过程不计空气阻力。求：\n' +
    '（1）小球到达 $P$ 点时，小球及方形物体相对于地面的速度大小 $v_1$、$v_2$；\n' +
    '（2）弹簧弹性势能最大时，$b$ 的速度大小 $v_b$ 及弹性势能的最大值 $E_{pm}$。',
  officialAnswer:
    '（1）$v_1 = 6\\text{ m/s}$（水平向左），$v_2 = \\frac{2}{3}\\text{ m/s}$（水平向右）；（2）$v_b = \\frac{2}{3}\\text{ m/s}$（水平向左），$E_{pm} = 2.5\\text{ J}$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 山东卷教师版 .pdf（P15–P16）+ 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-curved-slot',
    presetParams: { m_block: 0.5, M_slot: 4.5, R_slot: 2, isFixed: 0, slotShape: 0, showVectors: 1, showDisplacement: 0 },
    presetDescription: '载入弧形槽与滑块模型动画（不固定槽模式），观察水平动量守恒反冲分离过程',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '自由可动弯曲槽水平动量守恒与机械能守恒',
          textbookModule: '选择性必修一 · 动量守恒定律',
          coreIdea: '小球从 $Q$ 滑至 $P$，水平动量守恒 $mv_1 = Mv_2$ 且 $mgh = \\frac{1}{2}mv_1^2 + \\frac{1}{2}Mv_2^2$。',
          knowledgeId: 'mechanics-8-6-1',
          animId: 'anim-curved-slot',
          animParams: { m_block: 0.5, M_slot: 4.5, R_slot: 2, isFixed: 0, slotShape: 0, showVectors: 1, showDisplacement: 0 },
          animLabel: '打开弧形槽与滑块动画',
        },
        {
          name: '水平完全非弹性粘连 + 弹簧解锁双体共速极值',
          textbookModule: '选择性必修一 · 弹簧-双滑块模型',
          coreIdea: '粘连瞬间仅水平动量守恒得 $v_3 = 2\\text{ m/s}$；拉伸至 $F = kx_1 = 15\\text{ N}$（$x_1 = 0.3\\text{ m}$）时 $b$ 解锁，此后系统动量守恒、共速时弹性势能最大！',
          knowledgeId: 'mechanics-8-6-2',
        },
      ],
      stitchingPoints: ['四段清晰接力：① 槽内滑行（$v_1=6, v_2=2/3$）→ ② 斜下击中 $a$ 粘连（仅水平动量守恒 $v_3=2$）→ ③ 锁死 $b$ 拉伸弹簧（$x_1=0.3\\text{ m}, v_4=1$）→ ④ 解锁 $b$ 共速（$v_b=2/3, E_{pm}=2.5\\text{ J}$）。'],
      disguises: ['第（2）问里小球先从 $P$ 抛出再撞 $a$，很多人纠结“竖直速度砸下来有冲击”，其实地面支持力竖直向上不改变**水平动量守恒**！'],
    },
    conditionTable: [
      {
        signal: '$m=0.5\\text{ kg}, M=4.5\\text{ kg}, h=2\\text{ m}$',
        triggeredModel: '弧形槽反冲分离',
        hiddenTrap: '质量比 $1:9$，故 $v_1 = 9v_2$',
        firstAction: '联立 $0.5v_1 = 4.5v_2$ 与 $10 = 0.25v_1^2 + 2.25v_2^2$',
      },
      {
        signal: '粘在 $a$ 上且 $b$ 被锁定，拉力 $F=15\\text{ N}$ 时 $b$ 解锁',
        triggeredModel: '胡克定律 + 机械能守恒 + 解锁动量守恒',
        hiddenTrap: '弹簧在解锁时刻已储有弹性势能 $\\frac{1}{2}kx_1^2 = 2.25\\text{ J}$，且总动量从解锁时刻开始守恒！',
        firstAction: '算 $x_1 = 0.3\\text{ m}, v_4 = 1\\text{ m/s}$，再由 $1.5v_4 = 2.25v_b$ 得 $v_b = \\frac{2}{3}\\text{ m/s}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：弯曲槽水平动量守恒与机械能守恒',
        scorePoint: '5 分',
        derivation:
          '从开始下落到小球到达 $P$ 处，水平方向系统不受外力，动量守恒且机械能守恒：\n' +
          '$$mv_1 = Mv_2, \\quad mgh = \\frac{1}{2}mv_1^2 + \\frac{1}{2}Mv_2^2$$\n' +
          '代入 $m = 0.5\\text{ kg}$、$M = 4.5\\text{ kg}$、$h = 2\\text{ m}$ 得 $v_1 = 9v_2$，解得：\n' +
          '$$v_1 = 6\\,\\text{m/s}\\text{（水平向左）}, \\quad v_2 = \\frac{2}{3}\\,\\text{m/s}\\text{（水平向右）}$$',
      },
      {
        id: 'step-2',
        title: '第（2）问胜负手：分清“锁定消耗动量”与“解锁守恒共速”',
        scorePoint: '9 分',
        isDecisiveMove: true,
        motivation: '千万别从 $v_3 = 2\\text{ m/s}$ 直接拿全系统动量守恒去算共速！因为 $b$ 没解锁前墙壁/锁销给了向右的外力冲量！必须先算出解锁瞬间的 $v_4 = 1\\text{ m/s}$，从那一刻起才动量守恒！',
        derivation:
          '小球击中物块 $a$ 并粘连瞬间，水平方向动量守恒（设向左为正）：\n' +
          '$$mv_1 = (m + m_a)v_3 \\implies 0.5 \\times 6 = 1.5v_3 \\implies v_3 = 2\\,\\text{m/s}$$\n' +
          '$b$ 被锁定期间，$(m + m_a)$ 向左拉长弹簧。当弹簧拉力达到 $F = 15\\text{ N}$ 时，伸长量 $x_1 = \\frac{F}{k} = \\frac{15}{50}\\text{ m} = 0.3\\text{ m}$。\n' +
          '此段机械能守恒（设此时速度为 $v_4$）：\n' +
          '$$\\frac{1}{2}(m + m_a)v_3^2 = \\frac{1}{2}(m + m_a)v_4^2 + \\frac{1}{2}kx_1^2$$\n' +
          '代入得 $3 = 0.75v_4^2 + 2.25 \\implies v_4 = 1\\text{ m/s}$。\n' +
          '$b$ 解除锁定后系统水平动量守恒，当三者**共速**时弹簧弹性势能最大：\n' +
          '$$(m + m_a)v_4 = (m + m_a + m_b)v_b \\implies 1.5 \\times 1 = 2.25v_b \\implies v_b = \\frac{2}{3}\\,\\text{m/s}\\text{（水平向左）}$$\n' +
          '由解锁后的机械能守恒得最大弹性势能：\n' +
          '$$E_{pm} = \\left(\\frac{1}{2}\\cdot 1.5\\cdot 1^2 + 2.25\\right) - \\frac{1}{2}\\cdot 2.25\\cdot\\left(\\frac{2}{3}\\right)^2 = 3 - 0.5 = 2.5\\,\\text{J}$$',
      },
    ],
    hintCards: [
      { level: 1, stage: '反冲比例', prompt: '$m = 0.5\\text{ kg}, M = 4.5\\text{ kg}$，水平动量守恒给出 $v_1$ 是 $v_2$ 的几倍？' },
      { level: 2, stage: '锁定临界', prompt: '弹簧拉力 $F = 15\\text{ N}$、$k = 50\\text{ N/m}$，解锁瞬间伸长量 $x_1$ 和弹性势能是多少？' },
      { level: 3, stage: '解锁共速', prompt: '记住从 $v_4 = 1\\text{ m/s}$ 时刻起才动量守恒！算出共速 $v_b$，再用解锁后总能量 $3\\text{ J}$ 减去共速动能。' },
    ],
    microVariant: {
      title: '微变式：检查解锁后弹簧总能量守恒',
      statement: '解锁前粘连体动能为 $3\\text{ J}$，解锁瞬间动能只剩 $0.75\\text{ J}$、弹簧势能 $2.25\\text{ J}$。为什么最终最大弹性势能 $2.5\\text{ J}$ 小于 $3\\text{ J}$？',
      oralRequirement: '口述物理原因。',
      referenceApproach: '因为共速时整个系统（$2.25\\text{ kg}$）仍以 $\\frac{2}{3}\\text{ m/s}$ 向左平移，保留了 $0.5\\text{ J}$ 的整体平动动能，故最大弹性势能只能达到 $3 - 0.5 = 2.5\\text{ J}$！',
    },
  },
  coachScript: {
    openingMessage: '2025 山东第 17 题四个阶段像接力棒一样清晰！最关键的防坑点是：锁定阶段动量不守恒，解锁瞬间才开始守恒！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '求弯曲槽分离速度 v₁, v₂',
        prompt: '质量 $m=0.5\\text{ kg}, M=4.5\\text{ kg}, h=2\\text{ m}$，由水平动量守恒和机械能守恒算出 $v_1$ 与 $v_2$。',
        expectedKeywords: ['6', '2/3'],
        successFeedback: '精准！$v_1 = 6\\text{ m/s}$（向左），$v_2 = \\frac{2}{3}\\text{ m/s}$（向右）。',
        diagnostics: {
          missed_condition: '总机械能为 $mgh = 10\\text{ J}$。',
          wrong_model: '由于 $v_1 = 9v_2$，动能比 $9:1$，故小球分得 $9\\text{ J}$、槽分得 $1\\text{ J}$。',
          tool_conversion_stuck: '$0.25v_1^2 = 9 \\implies v_1 = 6$。',
          calculation_slip: '$v_2 = 6 / 9 = 2/3$。',
        },
      },
      {
        id: 'cp-2',
        title: '求解锁时刻速度与最终共速极值',
        prompt: '粘连后 $v_3 = 2\\text{ m/s}$，伸长 $x_1 = 0.3\\text{ m}$ 时 $v_4 = 1\\text{ m/s}$。解锁后共速 $v_b$ 和最大弹性势能 $E_{pm}$ 各是多少？',
        expectedKeywords: ['2/3', '2.5'],
        successFeedback: '满分通关！$v_b = \\frac{2}{3}\\text{ m/s}$，$E_{pm} = 2.5\\text{ J}$！',
        diagnostics: {
          missed_condition: '从 $v_4 = 1\\text{ m/s}$ 起才对 $(m+m_a+m_b = 2.25\\text{ kg})$ 列动量守恒。',
          wrong_model: '共速动能为 $\\frac{1}{2}(2.25)(2/3)^2 = 0.5\\text{ J}$。',
          tool_conversion_stuck: '解锁时总机械能为 $3\\text{ J}$。',
          calculation_slip: '$3 - 0.5 = 2.5\\text{ J}$。',
        },
      },
    ],
    closingSummary: [
      '第一，动量守恒题中只要遇到“锁定/挡板解锁”，必须分段处理——解锁前只用能量，解锁后才用动量！',
      '第二，弧形槽反冲分离时两体动能按质量反比分配（$1:9 \\to$ 动能 $9:1$），心算极快。',
      '第三，弹簧双体系统共速时弹性势能最大，用总机械能减去共速平动动能一步到位。',
    ],
    variantQuestion: '如果 $b$ 从一开始就**没有**被锁定，弹簧最终能达到的最大弹性势能会比 $2.5\\text{ J}$ 更大还是更小？',
  },
}
