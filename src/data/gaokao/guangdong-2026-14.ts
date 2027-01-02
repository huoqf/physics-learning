import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2026_14: GaokaoProblem = {
  id: 'prob-2026-guangdong-14',
  subject: 'physics',
  year: 2026,
  province: '广东',
  paper: '广东卷',
  questionNumber: 14,
  totalScore: 13,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '球形机器人双摆锤撞击挡板起跳与全程机械能损失',
  topic: 'energy-momentum',
  topicLabel: '功、能与动量',
  knowledgeIds: ['mechanics-7-5', 'mechanics-8-4', 'mechanics-2-3'],
  masterModelId: 'model-momentum-collision',
  difficulty: 4,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/广东/2026年高考物理试卷（广东）（教师版）.pdf',
  sourcePages: 'P11–P12',
  diagramId: 'prob-2026-guangdong-14',
  stem:
    '如图是一种球形机器人跳跃原理的示意图，水平横轴过球心 $O$ 点与外壳固定，外壳上的两挡板位于过 $O$ 点的水平线上，两质量均为 $m$ 的摆锤，由长均为 $R$ 的不可伸长轻绳悬挂于轴上的 $O$ 点。初始时刻，两摆锤同时以水平初速度 $v_0$ 从最低点向相反方向摆动，直至与两挡板发生碰撞，碰撞时间极短，随后带动外壳以共同速度竖直向上运动，机器人到达最高点后落回地面瞬间，外壳立即静止，两摆锤速度不变，与挡板分离，继续向下运动。已知机器人（含摆锤）总质量为 $M = 4\\text{ kg}$，$m = 1\\text{ kg}$，$R = 0.4\\text{ m}$，$v_0 = 4\\text{ m/s}$。重力加速度取 $g = 10\\text{ m/s}^2$，忽略空气阻力，摆锤可视为质点，求：\n' +
    '（1）摆锤与挡板碰撞后瞬间，机器人的动能 $E_k$；\n' +
    '（2）机器人外壳上升的最大高度 $h$；\n' +
    '（3）从摆锤开始运动到第一次外壳落地静止过程中的机械能损失 $\\Delta E$。',
  officialAnswer:
    '（1）$4\\text{ J}$；\n' +
    '（2）$0.1\\text{ m}$；\n' +
    '（3）$6\\text{ J}$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 广东卷解析版 .pdf（P9–P10）+ 公开原卷交叉核对 + 独立总账法与分段法双路径机械能验算确认。',
  targetAnimation: {
    animId: 'anim-energy-conservation',
    presetParams: {
      m: 1.0,
      g: 9.8,
      L: 4.0,
      theta0: 45,
      R: 4.0,
      mu: 0.0,
      mode: 0,
      hRef: 0.0,
    },
    presetDescription:
      '载入机械能守恒定律单摆仿真（无摩擦），直观观察摆锤上摆过程中动能与重力势能的定量转化',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '单摆上摆机械能守恒',
          textbookModule: '必修二 · 机械能守恒定律',
          coreIdea:
            '每个摆锤从最低点上摆高度 $R$ 到水平挡板处，速率减为 $v_1 = \\sqrt{v_0^2 - 2gR}$，方向恰好竖直向上。',
          knowledgeId: 'mechanics-7-5',
          animId: 'anim-energy-conservation',
          animParams: {
            m: 1.0,
            g: 9.8,
            L: 4.0,
            theta0: 45,
            R: 4.0,
            mu: 0.0,
            mode: 0,
            hRef: 0.0,
          },
          animLabel: '打开机械能守恒单摆动画',
        },
        {
          name: '对称内碰撞动量守恒与竖直上抛',
          textbookModule: '选择性必修一 · 动量守恒 + 必修一 · 竖直上抛',
          coreIdea:
            '两摆锤撞击挡板瞬间竖直方向动量守恒 $2mv_1 = Mv$（共同起跳）；随后整体竖直上抛达最大高度 $h = \\frac{v^2}{2g}$。',
          knowledgeId: 'mechanics-8-4',
          animId: 'anim-collision',
          animParams: { m1: 2, v1: 3, m2: 2, v2: 0, isElastic: 0, advancedMode: 0 },
          animLabel: '打开完全非弹性碰撞动画',
        },
      ],
      stitchingPoints: [
        '碰撞后整体起跳的初速度 $v = \\sqrt{2}\\text{ m/s}$，同时作为竖直上抛高度 $h$ 的初速度和落地瞬间摆锤的向下速度！',
        '用“双路径核验”（总账法 vs 分段损失法）锁死第（3）问答案 $\\Delta E = 6\\text{ J}$。',
      ],
      disguises: [
        '题干写“外壳立即静止，两摆锤速度不变，与挡板分离”，很多同学会误把落地后的机械能写成 $0$（算出错误的 $\\Delta E = 16\\text{ J}$），忽略了**两摆锤仍在高度 $R$ 处且保有向下的速度 $v$**！',
      ],
    },
    conditionTable: [
      {
        signal: '两摆锤从最低点以 $v_0 = 4\\text{ m/s}$ 反向摆至过 $O$ 水平挡板',
        triggeredModel: '单摆机械能守恒',
        hiddenTrap: '挡板位于过球心 $O$ 的水平线上，上摆高度恰好为绳长 $R = 0.4\\text{ m}$，到达时速度纯竖直向上',
        firstAction: '写 $\\frac{1}{2}mv_0^2 = mgR + \\frac{1}{2}mv_1^2$ 算出 $v_1 = 2\\sqrt{2}\\text{ m/s}$',
      },
      {
        signal: '碰撞时间极短，随后带动外壳以共同速度竖直向上运动',
        triggeredModel: '竖直方向动量守恒',
        hiddenTrap: '总质量 $M = 4\\text{ kg}$ 已经**包含两摆锤**（外壳自身质量是 $M - 2m = 2\\text{ kg}$）',
        firstAction: '写 $2mv_1 = Mv$ 算出 $v = \\sqrt{2}\\text{ m/s}$ 和 $E_k = \\frac{1}{2}Mv^2$',
      },
      {
        signal: '落回地面瞬间外壳立即静止，两摆锤速度不变继续向下',
        triggeredModel: '能量总账法 / 分段损失法',
        hiddenTrap: '落地瞬间**只有外壳动能归零**，两摆锤既在高度 $R$ 有重力势能 $2mgR$，又有动能 $2\\cdot\\frac{1}{2}mv^2$',
        firstAction: '分别写出初态总机械能 $16\\text{ J}$ 和末态两摆锤机械能 $10\\text{ J}$ 求差',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：上摆机械能守恒 + 竖直碰撞动量守恒',
        scorePoint: '5 分',
        derivation:
          '两摆锤从最低点摆至与 $O$ 等高的挡板处，上升高度为 $R = 0.4\\text{ m}$。对单个摆锤由机械能守恒：\n' +
          '$$\\frac{1}{2}mv_0^2 = mgR + \\frac{1}{2}mv_1^2 \\implies v_1 = \\sqrt{v_0^2 - 2gR} = \\sqrt{16 - 8}\\text{ m/s} = 2\\sqrt{2}\\text{ m/s}$$\n' +
          '到达挡板处时两摆锤速度均竖直向上。碰撞时间极短，竖直方向动量守恒：\n' +
          '$$2mv_1 = Mv \\implies v = \\frac{2\\times 1\\times 2\\sqrt{2}}{4}\\text{ m/s} = \\sqrt{2}\\text{ m/s}$$\n' +
          '碰撞后瞬间机器人的总动能为：\n' +
          '$$E_k = \\frac{1}{2}Mv^2 = \\frac{1}{2}\\times 4\\times 2\\text{ J} = 4\\text{ J}$$',
      },
      {
        id: 'step-2',
        title: '第（2）问：整体竖直上抛最大高度',
        scorePoint: '3 分',
        derivation:
          '碰撞后机器人整体以 $v = \\sqrt{2}\\text{ m/s}$ 竖直上抛，忽略空气阻力，最大高度为：\n' +
          '$$h = \\frac{v^2}{2g} = \\frac{2}{2\\times 10}\\text{ m} = 0.1\\text{ m}$$',
      },
      {
        id: 'step-3',
        title: '第（3）问胜负手：双路径核验全程机械能损失',
        scorePoint: '5 分',
        isDecisiveMove: true,
        motivation:
          '最容易算错的地方是漏算末态摆锤的重力势能或动能。用“初末总账法”算完一遍，再用“两处碰撞各损多少”复核一遍，两头都等于 $6\\text{ J}$ 就绝对稳妥！',
        derivation:
          '• **方法一（总账法）**：取摆锤最低点为重力势能零点。初始时两摆锤总机械能为：\n' +
          '$$E_{\\text{初}} = 2\\times\\frac{1}{2}mv_0^2 = 16\\text{ J}$$\n' +
          '外壳落回地面静止瞬间，两摆锤位于高度 $R$ 处且保有向下的速度 $v = \\sqrt{2}\\text{ m/s}$，剩余机械能为：\n' +
          '$$E_{\\text{末}} = 2\\left(mgR + \\frac{1}{2}mv^2\\right) = 2\\times(4 + 1)\\text{ J} = 10\\text{ J}$$\n' +
          '故全程机械能损失为：\n' +
          '$$\\Delta E = E_{\\text{初}} - E_{\\text{末}} = 16\\text{ J} - 10\\text{ J} = 6\\text{ J}$$\n' +
          '• **方法二（分段复核）**：摆锤撞挡板损失 $\\Delta E_1 = 2\\cdot\\frac{1}{2}mv_1^2 - \\frac{1}{2}Mv^2 = 8 - 4 = 4\\text{ J}$；外壳（质量 $M - 2m = 2\\text{ kg}$）落地静止损失 $\\Delta E_2 = \\frac{1}{2}(M - 2m)v^2 = 2\\text{ J}$；合计 $\\Delta E_1 + \\Delta E_2 = 6\\text{ J}$。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '上摆求速',
        prompt: '摆锤从最低点摆到过球心 $O$ 的水平挡板处，升高了多少？先用机械能守恒求出碰前竖直速度 $v_1$。',
      },
      {
        level: 2,
        stage: '起跳动量',
        prompt: '两摆锤同时撞挡板带动外壳起跳，注意总质量 $M = 4\\text{ kg}$ 已包含两摆锤，用动量守恒求共同起跳速度 $v$。',
      },
      {
        level: 3,
        stage: '能量去向',
        prompt: '整个过程只有两处非弹性碰撞损失机械能：摆锤撞挡板一次、外壳撞地面一次！试分别算一下这两处各损了多少焦耳？',
      },
    ],
    microVariant: {
      title: '若两摆锤质量仍为 m，但外壳本身质量增大为 4 kg',
      statement:
        '其他条件不变，将机器人（含摆锤）总质量改为 $M\' = 6\\text{ kg}$（其中两摆锤仍各为 $1\\text{ kg}$）。',
      oralRequirement:
        '请口述：此时机器人起跳速度 $v\'$ 和上升最大高度 $h\'$ 各变为原来的几分之几？',
      referenceApproach:
        '碰前两摆锤速度 $v_1$ 不变，由 $2mv_1 = M\'v\'$ 得起跳速度 $v\' = \\frac{4}{6}v = \\frac{2}{3}v$；竖直上抛最大高度 $h\' = \\frac{v\'^2}{2g} = \\frac{4}{9}h$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道 2026 广东第 14 题是球形机器人的跳跃物理模型，一共两段碰撞、一段上抛。抓准能量损失位置，一步就能通关！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '上摆求碰前速与起跳动能',
        prompt: '摆锤从最低点摆到与 $O$ 等高挡板（高 $0.4\\text{ m}$），碰前速率 $v_1$ 是多少？撞后整体速度 $v$ 和动能 $E_k$ 各是多少？',
        expectedKeywords: ['2√2', '√2', '4'],
        successFeedback: '精准！$v_1 = 2\\sqrt{2}\\text{ m/s}$，$v = \\sqrt{2}\\text{ m/s}$，起跳动能 $E_k = 4\\text{ J}$。',
        diagnostics: {
          missed_condition: '总质量 $M = 4\\text{ kg}$ 已包含两摆锤。',
          wrong_model: '摆锤上摆用机械能守恒，撞击挡板用竖直方向动量守恒 $2mv_1 = Mv$。',
          tool_conversion_stuck: '$v_1 = \\sqrt{4^2 - 2\\times 10\\times 0.4} = 2\\sqrt{2}\\text{ m/s}$。',
          calculation_slip: '$E_k = \\frac{1}{2}\\times 4\\times (\\sqrt{2})^2 = 4\\text{ J}$。',
        },
      },
      {
        id: 'cp-2',
        title: '最大高度 h',
        prompt: '整体以 $v = \\sqrt{2}\\text{ m/s}$ 竖直上抛，外壳上升的最大高度 $h$ 是多少？',
        expectedKeywords: ['0.1'],
        successFeedback: '正确！$h = \\frac{v^2}{2g} = 0.1\\text{ m}$。',
        diagnostics: {
          missed_condition: '重力加速度 $g = 10\\text{ m/s}^2$。',
          wrong_model: '竖直上抛最大高度公式 $h = \\frac{v^2}{2g}$。',
          tool_conversion_stuck: '代入 $v^2 = 2$ 与 $2g = 20$。',
          calculation_slip: '$h = \\frac{2}{20} = 0.1\\text{ m}$。',
        },
      },
      {
        id: 'cp-3',
        title: '全程机械能损失 ΔE',
        prompt: '整个过程机械能损失发生在摆锤撞挡板和外壳撞地面两处，总损失 $\\Delta E$ 是多少焦耳？',
        expectedKeywords: ['6'],
        successFeedback: '满分通关！撞挡板损 $4\\text{ J}$ + 外壳撞地损 $2\\text{ J}$ = $6\\text{ J}$（总账法 $16 - 10 = 6\\text{ J}$ 一致）。',
        diagnostics: {
          missed_condition: '落地瞬间**两摆锤速度不变继续向下**，只有外壳动能归零！',
          wrong_model: '不要用 $16\\text{ J} - 0$；初态 $16\\text{ J}$，末态两摆锤势能 $8\\text{ J}$ + 动能 $2\\text{ J} = 10\\text{ J}$。',
          tool_conversion_stuck: '亦可直接算两处碰撞损失：$\\Delta E_1 = 8 - 4 = 4\\text{ J}$，$\\Delta E_2 = \\frac{1}{2}(4-2)(\\sqrt{2})^2 = 2\\text{ J}$。',
          calculation_slip: '$4 + 2 = 6\\text{ J}$。',
        },
      },
    ],
    closingSummary: [
      '多物体系统题先分清“总质量 $M$ 是否包含内部子物体质量”，避免动量守恒分母写错。',
      '求全程机械能损失优先用“分段法”——找出每一处非弹性碰撞或摩擦分别损了多少，再用“初末总账法”交叉核对。',
      '“外壳立即静止，内部物体速度不变”意味着末态只有外壳的动能归零，切勿清空整套系统的机械能。',
    ],
    variantQuestion:
      '机器人外壳落回地面静止后，两摆锤带着速度继续向下摆回最低点，它们的速率还会回到最初的 $4\\text{ m/s}$ 吗？请口述判断依据。',
  },
}
