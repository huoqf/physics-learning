import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2026_11: GaokaoProblem = {
  id: 'prob-2026-shandong-11',
  subject: 'physics',
  year: 2026,
  province: '山东',
  paper: '山东卷',
  questionNumber: 11,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '倾角 θ 斜面等质量滑块反复弹性碰撞的 v-t 图像',
  topic: 'energy-momentum',
  topicLabel: '动量与能量',
  knowledgeIds: ['mechanics-8-5', 'mechanics-2-4'],
  masterModelId: 'model-momentum-collision',
  difficulty: 4,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/山东/2026年高考物理试卷（山东）（教师版）.pdf',
  sourcePages: 'P9–P10',
  diagramId: 'prob-2026-shandong-11',
  stem:
    '如图所示，质量相等的两个小物块 $\\text{M}$ 和 $\\text{N}$，$\\text{M}$ 恰好静止于倾角为 $\\theta$ 的固定斜面上，$\\text{N}$ 从斜面上某位置由静止释放，$t_0$ 时刻以速度 $v$ 与 $\\text{M}$ 发生弹性碰撞。已知 $\\text{M}$ 与斜面间动摩擦因数为 $\\tan\\theta$，最大静摩擦力等于滑动摩擦力，$\\text{N}$ 与斜面间无摩擦，碰撞时间极短，斜面足够长，下列描述 $\\text{M}$、$\\text{N}$ 速度规律的 $v_{\\text{M}}\\text{-}t$、$v_{\\text{N}}\\text{-}t$ 图像正确的是（　　）\n\n' +
    'A. $v_{\\text{M}}\\text{-}t$ 图：在 $t_0, 3t_0, 5t_0$ 时刻阶梯跳变，依次为 $0 \\to v \\to 2v$\n' +
    'B. $v_{\\text{M}}\\text{-}t$ 图：在 $t_0, 4t_0, 5t_0$ 时刻阶梯跳变，依次为 $0 \\to v \\to 3v$\n' +
    'C. $v_{\\text{N}}\\text{-}t$ 图：在 $t_0, 4t_0, 5t_0$ 时刻骤降，末段从 $v$ 增至 $2v$\n' +
    'D. $v_{\\text{N}}\\text{-}t$ 图：在 $t_0, 3t_0, 5t_0$ 时刻骤降，依次呈现 $0\\to v$、$0\\to 2v$、$v\\to 3v$',
  officialAnswer: 'AD',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 山东卷教师版 .pdf（P9–P10）+ 公开原卷交叉核对 + 独立碰撞时间递推验算确认。',
  targetAnimation: {
    animId: 'anim-collision',
    presetParams: { m1: 2, v1: 5, m2: 2, v2: 0, isElastic: 1, advancedMode: 0 },
    presetDescription: '载入碰撞仿真并置于等质量弹性碰撞状态，直观验证“速度互换”规律',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '等质量完全弹性碰撞速度互换',
          textbookModule: '选择性必修一 · 弹性碰撞与非弹性碰撞',
          coreIdea: '质量相等的两物块发生弹性正碰时瞬间交换速度：$v_{\\text{M}}\' = v_{\\text{N}}$，$v_{\\text{N}}\' = v_{\\text{M}}$。',
          knowledgeId: 'mechanics-8-5',
          animId: 'anim-collision',
          animParams: { m1: 2, v1: 5, m2: 2, v2: 0, isElastic: 1, advancedMode: 0 },
          animLabel: '打开弹性碰撞动画',
        },
        {
          name: '追及相遇与 v-t 图像规律',
          textbookModule: '必修一 · 运动学图像扩展',
          coreIdea: '$\\mu_{\\text{M}} = \\tan\\theta$ 使 $\\text{M}$ 运动后合外力为零（匀速），$\\text{N}$ 无摩擦匀加速 $a = g\\sin\\theta = \\frac{v}{t_0}$；以 $\\text{M}$ 为参考系，每次碰后相对初速均为 $-v$，相对加速度恒为 $a$，故追及间隔恒为 $\\Delta t = \\frac{2v}{a} = 2t_0$！',
          knowledgeId: 'mechanics-2-4',
        },
      ],
      stitchingPoints: [
        '将斜面平衡（$\\mu = \\tan\\theta \\implies$ 匀速）与等质量弹性碰（交换速度）结合，形成极其规整的等间隔 $2t_0$ 阶梯/锯齿图像！',
      ],
      disguises: [
        '第二次碰前 $\\text{N}$ 速度变成 $2v$，容易让人直觉以为第三次碰撞间隔会变短；其实因为 $\\text{M}$ 也跟着交换成了 $v$，相对速度还是 $v$，时间间隔严格不变！',
      ],
    },
    conditionTable: [
      {
        signal: '$\\text{M}$ 动摩擦因数 $\\mu = \\tan\\theta$，$\\text{N}$ 无摩擦',
        triggeredModel: '碰撞后 $\\text{M}$ 匀速、$\\text{N}$ 匀加速 $a = \\frac{v}{t_0}$',
        hiddenTrap: '误以为 $\\text{M}$ 碰后会减速停止',
        firstAction: '确认 $mg\\sin\\theta = \\mu mg\\cos\\theta$，碰后 $\\text{M}$ 合外力为零',
      },
      {
        signal: '质量相等、弹性碰撞',
        triggeredModel: '速度互换 + 相对运动追及',
        hiddenTrap: '第三次碰撞时刻错算为 $4t_0$（B、C 干扰项）',
        firstAction: '由 $v\\Delta t_1 = \\frac{1}{2}a\\Delta t_1^2$ 得 $\\Delta t_1 = 2t_0$，即在 $3t_0, 5t_0$ 碰撞',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第一次碰撞与追及时间 Δt₁ = 2t₀',
        scorePoint: '首次追及',
        derivation:
          '$\\text{N}$ 无摩擦沿斜面匀加速下滑，$t_0$ 时刻速度为 $v$，故加速度 $a = \\frac{v}{t_0}$。\n' +
          '质量相等的两滑块发生弹性碰撞时交换速度，故 $t_0$ 碰后瞬间 $v_{\\text{M}1} = v$，$v_{\\text{N}1} = 0$。\n' +
          '因 $\\text{M}$ 与斜面间动摩擦因数 $\\mu = \\tan\\theta$，有 $mg\\sin\\theta = \\mu mg\\cos\\theta$，故 $\\text{M}$ 碰后做匀速直线运动（速度保持 $v$），$\\text{N}$ 以加速度 $a$ 匀加速追赶。\n' +
          '设经 $\\Delta t_1$ 发生第二次碰撞，由位移相等得：\n' +
          '$$v\\Delta t_1 = \\frac{1}{2}a\\Delta t_1^2 \\implies \\Delta t_1 = \\frac{2v}{a} = 2t_0$$\n' +
          '因此第二次碰撞发生在 $t_2 = t_0 + 2t_0 = 3t_0$ 时刻，碰前 $\\text{N}$ 速度为 $a\\Delta t_1 = 2v$。',
      },
      {
        id: 'step-2',
        title: '胜负手：发现每次碰后速度差恒为 v，故碰撞间隔恒为 2t₀',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '为什么第三次碰撞发生在 $5t_0$ 而不是 $4t_0$？因为第二次交换速度后 $\\text{M}$ 变成 $2v$、$\\text{N}$ 变成 $v$，速度差依然是 $v$！每次追赶的过程完全平移重复！',
        derivation:
          '第二次碰后瞬间速度互换：$v_{\\text{M}2} = 2v$，$v_{\\text{N}2} = v$。\n' +
          '设再经 $\\Delta t_2$ 发生第三次碰撞，由位移相等：\n' +
          '$$2v\\Delta t_2 = v\\Delta t_2 + \\frac{1}{2}a\\Delta t_2^2 \\implies v\\Delta t_2 = \\frac{1}{2}a\\Delta t_2^2 \\implies \\Delta t_2 = 2t_0$$\n' +
          '故第三次碰撞发生在 $t_3 = 3t_0 + 2t_0 = 5t_0$ 时刻，碰前 $\\text{N}$ 速度为 $v + a\\Delta t_2 = 3v$。\n' +
          '因此 $v_{\\text{M}}$ 在 $t_0, 3t_0, 5t_0$ 阶梯跳变（$0\\to v\\to 2v$），$v_{\\text{N}}$ 在 $t_0, 3t_0, 5t_0$ 呈锯齿增长（$0\\to v$、$0\\to 2v$、$v\\to 3v$）。故选 AD。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '受力判断',
        prompt: '$\\text{M}$ 的动摩擦因数 $\\mu = \\tan\\theta$，被撞后它运动起来会做加速、减速还是匀速直线运动？',
      },
      {
        level: 2,
        stage: '第二次碰撞',
        prompt: '$t_0$ 时刻交换速度后 $v_{\\text{M}}=v$、$v_{\\text{N}}=0$。用 $v\\Delta t = \\frac{1}{2}a\\Delta t^2$ 算出第二次碰撞时刻和 $\\text{N}$ 的碰前速度。',
      },
      {
        level: 3,
        stage: '第三次碰撞',
        prompt: '第二次碰后 $v_{\\text{M}}=2v$、$v_{\\text{N}}=v$，两者相对速度仍是 $v$，再过多久发生第三次碰撞？',
      },
    ],
    microVariant: {
      title: '微变式：第 n 次碰撞发生的时刻',
      statement: '根据上述等间隔规律，预测第 $n$ 次碰撞（$n = 1, 2, 3, \\dots$）发生的时刻 $t_n$。',
      oralRequirement: '口述 $t_n$ 与 $t_0$ 的通项公式。',
      referenceApproach:
        '首项 $t_1 = t_0$，公差 $2t_0$，故 $t_n = (2n - 1)t_0$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道斜面多次碰撞题把“匀速追及 + 速度互换”玩出了等差数列的美感！先算第二次碰撞发生在什么时候。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '算第二次碰撞时刻',
        prompt: '$t_0$ 时刻交换速度后 $\\text{M}$ 以 $v$ 匀速、$\\text{N}$ 由静止以 $a=v/t_0$ 追赶。第二次碰撞在什么时刻？',
        expectedKeywords: ['3t0', '3t_0', '3'],
        successFeedback: '漂亮！$\\Delta t_1 = 2t_0$，第二次碰撞在 $3t_0$ 时刻，碰前 $\\text{N}$ 速度为 $2v$。',
        diagnostics: {
          missed_condition: '$\\mu = \\tan\\theta$ 使 $\\text{M}$ 碰后做匀速运动。',
          wrong_model: '位移相等方程为 $v\\Delta t_1 = \\frac{1}{2}a\\Delta t_1^2$。',
          tool_conversion_stuck: '代入 $a = v/t_0$ 解得 $\\Delta t_1 = 2t_0$，加上 $t_0$ 得 $3t_0$。',
          calculation_slip: '第二次碰撞时刻为 $3t_0$。',
        },
      },
      {
        id: 'cp-2',
        title: '算第三次碰撞并选答案',
        prompt: '第二次交换后 $\\text{M}$ 为 $2v$、$\\text{N}$ 为 $v$，第三次碰撞在什么时刻？最终选哪两项？',
        expectedKeywords: ['5t0', '5t_0', 'AD'],
        successFeedback: '通关！第三次碰撞在 $5t_0$，碰前 $\\text{N}$ 达 $3v$，答案是 AD！',
        diagnostics: {
          missed_condition: '相对速度仍为 $2v - v = v$，所以追及间隔不变。',
          wrong_model: '再过 $\\Delta t_2 = 2t_0$ 发生第三次碰撞。',
          tool_conversion_stuck: '$3t_0 + 2t_0 = 5t_0$。',
          calculation_slip: '多选题完整答案为 AD。',
        },
      },
    ],
    closingSummary: [
      '第一，斜面 $\\mu = \\tan\\theta$ 是经典平衡暗号：静止时保持静止，动起来后保持匀速。',
      '第二，等质量弹性碰撞直接互换速度，遇到追及问题第一时间切换参考系看相对速度。',
      '第三，本题碰撞时刻成等差数列 $t_0, 3t_0, 5t_0, \\dots, (2n-1)t_0$，碰后 $\\text{M}$ 速度成 $v, 2v, 3v$ 阶梯。',
    ],
    variantQuestion:
      '按这个规律，口述第 $10$ 次碰撞发生在什么时刻？',
  },
}
