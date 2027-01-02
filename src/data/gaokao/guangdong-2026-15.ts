import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2026_15: GaokaoProblem = {
  id: 'prob-2026-guangdong-15',
  subject: 'physics',
  year: 2026,
  province: '广东',
  paper: '广东卷',
  questionNumber: 15,
  totalScore: 16,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '平行金属板电场与双绳摆球等效重力场往复运动',
  topic: 'electrostatics-circuits',
  topicLabel: '电场与电路',
  knowledgeIds: ['electricity-1-3', 'mechanics-5-6', 'mechanics-7-5'],
  masterModelId: 'model-circular-critical',
  difficulty: 5,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/广东/2026年高考物理试卷（广东）（教师版）.pdf',
  sourcePages: 'P12–P15',
  diagramId: 'prob-2026-guangdong-15',
  stem:
    '如图（a）所示，两竖直放置且足够大的平行金属板 $M$、$N$，两板间距为 $d$，在两板正中间竖直平面内固定一水平绝缘横杆，一质量为 $m$、电荷量为 $q$ 的小球通过两根等长且不可伸长的绝缘轻绳悬挂于横杆下方，小球与横杆的距离为 $d$，两绳的夹角为直角，如图（b）。接通电源，使板间电压由 $0$ 开始缓慢增大，小球缓慢向 $N$ 靠近，在此过程中每个时刻小球都受力平衡。当小球接触 $N$ 的瞬间，电荷量变为 $-q$，板间电压停止增大并在此后保持恒定，在此恒定电压下，小球每次与 $M$ 或 $N$ 接触后瞬间，速度均减为 $0$，带电荷量变化满足“电性反转、大小不变”，从而在两板间沿着圆弧往复运动。重力加速度为 $g$，小球可视为质点，每次与板碰撞均不影响两板间电压，忽略空气阻力和电场的边缘效应，忽略小球所带电荷对板间电场的影响。\n' +
    '（1）求 $M$、$N$ 间的恒定电压 $U$；\n' +
    '（2）求小球第一次碰撞 $M$ 前瞬间，单根轻绳的拉力大小 $T$；\n' +
    '（3）若某次小球碰撞 $M$ 时，$M$、$N$ 间的电压突变为原恒定电压的 $k$ 倍（$k>0$），其他条件不变，此后小球仍能沿着圆弧往复运动，求 $k$ 的取值范围，并求出该范围内不同 $k$ 值对应的小球最大动能 $E_k$。',
  officialAnswer:
    '（1）$U = \\frac{\\sqrt{3}mgd}{3q}$；\n' +
    '（2）$T = \\frac{2\\sqrt{6}}{3}mg$；\n' +
    '（3）$k$ 的取值范围为 $0 < k \\le 3$；当 $0 < k \\le 1$ 时，$E_k = \\left(\\frac{\\sqrt{3}}{6}k + \\sqrt{1+\\frac{k^2}{3}} - \\frac{\\sqrt{3}}{2}\\right)mgd$；当 $1 < k \\le 3$ 时，$E_k = \\frac{\\sqrt{3}}{3}kmgd$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '基于本地网络整理版 PDF 核阅 + 公开原卷交叉核对 + 独立物理验算，全部系数、临界边界与分段公式校验一致。',
  targetAnimation: {
    animId: 'anim-vertical-circular',
    presetParams: { r: 3, v0: 9, m: 1, trackType: 0 },
    presetDescription: '载入竖直圆绳模型仿真，直观观察绳拉力降为 0 的约束松弛临界条件',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '双绳等效摆长与力的合成',
          textbookModule: '必修一 · 力的合成与分解',
          coreIdea: '两根相互垂直的等长轻绳将小球约束在半径为 $d$ 的圆弧面上运动，合力 $T_{\\text{合}} = \\sqrt{2}T$。',
          knowledgeId: 'mechanics-3-4',
        },
        {
          name: '动能定理与径向向心力方程',
          textbookModule: '必修二 · 圆周运动与动能定理',
          coreIdea: '从 $N$ 摆到 $M$ 高度不变重力不做功，仅电场力做功 $qU = \\frac{1}{2}mv^2$；到 $M$ 前瞬间按径向合力提供向心力。',
          knowledgeId: 'mechanics-5-6',
          animId: 'anim-vertical-circular',
          animParams: { r: 3, v0: 9, m: 1, trackType: 0 },
          animLabel: '打开竖直圆绳模型',
        },
        {
          name: '等效重力场与极值边界讨论',
          textbookModule: '必修三（静电场）+ 必修二（圆周与动能定理）',
          coreIdea: '恒定电场力与重力合成等效重力 $F_{\\text{等}}$，方向角 $\\tan\\alpha = k\\tan 30^\\circ$；它是否落在两板之间决定最大动能位置。',
          knowledgeId: 'electricity-1-3',
        },
      ],
      stitchingPoints: [
        '通过“双绳相互垂直且垂直横杆”，把三维双绳悬吊降维成二维半径 $R=d$ 的竖直圆弧摆。',
        '通过“电压突变为 $kU$”，让等效重力方向角 $\\alpha$ 与板边界角 $30^\\circ$ 发生相对位置切换（$k=1$ 分界）。',
      ],
      disguises: [
        '两根轻绳很容易让考生误把单根绳长当成圆周半径，或者在第（2）问忘记把等效合力除以 $\\sqrt{2}$。',
        '“仍能沿着圆弧往复运动”隐含了最高处（刚从 $M$ 释放瞬间）轻绳必须拉紧不松弛，即 $T_{\\text{合}} > 0$。',
      ],
    },
    conditionTable: [
      {
        signal: '小球与横杆距离为 $d$，两绳夹角 $90^\\circ$',
        triggeredModel: '三维降维成单摆圆弧',
        hiddenTrap: '圆周运动半径是垂距 $d$ 而不是绳长；两绳合力 $T_{\\text{合}} = 2T\\cos 45^\\circ = \\sqrt{2}T$',
        firstAction: '画出侧视圆弧（半径 $d$）和正视双绳（夹角 $90^\\circ$）',
      },
      {
        signal: '板间距 $d$，横杆在正中间，缓慢增大至碰 $N$',
        triggeredModel: '静态平衡 + 几何求角',
        hiddenTrap: '碰 $N$ 时水平偏移是半间距 $d/2$，故 $\\sin\\theta = \\frac{d/2}{d} = \\frac{1}{2} \\Rightarrow \\theta = 30^\\circ$',
        firstAction: '写 $q\\frac{U}{d} = mg\\tan 30^\\circ$',
      },
      {
        signal: '接触 $M$ 时电压突变为 $kU$，仍沿圆弧往复',
        triggeredModel: '绳模型不松弛临界 + 等效重力场',
        hiddenTrap: '既要保证释放瞬间 $M$ 处径向拉力非负（得 $k \\le 3$；$k=3$ 时仅释放瞬时拉力为零、下一瞬立刻拉紧不松弛），又要分 $\\alpha \\le 30^\\circ$ 与 $\\alpha > 30^\\circ$ 讨论动能最大点在不在板间',
        firstAction: '列 $M$ 处径向力 $mg\\cos 30^\\circ - kqE\\sin 30^\\circ \\ge 0$，并定义 $\\tan\\alpha = k\\tan 30^\\circ$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：静态平衡求恒定电压 U',
        scorePoint: '4 分',
        derivation:
          '横杆位于两板正中间，小球接触 $N$ 板时水平位移为 $\\frac{d}{2}$。设摆线与竖直方向夹角为 $\\theta$，则：\n' +
          '$$\\sin\\theta = \\frac{d/2}{d} = \\frac{1}{2} \\implies \\theta = 30^\\circ$$\n' +
          '受力平衡得 $qE = mg\\tan 30^\\circ = \\frac{\\sqrt{3}}{3}mg$，结合 $U = Ed$：\n' +
          '$$U = \\frac{\\sqrt{3}mgd}{3q}$$',
      },
      {
        id: 'step-2',
        title: '第（2）问：动能定理 + 径向向心力求单绳拉力 T',
        scorePoint: '5 分',
        derivation:
          '小球从 $N$ 摆向 $M$ 过程中高度不变，重力不做功，由动能定理：\n' +
          '$$qU = \\frac{1}{2}mv^2$$\n' +
          '到达 $M$ 前瞬间，在径向（指向横杆方向）由牛顿第二定律得：\n' +
          '$$2T\\cos 45^\\circ - mg\\cos 30^\\circ - qE\\sin 30^\\circ = m\\frac{v^2}{d}$$\n' +
          '代入 $qE = \\frac{\\sqrt{3}}{3}mg$ 与 $\\frac{mv^2}{d} = 2qE = \\frac{2\\sqrt{3}}{3}mg$，解得等效合力 $\\sqrt{2}T = \\frac{4\\sqrt{3}}{3}mg$，故：\n' +
          '$$T = \\frac{2\\sqrt{6}}{3}mg$$',
      },
      {
        id: 'step-3',
        title: '第（3）问胜负手：双临界 $k \\le 3$（不松弛）与 $k=1$（极值点出界）',
        scorePoint: '7 分',
        isDecisiveMove: true,
        motivation:
          '如果不把重力和电场力合成“等效重力”，就得对角 $\\theta$ 求最大动能表达式的极值。换成等效重力场后，几何图像极其直白：动能最大点就是**等效重力方向的最低点 $\\theta = \\alpha$**，唯一需要问的问题是——这个最低点有没有越出右板 $N$（即 $\\alpha$ 有没有超过 $30^\\circ$）？',
        derivation:
          '① **不松弛条件**：在 $M$ 处刚释放瞬间速度为零，等效合力沿绳方向向外分量必须非负（$k=3$ 时释放瞬时拉力恰为 $0$，下一瞬运动即获得速度并立刻张紧，仍沿圆弧运动）：\n' +
          '$$mg\\cos 30^\\circ - kqE\\sin 30^\\circ \\ge 0 \\implies k \\le \\frac{mg\\cos 30^\\circ}{qE\\sin 30^\\circ} = 3$$\n' +
          '故 $0 < k \\le 3$。\n' +
          '② **最大动能分类讨论**：设等效重力方向与竖直方向夹角 $\\tan\\alpha = \\frac{kqE}{mg} = k\\tan 30^\\circ$。\n' +
          '- 当 $0 < k \\le 1$ 时，$\\alpha \\le 30^\\circ$，等效最低点落在两板之间，由动能定理得：\n' +
          '$$E_k = mgd(\\cos\\alpha - \\cos 30^\\circ) + kqEd(\\sin 30^\\circ + \\sin\\alpha) = \\left(\\frac{\\sqrt{3}}{6}k + \\sqrt{1 + \\frac{k^2}{3}} - \\frac{\\sqrt{3}}{2}\\right)mgd$$\n' +
          '- 当 $1 < k \\le 3$ 时，$\\alpha > 30^\\circ$，小球在到达等效最低点前已撞上 $N$ 板，故在 $N$ 板处动能最大：\n' +
          '$$E_k = kqU = \\frac{\\sqrt{3}}{3}kmgd$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '两根等长绳子夹角 $90^\\circ$，小球到横杆距离为 $d$，请问小球在垂直板面方向绕横杆做圆周运动的半径是多少？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '电压突变为 $kU$ 后，小球在 $M$ 处刚释放时速度为零，若“轻绳不松弛”，重力与电场力沿绳径向的合力应该指向哪边？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '如果把 $mg$ 和 $kqE$ 合成一个等效重力，它的倾角 $\\alpha$ 随着 $k$ 增大而变大，当 $k=1$ 时等效最低点刚好落在什么位置？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '代入 $k=1$ 检查分段结果是否连续：两段公式算出的 $E_k$ 都等于 $\\frac{\\sqrt{3}}{3}mgd$ 吗？',
      },
    ],
    microVariant: {
      title: '微变式：把两绳夹角 $90^\\circ$ 改成 $60^\\circ$',
      statement: '保持小球与横杆竖直距离 $d$ 不变，只把两根等长轻绳的夹角改为 $60^\\circ$。',
      oralRequirement: '只口述：第（1）问电压 $U$ 和第（2）问单绳拉力 $T$ 分别变不变？',
      referenceApproach:
        '摆动圆弧半径仍为 $d$，故第（1）问电压 $U$ 与第（2）问等效合力 $T_{\\text{合}}$ **都不变**；但每根绳与圆弧平面的夹角由 $45^\\circ$ 变为 $30^\\circ$，因此单绳拉力变为 $T = \\frac{T_{\\text{合}}}{2\\cos 30^\\circ} = \\frac{T_{\\text{合}}}{\\sqrt{3}} = \\frac{4}{3}mg$（变小了）。',
    },
  },
  coachScript: {
    openingMessage:
      '这道 2026 广东卷压轴题结合了双绳约束与等效重力场。第一步先降维：小球碰 $N$ 板时水平位移为 $d/2$，圆周半径为 $d$，那么摆线与竖直方向的夹角 $\\theta$ 和电压 $U$ 各是多少？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '几何降维与静态平衡电压',
        prompt: '求出 $\\theta$ 后，由小球平衡条件写出 $U$ 的表达式。',
        expectedKeywords: ['30', 'sqrt(3)', '√3', 'mgd/(3q)'],
        successFeedback: '非常清晰！$\\theta = 30^\\circ$ 且 $U = \\frac{\\sqrt{3}mgd}{3q}$。',
        diagnostics: {
          missed_condition: '横杆在两板“正中间”，所以碰 $N$ 板时水平位移是 $\\frac{d}{2}$ 而不是 $d$。',
          wrong_model: '注意小球到横杆距离为 $d$，不是每根绳子长为 $d$。',
          tool_conversion_stuck: '侧视图里水平位移 $d/2$ 是对边，摆长 $d$ 是斜边，先算 $\\sin\\theta = 1/2$。',
          calculation_slip: '核对 $\\tan 30^\\circ = \\frac{\\sqrt{3}}{3}$，再乘以 $\\frac{mgd}{q}$。',
        },
      },
      {
        id: 'cp-2',
        title: '等效重力场与双临界判定',
        prompt: '第（3）问电压变为 $kU$ 后，“仍能沿圆弧往复运动”说明 $M$ 处释放瞬间绳不松弛，求出 $k$ 的上限是多少？',
        expectedKeywords: ['k<=3', 'k≤3', '3', '0<k≤3'],
        successFeedback: '抓准了！再以 $k=1$ 为界判断等效最低点在两板内还是板外即可收官。',
        diagnostics: {
          missed_condition: '“仍能沿着圆弧往复运动”意味着轻绳在释放瞬间不能变松，即沿绳方向的径向合力必须大于零。',
          wrong_model: '不要用最高点临界速度 $\\sqrt{gR}$——小球此时释放初速为 $0$，且它还受水平向左/向右的电场力。',
          tool_conversion_stuck: '在 $M$ 处沿径向（指向横杆）分解 $mg$ 和 $kqE$，列 $mg\\cos 30^\\circ - kqE\\sin 30^\\circ \\ge 0$。',
          calculation_slip: '把 $qE = \\frac{\\sqrt{3}}{3}mg$ 代入，$\\frac{\\sqrt{3}}{2} - k\\frac{\\sqrt{3}}{6} > 0$ 解出 $k$。',
        },
      },
    ],
    closingSummary: [
      '对称双绳悬挂先降维成平面单摆圆弧，求解时算合力、收尾时再按夹角拆回单绳拉力。',
      '绳模型在“刚释放静止瞬间”仍沿圆弧运动，等价于等效重力沿绳向外分量非负（$T_{\\text{合}} \\ge 0$）。',
      '复合恒力场求最大动能，优先画出等效重力方向角 $\\alpha$，再判别它是否越过物理边界（$k=1$ 分界）。',
    ],
    variantQuestion: '若把两根轻绳夹角从 $90^\\circ$ 改为 $60^\\circ$（垂直距离 $d$ 不变），电压 $U$ 和单绳拉力 $T$ 哪个不变、哪个变了？',
  },
}
