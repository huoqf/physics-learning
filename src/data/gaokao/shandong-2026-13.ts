import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2026_13: GaokaoProblem = {
  id: 'prob-2026-shandong-13',
  subject: 'physics',
  year: 2026,
  province: '山东',
  paper: '山东卷',
  questionNumber: 13,
  totalScore: 6,
  category: 'experiment',
  questionFormat: 'experiment',
  title: '智能小车 F-t 散点图测滑动摩擦因数与桌面倾斜误差',
  topic: 'vibration-modern-experiment',
  topicLabel: '振动·近代·实验',
  knowledgeIds: ['mechanics-3-3', 'experiment-1-1'],
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/山东/2026年高考物理试卷（山东）（教师版）.pdf',
  sourcePages: 'P11–P12',
  diagramId: 'prob-2026-shandong-13',
  stem:
    '某同学利用智能小车测量物体间动摩擦因数。如图甲所示，将橡胶板平整固定在水平桌面上，把质量为 $200\\text{ g}$ 的物块放置在橡胶板的右端，用细线与小车连接，调整细线与橡胶板平行。\n' +
    '智能小车启动，缓慢拉动物块，使物块由静止逐渐变为匀速直线运动，小车每隔 $0.2\\text{ s}$ 采集一组拉力 $F$ 与时间 $t$ 的数据，实验数据如图乙所示。回答以下问题：\n' +
    '（1）在 $t < 2.6\\text{ s}$ 范围内，物块处于 ______（填“静止”或“匀速直线运动”）状态。\n' +
    '（2）为得到物块运动过程中的滑动摩擦力，应选用时间段 ______ $\\text{s}$ 内的数据（填“$2.8 \\sim 6.0$”或“$4.0 \\sim 6.0$”）。\n' +
    '（3）当地重力加速度大小为 $9.8\\text{ m/s}^2$，此物块与橡胶板间动摩擦因数为 ______（保留两位有效数字）。\n' +
    '（4）若桌面不水平，右端略高于左端，则会导致动摩擦因数的测量值比实际值 ______（填“偏大”或“偏小”）。',
  officialAnswer:
    '（1）静止；\n' +
    '（2）$4.0 \\sim 6.0$；\n' +
    '（3）$0.57$；\n' +
    '（4）偏小。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 山东卷教师版 .pdf（P11–P12）+ 公开原卷交叉核对 + 独立物理验算确认（1.12 / (0.2×9.8) ≈ 0.5714 ≈ 0.57）。',
  targetAnimation: {
    animId: 'anim-friction',
    presetParams: { mode: 0, m: 5, mu: 0.3, angle: 15, F_applied: 15, advancedMode: 1 },
    presetDescription: '载入静摩擦力与滑动摩擦力对比仿真，观察从静止过渡到滑动时的峰值与平台期特征',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '静摩擦力突变与滑动摩擦力平台期',
          textbookModule: '必修一 · 摩擦力',
          coreIdea: '缓慢拉动时拉力由 $0$ 增大到最大静摩擦力（$2.8\\text{ s}$ 附近出现尖峰），随后进入加速过渡，直到 $4.0 \\sim 6.0\\text{ s}$ 稳定在滑动摩擦力平台值 $F = 1.12\\text{ N}$。',
          knowledgeId: 'mechanics-3-3',
          animId: 'anim-friction',
          animParams: { mode: 0, m: 5, mu: 0.3, angle: 15, F_applied: 15, advancedMode: 1 },
          animLabel: '打开摩擦力动画',
        },
        {
          name: '实验误差溯源（斜面分力效应）',
          textbookModule: '必修一 · 力学实验基础',
          coreIdea: '桌面右高左低时，物块向左运动相当于沿斜面向下运动，重力下滑分力帮着拉，测得拉力变小从而使 $\\mu$ 偏小。',
          knowledgeId: 'experiment-1-1',
        },
      ],
      stitchingPoints: [
        '通过智能小车力传感器的 $F\\text{-}t$ 散点图识别“静摩擦 → 最大静摩擦尖峰 → 匀速滑动平台”三段物理过程。',
      ],
      disguises: [
        '第（4）问一定要看清图甲中**物块在右端、小车在左端**，因此“右端略高于左端”时物块是沿斜面**向下**拉，不是向上拉！',
      ],
    },
    conditionTable: [
      {
        signal: '图乙中 $t < 2.6\\text{ s}$ 时 $F$ 从 $0$ 爬升，尚未到达尖峰',
        triggeredModel: '静摩擦平衡态',
        hiddenTrap: '误认为有拉力就已经开始运动',
        firstAction: '确认 $t < 2.6\\text{ s}$ 物块静止',
      },
      {
        signal: '$m = 200\\text{ g}$，$g = 9.8\\text{ m/s}^2$，平台段 $F = 1.12\\text{ N}$',
        triggeredModel: '$\\mu = \\frac{F}{mg}$',
        hiddenTrap: '忘把 $200\\text{ g}$ 换成 $0.2\\text{ kg}$，或错用 $g = 10$',
        firstAction: '算 $\\mu = \\frac{1.12}{0.2 \\times 9.8} \\approx 0.57$',
      },
      {
        signal: '右端略高于左端（物块从右向左拉）',
        triggeredModel: '沿斜面向下受力平衡',
        hiddenTrap: '看反左右位置，误以为是向上拉',
        firstAction: '列 $F\' + mg\\sin\\theta = \\mu mg\\cos\\theta \\implies F\' < \\mu mg$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '读取 F-t 图阶段与计算动摩擦因数 μ',
        scorePoint: '4 分',
        derivation:
          '（1）在 $t < 2.6\\text{ s}$ 范围内，拉力正在从 $0$ 逐渐增大到最大静摩擦力，物块尚未开始滑动，处于**静止**状态。\n' +
          '（2）在 $2.8\\text{ s}$ 处出现最大静摩擦力尖峰，随后进入拉力回落过渡段；只有 $4.0 \\sim 6.0\\text{ s}$ 段数据稳定保持水平平台，对应物块匀速直线运动，故应选 **$4.0 \\sim 6.0$**。\n' +
          '（3）由图乙读出匀速段拉力平均值（滑动摩擦力）约为 $f = F = 1.12\\text{ N}$。代入 $m = 0.200\\text{ kg}$、$g = 9.8\\text{ m/s}^2$：\n' +
          '$$\\mu = \\frac{f}{mg} = \\frac{1.12}{0.200 \\times 9.8} \\approx 0.571 \\approx 0.57$$',
      },
      {
        id: 'step-2',
        title: '胜负手：看清物块向左运动即沿斜面下坡，判定偏小',
        scorePoint: '2 分',
        isDecisiveMove: true,
        motivation:
          '判断误差前先在图甲里指一下小车在哪边！小车在左、物块在右，右端抬高就是“下坡拉物块”，重力帮小车分担了一部分拉力，读数变小，算出的 $\\mu$ 必然偏小！',
        derivation:
          '（4）右端略高于左端时，小车将物块向左（沿斜面向下）缓慢拉动，平衡方程为：\n' +
          '$$F\' + mg\\sin\\theta = \\mu mg\\cos\\theta \\implies F\' = \\mu mg\\cos\\theta - mg\\sin\\theta$$\n' +
          '若仍按水平面公式计算测量值，则 $\\mu_{\\text{测}} = \\frac{F\'}{mg} = \\mu\\cos\\theta - \\sin\\theta < \\mu$，故测量值**偏小**。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '识别状态',
        prompt: '图乙中哪一段出现了最大静摩擦力尖峰？尖峰之前物块动了吗？稳定平台期从哪一秒开始？',
      },
      {
        level: 2,
        stage: '计算 μ',
        prompt: '注意题目给的是 $g = 9.8\\text{ m/s}^2$ 和 $m = 200\\text{ g} = 0.2\\text{ kg}$，用 $F = 1.12\\text{ N}$ 算 $\\mu$。',
      },
      {
        level: 3,
        stage: '误差方向',
        prompt: '图甲中小车在左、物块在右。右端抬高后，物块是上坡还是下坡？拉力变大还是变小？',
      },
    ],
    microVariant: {
      title: '微变式：若改为左端略高于右端',
      statement: '若桌面不水平变为左端略高于右端，其他操作不变，动摩擦因数的测量值会怎样变化？',
      oralRequirement: '口述倾角较小时 $F\' = \\mu mg\\cos\\theta + mg\\sin\\theta$ 与 $\\mu mg$ 的定性关系。',
      referenceApproach:
        '左高右低时物块沿斜面上坡运动，重力下滑分力阻碍上拉，拉力增大（微小倾角下 $\\sin\\theta$ 一阶项主导），故测量值偏大。',
    },
  },
  coachScript: {
    openingMessage:
      '这道传感器测摩擦实验题非常贴近教材，抓住“最大静摩擦尖峰 + 稳定平台期 + 上/下坡方向”就能满分！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '选对时间段与计算 μ',
        prompt: '图乙中应该选用哪段时间算滑动摩擦力？用 $F = 1.12\\text{ N}$、$m = 0.2\\text{ kg}$、$g = 9.8\\text{ m/s}^2$ 算出 $\\mu$（两位有效数字）。',
        expectedKeywords: ['4.0', '0.57'],
        successFeedback: '精准！选 $4.0 \\sim 6.0\\text{ s}$ 稳定平台段，算出 $\\mu \\approx 0.57$。',
        diagnostics: {
          missed_condition: '注意 $2.8\\text{ s}$ 附近是最大静摩擦力尖峰，不能混进匀速滑动段。',
          wrong_model: '匀速时滑动摩擦力等于拉力，使用 $\\mu = \\frac{F}{mg}$。',
          tool_conversion_stuck: '先将 $200\\text{ g}$ 换算为 $0.2\\text{ kg}$，再除以 $0.2 \\times 9.8 = 1.96$。',
          calculation_slip: '$1.12 / 1.96 \\approx 0.571$，保留两位为 $0.57$。',
        },
      },
      {
        id: 'cp-2',
        title: '判断倾斜误差',
        prompt: '右端略高于左端时，物块被小车向左“下坡”拉动。算出的动摩擦因数会“偏大”还是“偏小”？',
        expectedKeywords: ['偏小'],
        successFeedback: '满分通关！重力下滑分力帮着拉，拉力变小，故 $\\mu$ 测量值偏小！',
        diagnostics: {
          missed_condition: '看清图甲：小车在左侧，物块从右向左滑动。',
          wrong_model: '沿斜面下坡匀速时 $F\' + mg\\sin\\theta = \\mu mg\\cos\\theta$。',
          tool_conversion_stuck: '$F\'$ 小于水平时的 $\\mu mg$，除以 $mg$ 后偏小。',
          calculation_slip: '应填“偏小”。',
        },
      },
    ],
    closingSummary: [
      '第一，传感器 $F\\text{-}t$ 曲线上先看尖峰（最大静摩擦），再取后面的水平平台段（滑动摩擦）。',
      '第二，实验计算一定核对题目指定的 $g$（本题 $9.8$）与有效数字位数。',
      '第三，分析桌面倾斜误差先看清拉动方向：下坡拉省力测值偏小，上坡拉费力测值偏大。',
    ],
    variantQuestion:
      '如果改成桌面左端略高于右端，口述物块向左拉时测得的动摩擦因数会偏大还是偏小？',
  },
}
