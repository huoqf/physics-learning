import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2025_09: GaokaoProblem = {
  id: 'prob-2025-hubei-09',
  subject: 'physics',
  year: 2025,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 9,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '细线悬挂双球弹簧系统中小球 b 始终做简谐运动的临界条件',
  topic: 'vibration-modern-experiment',
  topicLabel: '振动·近代·实验',
  knowledgeIds: ['vibration-1-1', 'mechanics-7-6-1'],
  masterModelId: 'model-vertical-spring',
  difficulty: 4,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2025年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P8–P9',
  diagramId: 'prob-2025-hubei-09',
  stem:
    '质量均为 $m$ 的小球 $a$ 和 $b$ 由劲度系数为 $k$ 的轻质弹簧连接，小球 $a$ 由不可伸长的细线悬挂在 $O$ 点，系统处于静止状态，如图所示。将小球 $b$ 竖直下拉长度 $l$ 后由静止释放。重力加速度大小为 $g$，忽略空气阻力，弹簧始终在弹性限度内。释放小球 $b$ 后（　　）\n\n' +
    'A. 小球 $a$ 可能会运动\n' +
    'B. 若小球 $b$ 做简谐运动，则其振幅为 $\\frac{l}{2}$\n' +
    'C. 当且仅当 $l \\le \\frac{mg}{k}$ 时，小球 $b$ 才能始终做简谐运动\n' +
    'D. 当且仅当 $l \\le \\frac{2mg}{k}$ 时，小球 $b$ 才能始终做简谐运动',
  officialAnswer: 'AD',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025年高考物理试卷（湖北）（解析卷）.docx（P8–P9）+ 公开原卷交叉核对 + 简谐运动对称性与细线松弛临界独立验算确认。',
  targetAnimation: {
    animId: 'anim-simple-harmonic',
    presetParams: { A: 0.06, mass: 0.5, k: 20, mode: 0, showGraph: 1 },
    presetDescription:
      '载入竖直弹簧振子简谐运动仿真，观察平衡位置处合力为零及最高点、最低点加速度严格对称的特征',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '简谐运动的平衡位置、振幅与对称性',
          textbookModule: '选择性必修一 · 机械振动',
          coreIdea:
            '初始静止位置即为小球 $b$ 的平衡位置（合力为零）；从平衡位置下拉 $l$ 后静止释放，若 $a$ 保持不动，则振幅必为 $l$，且最高点与最低点加速度大小相等、方向相反。',
          knowledgeId: 'vibration-1-1',
          animId: 'anim-simple-harmonic',
          animParams: { A: 0.06, mass: 0.5, k: 20, mode: 0, showGraph: 1 },
          animLabel: '打开简谐运动仿真',
        },
        {
          name: '竖直弹簧临界与细线松弛条件',
          textbookModule: '必修二 · 机械能守恒定律',
          coreIdea:
            '细线只能提供拉力不能提供推力。当弹簧被压缩至向上的弹力大于小球 $a$ 的重力 $mg$ 时，细线松弛，小球 $a$ 向上运动，系统不再是单一振子简谐运动。',
          knowledgeId: 'mechanics-7-6-1',
        },
      ],
      stitchingPoints: [
        '通过“简谐运动最高点与最低点加速度大小相等”把小球 $a$ 的临界受力条件 $F_{\\text{压}} = mg$ 无缝翻译成小球 $b$ 在最低点的合外力 $kl = ma_{\\max} = F_{\\text{压}} + mg = 2mg$！',
      ],
      disguises: [
        '选项 C 给出的 $\\frac{mg}{k}$ 正是“弹簧刚恢复原长”时对应的下拉长度，很多同学误以为“只要弹簧不压缩，细线就不会松”，忽略了弹簧可以压缩到向上的弹力恰好等于 $a$ 的重力 $mg$ 时细线才开始松弛！',
      ],
    },
    conditionTable: [
      {
        signal: '系统静止后，将 $b$ 竖直下拉 $l$ 由静止释放',
        triggeredModel: '简谐运动平衡位置与振幅定义',
        hiddenTrap: '初始静止点是平衡位置，释放点是最大位移处，故振幅是 $l$ 而非 $\\frac{l}{2}$',
        firstAction: '立刻排除 B 选项，写出最低点 $b$ 所受合外力 $F_{\\text{低}} = kl$',
      },
      {
        signal: '小球 $a$ 由细线悬挂，弹簧处于最高点时可能压缩',
        triggeredModel: '细线松弛临界（$T_{\\text{线}} = 0$）',
        hiddenTrap: '弹簧刚恢复原长时 $F_{\\text{弹}} = 0$，细线仍有拉力 $T = mg$，并不会松弛！必须压缩到 $kx_{\\text{压}} > mg$ 时 $a$ 才会向上运动',
        firstAction: '写出 $a$ 不动的临界方程 $kx_{\\text{压}} = mg$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '确定平衡位置与振幅（排除 B）',
        scorePoint: '选项 B',
        derivation:
          '初始系统静止时，弹簧处于伸长状态，伸长量满足 $kx_0 = mg$，此位置即为小球 $b$ 做简谐运动的平衡位置（合力为零）。\n' +
          '将小球 $b$ 从平衡位置竖直下拉 $l$ 后由静止释放，若小球 $a$ 始终不动，则 $b$ 以初位置为平衡位置做简谐运动，其振幅为 $A = l$（并非 $\\frac{l}{2}$），故选项 B 错误。',
      },
      {
        id: 'step-2',
        title: '胜负手：用最高点与最低点加速度对称性锁定 $l \\le \\frac{2mg}{k}$',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '别被“原长”骗了！只有当弹簧被压缩、给 $a$ 向上的弹力大于 $mg$ 时，细线才会松弛。利用简谐运动上下两端加速度大小相等，两行就能算出临界下拉量 $l_{\\max} = \\frac{2mg}{k}$。',
        derivation:
          '当小球 $b$ 运动到最高点、小球 $a$ 刚好要向上运动（细线拉力恰好为 $0$）时，弹簧处于压缩状态，设压缩量为 $x_1$，对小球 $a$ 受力平衡有：\n' +
          '$$kx_1 = mg$$\n' +
          '此时小球 $b$ 受到向下的重力和弹簧向下的弹力，其向下的加速度大小为 $a_{\\max}$：\n' +
          '$$kx_1 + mg = ma_{\\max} \\implies a_{\\max} = 2g$$\n' +
          '根据简谐运动的对称性，小球 $b$ 在最低点刚释放时向上的加速度大小也为 $a_{\\max}$。最低点处 $b$ 相对于平衡位置的伸长量为 $l$，故合外力为 $kl$：\n' +
          '$$kl = ma_{\\max} = 2mg \\implies l = \\frac{2mg}{k}$$\n' +
          '因此：当且仅当 $l \\le \\frac{2mg}{k}$ 时，细线始终绷紧，$a$ 不动，$b$ 始终做简谐运动（D 正确，C 错误）；若 $l > \\frac{2mg}{k}$，则在到达最高点前细线松弛，小球 $a$ 会向上运动（A 正确）。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '释放前 $b$ 处于静止平衡状态，所以初始位置是平衡位置。把它下拉 $l$ 静止释放，振幅是多少？',
      },
      {
        level: 2,
        stage: '临界识别',
        prompt: '弹簧恢复原长时细线会不会松？真正让小球 $a$ 开始向上运动的临界条件，是弹簧对 $a$ 向上的弹力等于多少？',
      },
      {
        level: 3,
        stage: '对称求解',
        prompt: '在最高点临界处，对 $b$ 受力分析得加速度为 $2g$。由简谐运动上下对称性，最低点刚释放时 $b$ 的加速度也是 $2g$，写出 $kl = m\\cdot 2g$！',
      },
    ],
    microVariant: {
      title: '微变式：若小球 a 的质量改为 2m',
      statement: '若小球 $a$ 质量改为 $2m$（小球 $b$ 质量仍为 $m$），其他条件不变，则 $b$ 始终做简谐运动的临界下拉量 $l$ 是多少？',
      oralRequirement: '口述最高点处 $a$ 恰好起飞时 $b$ 的加速度以及临界 $l$。',
      referenceApproach:
        '临界时 $kx_1 = 2mg$，此时 $b$ 在最高点加速度 $a_{\\max} = \\frac{2mg + mg}{m} = 3g$。由对称性 $kl = 3mg \\implies l \\le \\frac{3mg}{k}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道双球弹簧多选题是 2025 湖北的高频错题！我们先扫掉最简单的 B：初始位置是平衡位置，下拉 $l$ 静止释放，如果 $a$ 不动，那 $b$ 的振幅是多少？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '确认振幅与临界状态',
        prompt: '若 $a$ 不动，$b$ 的振幅是多少？另外，在 $b$ 运动到最高点时，弹簧对 $a$ 的弹力达到多大，细线才会松弛让 $a$ 运动？',
        expectedKeywords: ['l', 'mg'],
        successFeedback: '太准了！振幅就是 $l$（排除 B），且弹簧向上推 $a$ 的弹力大于 $mg$ 时 $a$ 才会动（A 正确）。',
        diagnostics: {
          missed_condition: '“静止释放”意味着下拉 $l$ 处就是最低点（最大位移处），不是整个振动全长。',
          wrong_model: '弹簧恢复原长时细线拉力仍等于 $a$ 的重力 $mg$；必须压缩到向上弹力等于 $mg$ 细线才松弛。',
          tool_conversion_stuck: '对 $a$ 受力分析：$T + mg = F_{\\text{弹}}$，临界条件 $T = 0 \\implies F_{\\text{弹}} = mg$。',
          calculation_slip: '检查关键值：振幅 $l$，临界弹力 $mg$。',
        },
      },
      {
        id: 'cp-2',
        title: '用对称性求临界下拉量 l',
        prompt: '最高点临界时，小球 $b$ 同时受重力 $mg$ 和向下的弹力 $mg$，加速度是 $2g$。由对称性，最低点 $kl = m(2g)$，算出 $l$ 的上限并选出全部正确项。',
        expectedKeywords: ['2mg/k', 'AD'],
        successFeedback: '完美通关！$l \\le \\frac{2mg}{k}$，答案 AD！',
        diagnostics: {
          missed_condition: '最高点处弹簧被压缩，所以它推着 $b$ 的弹力是**向下**的，与重力同向相加！',
          wrong_model: '简谐运动在最高点与最低点加速度大小相等、方向相反，故 $kl = m\\cdot 2g$。',
          tool_conversion_stuck: '直接解 $kl = 2mg$ 得 $l = \\frac{2mg}{k}$。',
          calculation_slip: '核对选项字母：A 和 D 正确。',
        },
      },
    ],
    closingSummary: [
      '第一，从平衡位置拉离 $l$ 静止释放，振幅就是 $l$。',
      '第二，细线松弛临界是 $T = 0$（弹力等于 $a$ 的重力 $mg$），而不是弹簧刚恢复原长。',
      '第三，利用简谐运动上下两端加速度大小相等，可以免去积分与能量方程直接秒出临界 $l = \\frac{2mg}{k}$。',
    ],
    variantQuestion: '如果把 $a$ 球质量改成 $2m$（$b$ 仍为 $m$），口述临界下拉量 $l$ 的上限变成多少？',
  },
}
