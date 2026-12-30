import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2023_09: GaokaoProblem = {
  id: 'prob-2023-hubei-09',
  subject: 'physics',
  year: 2023,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 9,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '竖直粗糙杆套小球与水平轻质弹簧动态受力分析',
  topic: 'kinematics-dynamics',
  topicLabel: '力学综合',
  knowledgeIds: ['mechanics-3-2', 'mechanics-3-3', 'mechanics-4-2', 'mechanics-7-1'],
  difficulty: 4,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2023年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P9–P10',
  diagramId: 'prob-2023-hubei-09',
  stem:
    '如图所示，原长为 $l$ 的轻质弹簧，一端固定在 $O$ 点，另一端与一质量为 $m$ 的小球相连。小球套在竖直固定的粗糙杆上，与杆之间的动摩擦因数为 $0.5$。杆上 $M$、$N$ 两点与 $O$ 点的距离均为 $l$，$P$ 点到 $O$ 点的距离为 $\\frac{1}{2}l$，$OP$ 与杆垂直。当小球置于杆上 $P$ 点时恰好能保持静止。设最大静摩擦力等于滑动摩擦力，重力加速度大小为 $g$。小球以某一初速度从 $M$ 点向下运动到 $N$ 点，在此过程中，弹簧始终在弹性限度内。下列说法正确的是（ ）\n\nA. 弹簧的劲度系数为 $\\frac{4mg}{l}$\nB. 小球在 $P$ 点下方 $\\frac{1}{2}l$ 处的加速度大小为 $(3\\sqrt{2} - 4)g$\nC. 从 $M$ 点到 $N$ 点的运动过程中，小球受到的摩擦力先变小再变大\nD. 从 $M$ 点到 $P$ 点和从 $P$ 点到 $N$ 点的运动过程中，小球受到的摩擦力做功相同',
  officialAnswer: 'AD',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '2023 年湖北高考物理第 9 题，经文档页面渲染逐页核阅本地 2023 湖北卷解析卷 .docx（P9–P10）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-friction',
    presetParams: { mode: 0, m: 5, mu: 0.5, F_applied: 15 },
    presetDescription:
      '载入摩擦力演示仿真（$\\mu = 0.5$），观察滑动摩擦力与正压力 $f = \\mu F_N$ 的同步变化规律',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '胡克定律与正交分解平衡',
          textbookModule: '必修一 · 相互作用与力',
          coreIdea:
            '弹簧原长为 $l$，而 $OP = \\frac{1}{2}l$，从 $M$ 到 $N$ 全程弹簧始终处于**压缩状态**，弹力沿弹簧向外推小球。',
          knowledgeId: 'mechanics-3-2',
        },
        {
          name: '滑动摩擦力函数分析与对称做功',
          textbookModule: '必修一 · 摩擦力 / 必修二 · 功',
          coreIdea:
            '设弹簧与杆夹角为 $\\theta$，水平弹力分力 $F_N = k(l\\sin\\theta - \\frac{l}{2})$，结合 $f = \\mu F_N$ 可直接看清单调性与对称性。',
          knowledgeId: 'mechanics-3-3',
          animId: 'anim-friction',
          animParams: { mode: 0, m: 5, mu: 0.5, F_applied: 15 },
          animLabel: '打开摩擦力演示动画',
        },
      ],
      stitchingPoints: [
        '通过“三角函数消去弦长”把弹簧形变量统一写成 $\\Delta x = l - \\frac{l}{2\\sin\\theta}$，让水平分力里的 $\\sin\\theta$ 神奇消去分母，变成极其简洁的 $f = 2mg\\sin\\theta - mg$。',
      ],
      disguises: [
        '选项 B 给出一个看似“非常精密”的 $(3\\sqrt{2} - 4)g$，实则是把压缩弹簧竖直分力的方向搞反了（误当作向上拉）才会算出的结果！',
      ],
    },
    conditionTable: [
      {
        signal: '原长为 $l$，$OP = \\frac{1}{2}l$，$OM = ON = l$',
        triggeredModel: 'P 点恰好静止求 $k$ + 全程压缩判定',
        hiddenTrap: '在 $M$、$N$ 两点弹簧恰好原长（弹力为 0），进入 $MN$ 段内部后弹簧始终被**压缩**，推力斜向杆外侧',
        firstAction: '在 $P$ 点列 $mg = \\mu k(l - \\frac{1}{2}l)$，解出 $k = \\frac{4mg}{l}$',
      },
      {
        signal: '从 $M$ 到 $N$ 摩擦力的变化规律与两段做功比较',
        triggeredModel: '任意位置设弹簧与杆夹角 $\\theta$ 求 $F_N(\\theta)$',
        hiddenTrap: '虽然 $P$ 点弹力最大，但不要凭直觉猜摩擦力先小后大——因为水平分力随 $\\sin\\theta$ 同步增大',
        firstAction: '导出 $f = \\mu k(l\\sin\\theta - \\frac{l}{2})$，看 $\\sin\\theta$ 先增后减及关于 $P$ 对称',
      },
      {
        signal: '小球在 $P$ 点下方 $\\frac{1}{2}l$ 处的加速度',
        triggeredModel: '牛顿第二定律（方向极其关键！）',
        hiddenTrap: '在 $P$ 点下方时弹簧斜向**右下方**推小球，弹力的竖直分力向**下**（与重力同向），不是向上！',
        firstAction: '画准受力图：重力 $mg$ 向下、弹力竖直分力 $F\\cos 45^\\circ$ 向下、摩擦力 $f$ 向上',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '由 P 点平衡定劲度系数 k（检验 A）',
        scorePoint: '1 分',
        derivation:
          '小球在 $P$ 点静止时，弹簧处于压缩状态，压缩量 $\\Delta x_P = l - \\frac{1}{2}l = \\frac{1}{2}l$，水平弹力大小 $F_N = k\\cdot \\frac{1}{2}l$。竖直方向恰好平衡：\n$$mg = f = \\mu F_N = 0.5 \\times k \\cdot \\frac{1}{2}l = \\frac{kl}{4}$$\n解得：\n$$k = \\frac{4mg}{l}$$\n故 A 正确。',
      },
      {
        id: 'step-2',
        title: '胜负手：化简任意位置摩擦力表达式 $f(\\theta)$（检验 C、D）',
        scorePoint: '2 分',
        isDecisiveMove: true,
        motivation:
          '从 $M$ 到 $P$ 弹簧既变短（弹力变大）又变平（水平占比变大），两股力量叠加导致摩擦力一定增大！写出通式后 $\\sin\\theta$ 消掉了分母，单调性和对称性一目了然。',
        derivation:
          '设杆上任意位置 $A$ 到 $O$ 的连线与竖直杆夹角为 $\\theta$（$\\theta$ 在 $M\\to P$ 从 $30^\\circ$ 增至 $90^\\circ$，在 $P\\to N$ 从 $90^\\circ$ 减至 $30^\\circ$）。此时弹簧长度为 $\\frac{l}{2\\sin\\theta}$，压缩量为 $l - \\frac{l}{2\\sin\\theta}$，弹力大小：\n$$F = k\\left(l - \\frac{l}{2\\sin\\theta}\\right)$$\n小球所受正压力与滑动摩擦力分别为：\n$$F_N = F\\sin\\theta = k\\left(l\\sin\\theta - \\frac{l}{2}\\right)$$\n$$f = \\mu F_N = \\mu k l\\left(\\sin\\theta - \\frac{1}{2}\\right) = 2mg\\left(\\sin\\theta - \\frac{1}{2}\\right)$$\n- C 项：从 $M\\to P$，$\\sin\\theta$ 增大，$f$ 增大；从 $P\\to N$，$\\sin\\theta$ 减小，$f$ 减小。因此摩擦力先变大再变小，C 错误。\n- D 项：小球向下运动，摩擦力始终竖直向上。关于 $P$ 点对称的任意两点 $\\theta$ 相同，摩擦力大小相等，且 $MP$ 与 $PN$ 路程相等（均等于 $\\frac{\\sqrt{3}}{2}l$），故两段过程中摩擦力做功相同（均为负功且数值相等），D 正确。',
      },
      {
        id: 'step-3',
        title: '精确核算 P 点下方 l/2 处的加速度（检验 B）',
        scorePoint: '1 分',
        derivation:
          '小球在 $P$ 点下方 $\\frac{1}{2}l$ 处时，恰好构成等腰直角三角形，$\\theta = 45^\\circ$。弹簧长度 $\\frac{\\sqrt{2}}{2}l < l$，仍处于压缩状态，弹簧斜向右下方推小球：\n- 弹力大小：$F = k\\left(l - \\frac{\\sqrt{2}}{2}l\\right) = 4mg\\left(1 - \\frac{\\sqrt{2}}{2}\\right) = (4 - 2\\sqrt{2})mg$\n- 弹力竖直分力（**向下**）：$F_y = F\\cos 45^\\circ = (2\\sqrt{2} - 2)mg$\n- 摩擦力（**向上**）：$f = \\mu F\\sin 45^\\circ = (\\sqrt{2} - 1)mg$\n\n由牛顿第二定律（取向下为正）：\n$$mg + F_y - f = ma$$\n$$mg + (2\\sqrt{2} - 2)mg - (\\sqrt{2} - 1)mg = \\sqrt{2}mg = ma$$\n解得 $a = \\sqrt{2}g \\neq (3\\sqrt{2} - 4)g$，故 B 错误。故选 AD。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '在 $P$ 点时弹簧是伸长还是压缩？压缩量是多少？先用 $mg = \\mu F_N$ 算出劲度系数 $k$。',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '任意位置设弹簧与杆夹角为 $\\theta$，写出弹力的水平分力 $F\\sin\\theta$，看看分母里的 $\\sin\\theta$ 会怎样？',
      },
      {
        level: 3,
        stage: '收尾自检',
        prompt: '算 B 项加速度时务必画图：小球在 $P$ 点下方 $\\frac{1}{2}l$ 处，压缩弹簧对小球的推力竖直分力是向上还是向下？',
      },
    ],
    microVariant: {
      title: '微变式：若小球从 $N$ 点以初速度向上运动到 $M$ 点',
      statement: '其余条件不变，小球从 $N$ 向上滑到 $M$ 的过程中，从 $N$ 到 $P$ 和从 $P$ 到 $M$ 摩擦力做功还相同吗？',
      oralRequirement: '口述：摩擦力方向怎么变？加速度大小还满足 $a = \\sqrt{2}g$ 吗？',
      referenceApproach:
        '摩擦力方向始终竖直向下，关于 $P$ 点对称处正压力与摩擦力仍大小相等，两段位移等长，故摩擦力做功依然相同！但在 $P$ 下方 $\\frac{1}{2}l$ 处重力、弹力竖直分力、摩擦力三者均向下，合力变成 $(3\\sqrt{2} - 2)mg$，加速度显著增大。',
    },
  },
  coachScript: {
    openingMessage:
      '这道力学多选压轴题很经典，核心在两点：看清弹簧全程处于“压缩状态”，以及用夹角 $\\theta$ 消去繁琐根号。我们先拿下第一项 $k$！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '求劲度系数 k 与摩擦力趋势',
        prompt: '$P$ 点弹簧压缩量是多少？由此算出 $k$ 为多少？从 $M$ 到 $N$ 摩擦力怎么变化？',
        expectedKeywords: ['4mg/l', '变大', '变小', '先大后小'],
        successFeedback: '非常精准！$k = \\frac{4mg}{l}$（A 对）；化简出 $f = 2mg(\\sin\\theta - \\frac{1}{2})$，从 $M\\to P\\to N$ 摩擦力先变大再变小（C 错），且对称做功相同（D 对）。',
        diagnostics: {
          missed_condition: '注意弹簧原长是 $l$，而 $OP = \\frac{1}{2}l$，所以压缩量也是 $\\frac{1}{2}l$。',
          wrong_model: '在 $M$ 到 $P$ 过程中，弹簧压缩量越来越大且越来越水平，所以弹力水平分力 $F_N$ 必定越来越大。',
          tool_conversion_stuck: '在 $P$ 点列 $mg = 0.5 \\cdot k \\cdot \\frac{l}{2}$ 解出 $k$；任意位置用 $F_N = k(l\\sin\\theta - \\frac{l}{2})$。',
          calculation_slip: '$0.5 \\times 0.5 = 0.25 = \\frac{1}{4}$，所以 $k = \\frac{4mg}{l}$。',
        },
      },
      {
        id: 'cp-2',
        title: '检验 B 项加速度方向与大小',
        prompt: '小球在 $P$ 下方 $\\frac{l}{2}$ 处时，弹簧处于压缩状态，它对小球的弹力竖直分力方向朝哪？加速度 $a$ 等于多少？选哪两项？',
        expectedKeywords: ['向下', '√2g', 'AD', '√2'],
        successFeedback: '满分通关！弹力竖直分力向下，列出 $mg + F\\cos 45^\\circ - f = ma$ 得 $a = \\sqrt{2}g$（B 错）。正确选项是 AD！',
        diagnostics: {
          missed_condition: '别忘了在 $P$ 下方 $\\frac{1}{2}l$ 处，弹簧长度 $\\frac{\\sqrt{2}}{2}l < l$，依然是压缩而不是伸长！',
          wrong_model: '压缩的弹簧向外推小球，所以在 $P$ 点下方时推力指向右下方，竖直分力向下与重力同向。',
          tool_conversion_stuck: '$F = (4 - 2\\sqrt{2})mg$，$\\cos 45^\\circ = \\sin 45^\\circ = \\frac{\\sqrt{2}}{2}$，$f = 0.5 F\\sin 45^\\circ$。',
          calculation_slip: '代入 $mg + (2\\sqrt{2}-2)mg - (\\sqrt{2}-1)mg$，常数项 $1-2+1 = 0$，只剩 $\\sqrt{2}mg$！',
        },
      },
    ],
    closingSummary: [
      '动弹簧受力分析第一步永远是拿当前长度和原长比，先定死“伸长”还是“压缩”及弹力方向。',
      '用夹角 $\\theta$ 写 $F_N = k(l\\sin\\theta - \\frac{l}{2})$，一眼就能看出摩擦力的单调性和对称性。',
      '做多选计算题切忌被复杂数字（如 $(3\\sqrt{2}-4)g$）吓住，代回符号检验往往有非常干净的抵消。',
    ],
    variantQuestion: '在 $M$ 点和 $N$ 点处，弹簧长度恰好等于原长 $l$，此时小球受到的摩擦力大小是多少？',
  },
}
