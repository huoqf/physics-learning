import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2026_10: GaokaoProblem = {
  id: 'prob-2026-hunan-10',
  subject: 'physics',
  year: 2026,
  province: '湖南',
  paper: '湖南卷',
  questionNumber: 10,
  totalScore: 5,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '环形管道磁悬浮带电小球的洛伦兹力平衡、冲量与倍速弹力',
  topic: 'magnetism-fields',
  topicLabel: '磁场与粒子运动',
  knowledgeIds: ['electricity-3-2', 'mechanics-5-5', 'mechanics-8-3'],
  masterModelId: 'model-circular-critical',
  difficulty: 4,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖南/2026年高考物理试卷（湖南）（教师版）.pdf',
  sourcePages: 'P6–P7',
  diagramId: 'prob-2026-hunan-10',
  stem:
    '某小组设计了一磁悬浮装置。如图，环形通电线圈固定在水平面上，其上方固定一半径为 $R$ 的环形细管道，管道任意处磁场方向与竖直方向夹角为 $45^\\circ$。质量为 $m$ 的带正电小球在环形管道中以某一速率做匀速圆周运动，此时小球与管道间无弹力，重力加速度为 $g$。下列说法正确的是（　　）\n\n' +
    'A. 从管道上方俯视，小球沿顺时针方向做圆周运动\n' +
    'B. 小球做圆周运动的周期为 $\\pi\\sqrt{\\frac{R}{g}}$\n' +
    'C. 小球做圆周运动的半个周期内洛伦兹力的冲量大小为 $m\\sqrt{(2 + \\pi^2)gR}$\n' +
    'D. 若小球的绕行方向不变，速率为其做匀速圆周运动速率的 $2$ 倍，则小球与管道间的弹力大小为 $\\sqrt{5}mg$',
  officialAnswer: 'AD',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 湖南卷教师版 .pdf（P6–P7）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-lorentz-force',
    presetParams: { mode: 0, q: 1.0, m: 1.0, v0: 10.0, B: 1.0, keepTrack: 1, showHandRule: 1 },
    presetDescription: '载入洛伦兹力与左手定则仿真，辅助核验磁场斜向上向外时的圆周绕行方向',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '安培定则与左手定则',
          textbookModule: '必修三 · 磁场 磁感线 / 选择性必修二 · 洛伦兹力',
          coreIdea: '由俯视逆时针电流判断上方磁场斜向上且向外扩散；要使洛伦兹力斜向上指向轴线（平衡重力并提供向心力），正电荷须俯视顺时针运动。',
          knowledgeId: 'electricity-3-2',
          animId: 'anim-lorentz-force',
          animParams: { mode: 0, q: 1.0, m: 1.0, v0: 10.0, B: 1.0, keepTrack: 1, showHandRule: 1 },
          animLabel: '打开洛伦兹力仿真',
        },
        {
          name: '匀速圆周运动正交分解',
          textbookModule: '必修二 · 向心力',
          coreIdea: '无弹力时洛伦兹力竖直分量平衡重力 $mg$，水平径向分量提供向心力 $m\\frac{v^2}{R}$；因磁场与竖直成 $45^\\circ$，两分量相等。',
          knowledgeId: 'mechanics-5-5',
        },
        {
          name: '动量定理求变力冲量矢量合成',
          textbookModule: '选择性必修一 · 动量定理',
          coreIdea: '半周期内水平方向速度反向，水平冲量大小等于动量变化大小 $2mv$；竖直方向洛伦兹力分力大小恒定为 $mg$，竖直冲量大小为 $mg\\frac{T}{2}$。',
          knowledgeId: 'mechanics-8-3',
        },
      ],
      stitchingPoints: [
        '把三维磁感线（斜向上向外 $45^\\circ$）与洛伦兹力（垂直于 $\\vec{B}$ 和 $\\vec{v}$）耦合，同时考查方向判断、周期、冲量合成与变速弹力。',
      ],
      disguises: [
        'C 选项故意把 $2^2 = 4$ 写成 $2$，D 选项容易忘记速率变 $2$ 倍时洛伦兹力变 $2$ 倍而向心力变 $4$ 倍。',
      ],
    },
    conditionTable: [
      {
        signal: '环形通电线圈俯视逆时针，管道处磁场斜向上向外与竖直成 $45^\\circ$',
        triggeredModel: '左手定则 + 正交分解',
        hiddenTrap: '把磁场与竖直的 $45^\\circ$ 角和洛伦兹力与竖直的 $45^\\circ$ 角混为一谈（因 $\\sin 45^\\circ = \\cos 45^\\circ$ 恰好数值相等）',
        firstAction: '画出过球心和轴线的径向剖面图，标出斜向上指向轴线的 $\\vec{F}_{\\text{洛}}$',
      },
      {
        signal: '半个周期内洛伦兹力的冲量大小',
        triggeredModel: '动量定理（水平）+ 恒力冲量（竖直）+ 矢量合成',
        hiddenTrap: '把水平动量变化大小误算成 $mv$ 而非 $2mv$',
        firstAction: '分别算 $I_r = 2mv$、$I_z = mg\\frac{T}{2}$，再算 $\\sqrt{I_r^2 + I_z^2}$',
      },
      {
        signal: '绕行方向不变，速率变为 $2v$',
        triggeredModel: '重新正交分解求弹力分量',
        hiddenTrap: '误以为速率翻倍弹力只是竖直或只是水平',
        firstAction: '竖直 $F_{Nz} = 2mg - mg = mg$（向下），水平 $F_{Nr} = 4mg - 2mg = 2mg$（向心）',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '方向判断与无弹力平衡求 v、T（判 A、B）',
        scorePoint: '基础方程',
        derivation:
          '由安培定则，水平环形线圈俯视逆时针电流在其上方管道处产生斜向上且向外（与竖直方向成 $45^\\circ$）的磁场 $B$。\n' +
          '小球与管道无弹力，洛伦兹力必须斜向上且指向圆心（同时平衡重力并提供向心力）。由左手定则，从上方俯视带正电小球沿**顺时针**方向运动，故 A 正确。\n' +
          '因 $\\vec{v}$ 垂直于径向剖面，$\\vec{F}_{\\text{洛}}$ 垂直于 $\\vec{B}$，其与竖直方向夹角亦为 $45^\\circ$。由平衡与向心力公式：\n' +
          '$$qvB\\sin 45^\\circ = mg, \\quad qvB\\cos 45^\\circ = m\\frac{v^2}{R}$$\n' +
          '联立解得 $v = \\sqrt{gR}$，周期为：\n' +
          '$$T = \\frac{2\\pi R}{v} = 2\\pi\\sqrt{\\frac{R}{g}}$$\n' +
          '故 B 错误。',
      },
      {
        id: 'step-2',
        title: '胜负手：半周期冲量矢量合成与倍速弹力分解（判 C、D）',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '洛伦兹力方向时刻在变，不能直接乘时间算冲量，必须拆成水平与竖直两个方向：水平方向由动量定理得 $\\Delta p = 2mv$，竖直方向洛伦兹力分力大小恒等于 $mg$！速率翻倍后同样分两轴求弹力再勾股合成。',
        derivation:
          'C．半个周期内，小球速度反向，水平方向上由动量定理得洛伦兹力水平冲量大小为：\n' +
          '$$I_x = |\\Delta p| = |-mv - mv| = 2m\\sqrt{gR}$$\n' +
          '竖直方向洛伦兹力分力恒为 $mg$（向上），竖直冲量大小为：\n' +
          '$$I_y = mg \\cdot \\frac{T}{2} = \\pi m\\sqrt{gR}$$\n' +
          '故合冲量大小为：\n' +
          '$$I = \\sqrt{I_x^2 + I_y^2} = m\\sqrt{(4 + \\pi^2)gR}$$\n' +
          'C 项写成 $2 + \\pi^2$，故 C 错误。\n' +
          'D．当速率变为 $2v$ 且绕行方向不变时，洛伦兹力大小变为原来的 $2$ 倍，其竖直分力与水平分力均为 $2mg$。\n' +
          '竖直方向：$mg + F_{Ny} = 2mg \\implies F_{Ny} = mg$（竖直向下）；\n' +
          '水平径向：$2mg + F_{Nx} = m\\frac{(2v)^2}{R} = 4mg \\implies F_{Nx} = 2mg$（指向圆心）。\n' +
          '故管道对小球的弹力大小为 $F_N = \\sqrt{F_{Ny}^2 + F_{Nx}^2} = \\sqrt{1 + 4}\\,mg = \\sqrt{5}mg$，D 正确。\n' +
          '故选 AD。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '方向判定',
        prompt: '在管道最左侧画剖面：磁场斜向左上 $45^\\circ$，重力竖直向下，要使洛伦兹力斜向右上提供向心力和升力，用左手定则判断小球速度向里还是向外？',
      },
      {
        level: 2,
        stage: '速度与周期',
        prompt: '无弹力时 $qvB\\sin 45^\\circ = mg$、$qvB\\cos 45^\\circ = m\\frac{v^2}{R}$，两式相除立刻得到什么？',
      },
      {
        level: 3,
        stage: '冲量合成',
        prompt: '半个周期内水平速度从 $+v$ 变为 $-v$，水平冲量大小是 $mv$ 还是 $2mv$？再与竖直冲量 $mg\\frac{T}{2}$ 勾股合成。',
      },
      {
        level: 4,
        stage: '倍速弹力',
        prompt: '速率变成 $2v$ 时，洛伦兹力分力变成 $2mg$，但所需向心力变成 $4mg$。分别算竖直和水平需要补多少弹力。',
      },
    ],
    microVariant: {
      title: '微变式：若速率减为原速率的一半',
      statement: '若小球绕行方向不变，速率变为 $\\frac{v}{2}$，求管道对小球的弹力大小。',
      oralRequirement: '口述竖直与水平方向的弹力分力及合力大小。',
      referenceApproach:
        '洛伦兹力两分力均变为 $\\frac{1}{2}mg$，所需向心力变为 $\\frac{1}{4}mg$；竖直需向上弹力 $F_{Ny} = \\frac{1}{2}mg$，水平需向外弹力 $F_{Nx} = \\frac{1}{4}mg$，合力 $F_N = \\frac{\\sqrt{5}}{4}mg$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道磁悬浮多选题综合度很高，别一口气看四个选项，先拿稳无弹力匀速圆周运动的速度 $v$ 和周期 $T$。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '判断方向与周期',
        prompt: '从上方俯视小球沿顺时针还是逆时针运动？由无弹力条件解出 $v$ 和周期 $T$，B 对吗？',
        expectedKeywords: ['顺时针', '错', '2π'],
        successFeedback: '稳！俯视顺时针（A 对）；$v = \\sqrt{gR}$，$T = 2\\pi\\sqrt{\\frac{R}{g}}$（B 错）。',
        diagnostics: {
          missed_condition: '洛伦兹力须斜向上指向圆心，才能同时平衡重力和提供向心力。',
          wrong_model: '用左手定则时四指指向正电荷运动方向，磁感线穿掌心。',
          tool_conversion_stuck: '两式相除得 $v^2/R = g$，再算 $T = 2\\pi R / v$。',
          calculation_slip: '周期公式系数是 $2\\pi$，不是 $\\pi$。',
        },
      },
      {
        id: 'cp-2',
        title: '计算倍速弹力与核对 C、D',
        prompt: '速率变为 $2v$ 时，洛伦兹力竖直/水平分力各为 $2mg$，向心力需 $4mg$。求管道弹力大小并选出最终答案。',
        expectedKeywords: ['√5', 'AD'],
        successFeedback: '满分通关！$F_{Ny} = mg$、$F_{Nx} = 2mg$，合成得 $\\sqrt{5}mg$；C 漏了 $2^2=4$，故答案是 AD。',
        diagnostics: {
          missed_condition: '速率翻倍时洛伦兹力变 $2$ 倍，但向心力 $mv^2/R$ 变 $4$ 倍。',
          wrong_model: '分别在竖直方向和水平径向求弹力分力，再做勾股合成。',
          tool_conversion_stuck: '$F_N = \\sqrt{(2mg - mg)^2 + (4mg - 2mg)^2}$。',
          calculation_slip: '$\\sqrt{1 + 4} = \\sqrt{5}$，正确选项为 AD。',
        },
      },
    ],
    closingSummary: [
      '第一，三维洛伦兹力问题先画过轴线的径向剖面，把方向和角度一次性看清。',
      '第二，变力冲量优先分轴：水平用动量定理（半周反向是 $2mv$），竖直用恒力乘时间。',
      '第三，速率变为 $k$ 倍时，洛伦兹力按 $k$ 倍变，向心力按 $k^2$ 倍变，弹力分轴补差再合成。',
    ],
    variantQuestion:
      '如果小球速率变为原来的一半（$\\frac{v}{2}$），口述此时管道对小球的竖直和水平弹力各是多少？',
  },
}
