import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2026_11: GaokaoProblem = {
  id: 'prob-2026-guangdong-11',
  subject: 'physics',
  year: 2026,
  province: '广东',
  paper: '广东卷',
  questionNumber: 11,
  totalScore: 7,
  category: 'experiment',
  questionFormat: 'experiment',
  title: '发光薄膜冲击压缩时间的频闪测速与动量定理估测实验',
  topic: 'vibration-modern-experiment',
  topicLabel: '振动·近代·实验',
  knowledgeIds: ['experiment-1-1', 'mechanics-8-3'],
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/广东/2026年高考物理试卷（广东）（教师版）.pdf',
  sourcePages: 'P7–P9',
  diagramId: 'prob-2026-guangdong-11',
  stem:
    '某科技小组设计了测量薄膜压缩时间的实验，图 a 为装置示意图。\n' +
    '（1）实验原理。\n' +
    '某种薄膜受到小球冲击时会发光，通过测量发光光谱的相对光强峰值 $I_p$，可得最大冲击力 $F$，结合动量定理可估测薄膜压缩时间 $t$。\n' +
    '（2）实验操作及数据处理。\n' +
    '①称量小球质量，记录质量 $m$。\n' +
    '②断开电磁铁电源，使小球从薄膜正上方自由下落。拍摄小球下落过程的视频。\n' +
    '③图 b 为利用视频处理软件得到的小球接触薄膜瞬间前连续 $3$ 个时刻的位置图。分别测量图中的距离 $s_1$ 和 $s_2$，可得 $s_1$ 为 ______ $\\text{cm}$，$s_2$ 为 $6.66\\text{ cm}$。相邻两个位置的时间间隔为 $T$，则小球在 $B$ 位置处的速度 $v_1 =$ ______（用 $s_1$、$s_2$ 和 $T$ 表示）；与薄膜接触前瞬间，小球在 $C$ 位置处的速度 $v_2 =$ ______（用 $s_1$、$s_2$ 和 $T$ 表示）。\n' +
    '④用光谱仪测得薄膜受到冲击时发光光谱的 $I_p$ 为 $158\\text{ a.u.}$。图 c 为已知的 $F\\text{-}I_p$ 关系图像，可读得 $F$ 为 ______ $\\text{N}$。\n' +
    '⑤$m = 30.0\\text{ g}$，$T = 0.02\\text{ s}$，由动量定理可估测薄膜压缩时间 $t = \\frac{2mv_2}{F}$，将数据代入可得 $t =$ ______ $\\text{s}$（结果保留 $3$ 位有效数字）。',
  officialAnswer:
    '③ $6.26$，$\\frac{s_1 + s_2}{2T}$，$\\frac{3s_2 - s_1}{2T}$；\n' +
    '④ $100$；\n' +
    '⑤ $2.06\\times 10^{-3}$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 广东卷教师版 .pdf（P7–P9）+ 公开原卷交叉核对 + 独立物理验算确认（v₂=(3×0.0666-0.0626)/0.04=3.43 m/s，t=2×0.0300×3.43/100=2.058×10⁻³ s≈2.06×10⁻³ s）。',
  targetAnimation: {
    animId: 'anim-mechanics-experiment-base',
    presetParams: { mode: 0, v0: 1.0, a: 1.5, freq: 50, d: 0.01 },
    presetDescription: '载入纸带/频闪测速基础实验仿真，回顾中间时刻瞬时速度与逐差法公式',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '频闪/纸带运动学公式',
          textbookModule: '必修一 · 匀变速直线运动的研究',
          coreIdea: '中间时刻速度等于平均速度 $v_B = \\frac{s_1 + s_2}{2T}$，结合逐差法 $s_2 - s_1 = gT^2$ 外推末端速度 $v_C = v_B + gT = \\frac{3s_2 - s_1}{2T}$。',
          knowledgeId: 'experiment-1-1',
          animId: 'anim-mechanics-experiment-base',
          animParams: { mode: 0, v0: 1.0, a: 1.5, freq: 50, d: 0.01 },
          animLabel: '打开纸带测速基础动画',
        },
        {
          name: '动量定理估测冲击时间',
          textbookModule: '选择性必修一 · 动量定理',
          coreIdea: '冲击力远大于重力时，题给近似公式 $t = \\frac{2mv_2}{F}$，代入国际单位即可算出毫秒级压缩时间。',
          knowledgeId: 'mechanics-8-3',
        },
      ],
      stitchingPoints: [
        '把新材料“应力发光薄膜”测力传感器与最经典的刻度尺估读、纸带测速和动量定理无缝串联。',
      ],
      disguises: [
        '图 b 中毫米刻度尺是竖直摆放且零点在下方（数字自下而上增大），读取时必须估读到 $0.01\\text{ cm}$ 再作差；质量 $m = 30.0\\text{ g}$ 须先换算为 $0.0300\\text{ kg}$。',
      ],
    },
    conditionTable: [
      {
        signal: '图 b 放大镜刻度尺：$A$ 对应 $26.26\\text{ cm}$，$B$ 对应 $20.00\\text{ cm}$',
        triggeredModel: '毫米刻度尺估读（分度值 $1\\text{ mm}$）',
        hiddenTrap: '漏写估读位或忘记做差',
        firstAction: '算 $s_1 = 26.26 - 20.00 = 6.26\\text{ cm}$',
      },
      {
        signal: '求末位置 $C$ 的速度 $v_2$（用 $s_1, s_2, T$ 表示）',
        triggeredModel: '$v_2 = v_1 + aT$ 与 $\\Delta s = aT^2$',
        hiddenTrap: '把 $v_2$ 误写成 $\\frac{s_2}{T}$ 或 $\\frac{s_1 + s_2}{2T}$',
        firstAction: '先写 $v_1 = \\frac{s_1 + s_2}{2T}$，再加 $\\frac{s_2 - s_1}{T}$',
      },
      {
        signal: '$m = 30.0\\text{ g}$，$T = 0.02\\text{ s}$，$F = 100\\text{ N}$',
        triggeredModel: '代入 $t = \\frac{2mv_2}{F}$ 并统一国际单位',
        hiddenTrap: '忘记将 $\\text{g}$ 换算为 $\\text{kg}$、$\\text{cm}$ 换算为 $\\text{m}$',
        firstAction: '先算出 $v_2 = 3.43\\text{ m/s}$，再算 $t$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '刻度尺读数与推导 v₁、v₂',
        scorePoint: '4 分',
        derivation:
          '③ 毫米刻度尺分度值为 $1\\text{ mm}$，须估读到 $0.1\\text{ mm}$（即 $0.01\\text{ cm}$）。由图 b 两处放大图读得位置 $A$ 为 $26.26\\text{ cm}$、位置 $B$ 为 $20.00\\text{ cm}$，故：\n' +
          '$$s_1 = 26.26\\,\\text{cm} - 20.00\\,\\text{cm} = 6.26\\,\\text{cm}$$\n' +
          '$B$ 为 $A$ 到 $C$ 的中间时刻，故 $v_1 = \\frac{s_1 + s_2}{2T}$。\n' +
          '由匀变速直线运动规律 $s_2 - s_1 = gT^2$ 及 $v_2 = v_1 + gT$，联立得：\n' +
          '$$v_2 = \\frac{s_1 + s_2}{2T} + \\frac{s_2 - s_1}{T} = \\frac{3s_2 - s_1}{2T}$$',
      },
      {
        id: 'step-2',
        title: '胜负手：读图取力并统一国际单位算出毫秒级 t',
        scorePoint: '3 分',
        isDecisiveMove: true,
        motivation:
          '最后一步最易丢分的是单位换算和有效数字！把 $s_1, s_2$ 化成米、$m$ 化成千克，一步步算出 $v_2 = 3.43\\text{ m/s}$，再代进 $t = \\frac{2mv_2}{F}$ 就能稳拿 3 位有效数字。',
        derivation:
          '④ 由图 c 的 $F\\text{-}I_p$ 图像可知，当 $I_p = 158\\text{ a.u.}$ 时，对应最大冲击力 $F = 100\\text{ N}$。\n' +
          '⑤ 将 $s_1 = 0.0626\\text{ m}$，$s_2 = 0.0666\\text{ m}$，$T = 0.02\\text{ s}$ 代入得：\n' +
          '$$v_2 = \\frac{3 \\times 0.0666 - 0.0626}{2 \\times 0.02}\\,\\text{m/s} = \\frac{0.1372}{0.04}\\,\\text{m/s} = 3.43\\,\\text{m/s}$$\n' +
          '再将 $m = 0.0300\\text{ kg}$、$F = 100\\text{ N}$ 代入题给公式：\n' +
          '$$t = \\frac{2mv_2}{F} = \\frac{2 \\times 0.0300 \\times 3.43}{100}\\,\\text{s} = 2.058\\times 10^{-3}\\,\\text{s} \\approx 2.06\\times 10^{-3}\\,\\text{s}$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '刻度尺作差',
        prompt: '读出图 b 中 $A$ 和 $B$ 的放大刻度值（保留到小数点后两位 $\\text{cm}$），相减得到 $s_1$。',
      },
      {
        level: 2,
        stage: '外推末速度',
        prompt: '先用中间时刻速度写出 $v_1$，再利用 $s_2 - s_1 = aT^2$ 把 $v_2 = v_1 + aT$ 全部用 $s_1, s_2, T$ 表示。',
      },
      {
        level: 3,
        stage: '单位换算',
        prompt: '别忘了把 $s_1, s_2$ 换成米、把 $m = 30.0\\text{ g}$ 换成 $\\text{kg}$，最后结果保留 $3$ 位有效数字。',
      },
    ],
    microVariant: {
      title: '微变式：校验该小球的实测加速度',
      statement: '根据题中 $s_1 = 6.26\\text{ cm}$、$s_2 = 6.66\\text{ cm}$、$T = 0.02\\text{ s}$，估算小球下落的加速度大小。',
      oralRequirement: '口述逐差法算出的加速度并与重力加速度对比。',
      referenceApproach:
        '$a = \\frac{s_2 - s_1}{T^2} = \\frac{0.0040}{0.0004}\\,\\text{m/s}^2 = 10\\,\\text{m/s}^2$，与自由落体加速度 $g$ 高度吻合。',
    },
  },
  coachScript: {
    openingMessage:
      '这道力学创新实验把应力发光薄膜与经典的纸带测速结合起来，跟着步骤稳步拿分！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '推导 v₁ 和 v₂',
        prompt: '已知 $s_1 = 6.26\\text{ cm}$、$s_2$ 与时间间隔 $T$，请写出 $B$ 点速度 $v_1$ 和末位置 $C$ 速度 $v_2$ 的表达式。',
        expectedKeywords: ['s1+s2', '3s2-s1'],
        successFeedback: '非常漂亮！$v_1 = \\frac{s_1 + s_2}{2T}$，$v_2 = v_1 + \\frac{s_2 - s_1}{T} = \\frac{3s_2 - s_1}{2T}$。',
        diagnostics: {
          missed_condition: '连续三点 $A, B, C$ 中，$B$ 是中间时刻。',
          wrong_model: '用逐差法 $s_2 - s_1 = gT^2$ 求加速度。',
          tool_conversion_stuck: '通分 $\\frac{s_1 + s_2}{2T} + \\frac{2s_2 - 2s_1}{2T}$ 即可化简。',
          calculation_slip: '分子化简结果是 $3s_2 - s_1$。',
        },
      },
      {
        id: 'cp-2',
        title: '算 v₂ 与压缩时间 t',
        prompt: '图 c 读出 $F = 100\\text{ N}$。代入国际单位算出 $v_2$ 和最终的压缩时间 $t$（保留 3 位有效数字）。',
        expectedKeywords: ['3.43', '2.06'],
        successFeedback: '满分通关！$v_2 = 3.43\\text{ m/s}$，$t \\approx 2.06\\times 10^{-3}\\text{ s}$！',
        diagnostics: {
          missed_condition: '注意 $m = 30.0\\text{ g} = 0.0300\\text{ kg}$，长度要换成米。',
          wrong_model: '代入题给 $t = \\frac{2mv_2}{F}$ 计算。',
          tool_conversion_stuck: '先算 $v_2 = \\frac{0.1998 - 0.0626}{0.04} = 3.43\\text{ m/s}$。',
          calculation_slip: '$2.058\\times 10^{-3}\\text{ s}$ 四舍五入保留三位有效数字为 $2.06\\times 10^{-3}\\text{ s}$。',
        },
      },
    ],
    closingSummary: [
      '第一，毫米刻度尺读数永远估读到 $0.01\\text{ cm}$，并注意数字增大的方向。',
      '第二，由 $v_1 = \\frac{s_1+s_2}{2T}$ 和 $s_2-s_1=aT^2$ 推出的 $v_2 = \\frac{3s_2-s_1}{2T}$ 是考场高频结论。',
      '第三，最后代数值时先统一国际单位（$\\text{g}\\to\\text{kg}$、$\\text{cm}\\to\\text{m}$），并严格按要求保留有效数字。',
    ],
    variantQuestion:
      '用题中 $s_1$、$s_2$ 和 $T$ 快速算一下小球下落的加速度是多少？看看合不合理。',
  },
}
