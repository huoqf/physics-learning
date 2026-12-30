import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2025_07: GaokaoProblem = {
  id: 'prob-2025-guangdong-07',
  subject: 'physics',
  year: 2025,
  province: '广东',
  paper: '广东卷',
  questionNumber: 7,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '等大反向恒力作用下两球正碰反向的 v-t 图像判别',
  topic: 'energy-momentum',
  topicLabel: '功、能与动量',
  knowledgeIds: ['mechanics-8-4', 'mechanics-8-5', 'mechanics-2-4'],
  masterModelId: 'model-momentum-collision',
  difficulty: 4,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/广东/2025年高考物理试卷（广东）（教师版）.pdf',
  sourcePages: 'P4–P5',
  diagramId: 'prob-2025-guangdong-07',
  stem:
    '如图所示，光滑水平面上，小球 $M$、$N$ 分别在水平恒力 $F_1$ 和 $F_2$ 作用下，由静止开始沿同一直线相向运动，在 $t_1$ 时刻发生正碰后各自反向运动。已知 $F_1$ 和 $F_2$ 始终大小相等，方向相反。从开始运动到碰撞后第 $1$ 次速度减为 $0$ 的过程中，两小球速度 $v$ 随时间 $t$ 变化的图像，可能正确的是（　　）\n\n' +
    'A. $t_1$ 前 $M$ 速度升至 $+4$ 格、$N$ 降至 $-6$ 格；碰后 $M$ 反向为 $-2$ 格、$N$ 反向为 $+3$ 格，均在 $t_1$ 后同时减为 $0$（经过原时间的一半）\n' +
    'B. $t_1$ 前 $M$ 至 $+4$、$N$ 至 $-6$；碰后 $M$ 变为 $+4$ 不反向、$N$ 变为 $+6$（违背各自反向与动量）\n' +
    'C. $t_1$ 前 $M$ 至 $+4$、$N$ 至 $-6$；碰后 $M$ 为 $-2$、$N$ 为 $+3$，但减速时间仍等于 $t_1$\n' +
    'D. $t_1$ 前 $M$ 至 $+4$、$N$ 至 $-6$；碰后 $M$ 为 $-6$、$N$ 为 $+4$（动量与能量均违背）',
  officialAnswer: 'A',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 广东卷教师版 .pdf（P4–P5）+ 原扫描参考答案卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-collision',
    presetParams: { m1: 3, v1: 4, m2: 2, v2: -6, isElastic: 0 },
    presetDescription: '载入碰撞仿真（质量比 3:2、初速 +4 与 -6），观察总动量为零时的对称反向规律',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '系统总动量恒为零（外力等大反向）',
          textbookModule: '选择性必修一 · 动量守恒定律',
          coreIdea: '$F_1$ 与 $F_2$ 等大反向，故任意时刻两球合外力为零，总动量恒等于 $0$：$m_M v_M + m_N v_N = 0$。',
          knowledgeId: 'mechanics-8-4',
          animId: 'anim-collision',
          animParams: { m1: 3, v1: 4, m2: 2, v2: -6, isElastic: 0 },
          animLabel: '打开碰撞动画',
        },
        {
          name: '斜率定质量比与动能不增判据',
          textbookModule: '选择性必修一 · 碰撞与必修一 v-t 图像',
          coreIdea: '由 $v\\text{-}t$ 斜率知 $a_M : a_N = 4 : 6 = 2 : 3 \\implies m_M : m_N = 3 : 2$；碰后速率同比例缩放 $e \\le 1$，且减速至零时间必相同（等于 $e t_1$）。',
          knowledgeId: 'mechanics-8-5',
        },
      ],
      stitchingPoints: [
        '这是一道惊艳的“对称性秒判”图像压轴单选：因为系统总动量恒为 $0$，碰后两球动量仍等大反向，而外力又等大反向，所以两球**同时**减到 $0$ 且碰后时间 $t_2 = e t_1 \\le t_1$！',
      ],
      disguises: [
        '原卷四幅图网格完全一致，专门把“碰后减速斜率必须与碰前相同”藏在细小的时间格子里（C 图画成了 $t_2 = t_1$，导致斜率变平，违背恒力 $F$ 不变）。',
      ],
    },
    conditionTable: [
      {
        signal: '$F_1$、$F_2$ 始终等大反向，由静止相向运动',
        triggeredModel: '系统总动量恒为零',
        hiddenTrap: '碰前、碰中、碰后任意时刻都有 $m_M v_M = -m_N v_N$',
        firstAction: '由斜率不变可知碰后两球仍受同样恒力，用动量定理 $Ft_2 = p_{\\text{后}}$ 判出两球必**同时**停下',
      },
      {
        signal: '四图 $t_1$ 前均为 $v_M = 4, v_N = -6$',
        triggeredModel: '恢复系数 $0 < e \\le 1$ 与斜率守恒',
        hiddenTrap: '碰后动能不增要求 $|v_M\'| \\le 4$、$|v_N\'| \\le 6$，且斜率绝对值必须与碰前相等',
        firstAction: '检验碰后时间 $t_2 = \\frac{|v_M\'|}{a_M} = \\frac{2}{4}t_1 = \\frac{1}{2}t_1$，锁死 A',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '由动量守恒与外力不变建立“同比例减速”约束',
        scorePoint: '2 分',
        derivation:
          '系统所受合外力 $F_1 + F_2 = 0$，故全过程系统总动量守恒且恒为 $0$。\n' +
          '由图像 $0\\sim t_1$ 段可知，$M$、$N$ 的加速度大小之比为 $a_M : a_N = 4 : 6 = 2 : 3$。\n' +
          '因 $F_1 = F_2 = F$，由 $m = F/a$ 得质量之比 $m_M : m_N = 3 : 2$（可设 $m_M = 3m, m_N = 2m$）。\n' +
          '碰后两球仍受同样大小的恒力反向减速，故 $v\\text{-}t$ 图线斜率大小必须与碰前各自相等，且由 $Ft_2 = m|v\'|$ 与总动量 $m_M|v_M\'| = m_N|v_N\'|$ 可知两球必**同时**减为零。',
      },
      {
        id: 'step-2',
        title: '胜负手：逐项核验斜率、反向与动能不增（e ≤ 1）',
        scorePoint: '2 分',
        isDecisiveMove: true,
        motivation:
          '恒力大小始终不变，意味着碰前碰后同一小球的直线斜率绝对值绝不能变！只要量一下碰后速度和格子时间，C 图斜率变小、B/D 图违背弹性或反向条件，一秒排除！',
        derivation:
          '- A 项：碰后 $v_M\' = -2, v_N\' = +3$，满足动量守恒 $3m(-2) + 2m(3) = 0$；总动能小于碰前（非弹性碰撞，允许）；且减速至零所需时间 $t_2 = \\frac{2}{4}t_1 = \\frac{3}{6}t_1 = \\frac{1}{2}t_1$，斜率与碰前完全一致，两球同时停止，**A 正确**。\n' +
          '- B、D 项：不符合上述动量守恒、斜率不变及碰后能量不增条件（弹性碰撞时 $v_M\'=-4, v_N\'=+6$，减速时间应等于 $t_1$），故错误。\n' +
          '- C 项：虽然碰后初速为 $-2$ 和 $+3$，但图中减速至零用了整整 $t_1$，斜率变为碰前的一半，违背恒力 $F_1, F_2$ 不变，错误。\n' +
          '故选 A。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '斜率不变',
        prompt: '碰撞前后两球所受的恒力 $F_1$、$F_2$ 大小改变了吗？那么它们的加速度（$v\\text{-}t$ 图线斜率）能变吗？',
      },
      {
        level: 2,
        stage: '能量红线',
        prompt: '在总动量为零的正碰中，碰后两球的速度大小能比碰前更大吗？',
      },
      {
        level: 3,
        stage: '算减速时间',
        prompt: 'A 和 C 项碰后初速度都是碰前的一半，减速到 $0$ 应该用多少时间？对比图中格子！',
      },
    ],
    microVariant: {
      title: '微变式：若为完全弹性碰撞',
      statement: '如果两球在 $t_1$ 时刻发生的是完全弹性碰撞，画出碰后至首次减为 $0$ 的 $v\\text{-}t$ 图线应满足什么特征？',
      oralRequirement: '口述碰后速度与停止时刻。',
      referenceApproach:
        '总动量为零的完全弹性碰撞中两球均原速率反向弹回：$v_M\' = -4$ 格、$v_N\' = +6$ 格，随后以同样斜率减速，在 $t = 2t_1$ 时刻同时减为零！',
    },
  },
  coachScript: {
    openingMessage:
      '这道碰撞 $v\\text{-}t$ 图像压轴单选其实有一把“万能卡尺”：恒力不变 → 斜率大小不变！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '由动量守恒判断斜率与减速时间',
        prompt: '碰前 $M$ 用 $t_1$ 从 $0$ 加速到 $4$ 格。碰后若 $M$ 速度变为 $-2$ 格（大小减半），且恒力 $F_1$ 不变，它减到 $0$ 需要多少时间？',
        expectedKeywords: ['0.5', '一半', 't_1/2'],
        successFeedback: '精准！斜率不变，速度减半则减速时间也必须减半（$t_1/2$）！',
        diagnostics: {
          missed_condition: '题目说“已知 $F_1$ 和 $F_2$ 始终大小相等，方向相反”，加速度不变。',
          wrong_model: '同一物体的 $v\\text{-}t$ 图线碰前碰后斜率大小必须相等。',
          tool_conversion_stuck: '算 $t_2 = \\frac{|v_M\'|}{a_M} = \\frac{2}{4}t_1 = \\frac{1}{2}t_1$。',
          calculation_slip: '$2 / 4 = 0.5$。',
        },
      },
      {
        id: 'cp-2',
        title: '选出正确图像',
        prompt: '同时检查动量守恒 $m_M v_M\' + m_N v_N\' = 0$、动能不增与减速时间 $t_1/2$，本题选哪个字母？',
        expectedKeywords: ['A'],
        successFeedback: '通关！A 项完美满足动量守恒、斜率不变、同时停止与非弹性动能不增！',
        diagnostics: {
          missed_condition: 'C 项的碰后减速时间画成了 $t_1$，斜率变小了。',
          wrong_model: '系统总动量恒为 $0$，碰后两球必同时停下。',
          tool_conversion_stuck: '验证 $3(-2) + 2(3) = 0$。',
          calculation_slip: '核对选项字母为 A。',
        },
      },
    ],
    closingSummary: [
      '第一，外力始终等大反向的系统总动量恒为零，碰后两球必同时减为零。',
      '第二，恒力不变意味着同一物体碰前碰后的 $v\\text{-}t$ 直线斜率绝对值必须完全相等。',
      '第三，利用“动能不增”可知 $v_{\\text{后}} \\le v_{\\text{前}}$，于是碰后减速时间 $t_2 = e t_1 \\le t_1$。',
    ],
    variantQuestion:
      '如果两球发生的是完全非弹性碰撞（碰后粘在一起），碰后两球的速度会是多少？',
  },
}
