import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2025_15: GaokaoProblem = {
  id: 'prob-2025-hubei-15',
  subject: 'physics',
  year: 2025,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 15,
  totalScore: 18,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '长木板 3n 个滑块连续完全非弹性碰撞与木板启动后相对滑动',
  topic: 'energy-momentum',
  topicLabel: '功、能与动量',
  knowledgeIds: ['mechanics-4-8', 'mechanics-8-5'],
  masterModelId: 'model-block-board',
  difficulty: 5,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/2025/2025_物理_湖北_试题+答案.pdf',
  sourcePages: 'P6',
  diagramId: 'prob-2025-hubei-15',
  stem:
    '如图，一块足够长的木板放置于水平地面上，木板上有 $3n$ 个滑块（$n$ 为大于 $1$ 的整数），从左向右依次编号为 $1, 2, \\cdots, 3n$，每个滑块质量为 $m$，木板质量为 $nm$，相邻滑块之间距离均为 $L$。木板与地面间的动摩擦因数为 $\\mu$，滑块与木板间的动摩擦因数为 $2\\mu$，最大静摩擦力等于滑动摩擦力。初始时木板和滑块均静止。现给滑块 $1$ 一个水平向右的初速度 $v_0 = \\sqrt{\\beta\\mu gL}$（$\\beta$ 为一足够大的常数）。已知滑块间碰撞时间极短，碰后滑块粘在一起运动，求：\n' +
    '（1）滑块 $1$ 与滑块 $2$ 碰撞前的速度；\n' +
    '（2）记木板滑动前，第 $j$ 个滑块开始滑动时的速度为 $v_j$，第 $j+1$ 个滑块开始滑动时的速度为 $v_{j+1}$，请用已知量及 $v_j$ 表示 $v_{j+1}$；\n' +
    '（3）若木板开始滑动后，滑块间恰好不再相碰，求 $\\beta$ 的值。（参考公式：$1^2 + 2^2 + 3^2 + \\cdots + n^2 = \\frac{n(n+1)(2n+1)}{6}$）',
  officialAnswer:
    '（1）$v = \\sqrt{(\\beta - 4)\\mu gL}$；\n' +
    '（2）$v_{j+1} = \\frac{j}{j+1}\\sqrt{v_j^2 - 4\\mu gL}$；\n' +
    '（3）$\\beta = \\frac{4n(2n+1)(8n^2 + 10n + 5)}{3(2n-1)}$（等价于 $\\frac{4}{3}n(2n+1)(4n+1) + \\frac{8n(2n+1)^2}{2n-1}$）。',
  answerAnchorStatus: 'official_with_pdf_typo_fixed',
  answerAnchorNote:
    '重要勘误：本地网络整理版 PDF 第（3）问被 OCR/排版改坏为“若木板开始滑动时，木板滑块间恰好静止”，且漏算了木板启动后的相对滑动阶段（少加 $\\frac{8n(2n+1)^2}{2n-1}$ 一项）。现已通过多来源公开原卷交叉核对修复设问、补全“最大静摩擦力等于滑动摩擦力 / 初始均静止 / 依次编号 / 木板滑动前”条件，并完成独立物理验算。',
  targetAnimation: {
    animId: 'anim-block-board',
    presetParams: { m: 3, M: 2, mu1: 0.4, mu2: 0.2, v0: 4.5, L: 2.5 },
    presetDescription: '载入板块模型示意演示（μ₁:μ₂ = 2:1，取示意质量 m=3、M=2 与 v₀=4.5 m/s、L=2.5 m 以触发单滑块启动木板并在滑出前真实共速，非原题多滑块质量比）',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '板块模型与木板启动临界条件',
          textbookModule: '必修一 · 牛顿运动定律',
          coreIdea: '木板受滑动滑块的向右摩擦力 $2j\\mu mg$ 与地面最大静摩擦 $\\mu(nm + 3nm)g = 4n\\mu mg$ 竞争，直到 $j = 2n+1$ 才大于地面最大静摩擦而启动。',
          knowledgeId: 'mechanics-4-8',
          animId: 'anim-block-board',
          animParams: { m: 3, M: 2, mu1: 0.4, mu2: 0.2, v0: 4.5, L: 2.5 },
          animLabel: '打开板块模型动画',
        },
        {
          name: '动能定理与相对加速度',
          textbookModule: '必修二 · 机械能及其守恒定律',
          coreIdea: '木板静止期滑块加速度大小恒为 $2\\mu g$；木板启动后，剩余 $n-1$ 块未碰滑块随木板静摩擦一起加速，必须用相对减速度 $a_1 + a_2$ 求相对位移 $L$。',
          knowledgeId: 'mechanics-7-2',
        },
        {
          name: '完全非弹性碰撞动量守恒',
          textbookModule: '选择性必修一 · 动量守恒定律',
          coreIdea: '碰撞时间极短，忽略外力冲量，$jm v_{\\text{碰前}} = (j+1)m v_{j+1}$。',
          knowledgeId: 'mechanics-8-5',
          animId: 'anim-collision',
          animParams: { m1: 3, v1: 5, m2: 2, v2: 0, isElastic: 0, advancedMode: 0 },
          animLabel: '打开非弹性碰撞动画',
        },
      ],
      stitchingPoints: [
        '前半程（$j = 1 \\sim 2n$）：将“$j$ 块一起摩擦减速”与“完全非弹性碰撞”交替循环，再用平方和公式做递推累加。',
        '转折点（$j = 2n+1$）：木板开始滑动，把前 $2n+1$ 块运动滑块与“木板 + 剩余 $n-1$ 块静止滑块”拆成双体相对减速系统，“恰好不再相碰”即相对滑行 $L$ 后共速。',
      ],
      disguises: [
        '把总滑块数设为 $3n$、木板质量设为 $nm$，既诱导学生误以为撞完所有 $3n$ 块木板才启动，又在木板启动后隐藏了“剩余 $n-1$ 个静止滑块其实跟着木板一起加速”的等效质量陷阱！',
        '用 $v_0 = \\sqrt{\\beta\\mu gL}$ 的根号形式隐藏了“$v^2$ 与 $\\mu gL$ 成正比”的线性结构。',
      ],
    },
    conditionTable: [
      {
        signal: '木板质量 $nm$、共 $3n$ 个质量为 $m$ 的滑块，初始均静止',
        triggeredModel: '木板整体受力平衡临界',
        hiddenTrap: '地面正压力包含**全部** $3n$ 个滑块（静止与运动滑块都在木板上），不是只算运动的 $j$ 个！',
        firstAction: '算出地面最大静摩擦力 $f_{\\text{地}} = \\mu(nm + 3nm)g = 4n\\mu mg$',
      },
      {
        signal: '滑块与木板间动摩擦因数 $2\\mu$、间距 $L$',
        triggeredModel: '动能定理 / 匀减速直线运动',
        hiddenTrap: '仅当 $j \\le 2n$ 木板静止时，滑块对地滑行距离才等于 $L$；一旦 $j = 2n+1$ 木板动了，必须改用相对运动！',
        firstAction: '静止期写 $v_{\\text{碰前}}^2 = v_j^2 - 4\\mu gL$；启动后改求 $a_1$、$a_2$ 与 $a_{\\text{相}} = a_1 + a_2$',
      },
      {
        signal: '木板开始滑动后，滑块间恰好不再相碰',
        triggeredModel: '双体相对减速共速临界 + 随板等效质量',
        hiddenTrap: '极易漏算跟着木板一起加速的 $n-1$ 个未碰滑块（它们受静摩擦不打滑），把木板一侧质量误写成 $nm$ 而非 $(2n-1)m$！',
        firstAction: '验算静摩擦：$a_2 = \\frac{2\\mu g}{2n-1} < 2\\mu g$，确认 $n-1$ 块与板共加速；列 $L = \\frac{v_{2n+1}^2}{2(a_1+a_2)}$',
      },
      {
        signal: '参考公式给出 $1^2+2^2+\\cdots+n^2$',
        triggeredModel: '数列递推与裂项累加',
        hiddenTrap: '直接开根号套根号永远消不掉；只有平方后乘 $(j+1)^2$ 才能配成同构差值',
        firstAction: '写 $(j+1)^2 v_{j+1}^2 - j^2 v_j^2 = -4j^2\\mu gL$，并对 $j = 1 \\sim 2n$ 累加',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：滑块 1 与滑块 2 碰撞前速度',
        scorePoint: '3 分',
        derivation:
          '滑块 $1$ 运动时，地面最大静摩擦力为 $f_{\\text{地}} = \\mu(nm + 3nm)g = 4n\\mu mg$，而滑块 $1$ 对木板的摩擦力为 $f_1 = 2\\mu mg < 4n\\mu mg$，木板静止。\n' +
          '滑块 $1$ 滑行 $L$，由动能定理：\n' +
          '$$-2\\mu mgL = \\frac{1}{2}mv^2 - \\frac{1}{2}mv_0^2 \\implies v = \\sqrt{v_0^2 - 4\\mu gL} = \\sqrt{(\\beta - 4)\\mu gL}$$',
      },
      {
        id: 'step-2',
        title: '第（2）问：建立木板静止期的相邻速度递推',
        scorePoint: '5 分',
        derivation:
          '木板静止时，前 $j$ 个粘连滑块共同向右滑动，受木板滑动摩擦力 $2j\\mu mg$，加速度大小仍为 $a = 2\\mu g$。\n' +
          '滑行 $L$ 后与第 $j+1$ 个滑块碰撞前的速度为 $v_j\' = \\sqrt{v_j^2 - 4\\mu gL}$。\n' +
          '碰撞时间极短，系统动量守恒：\n' +
          '$$jm v_j\' = (j+1)m v_{j+1} \\implies v_{j+1} = \\frac{j}{j+1}\\sqrt{v_j^2 - 4\\mu gL}$$',
      },
      {
        id: 'step-3',
        title: '第（3）问胜负手 1：判定第 2n+1 块启动木板，并用相对运动求 v_{2n+1}²',
        scorePoint: '5 分',
        isDecisiveMove: true,
        motivation:
          '很多学生算到 $j = 2n$ 就以为 $v_{2n+1} = 0$ 直接收工，但物理上没有相对滑动就不可能启动木板！只有撞上第 $2n+1$ 块后摩擦力 $2(2n+1)\\mu mg > 4n\\mu mg$，木板才真正向右加速。此时一定要把后面未碰的 $n-1$ 块滑块一起绑到木板上当“整体”，检查它们是否相对木板静止，再用相对减速度算出恰好不撞第 $2n+2$ 块的临界速度。',
        derivation:
          '① **启动临界**：地面最大静摩擦力 $f_{\\text{地}} = 4n\\mu mg$。前 $2n$ 块一起滑动时 $f = 4n\\mu mg$，木板仍静止；撞上第 $2n+1$ 块后，前 $2n+1$ 块对木板的向右滑动摩擦力增至 $2(2n+1)\\mu mg = (4n+2)\\mu mg > 4n\\mu mg$，木板开始向右加速滑动。\n' +
          '② **随板整体检验与加速度**：假设右侧剩余 $3n - (2n+1) = n-1$ 块滑块与木板保持相对静止，整体质量为 $M_{\\text{等}} = nm + (n-1)m = (2n-1)m$。由牛顿第二定律：\n' +
          '$$a_2 = \\frac{2(2n+1)\\mu mg - 4n\\mu mg}{(2n-1)m} = \\frac{2\\mu g}{2n-1}$$\n' +
          '因 $n > 1$（$n \\ge 2$），有 $a_2 \\le \\frac{2}{3}\\mu g < 2\\mu g$，所需静摩擦力小于最大静摩擦力，故假设成立！前 $2n+1$ 块仍以大小 $a_1 = 2\\mu g$ 向左减速。\n' +
          '③ **恰好不再相碰**：前 $2n+1$ 块相对木板的减速度大小为：\n' +
          '$$a_{\\text{相}} = a_1 + a_2 = 2\\mu g + \\frac{2\\mu g}{2n-1} = \\frac{4n\\mu g}{2n-1}$$\n' +
          '在相对位移恰好等于间距 $L$ 时与木板共速（此时不再追及第 $2n+2$ 块），由 $v_{2n+1}^2 = 2a_{\\text{相}}L$ 得：\n' +
          '$$v_{2n+1}^2 = \\frac{8n\\mu gL}{2n-1}$$',
      },
      {
        id: 'step-4',
        title: '第（3）问胜负手 2：构造 j²v_j² 裂项累加反推 β',
        scorePoint: '5 分',
        isDecisiveMove: true,
        motivation:
          '第（2）问的递推式既有根号又有分式 $\\frac{j}{j+1}$，逐项代入会嵌套根号彻底卡死。注意到根号外是 $\\frac{j}{j+1}$，两边平方再同乘 $(j+1)^2$ 后，左边是 $(j+1)^2 v_{j+1}^2$，右边第一项恰好是 $j^2 v_j^2$——两项完全同构，立刻就能像等差数列一样逐项相消！',
        derivation:
          '将 $v_{j+1} = \\frac{j}{j+1}\\sqrt{v_j^2 - 4\\mu gL}$ 两边平方并乘以 $(j+1)^2$：\n' +
          '$$(j+1)^2 v_{j+1}^2 - j^2 v_j^2 = -4\\mu gL \\cdot j^2$$\n' +
          '木板在前 $2n$ 个阶段均静止，对 $j = 1, 2, \\cdots, 2n$ 累加，左侧首尾相消：\n' +
          '$$(2n+1)^2 v_{2n+1}^2 - 1^2 \\cdot v_1^2 = -4\\mu gL \\sum_{j=1}^{2n} j^2 = -\\frac{4n(2n+1)(4n+1)}{3}\\mu gL$$\n' +
          '代入 $v_1 = v_0 = \\sqrt{\\beta\\mu gL}$ 与 $v_{2n+1}^2 = \\frac{8n\\mu gL}{2n-1}$：\n' +
          '$$\\beta = \\frac{8n(2n+1)^2}{2n-1} + \\frac{4n(2n+1)(4n+1)}{3} = \\frac{4n(2n+1)(8n^2 + 10n + 5)}{3(2n-1)}$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '木板上共有 $3n$ 个滑块（质量共 $3nm$）加上木板自身 $nm$，地面对木板的最大静摩擦力是多少？前 $j$ 块一起滑动时，撞到第几块木板才会真正开始滑动？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '撞上第 $2n+1$ 块后木板开始向右加速，此时木板右侧还没被撞到的 $n-1$ 块滑块是留在原地还是跟着木板一起动？请算一下它们的加速度并比较最大静摩擦力。',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '“恰好不再相碰”意味着第 $2n+1$ 块相对木板滑过间距 $L$ 时刚好与木板共速。用 $a_{\\text{相}} = a_1 + a_2$ 求出 $v_{2n+1}^2$——千万别误把它设成 $0$！',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '盯着递推式 $v_{j+1} = \\frac{j}{j+1}\\sqrt{v_j^2 - 4\\mu gL}$：平方并乘 $(j+1)^2$ 后累加 $j = 1 \\sim 2n$，再代入 $v_{2n+1}^2$，用 $n=2$ 检验是否得到 $\\beta = \\frac{760}{3} \\approx 253.33$。',
      },
    ],
    microVariant: {
      title: '微变式：滑块与木板间动摩擦因数改为 $\\mu$',
      statement: '保持其余条件不变，只把滑块与木板间的动摩擦因数由 $2\\mu$ 改为 $\\mu$。',
      oralRequirement: '只口述：木板还会启动吗？如果不再启动，第（3）问“恰好不再相碰”应该变成什么条件？',
      referenceApproach:
        '地面最大静摩擦力仍为 $4n\\mu mg$，即使全部 $3n$ 个滑块同时相对木板滑动，向右摩擦力最大也只有 $3n\\mu mg < 4n\\mu mg$，因此木板**永远不会启动**，也不再存在双体相对滑动阶段。此时滑块间“恰好不再相碰”退化为撞到第 $3n$ 个滑块之前（第 $3n-1$ 次碰撞后）在滑行 $L$ 内速度恰好减为 $0$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道 2025 湖北卷压轴题融合了板块启动临界、双体相对运动与递推求和。第一步先抓地基：地面对木板的最大静摩擦力取决于哪些质量？算出来是多少？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '木板启动临界滑块数',
        prompt: '地面对木板的最大静摩擦力是 $4n\\mu mg$。前 $j$ 块一起滑时摩擦力为 $2j\\mu mg$，故第几块开始滑动时木板才会真正启动？',
        expectedKeywords: ['2n+1', '2n + 1', '超过2n', 'j=2n+1'],
        successFeedback: '非常精准！前 $2n$ 块时恰好相等仍静止，必须到第 $2n+1$ 块木板才真正启动。',
        diagnostics: {
          missed_condition: '回看题干：木板质量 $nm$，上面放着 $3n$ 个质量为 $m$ 的滑块，不管滑块动不动，重力都压在木板上。',
          wrong_model: '注意只有摩擦力**大于**最大静摩擦力时木板才会开始滑动，$j=2n$ 时 $4n\\mu mg$ 恰好平衡仍静止。',
          tool_conversion_stuck: '列不等式 $2j\\mu mg > \\mu(nm+3nm)g = 4n\\mu mg$，解出最小整数 $j$。',
          calculation_slip: '核对系数：$(nm+3nm)\\mu g = 4n\\mu mg$，除以 $2\\mu mg$ 得 $j > 2n$，最小整数是多少？',
        },
      },
      {
        id: 'cp-2',
        title: '木板启动后的等效质量与临界速度',
        prompt: '木板启动时，右边剩余 $n-1$ 块未碰滑块随木板一起加速，故木板一侧总质量是 $(2n-1)m$。算出相对减速度 $a_{\\text{相}}$ 与 $v_{2n+1}^2$。',
        expectedKeywords: ['4n', '2n-1', '8n', 'a1+a2'],
        successFeedback: '太棒了！算出 $v_{2n+1}^2 = \\frac{8n\\mu gL}{2n-1}$ 就拿下了最难的物理弯道。',
        diagnostics: {
          missed_condition: '木板上共有 $3n$ 块，前 $2n+1$ 块在滑，别漏掉右侧还没被撞的 $n-1$ 块滑块！',
          wrong_model: '“恰好不再相碰”不是速度归零，而是前 $2n+1$ 块相对木板滑过间距 $L$ 时刚好与木板**共速**。',
          tool_conversion_stuck: '先求 $a_2 = \\frac{2\\mu mg}{(2n-1)m} = \\frac{2\\mu g}{2n-1}$，再算 $a_{\\text{相}} = 2\\mu g + a_2$，用 $v_{2n+1}^2 = 2a_{\\text{相}}L$。',
          calculation_slip: '通分 $2 + \\frac{2}{2n-1} = \\frac{4n-2+2}{2n-1} = \\frac{4n}{2n-1}$，再乘以 $2\\mu gL$。',
        },
      },
      {
        id: 'cp-3',
        title: '配平递推式并累加求 β',
        prompt: '已知 $v_{j+1} = \\frac{j}{j+1}\\sqrt{v_j^2 - 4\\mu gL}$。怎样变形能消掉根号并凑出与参考平方和公式匹配的同构差值？',
        expectedKeywords: ['平方', 'j+1', '累加', 'j^2'],
        successFeedback: '完美通关！把 $v_{2n+1}^2$ 代回累加式就能一步解出 $\\beta$。',
        diagnostics: {
          missed_condition: '留意题干最后给了平方和公式 $1^2+2^2+\\cdots+n^2$，提示我们要凑出 $j^2$ 项。',
          wrong_model: '逐项开根号代入会越套越深，必须先平方去掉根号。',
          tool_conversion_stuck: '两边同时平方，再把分母 $(j+1)^2$ 乘到左边，左边变成 $(j+1)^2 v_{j+1}^2$，右边移项得 $j^2 v_j^2$。',
          calculation_slip: '累加范围是 $j = 1 \\sim 2n$，首尾相消后左边是 $(2n+1)^2 v_{2n+1}^2 - v_0^2$。',
        },
      },
    ],
    closingSummary: [
      '多滑块叠放木板时，地面最大静摩擦力恒由“木板+全部滑块”总重决定，$j=2n$ 时仍静止，$j=2n+1$ 才真正启动。',
      '木板启动后，未碰的 $n-1$ 块滑块靠静摩擦随板共加速，等效质量 $(2n-1)m$，且“恰好不再相碰”对应相对滑行 $L$ 后共速而非 $v=0$。',
      '碰到分式带根号的递推式，平方去分母凑出同构量 $j^2 v_j^2$ 累加求和，再代入临界末速即可求 $\\beta$。',
    ],
    variantQuestion: '若把滑块与木板间的动摩擦因数由 $2\\mu$ 改为 $\\mu$，木板还会启动吗？若不启动，“恰好不再相碰”应改写为什么条件？',
  },
}
