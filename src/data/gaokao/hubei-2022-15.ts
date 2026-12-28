import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2022_15: GaokaoProblem = {
  id: 'prob-2022-hubei-15',
  subject: 'physics',
  year: 2022,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 15,
  totalScore: 15,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '斜向恒力拉动线框斜向进入匀强磁场与二维解耦',
  topic: 'electromagnetic-induction',
  topicLabel: '电磁感应',
  knowledgeIds: ['electricity-4-7', 'mechanics-4-2', 'mechanics-3-method-1'],
  masterModelId: 'model-induction-single-rod',
  difficulty: 4,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2022年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P19–P20',
  diagramId: 'prob-2022-hubei-15',
  stem:
    '如图所示，高度足够的匀强磁场区域下边界水平、左右边界竖直，磁场方向垂直于纸面向里。正方形单匝线框 $abcd$ 的边长 $L = 0.2\\text{ m}$、回路电阻 $R = 1.6\\times 10^{-3}\\ \\Omega$、质量 $m = 0.2\\text{ kg}$。线框平面与磁场方向垂直，线框的 $ad$ 边与磁场左边界平齐，$ab$ 边与磁场下边界的距离也为 $L$。现对线框施加与水平向右方向成 $\\theta = 45^\\circ$ 角、大小为 $4\\sqrt{2}\\text{ N}$ 的恒力 $F$，使其在图示竖直平面内由静止开始运动。从 $ab$ 边进入磁场开始，在竖直方向线框做匀速运动；$dc$ 边进入磁场时，$bc$ 边恰好到达磁场右边界。重力加速度大小取 $g = 10\\text{ m/s}^2$，求：\n' +
    '（1）$ab$ 边进入磁场前，线框在水平方向和竖直方向的加速度大小；\n' +
    '（2）磁场的磁感应强度大小和线框进入磁场的整个过程中回路产生的焦耳热；\n' +
    '（3）磁场区域的水平宽度。',
  officialAnswer:
    '（1）$a_x = 20\\text{ m/s}^2$，$a_y = 10\\text{ m/s}^2$；\n' +
    '（2）$B = 0.2\\text{ T}$，$Q = 0.4\\text{ J}$；\n' +
    '（3）$X = 1.1\\text{ m}$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2022 湖北卷解析卷 .docx（P19–P20）+ 公开原卷交叉核对 + 独立电磁感应与二维运动学验算确认。',
  targetAnimation: {
    animId: 'anim-induction-loop-field',
    presetParams: {
      dimensionPreset: 0,
      domainAxis: 0,
      loopWidth: 4.0,
      fieldWidth: 8.0,
      constantSpeed: 1.0,
      magneticB: 1.0,
    },
    presetDescription:
      '载入电磁感应线框模型仿真，观察闭合线框进入匀强磁场时的感应电动势、电流方向与安培力阻力特征',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '正交分解与牛顿第二定律',
          textbookModule: '必修一 · 相互作用与牛顿运动定律',
          coreIdea:
            '把斜向恒力 $F = 4\\sqrt{2}\\text{ N}$ 分解为水平 $F_x = 4\\text{ N}$ 与竖直 $F_y = 4\\text{ N}$，在无磁场阶段独立算出 $a_x$ 与 $a_y$。',
          knowledgeId: 'mechanics-3-method-1',
        },
        {
          name: '闭合线框切割磁感线与安培力抵消',
          textbookModule: '选择性必修二 · 电磁感应',
          coreIdea:
            '进入磁场期间，水平速度不改变磁通量，$ad$ 与 $bc$ 进入磁场等长段的电动势与水平安培力均等大反向抵消，因此只有 $ab$ 边提供有效电动势 $BLv_y$ 与竖直向下的安培力 $BIL$。',
          knowledgeId: 'electricity-4-7',
          animId: 'anim-induction-loop-field',
          animParams: {
            dimensionPreset: 0,
            domainAxis: 0,
            loopWidth: 4.0,
            fieldWidth: 8.0,
            constantSpeed: 1.0,
            magneticB: 1.0,
          },
          animLabel: '打开电磁感应线框动画',
        },
      ],
      stitchingPoints: [
        '关键物理洞见：水平方向从始至终不受安培力合力，因此全过程（进入前 + 进入中）保持恒定加速度 $a_x = 20\\text{ m/s}^2$！',
        '竖直方向的两段运动（先匀加速 $L$、再匀速 $L$）共同决定了线框的总运动时间 $t = t_1 + t_2 = 0.3\\text{ s}$，再乘进水平位移公式。',
      ],
      disguises: [
        '给线框斜向施力，让它在进入磁场时既有竖直速度又有水平速度，吓住习惯了“垂直进场”的同学；其实只要抓住“左右两边对称抵消”，二维运动立刻彻底解耦！',
      ],
    },
    conditionTable: [
      {
        signal: '恒力 $F = 4\\sqrt{2}\\text{ N}$ 与水平成 $45^\\circ$，线框质量 $0.2\\text{ kg}$',
        triggeredModel: '正交分解牛顿第二定律',
        hiddenTrap: '竖直方向要减去重力 $mg = 2\\text{ N}$，水平方向没有重力分量',
        firstAction: '写 $ma_x = F\\cos 45^\\circ$ 和 $ma_y = F\\sin 45^\\circ - mg$',
      },
      {
        signal: '从 $ab$ 边进入磁场开始，竖直方向线框做匀速运动',
        triggeredModel: '有效切割 + 竖直平衡 + 焦耳热',
        hiddenTrap: '只有 $v_y$ 改变磁通量（$ad$、$bc$ 对称抵消）；安培力大小恒为 $F_A = F_y - mg = 2\\text{ N}$',
        firstAction: '先算进入瞬间 $v_y = \\sqrt{2a_y L}$，再由 $F_A = \\frac{B^2 L^2 v_y}{R}$ 解 $B$、由 $Q = F_A L$ 解 $Q$',
      },
      {
        signal: '初始 $ad$ 齐左边界，末态 $dc$ 进入时 $bc$ 恰抵右边界',
        triggeredModel: '水平全程匀加速 + 几何边界',
        hiddenTrap: '磁场宽度 $X$ 等于线框水平位移 $x$ **加上线框边长 $L$**（别漏掉 $+L$！）',
        firstAction: '算总时间 $t = t_1 + t_2$，再写 $X = \\frac{1}{2}a_x t^2 + L$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：正交分解求进入磁场前的两向加速度',
        scorePoint: '3 分',
        derivation:
          '将恒力 $F = 4\\sqrt{2}\\text{ N}$ 沿水平和竖直方向正交分解：$F_x = F\\cos 45^\\circ = 4\\text{ N}$，$F_y = F\\sin 45^\\circ = 4\\text{ N}$。\n' +
          '在 $ab$ 边进入磁场前，线框仅受 $F$ 与重力 $mg = 2\\text{ N}$，由牛顿第二定律：\n' +
          '$$a_x = \\frac{F_x}{m} = \\frac{4}{0.2}\\text{ m/s}^2 = 20\\text{ m/s}^2$$\n' +
          '$$a_y = \\frac{F_y - mg}{m} = \\frac{4 - 2}{0.2}\\text{ m/s}^2 = 10\\text{ m/s}^2$$',
      },
      {
        id: 'step-2',
        title: '第（2）问胜负手：二维解耦识别对称抵消并求 B 与焦耳热',
        scorePoint: '6 分',
        isDecisiveMove: true,
        motivation:
          '线框斜着钻进磁场，最容易慌在“水平速度到底会不会产生感应电动势”。只要盯住磁通量：左右平移根本不改变穿入线框的磁感线条数！同时 $ad$ 与 $bc$ 在磁场内的长度时刻相等，所受水平安培力严格等大反向抵消。',
        derivation:
          '$ab$ 边刚进入磁场时，竖直速度满足 $v_y^2 = 2a_y L = 2\\times 10\\times 0.2 = 4$，故 $v_y = 2\\text{ m/s}$。\n' +
          '进入过程中，只有 $ab$ 边竖直切割贡献净电动势 $E = BLv_y$，回路电流 $I = \\frac{BLv_y}{R}$，线框所受安培力合力竖直向下：$F_A = BIL = \\frac{B^2 L^2 v_y}{R}$。\n' +
          '因竖直方向匀速运动，有：\n' +
          '$$F_y - mg - F_A = 0 \\implies F_A = 2\\text{ N}$$\n' +
          '代入 $L = 0.2\\text{ m}$、$v_y = 2\\text{ m/s}$、$R = 1.6\\times 10^{-3}\\ \\Omega$：\n' +
          '$$B = \\sqrt{\\frac{F_A R}{L^2 v_y}} = \\sqrt{\\frac{2\\times 1.6\\times 10^{-3}}{0.04\\times 2}}\\text{ T} = 0.2\\text{ T}$$\n' +
          '整个进入过程中安培力为恒力 $F_A = 2\\text{ N}$，竖直位移为 $L = 0.2\\text{ m}$，故产生的焦耳热为：\n' +
          '$$Q = W_{\\text{克安}} = F_A L = 2\\times 0.2\\text{ J} = 0.4\\text{ J}$$',
      },
      {
        id: 'step-3',
        title: '第（3）问胜负手：水平全程匀加速 + 宽含线框边长 L',
        scorePoint: '6 分',
        isDecisiveMove: true,
        motivation:
          '既然线框左右两边在磁场内的水平安培力时刻抵消，水平方向就从 $t=0$ 一直匀加速到 $dc$ 边进入磁场！只需用竖直方向两段运动算出总时间，再检查边界起点 $ad$ 与终点 $bc$ 相差一个边长 $L$。',
        derivation:
          '$ab$ 边进入磁场前，竖直匀加速用时 $t_1 = \\frac{v_y}{a_y} = \\frac{2}{10}\\text{ s} = 0.2\\text{ s}$。\n' +
          '线框进入磁场过程，竖直匀速用时 $t_2 = \\frac{L}{v_y} = \\frac{0.2}{2}\\text{ s} = 0.1\\text{ s}$。\n' +
          '总运动时间为 $t = t_1 + t_2 = 0.3\\text{ s}$。\n' +
          '因水平方向全程以 $a_x = 20\\text{ m/s}^2$ 由静止做匀加速运动，线框水平位移为：\n' +
          '$$x = \\frac{1}{2}a_x t^2 = \\frac{1}{2}\\times 20\\times 0.3^2\\text{ m} = 0.9\\text{ m}$$\n' +
          '初始时 $ad$ 边与磁场左边界平齐，末态时 $bc$ 边恰到达磁场右边界，故磁场区域的水平宽度为：\n' +
          '$$X = x + L = 0.9\\text{ m} + 0.2\\text{ m} = 1.1\\text{ m}$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '进入前分解',
        prompt: '把恒力 $F = 4\\sqrt{2}\\text{ N}$ 分解到水平和竖直两个方向，别忘了竖直方向还要减去重力 $mg$。',
      },
      {
        level: 2,
        stage: '对称抵消',
        prompt: '线框斜着进入磁场时，左右两边 $ad$、$bc$ 都在切割磁感线，它们产生的电动势方向是叠加还是抵消？水平安培力呢？',
      },
      {
        level: 3,
        stage: '总时间串联',
        prompt: '竖直方向先匀加速 $L$ 再匀速 $L$，分别算出 $t_1$ 和 $t_2$；水平方向加速度在进磁场后变了吗？',
      },
      {
        level: 4,
        stage: '边界宽度',
        prompt: '注意初始对齐左边界的是 $ad$ 边，末态到达右边界的是 $bc$ 边，磁场宽度 $X$ 除了线框水平位移 $x$ 外还要加上什么？',
      },
    ],
    microVariant: {
      title: '将恒力 F 与水平方向夹角改为 60°（保持竖直分力不变）',
      statement:
        '其他条件不变，若将恒力 $F$ 与水平方向的夹角改为 $\\theta = 60^\\circ$（保持竖直分力 $F_y = 4\\text{ N}$ 不变）。',
      oralRequirement:
        '请口述：第（2）问求出的磁感应强度 $B$ 和焦耳热 $Q$ 会变化吗？第（3）问中的磁场宽度 $X$ 会变大还是变小？',
      referenceApproach:
        '竖直分力不变，所以 $a_y$、$v_y$、$F_A$、$B$、$Q$ 和总时间 $t = 0.3\\text{ s}$ 全部不变；水平分力 $F_x = \\frac{F_y}{\\tan 60^\\circ} < 4\\text{ N}$，故 $a_x$ 变小、水平位移 $x$ 和宽度 $X$ 都变小。',
    },
  },
  coachScript: {
    openingMessage:
      '这道 2022 湖北第 15 题是一道非常漂亮的二维电磁感应题，核心只有一句话：“水平平移不改磁通量，两方向彻底解耦”。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '进入磁场前的两向加速度',
        prompt: '$F = 4\\sqrt{2}\\text{ N}$ 与水平成 $45^\\circ$，$m = 0.2\\text{ kg}$，先算出进入磁场前的 $a_x$ 和 $a_y$。',
        expectedKeywords: ['20', '10'],
        successFeedback: '正确！$F_x = F_y = 4\\text{ N}$、$mg = 2\\text{ N}$，故 $a_x = 20\\text{ m/s}^2$、$a_y = 10\\text{ m/s}^2$。',
        diagnostics: {
          missed_condition: '别忘了线框有质量 $0.2\\text{ kg}$，竖直方向重力为 $2\\text{ N}$。',
          wrong_model: '用正交分解把 $F$ 拆成水平和竖直分别列牛顿第二定律。',
          tool_conversion_stuck: '$4\\sqrt{2}\\cos 45^\\circ = 4\\text{ N}$，$4\\sqrt{2}\\sin 45^\\circ = 4\\text{ N}$。',
          calculation_slip: '$a_x = 4/0.2 = 20$，$a_y = (4-2)/0.2 = 10$。',
        },
      },
      {
        id: 'cp-2',
        title: '二维解耦求 B 与焦耳热 Q',
        prompt: '$ab$ 进入磁场时 $v_y = 2\\text{ m/s}$ 且竖直匀速。算出磁感应强度 $B$ 和整个进入过程的焦耳热 $Q$。',
        expectedKeywords: ['0.2', '0.4'],
        successFeedback: '稳！安培力恒为 $F_A = 2\\text{ N}$，解得 $B = 0.2\\text{ T}$、$Q = F_A L = 0.4\\text{ J}$。',
        diagnostics: {
          missed_condition: '$ad$ 与 $bc$ 在磁场内的等长段对称抵消，只有 $ab$ 边提供有效电动势和安培力。',
          wrong_model: '竖直匀速说明安培力等于 $F_y - mg = 2\\text{ N}$，且 $Q = W_{\\text{克安}} = F_A L$。',
          tool_conversion_stuck: '列式 $\\frac{B^2 L^2 v_y}{R} = 2$ 解出 $B$。',
          calculation_slip: '$B^2 = \\frac{2\\times 1.6\\times 10^{-3}}{0.04\\times 2} = 0.04 \\implies B = 0.2\\text{ T}$。',
        },
      },
      {
        id: 'cp-3',
        title: '全程水平匀加速求磁场宽度 X',
        prompt: '总运动时间 $t = t_1 + t_2 = 0.3\\text{ s}$。水平位移 $x$ 是多少？磁场区域水平宽度 $X$ 是多少？',
        expectedKeywords: ['0.9', '1.1'],
        successFeedback: '满分通关！水平位移 $0.9\\text{ m}$ 加上线框自身边长 $0.2\\text{ m}$，磁场宽度 $X = 1.1\\text{ m}$！',
        diagnostics: {
          missed_condition: '注意初始 $ad$ 齐左边界，末态 $bc$ 抵右边界，宽度要包含线框自身边长 $L$。',
          wrong_model: '水平安培力合力恒为零，全程保持 $a_x = 20\\text{ m/s}^2$ 匀加速。',
          tool_conversion_stuck: '用 $x = \\frac{1}{2}a_x t^2$ 算位移，再写 $X = x + L$。',
          calculation_slip: '$x = 0.5\\times 20\\times 0.09 = 0.9\\text{ m}$，$X = 0.9 + 0.2 = 1.1\\text{ m}$。',
        },
      },
    ],
    closingSummary: [
      '线框在匀强磁场中斜向运动时，先盯住磁通量变化与左右对称性，常能把二维电磁问题瞬间解耦。',
      '匀速进入磁场时安培力恒定，焦耳热直接用 $Q = F_A L$ 结算比算 $I^2Rt$ 更不易出错。',
      '凡问“区域宽度”，结尾必查首尾对齐的是线框哪两条边，严防漏加或错减一个边长 $L$。',
    ],
    variantQuestion:
      '当线框全部进入磁场（$dc$ 边刚刚越过下边界）之后，若磁场足够高且足够宽，线框在竖直和水平方向各做什么运动？请口述。',
  },
}
