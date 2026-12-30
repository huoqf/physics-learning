import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2025_15: GaokaoProblem = {
  id: 'prob-2025-guangdong-15',
  subject: 'physics',
  year: 2025,
  province: '广东',
  paper: '广东卷',
  questionNumber: 15,
  totalScore: 16,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '颗粒碰撞荷电特性：重力电场复合运动与二次碰板分类讨论',
  topic: 'electrostatics-circuits',
  topicLabel: '静电场与电路',
  knowledgeIds: ['electricity-1-3', 'mechanics-5-1', 'mechanics-7-1'],
  masterModelId: 'model-alternating-field',
  difficulty: 5,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/广东/2025年高考物理试卷（广东）（教师版）.pdf',
  sourcePages: 'P14–P15',
  diagramId: 'prob-2025-guangdong-15',
  stem:
    '如图是研究颗粒碰撞荷电特性装置的简化图。两块水平绝缘平板与两块竖直的平行金属平板相接。金属平板之间接高压电源产生匀强电场。一带电颗粒从上方绝缘平板左端 $A$ 点处，由静止开始向右下方运动，与下方绝缘平板在 $B$ 点处碰撞，碰撞时电荷量改变，反弹后离开下方绝缘平板瞬间，颗粒的速度与所受合力垂直，其水平分速度与碰前瞬间相同，竖直分速度大小变为碰前瞬间的 $k$ 倍（$k < 1$）。已知颗粒质量为 $m$，两绝缘平板间的距离为 $h$，两金属平板间的距离为 $d$，$B$ 点与左平板的距离为 $l$，电源电压为 $U$，重力加速度为 $g$。忽略空气阻力和电场的边缘效应。求：\n' +
    '（1）颗粒碰撞前的电荷量 $q$；\n' +
    '（2）颗粒在 $B$ 点碰撞后的电荷量 $Q$；\n' +
    '（3）颗粒从 $A$ 点开始运动到第二次碰撞过程中，电场力对它做的功 $W$。',
  officialAnswer:
    '（1）$q = \\frac{mgdl}{Uh}$；（2）$Q = \\frac{kmgdh}{Ul}$；（3）若 $(4k + 1)l + \\frac{4k^3 h^2}{l} \\le d$，则 $W = \\frac{mgl^2}{h} + 4k^2 mgh + \\frac{4k^4 mgh^3}{l^2}$；若 $(4k + 1)l + \\frac{4k^3 h^2}{l} > d$，则 $W = \\frac{mgl^2}{h} + \\frac{kmgh(d - l)}{l}$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 广东卷教师版 .pdf（P14–P15）+ 原扫描参考答案卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-charge-in-efield',
    presetParams: { U: 200, v0: 4, q: 1, useGravity: 1 },
    presetDescription: '载入带电粒子在匀强电场中运动动画（开启重力），观察重力与水平电场叠加后的直线与斜抛运动',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '重力与水平电场叠加的匀加速直线运动',
          textbookModule: '必修三 · 带电粒子在电场中的运动',
          coreIdea: '从静止释放，竖直自由落体 $h = \\frac{1}{2}gt^2$、水平匀加速 $l = \\frac{1}{2}at^2$，两式比值直接得 $a/g = l/h$。',
          knowledgeId: 'electricity-1-3',
          animId: 'anim-charge-in-efield',
          animParams: { U: 200, v0: 4, q: 1, useGravity: 1 },
          animLabel: '打开带电粒子在电场中运动动画',
        },
        {
          name: '反弹瞬间速度垂直合力（斜率几何）',
          textbookModule: '必修二 · 运动的合成与分解',
          coreIdea: '反弹后速度与水平夹角满足 $\\tan\\theta = \\frac{v_{y2}}{v_{x1}} = \\frac{kh}{l}$，而合力与竖直夹角也为 $\\theta$，故 $\\tan\\theta = \\frac{QU/d}{mg}$！',
          knowledgeId: 'mechanics-5-1',
        },
        {
          name: '二次碰撞位置分类讨论（下板 vs 右板）',
          textbookModule: '必修二 · 功的计算与抛体运动',
          coreIdea: '因为 $k < 1$，颗粒反弹后不可能碰上板；算出再落回下板的水平位移 $l\'$，比较 $l + l\'$ 与容器总宽 $d$ 的大小，分两种情况算电场力总功 $W$！',
          knowledgeId: 'mechanics-7-1',
        },
      ],
      stitchingPoints: [
        '这是一道极其干净的“比值贯穿全文”的压轴题：第一问 $a/g = l/h$ 锁定 $q$；第二问由速度垂直合力直接写出 $a\'/g = kh/l$ 锁定 $Q$；第三问只需判定第二次撞在下板还是右板。',
      ],
      disguises: [
        '颗粒从 $A$ 由静止出发向右下方运动，题干没有明说“先撞上板还是撞下板”，但给出了反弹系数 $k < 1$，保证最高点低于 $h$，只需分类讨论**下板**和**右金属板**两种情况！',
      ],
    },
    conditionTable: [
      {
        signal: '从 $A$ 由静止出发，到下板 $B$（下降 $h$、右移 $l$）',
        triggeredModel: '两方向同时间匀加速',
        hiddenTrap: '因为同从静止出发、运动时间相同，位移比等于加速度比',
        firstAction: '写 $\\frac{l}{h} = \\frac{a}{g} = \\frac{qU}{mgd}$ 直接解出 $q$',
      },
      {
        signal: '反弹瞬间速度与所受合力垂直；$v_x$ 不变，$v_y$ 变为 $k$ 倍',
        triggeredModel: '垂直条件与正交分量比',
        hiddenTrap: '注意速度与**水平**夹角等于合力与**竖直**夹角',
        firstAction: '$\\frac{v_{y2}}{v_{x1}} = \\frac{k\\sqrt{2gh}}{\\sqrt{2gl^2/h}} = \\frac{kh}{l} = \\frac{QU}{mgd}$',
      },
      {
        signal: '从 $A$ 到第二次碰撞过程，电场力做功 $W$',
        triggeredModel: '两段电场力功相加 + 撞板边界判别',
        hiddenTrap: '反弹后电荷量已由 $q$ 变为 $Q$，千万别继续用 $q$ 算第二段功',
        firstAction: '算出若撞下板时的水平位移 $l\' = 4kl + \\frac{4k^3 h^2}{l}$，分 $l+l\' \\le d$ 和 $l+l\' > d$ 写功',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：利用位移比等于加速度比求碰前电荷量 q',
        scorePoint: '4 分',
        derivation:
          '颗粒从 $A$ 点静止释放，水平方向受恒定电场力 $F_x = \\frac{qU}{d}$，竖直方向仅受重力 $mg$。\n' +
          '到达 $B$ 点过程中，竖直自由落体 $h = \\frac{1}{2}gt^2$，水平匀加速 $l = \\frac{1}{2}at^2$（其中 $a = \\frac{qU}{md}$）。\n' +
          '两式相除得 $\\frac{a}{g} = \\frac{l}{h}$，故：\n' +
          '$$q = \\frac{mgdl}{Uh}$$',
      },
      {
        id: 'step-2',
        title: '第（2）问胜负手：由“速度垂直合力”直接得 Q 与 a\'',
        scorePoint: '5 分',
        isDecisiveMove: true,
        motivation:
          '在 $B$ 点碰前速度与竖直夹角满足 $\\tan\\phi = \\frac{l}{h}$；反弹后速度斜向右上与水平夹角 $\\theta$ 满足 $\\tan\\theta = \\frac{v_{y2}}{v_{x1}} = \\frac{kh}{l}$。而“速度垂直合力”直接让新合力的水平/竖直分量比也等于 $\\frac{kh}{l}$！',
        derivation:
          '碰前瞬间竖直与水平分速度分别为：\n' +
          '$$v_{y1} = \\sqrt{2gh}, \\quad v_{x1} = \\sqrt{2al} = \\sqrt{\\frac{2gl^2}{h}} = \\frac{l}{h}\\sqrt{2gh}$$\n' +
          '碰后瞬间水平分速度不变（仍为 $v_{x1}$），竖直向上分速度 $v_{y2} = kv_{y1} = k\\sqrt{2gh}$。\n' +
          '设碰后速度与水平方向夹角为 $\\theta$，则：\n' +
          '$$\\tan\\theta = \\frac{v_{y2}}{v_{x1}} = \\frac{kh}{l}$$\n' +
          '因碰后瞬间速度与所受合力（水平电场力 $\\frac{QU}{d}$ 与竖直重力 $mg$ 的合力）垂直，合力与竖直方向夹角亦为 $\\theta$，故：\n' +
          '$$\\tan\\theta = \\frac{QU/d}{mg} = \\frac{QU}{mgd}$$\n' +
          '联立解得：\n' +
          '$$Q = \\frac{kmgdh}{Ul}$$',
      },
      {
        id: 'step-3',
        title: '第（3）问胜负手：分类讨论第二次撞在下板还是右侧金属板',
        scorePoint: '7 分',
        isDecisiveMove: true,
        motivation:
          '因为 $k < 1$，反弹最大高度为 $k^2 h < h$，颗粒绝不会碰到上板！于是第二次碰撞只有两个去处：先落回下绝缘板，或者先撞上右侧金属板。算出落回下板所需的水平距离 $l\'$，和剩余宽度 $d - l$ 一比，答案水落石出。',
        derivation:
          '从 $A$ 到 $B$ 第一段电场力做功为：\n' +
          '$$W_1 = \\frac{qU}{d}l = \\frac{mgl^2}{h}$$\n' +
          '反弹后由于 $k < 1$，最大高度为 $k^2 h < h$，颗粒不会撞到上方绝缘板。水平加速度为：\n' +
          '$$a\' = \\frac{QU}{md} = \\frac{kgh}{l}$$\n' +
          '假设第二次碰撞发生在**下方绝缘板**，则往返竖直飞行时间为：\n' +
          '$$t\' = \\frac{2v_{y2}}{g} = 2k\\sqrt{\\frac{2h}{g}}$$\n' +
          '此段水平位移为：\n' +
          '$$l\' = v_{x1}t\' + \\frac{1}{2}a\'t\'^2 = \\left(\\frac{l}{h}\\sqrt{2gh}\\right)\\left(2k\\sqrt{\\frac{2h}{g}}\\right) + \\frac{1}{2}\\left(\\frac{kgh}{l}\\right)\\left(8k^2\\frac{h}{g}\\right) = 4kl + \\frac{4k^3 h^2}{l}$$\n' +
          '故有两种情况：\n' +
          '1. **若 $l + l\' \\le d$**，即 $(4k + 1)l + \\frac{4k^3 h^2}{l} \\le d$ 时，颗粒第二次撞在**下方绝缘板**上，第二段电场力做功：\n' +
          '$$W_2 = \\frac{QU}{d}l\' = \\frac{kmgh}{l}\\left(4kl + \\frac{4k^3 h^2}{l}\\right) = 4k^2 mgh + \\frac{4k^4 mgh^3}{l^2}$$\n' +
          '总功 $W = W_1 + W_2 = \\frac{mgl^2}{h} + 4k^2 mgh + \\frac{4k^4 mgh^3}{l^2}$。\n' +
          '2. **若 $l + l\' > d$**，即 $(4k + 1)l + \\frac{4k^3 h^2}{l} > d$ 时，颗粒在落回下板前先撞在**右侧金属板**上，第二段水平位移为 $d - l$，电场力做功：\n' +
          '$$W_2 = \\frac{QU}{d}(d - l) = \\frac{kmgh(d - l)}{l}$$\n' +
          '总功 $W = W_1 + W_2 = \\frac{mgl^2}{h} + \\frac{kmgh(d - l)}{l}$。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '位移比等于加速度比',
        prompt: '颗粒从 $A$ 由静止出发到 $B$，水平与竖直都做初速为零的匀加速运动且时间相同，$qU/(mgd)$ 等于哪个比值？',
      },
      {
        level: 2,
        stage: '速度垂直合力',
        prompt: '先算出 $v_{y2}/v_{x1} = \\frac{kh}{l}$，再利用速度与合力垂直，它等于水平电场力与竖直重力的比值吗？',
      },
      {
        level: 3,
        stage: '排除碰上板',
        prompt: '已知 $k < 1$，反弹后竖直方向能达到的最大高度是多少？会撞到上板吗？',
      },
      {
        level: 4,
        stage: '两类碰板边界',
        prompt: '先假设第二次落回下绝缘板，算出往返时间 $t\'$ 和水平位移 $l\'$。如果 $l + l\' > d$，它会先撞上哪块板？',
      },
    ],
    microVariant: {
      title: '微变式：检查 k = 1 且刚撞回 B 点对应情境',
      statement: '若在（2）问中颗粒荷电量在碰撞前后保持不变（即 $Q = q$），则 $k$ 需要满足什么几何条件？',
      oralRequirement: '口述 $k$ 与 $l, h$ 的关系。',
      referenceApproach:
        '令 $Q = q$ 得 $\\frac{kmgdh}{Ul} = \\frac{mgdl}{Uh} \\implies k = \\frac{l^2}{h^2}$（因为碰前速度本身已沿合力方向，要使反弹后速度垂直原合力，必满足斜率互为负倒数，即 $\\frac{kh}{l} = \\frac{l}{h}$）。',
    },
  },
  coachScript: {
    openingMessage:
      '2025 广东压轴第 15 题把静电场与抛体分类讨论做到了极致！别被字母吓到，第一问和第二问全靠比例关系秒解。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '求碰前电荷量 q',
        prompt: '颗粒从 $A$ 静止出发到 $B$（竖直 $h$、水平 $l$），由两方向位移比等于加速度比，写出 $q$。',
        expectedKeywords: ['mgdl', 'Uh'],
        successFeedback: '精准！$q = \\frac{mgdl}{Uh}$。',
        diagnostics: {
          missed_condition: '电场强度 $E = \\frac{U}{d}$，水平力 $F_x = \\frac{qU}{d}$。',
          wrong_model: '同时从静止出发做匀加速运动，$\\frac{l}{h} = \\frac{a}{g}$。',
          tool_conversion_stuck: '由 $\\frac{qU}{mgd} = \\frac{l}{h}$ 解出 $q$。',
          calculation_slip: '$q = \\frac{mgdl}{Uh}$。',
        },
      },
      {
        id: 'cp-2',
        title: '求碰后电荷量 Q',
        prompt: '碰后速度与水平夹角正切 $\\frac{v_{y2}}{v_{x1}} = \\frac{kh}{l}$，且速度与合力垂直。写出 $Q$。',
        expectedKeywords: ['kmgdh', 'Ul'],
        successFeedback: '漂亮！由 $\\frac{QU}{mgd} = \\frac{kh}{l}$ 得 $Q = \\frac{kmgdh}{Ul}$！',
        diagnostics: {
          missed_condition: '水平分速度碰前碰后相同，竖直分速度变为 $k$ 倍。',
          wrong_model: '速度与水平夹角 $\\theta$ 和合力与竖直夹角相等，正切值均为 $\\frac{QU}{mgd}$。',
          tool_conversion_stuck: '核对 $\\frac{v_{y2}}{v_{x1}} = \\frac{k\\sqrt{2gh}}{\\sqrt{2gl^2/h}} = \\frac{kh}{l}$。',
          calculation_slip: '$Q = \\frac{kmgdh}{Ul}$。',
        },
      },
      {
        id: 'cp-3',
        title: '分类讨论第二次碰板算总功 W',
        prompt: '若第二次撞回下板，水平位移 $l\' = 4kl + \\frac{4k^3 h^2}{l}$。写出分类条件，以及撞右侧金属板时的总功 $W$。',
        expectedKeywords: ['d', 'd-l', 'mgl^2'],
        successFeedback: '满分通关！临界条件 $(4k+1)l + \\frac{4k^3 h^2}{l} = d$；撞右板时 $W = \\frac{mgl^2}{h} + \\frac{kmgh(d-l)}{l}$！',
        diagnostics: {
          missed_condition: '别忘了加上第一段 $A \\to B$ 的电场力功 $W_1 = \\frac{qUl}{d} = \\frac{mgl^2}{h}$。',
          wrong_model: '因为 $k < 1$ 不会撞上板，只比较 $l + l\'$ 与容器宽 $d$。',
          tool_conversion_stuck: '撞右板时第二段水平位移是 $d - l$，电场力为 $\\frac{QU}{d} = \\frac{kmgh}{l}$。',
          calculation_slip: '核对两种情况各自的表达式。',
        },
      },
    ],
    closingSummary: [
      '第一，静止释放进入垂直重力与匀强电场组合区域，直接用 $\\frac{l}{h} = \\frac{a_x}{g}$ 求电荷量最省力。',
      '第二，题目给出“速度与合力垂直”，立刻将两向量与坐标轴的互余角正切值相等列成方程。',
      '第三，有界容器内颗粒反弹求功，必先用 $k < 1$ 排除上板，再用水平位移 $l + l\'$ 与宽度 $d$ 对比分类讨论。',
    ],
    variantQuestion:
      '如果将第（3）问中的电荷量碰撞改为完全不变号且大小不变（$Q = q$），碰撞反弹后第二段水平位移 $l\'$ 的公式还能直接套用吗？',
  },
}
