import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2025_10: GaokaoProblem = {
  id: 'prob-2025-hunan-10',
  subject: 'physics',
  year: 2025,
  province: '湖南',
  paper: '湖南卷',
  questionNumber: 10,
  totalScore: 5,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '爆炸能量测量装置：反冲、完全非弹性碰撞与平抛反推',
  topic: 'energy-momentum',
  topicLabel: '功、能与动量',
  knowledgeIds: ['mechanics-8-4', 'mechanics-8-5', 'mechanics-7-3', 'mechanics-5-2'],
  masterModelId: 'model-momentum-collision',
  difficulty: 4,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖南/2025年高考物理试卷（湖南）（教师版）.pdf',
  sourcePages: 'P8–P10',
  diagramId: 'prob-2025-hunan-10',
  stem:
    '如图，某爆炸能量测量装置由装载台和滑轨等构成，$C$ 是可以在滑轨上运动的标准测量件，其规格可以根据测量需求进行调整。滑轨安装在高度为 $h$ 的水平面上。测量时，将弹药放入装载台圆筒内，两端用物块 $A$ 和 $B$ 封装，装载台与滑轨等高。引爆后，假设弹药释放的能量完全转化为 $A$ 和 $B$ 的动能。极短时间内 $B$ 嵌入 $C$ 中形成组合体 $D$，$D$ 与滑轨间的动摩擦因数为 $\\mu$。$D$ 在滑轨上运动 $s_1$ 距离后抛出，落地点距抛出点水平距离为 $s_2$，根据 $s_2$ 可计算出弹药释放的能量。某次测量中，$A$、$B$、$C$ 质量分别为 $3m$、$m$、$5m$，$s_1 = \\frac{h}{\\mu}$，整个过程发生在同一竖直平面内，不计空气阻力，重力加速度大小为 $g$。则（　　）\n\n' +
    'A. $D$ 的初动能与爆炸后瞬间 $A$ 的动能相等\n' +
    'B. $D$ 的初动能与其落地时的动能相等\n' +
    'C. 弹药释放的能量为 $36mgh\\left(1 + \\frac{s_2^2}{4h^2}\\right)$\n' +
    'D. 弹药释放的能量为 $48mgh\\left(1 + \\frac{s_2^2}{4h^2}\\right)$',
  officialAnswer: 'BD',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 湖南卷教师版 .pdf（P8–P10）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-collision',
    presetParams: { m1: 1, v1: 6, m2: 5, v2: 0, isElastic: 0 },
    presetDescription: '载入碰撞仿真（完全非弹性模式），观察质量为 m 的 B 嵌入 5m 的 C 后速度变为原来的 1/6',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '爆炸反冲动量守恒',
          textbookModule: '选择性必修一 · 动量守恒定律',
          coreIdea: '爆炸极短时间内水平方向总动量为 $0$：$3mv_1 = mv_2 \\implies v_2 = 3v_1$，动能按质量反比分配（$E_{kB} = 3E_{kA}$）。',
          knowledgeId: 'mechanics-8-4',
        },
        {
          name: '完全非弹性碰撞动能损失',
          textbookModule: '选择性必修一 · 碰撞',
          coreIdea: '$B(m)$ 嵌入 $C(5m)$ 形成 $D(6m)$，动量守恒 $mv_2 = 6mv \\implies v = \\frac{v_2}{6} = \\frac{v_1}{2}$，动能按质量反比缩小至 $B$ 的 $\\frac{1}{6}$。',
          knowledgeId: 'mechanics-8-5',
          animId: 'anim-collision',
          animParams: { m1: 1, v1: 6, m2: 5, v2: 0, isElastic: 0 },
          animLabel: '打开碰撞动画',
        },
        {
          name: '动能定理与平抛运动反推',
          textbookModule: '必修二 · 动能定理与平抛运动',
          coreIdea: '摩擦做功 $W_f = -\\mu(6mg)\\frac{h}{\\mu} = -6mgh$ 与平抛重力做功 $W_G = +6mgh$ 恰好抵消！由平抛求抛出速度 $v_0 = s_2\\sqrt{\\frac{g}{2h}}$ 反推 $v$ 与 $E$。',
          knowledgeId: 'mechanics-5-2',
        },
      ],
      stitchingPoints: [
        '四个阶段严格串联：① 爆炸反冲（$A:B$ 速度 $1:3$）→ ② $B$ 嵌入 $C$（$v = v_1/2$）→ ③ 滑轨摩擦减速（损功 $6mgh$）→ ④ 平抛落地（重力做功 $6mgh$）。',
      ],
      disguises: [
        '题设 $s_1 = \\frac{h}{\\mu}$ 非常巧妙地让滑轨摩擦负功和下落重力正功严格抵消，使 $D$ 的初动能与落地动能正好相等。',
      ],
    },
    conditionTable: [
      {
        signal: '$A, B, C$ 质量为 $3m, m, 5m$；爆炸后 $B$ 嵌入 $C$ 形成 $D$',
        triggeredModel: '两段动量守恒',
        hiddenTrap: '务必先用 $v$ 表示所有动能，避免中间变量太多',
        firstAction: '由 $3mv_1 = mv_2 = 6mv$ 得 $v_1 = 2v$、$v_2 = 6v$，再算 $E = \\frac{1}{2}(3m)v_1^2 + \\frac{1}{2}mv_2^2 = 24mv^2$',
      },
      {
        signal: '$s_1 = h/\\mu$，落地点距抛出点水平距离为 $s_2$',
        triggeredModel: '全程动能定理 + 平抛反推',
        hiddenTrap: '计算 $E_{kD}$ 落地动能时不用再算 $W_f$ 和 $W_G$ 之和，因为正好为 $0$',
        firstAction: '平抛得 $v_0^2 = \\frac{s_2^2 g}{2h}$，再由 $-6mgh = \\frac{1}{2}(6m)(v_0^2 - v^2)$ 得 $v^2 = \\frac{s_2^2 g}{2h} + 2gh$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '两段动量守恒统一用组合体初速 v 表示各动能（判 A）',
        scorePoint: '2 分',
        derivation:
          '设爆炸后瞬间 $A$、$B$ 的速率分别为 $v_1$、$v_2$，组合体 $D$（质量 $m_D = m + 5m = 6m$）的初速率为 $v$。\n' +
          '爆炸瞬间水平动量守恒：$3mv_1 = mv_2$。\n' +
          '$B$ 嵌入 $C$ 过程动量守恒：$mv_2 = 6mv$。\n' +
          '统一用 $v$ 表示得 $v_1 = 2v$、$v_2 = 6v$。\n' +
          '因此爆炸后 $A$ 的动能与 $D$ 的初动能分别为：\n' +
          '$$E_{kA} = \\frac{1}{2}(3m)(2v)^2 = 6mv^2, \\quad E_{kD} = \\frac{1}{2}(6m)v^2 = 3mv^2$$\n' +
          '两者不相等（$E_{kD} = \\frac{1}{2}E_{kA}$），故 A 错误。\n' +
          '弹药释放的总能量全部转化为 $A$、$B$ 的动能：\n' +
          '$$E = \\frac{1}{2}(3m)(2v)^2 + \\frac{1}{2}m(6v)^2 = 6mv^2 + 18mv^2 = 24mv^2$$',
      },
      {
        id: 'step-2',
        title: '胜负手：全程动能定理抵消摩擦功与重力功（判 B、C、D）',
        scorePoint: '3 分',
        isDecisiveMove: true,
        motivation:
          '把 $D$ 在滑轨上滑行与平抛两段合起来看，摩擦力做的负功 $-\\mu(6mg)\\cdot\\frac{h}{\\mu} = -6mgh$ 和下落重力做的正功 $+6mgh$ 正好完全抵消，直接判出 B 正确并反推出 $v^2$。',
        derivation:
          'B. 对 $D$ 从滑轨起点到落地全过程：\n' +
          '滑轨摩擦力做功 $W_f = -\\mu(6mg)s_1 = -\\mu(6mg)\\frac{h}{\\mu} = -6mgh$；\n' +
          '平抛过程重力做功 $W_G = 6mgh$。\n' +
          '合外力总功 $W_f + W_G = 0$，由动能定理可知 $D$ 的初动能等于落地时的动能，B 正确。\n' +
          'CD. 设 $D$ 抛出时速率为 $v_0$，由平抛规律 $h = \\frac{1}{2}gt^2$、$s_2 = v_0 t$ 得：\n' +
          '$$v_0^2 = \\frac{s_2^2 g}{2h}$$\n' +
          '对 $D$ 在滑轨上运动应用动能定理：\n' +
          '$$-6mgh = \\frac{1}{2}(6m)v_0^2 - \\frac{1}{2}(6m)v^2 \\implies v^2 = v_0^2 + 2gh = 2gh\\left(1 + \\frac{s_2^2}{4h^2}\\right)$$\n' +
          '代入总能量 $E = 24mv^2$ 得：\n' +
          '$$E = 24m \\cdot 2gh\\left(1 + \\frac{s_2^2}{4h^2}\\right) = 48mgh\\left(1 + \\frac{s_2^2}{4h^2}\\right)$$\n' +
          '故 C 错误，D 正确。选 BD。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '统一变量',
        prompt: '由 $3mv_1 = mv_2 = 6mv$，把 $v_1$ 和 $v_2$ 全用 $v$ 表示，总能量 $E$ 等于多少个 $mv^2$？',
      },
      {
        level: 2,
        stage: '比较两段功',
        prompt: '已知 $s_1 = \\frac{h}{\\mu}$，算一下 $D$ 滑行时摩擦力做的功和下落 $h$ 时重力做的功各是多少？',
      },
      {
        level: 3,
        stage: '平抛反推',
        prompt: '由平抛得 $v_0^2 = \\frac{s_2^2 g}{2h}$，再由滑行动能定理算出 $v^2 = v_0^2 + 2gh$，代入 $E = 24mv^2$！',
      },
    ],
    microVariant: {
      title: '微变式：直接用动量相等看动能分配比例',
      statement: '在爆炸瞬间 $A$（$3m$）与 $B$（$m$）动量大小相等，$B$ 嵌入 $C$（$5m$）后 $D$（$6m$）动量仍等于 $A$ 的动量。直接用 $E_k = \\frac{p^2}{2m}$ 计算 $E_{kA} : E_{kB} : E_{kD}$。',
      oralRequirement: '口述比值及总能量 $E$ 是 $E_{kD}$ 的几倍。',
      referenceApproach:
        '三者动量大小相同设为 $p$，故 $E_{kA} : E_{kB} : E_{kD} = \\frac{1}{3m} : \\frac{1}{m} : \\frac{1}{6m} = 2 : 6 : 1$！所以 $E = E_{kA} + E_{kB} = 8E_{kD}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道多选题串联了爆炸、碰撞、滑行与平抛四段！用“动量大小相等 $p = 6mv$”串联会超级干净。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '用 v 表达总能量并判断 A 项',
        prompt: '已知 $3mv_1 = mv_2 = 6mv$，求 $E_{kA}$、$E_{kD}$ 以及弹药总能量 $E$ 分别等于多少个 $mv^2$？',
        expectedKeywords: ['6', '3', '24'],
        successFeedback: '太稳了！$E_{kA}=6mv^2$、$E_{kD}=3mv^2$（A 错），总能量 $E = 6mv^2 + 18mv^2 = 24mv^2$。',
        diagnostics: {
          missed_condition: '弹药能量等于 $A$ 和 $B$ 的动能之和（爆炸瞬间），不包括碰撞损失。',
          wrong_model: '用 $v_1 = 2v, v_2 = 6v$ 分别代入 $\\frac{1}{2}mv^2$。',
          tool_conversion_stuck: '$E_{kB} = \\frac{1}{2}m(6v)^2 = 18mv^2$。',
          calculation_slip: '$6 + 18 = 24$，即 $E = 24mv^2$。',
        },
      },
      {
        id: 'cp-2',
        title: '抵消摩擦重力功并算出总能量 E',
        prompt: '$s_1 = h/\\mu$ 使 $W_f = -6mgh$ 与 $W_G = +6mgh$ 抵消（判 B）。再代入 $v_0^2 = \\frac{s_2^2 g}{2h}$，算出最终的 $E$ 并选选项。',
        expectedKeywords: ['48', 'BD'],
        successFeedback: '通关！$v^2 = 2gh\\left(1 + \\frac{s_2^2}{4h^2}\\right)$，代入 $24mv^2$ 得 $48mgh\\left(1 + \\frac{s_2^2}{4h^2}\\right)$，选 BD！',
        diagnostics: {
          missed_condition: '注意 $D$ 的质量是 $m + 5m = 6m$，但动能定理中 $6m$ 可以两边约去。',
          wrong_model: '滑行过程动能定理：$-6mgh = 3mv_0^2 - 3mv^2$。',
          tool_conversion_stuck: '提取公因式 $2gh$：$\\frac{s_2^2 g}{2h} + 2gh = 2gh\\left(1 + \\frac{s_2^2}{4h^2}\\right)$。',
          calculation_slip: '$24 \\times 2 = 48$，对应选项 BD。',
        },
      },
    ],
    closingSummary: [
      '第一，多段动量守恒问题里，统一用最末段速度 $v$（或共同动量 $p$）表示所有动能，最不易出错。',
      '第二，看到 $E_k = \\frac{p^2}{2m}$，动量相同时动能反比于质量：$E_{kA}:E_{kB}:E_{kD} = 2:6:1$。',
      '第三，滑轨摩擦功 $-6mgh$ 与平抛重力功 $+6mgh$ 刚好抵消，是本题最漂亮的隐含简化。',
    ],
    variantQuestion:
      '如果把测量件 $C$ 的质量换大一些（其他条件不变），同样引爆该弹药，水平射程 $s_2$ 会变大还是变小？',
  },
}
