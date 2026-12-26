import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2026_15: GaokaoProblem = {
  id: 'prob-2026-hubei-15',
  subject: 'physics',
  year: 2026,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 15,
  totalScore: 18,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '双斜面光滑轨道与弹性正碰二次相遇条件',
  topic: 'energy-momentum',
  topicLabel: '功、能与动量',
  knowledgeIds: ['mechanics-7-5', 'mechanics-8-5'],
  masterModelId: 'model-momentum-collision',
  difficulty: 5,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/2026/2026_物理_湖北_解析版.pdf',
  sourcePages: 'P9–P11',
  diagramId: 'prob-2026-hubei-15',
  stem:
    '在如图所示的竖直平面内，固定在水平地面上的光滑轨道由两倾角均为 $30^\\circ$ 的足够长倾斜轨道与一水平轨道平滑连接而成，连接点分别为 $A$、$B$。质量为 $m$ 的小物块甲放置在左侧倾斜轨道上高 $h$ 处，质量为 $km$ 的小物块乙静止在水平轨道上，乙到 $A$、$B$ 两点的距离均为 $h$。现静止释放甲，所有碰撞均为弹性正碰，重力加速度大小为 $g$，不计空气阻力。\n' +
    '（1）求甲第一次到达 $A$ 点时的速度大小；\n' +
    '（2）求两物块第一次碰撞过程中，乙所受合外力的冲量大小；\n' +
    '（3）若两物块在水平轨道上发生第二次碰撞，且第二次碰撞前只有一个物块滑上倾斜轨道，求 $k$ 满足的关系（不求具体数值）。',
  officialAnswer:
    '（1）$v_A = \\sqrt{2gh}$；\n' +
    '（2）$I = \\frac{2km\\sqrt{2gh}}{k+1}$；\n' +
    '（3）当 $k=1$ 时满足条件；当 $0<k<1$ 时需满足 $(1+k)^3 > 32(1-k)$；当 $1<k<3$ 时需满足 $(5-3k)(1+k)^2 > 32(k-1)$；当 $k>3$ 时需满足 $(k-7)(1+k)^2 > 16(k-1)^2$（以不等式关系为准，数值约 $0.814 < k < 1.209$ 或 $k > 20.11$）。',
  answerAnchorStatus: 'official_with_pdf_typo_fixed',
  answerAnchorNote:
    '基于本地网络整理版 PDF 核阅 + 公开原卷交叉核对 + 独立物理验算，并修复了排版错误：原 PDF 题号误编为 12，且存在“水石道→水平轨道”“h块乙→小物块乙”“重力加速小→重力加速度”等 OCR 错字；第（3）问结论区间的缺失符号已按推导与独立验算完整复原。',
  targetAnimation: {
    animId: 'anim-collision',
    presetParams: { m1: 1, v1: 4, m2: 2, v2: 0, isElastic: 1, advancedMode: 0 },
    presetDescription: '载入弹性碰撞仿真，观察不同质量比 k 下碰后速度大小与方向反转临界点',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '机械能守恒定律',
          textbookModule: '必修二 · 机械能守恒定律',
          coreIdea: '光滑斜面下落只有重力做功，高度 $h$ 直接转化为底端动能 $\\frac{1}{2}mv_A^2 = mgh$。',
          knowledgeId: 'mechanics-7-5',
          animId: 'anim-energy-conservation',
          animLabel: '打开机械能守恒动画',
        },
        {
          name: '一维弹性正碰与动量定理',
          textbookModule: '选择性必修一 · 动量守恒定律',
          coreIdea: '由动量守恒与机械能守恒联立得一动一静弹性碰撞速比公式，再用 $I = \\Delta p$ 求冲量。',
          knowledgeId: 'mechanics-8-5',
          animId: 'anim-collision',
          animParams: { m1: 1, v1: 4, m2: 2, v2: 0, isElastic: 1, advancedMode: 0 },
          animLabel: '打开弹性碰撞仿真',
        },
        {
          name: '斜面匀变速往返时间',
          textbookModule: '必修一 · 匀变速直线运动',
          coreIdea: '光滑 $30^\\circ$ 斜面上加速度大小恒为 $g\\sin 30^\\circ = \\frac{g}{2}$，往返总时间 $t_{\\text{斜}} = \\frac{4v}{g}$。',
          knowledgeId: 'mechanics-2-1',
        },
      ],
      stitchingPoints: [
        '用“弹性正碰”把单物块下滑与双物块往返运动焊在一起，质量比 $k$ 同时控制碰后速度方向（$k=1$）与速度大小比（$k=3$ 时等速反向）。',
        '用“第二次碰撞前只有一个物块滑上斜面”的时空约束，把水平面追及/相遇时间和斜面往返时间焊成不等式组。',
      ],
      disguises: [
        '把常见质量 $M$ 写成参数 $km$，迫使学生在分类讨论时同时关注 $k=1$（甲停）和 $k=3$（等速率反向）两个隐形临界点。',
        '题干特意提示“不求具体数值”，真正考的是把不等式化简成关于 $k$ 的整式关系，而不是解三次方程。',
      ],
    },
    conditionTable: [
      {
        signal: '光滑轨道、倾角 $30^\\circ$、高 $h$ 处静止释放',
        triggeredModel: '机械能守恒 + 斜面匀变速直线运动',
        hiddenTrap: '斜面往返时间是 $2v/(g\\sin 30^\\circ) = 4v/g$，容易漏掉往返的因子 2 或 $\\sin 30^\\circ$',
        firstAction: '写 $mgh = \\frac{1}{2}mv_A^2$，标出 $v_0 = \\sqrt{2gh}$ 与斜面加速度 $a = \\frac{g}{2}$',
      },
      {
        signal: '质量为 $m$ 与 $km$、所有碰撞均为弹性正碰',
        triggeredModel: '一维弹性正碰公式 + 动量定理',
        hiddenTrap: '忘记规定向右为正方向，导致 $k>1$ 时把甲向左反弹的速度符号写错',
        firstAction: '写出 $v_1 = \\frac{1-k}{1+k}v_0$、$v_2 = \\frac{2}{1+k}v_0$，标明 $k=1$ 与 $k=3$ 分界',
      },
      {
        signal: '乙所受合外力的冲量大小',
        triggeredModel: '动量定理 $I = \\Delta p$',
        hiddenTrap: '碰撞时间极短，乙水平只受甲的弹力，直接算乙的动量变化最简',
        firstAction: '写 $I = kmv_2 - 0 = \\frac{2km\\sqrt{2gh}}{k+1}$',
      },
      {
        signal: '水平轨道二次碰撞且前只有一个物块滑上斜面',
        triggeredModel: '分情况时间不等式建模',
        hiddenTrap: '漏掉 $k>3$ 时甲反弹速率反而大于乙，导致“滑上斜面再追上”的对象从乙换成甲',
        firstAction: '按 $k=1$、$0<k<1$、$1<k<3$、$k=3$、$k>3$ 画时间轴比较谁先到斜面边界',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：机械能守恒求到达 A 点速度',
        scorePoint: '3 分',
        derivation: '甲沿光滑左侧斜面下滑，只有重力做功，由机械能守恒定律得：\n$$mgh = \\frac{1}{2}mv_A^2 \\implies v_A = \\sqrt{2gh}$$\n后续记 $v_0 = v_A = \\sqrt{2gh}$。',
      },
      {
        id: 'step-2',
        title: '第（2）问：弹性正碰求乙碰后速度与合外力冲量',
        scorePoint: '5 分',
        derivation: '取水平向右为正方向。甲与静止的乙弹性正碰，由动量守恒和机械能守恒得：\n$$mv_0 = mv_1 + kmv_2, \\qquad \\frac{1}{2}mv_0^2 = \\frac{1}{2}mv_1^2 + \\frac{1}{2}kmv_2^2$$\n解得：\n$$v_1 = \\frac{1-k}{1+k}v_0, \\qquad v_2 = \\frac{2}{1+k}v_0$$\n由动量定理，乙所受合外力的冲量大小为：\n$$I = kmv_2 - 0 = \\frac{2km\\sqrt{2gh}}{k+1}$$',
      },
      {
        id: 'step-3',
        title: '第（3）问胜负手：锁定 k=1 与 k=3 两个物理分界点',
        scorePoint: '4 分',
        isDecisiveMove: true,
        motivation:
          '如果直接列一个统一不等式，会立刻卡死在“不知道甲向左还是向右、不知道甲乙谁先到达各自斜面底端”的绝对值符号里。因此必须先用碰后速度表达式找出方向反转点（$v_1=0 \\Rightarrow k=1$）和速率相等点（$|v_1|=v_2 \\Rightarrow k=3$），把所有可能情形切成 5 段干净的区间。',
        derivation:
          '比较 $v_1 = \\frac{1-k}{1+k}v_0$ 与 $v_2 = \\frac{2}{1+k}v_0$：\n' +
          '1. 当 $k=1$ 时，$v_1=0$，$v_2=v_0$：甲停在中点，乙上右侧斜面返回后与甲在水平面二次相碰，符合题意。\n' +
          '2. 当 $k=3$ 时，$v_1 = -\\frac{1}{2}v_0$，$v_2 = \\frac{1}{2}v_0$：两物块等速率反向，同时冲上对称斜面并同时返回，不满足“只有一个物块滑上斜面”。',
      },
      {
        id: 'step-4',
        title: '第（3）问：按区间列水平相遇时间不等式并消去 g、h',
        scorePoint: '6 分',
        isDecisiveMove: true,
        motivation:
          '题目要求“不求具体数值”，而三个不等式里同时混着 $h$、$v_0$ 和 $g$。注意到 $v_0 = \\sqrt{2gh}$ 恰好满足 $v_0^2/(gh) = 2$，只要把所有含 $h/v_0$ 的项移到一侧、含 $v_0/g$ 的项移到另一侧再同时乘 $v_0/h$，物理量 $g$、$h$ 就会全部约掉，只剩下纯参数 $k$ 的不等式。',
        derivation:
          '① 当 $0<k<1$ 时，甲乙均向右，乙快先上右坡再返回，甲未到 $B$ 点前被乙迎面撞上：\n' +
          '$$\\frac{h}{v_1} > \\frac{h}{v_2} + \\frac{4v_2}{g} \\implies (1+k)^3 > 32(1-k)$$\n' +
          '② 当 $1<k<3$ 时，甲向左慢、乙向右快，乙先上右坡返回并从右侧追上仍在向 $A$ 运动的甲：\n' +
          '$$\\frac{h}{|v_1|} > \\frac{h}{v_2} + \\frac{4v_2}{g} + \\frac{2h}{v_2} \\implies (5-3k)(1+k)^2 > 32(k-1)$$\n' +
          '③ 当 $k>3$ 时，甲向左更快，甲先上左坡返回并从左侧追上仍在向 $B$ 运动的乙：\n' +
          '$$\\frac{h}{v_2} > \\frac{h}{|v_1|} + \\frac{4|v_1|}{g} + \\frac{2h}{|v_1|} \\implies (k-7)(1+k)^2 > 16(k-1)^2$$',
        extensionNote:
          '借助函数单调性数值试算可验证三个区间大致对应：$0.814 < k < 1$、$1 < k < 1.209$（精确根约为 $1.20929$，合上 $k=1$ 即约 $0.814 < k < 1.209$）以及 $k > 20.11$（精确根约为 $20.11216$），解题规范结论一律以不等式为准。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先忽略第（3）问：甲从光滑斜面高 $h$ 处滑到 $A$ 点，初速度 $v_0$ 是多少？它与质量 $k$ 有关吗？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '写出弹性正碰后甲、乙的速度 $v_1$ 和 $v_2$（用 $k$ 和 $v_0$ 表示）。随着 $k$ 从小变大，哪两个特殊的 $k$ 值会改变谁先到达斜面？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '在 $1<k<3$ 时，乙从右侧斜面返回后不仅要走完 $h$ 到原碰撞点，还要继续追上向左走着的甲吗？仔细检查“乙返回到 $A$ 点前追上甲”的最大水平行程是 $2h$。',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '用极限法检查你的不等式：当 $k=1$ 时，甲停在水平面不动，此时不管 $h$ 多大，乙滑上右坡再回来肯定会撞上甲——代入你的结果，看看 $k=1$ 左右是否连续成立？',
      },
    ],
    microVariant: {
      title: '微变式：右侧倾斜轨道倾角改为 $60^\\circ$',
      statement: '保持其余条件完全不变，只把右侧倾斜轨道的倾角由 $30^\\circ$ 改为 $60^\\circ$。',
      oralRequirement: '只口述：哪几个区间的时间不等式会变？$k=3$ 这个临界点还在不在？',
      referenceApproach:
        '$k=1$ 和 $k=3$ 只由弹性碰撞速度比决定，不受斜面倾角影响。但右侧斜面往返时间从 $\\frac{4v_2}{g}$ 变为 $\\frac{2v_2}{g\\sin 60^\\circ} = \\frac{4v_2}{\\sqrt{3}g}$，因此 $k=3$ 时乙会先返回，不再同时到达中点，$0<k<1$ 与 $1<k<3$ 对应的不等式右端系数都会变小（同时需补充 $k=3$ 单独检验）。',
    },
  },
  coachScript: {
    openingMessage:
      '我们先锁住答案，一步步走通 2026 湖北卷这道压轴题。先看第（1）问：甲从光滑左斜面的高 $h$ 处静止滑到 $A$ 点，用哪条规律能一步写出 $v_A$？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '求到达 A 点速度与碰后表达式',
        prompt: '写出 $v_A$ 后，甲与静止乙发生弹性正碰（质量比 $1:k$），碰后甲乙的速度 $v_1$、$v_2$ 分别是多少？',
        expectedKeywords: ['2gh', '1-k', '1+k', '2/(1+k)'],
        successFeedback: '很好，基础方程和符号非常清晰。',
        diagnostics: {
          missed_condition: '回看题干里的两个词：“光滑轨道”和“弹性正碰”，前者守恒机械能，后者同时守恒动量与动能。',
          wrong_model: '弹性碰撞不只是动量守恒，还需要加上动能守恒方程，联立才能解出 $v_1$ 与 $v_2$。',
          tool_conversion_stuck: '设向右为正方向，先列 $mv_0 = mv_1 + kmv_2$ 和动能守恒式，把 $v_0$ 当常数解出 $v_1$、$v_2$。',
          calculation_slip: '检查质量比位置：质量为 $m$ 的甲碰质量为 $km$ 的乙时，$v_1$ 分子是 $1-k$，$v_2$ 分子是 $2$。',
        },
      },
      {
        id: 'cp-2',
        title: '确定分类讨论分界点',
        prompt: '看着 $v_1 = \\frac{1-k}{1+k}v_0$ 和 $v_2 = \\frac{2}{1+k}v_0$，哪两个特殊的 $k$ 值会决定碰撞后“方向变了”和“谁的速率更大”？',
        expectedKeywords: ['k=1', 'k=3', '1和3', '1与3'],
        successFeedback: '抓住了全题最关键的两个分界点！',
        diagnostics: {
          missed_condition: '题目要求“第二次碰撞前只有一个物块滑上倾斜轨道”，所以两物体去各自斜面的快慢非常关键。',
          wrong_model: '只看 $k=1$（甲停）还不够，当 $k>1$ 时甲向左跑、乙向右跑，它们各自去不同斜面，还要比 $|v_1|$ 和 $v_2$。',
          tool_conversion_stuck: '分别解两个小方程：$v_1 = 0$ 以及 $|v_1| = v_2$，得到的就是分界值。',
          calculation_slip: '在 $k>1$ 时 $|v_1| = \\frac{k-1}{1+k}v_0$，令它等于 $\\frac{2}{1+k}v_0$，再算一遍 $k$。',
        },
      },
      {
        id: 'cp-3',
        title: '写出时间不等式并消去 g、h',
        prompt: '以 $0<k<1$ 为例，甲乙都向右运动，要使乙从右坡回来在水平面撞上甲，甲走过 $h$ 的时间与乙往返时间满足什么不等式？',
        expectedKeywords: ['h/v1', 'h/v2', '4v2/g', 't1>t2'],
        successFeedback: '完全正确！其余两个区间同理，只需注意谁去上坡、总水平距离是多少。',
        diagnostics: {
          missed_condition: '别忘了乙距 $B$ 点也有距离 $h$，乙上去之前要先花 $\\frac{h}{v_2}$ 跑到坡底。',
          wrong_model: '比较的不是“同时到达”，而是“乙返回到碰撞点前，甲还没跑进右坡”，所以甲到 $B$ 点的时间必须更长。',
          tool_conversion_stuck: '在 $30^\\circ$ 光滑斜面上加速度是 $g\\sin 30^\\circ = g/2$，往返一次的时间是 $2v_2/a$。',
          calculation_slip: '检查斜面往返时间系数：速度从 $v_2$ 减到 $0$ 再回到 $v_2$，共耗时 $\\frac{4v_2}{g}$。',
        },
      },
    ],
    closingSummary: [
      '含参弹性碰撞题，先用 $v_1 = 0$ 与 $|v_1| = v_2$ 划清方向与速率大小分界，分类才不重不漏。',
      '“在水平面二次碰撞且只有一物上坡”等价于：先上坡者完成往返并追及的总时间，小于慢者走完水平段的最长时间。',
      '遇到 $h$、$g$、$v_0$ 混排的不等式，利用 $v_0^2 = 2gh$ 同乘比例因子就能彻底消元。',
    ],
    variantQuestion: '若把右侧轨道的倾角从 $30^\\circ$ 改成 $60^\\circ$，刚才的 $k=1$ 和 $k=3$ 这两个临界值哪个变了、哪个不变？请口述理由。',
  },
}
