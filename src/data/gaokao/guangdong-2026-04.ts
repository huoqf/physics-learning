import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2026_04: GaokaoProblem = {
  id: 'prob-2026-guangdong-04',
  subject: 'physics',
  year: 2026,
  province: '广东',
  paper: '广东卷',
  questionNumber: 4,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '静止启停先匀加速后匀减速的峰值速度与加速度下界',
  topic: 'kinematics-dynamics',
  topicLabel: '运动与力学',
  knowledgeIds: ['mechanics-2-1', 'mechanics-2-4'],
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/广东/2026年高考物理试卷（广东）（教师版）.pdf',
  sourcePages: 'P2',
  stem:
    '足球比赛中，某队员为接应传球，由静止开始沿直线跑动，先匀加速冲刺，后匀减速至接球点停止。全程用时 $5\\text{ s}$，位移大小为 $20\\text{ m}$，则该队员在某时刻的速度和加速度的大小可能是（　　）\n\n' +
    'A. $6\\text{ m/s}$，$2\\text{ m/s}^2$\n' +
    'B. $6\\text{ m/s}$，$1\\text{ m/s}^2$\n' +
    'C. $9\\text{ m/s}$，$2\\text{ m/s}^2$\n' +
    'D. $9\\text{ m/s}$，$1\\text{ m/s}^2$',
  officialAnswer: 'A. $6\\text{ m/s}$，$2\\text{ m/s}^2$',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 广东卷教师版 .pdf（P2）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-kinematics-advanced',
    presetParams: { v0: 4.0, a: 2.0, t: 0, chartMode: 0, showAux: 1, showVectors: 1 },
    presetDescription: '载入运动学图像综合仿真，辅助理解 v-t 三角形面积与斜率约束关系',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '0-v_m-0 匀加速再匀减速平均速度公式',
          textbookModule: '必修一 · 匀变速直线运动的位移与时间的关系',
          coreIdea: '无论加速与减速时间怎么分配，只要初末速度均为 $0$，全程平均速度恒为 $\\frac{v_m}{2}$，故 $x = \\frac{v_m}{2}t$。',
          knowledgeId: 'mechanics-2-1',
        },
        {
          name: 'v-t 三角形斜率下界约束',
          textbookModule: '必修一 · 运动学图像',
          coreIdea: '因 $t_1 + t_2 = t$ 且两段均非零，必有 $t_1 < t$、$t_2 < t$，因此两段加速度大小均严格大于 $\\frac{v_m}{t}$。',
          knowledgeId: 'mechanics-2-4',
          animId: 'anim-kinematics-advanced',
          animParams: { v0: 4.0, a: 2.0, t: 0, chartMode: 0, showAux: 1, showVectors: 1 },
          animLabel: '打开运动学图像动画',
        },
      ],
      stitchingPoints: [
        '没有给出加速和减速各自的时间比例，而是反向利用总位移和总时间锁定“三角形高 $v_m$”和“两条斜边斜率下界”。',
      ],
      disguises: [
        '看似缺条件（不知道哪一段更长），其实 $v_m = \\frac{2x}{t} = 8\\text{ m/s}$ 是定值，且 $a_1, a_2 > \\frac{v_m}{t} = 1.6\\text{ m/s}^2$ 足以唯一筛出 A。',
      ],
    },
    conditionTable: [
      {
        signal: '静止出发，先匀加速后匀减速至停止，用时 $5\\text{ s}$，位移 $20\\text{ m}$',
        triggeredModel: '$v\\text{-}t$ 三角形面积 $x = \\frac{1}{2}v_m t$',
        hiddenTrap: '以为少给时间分配条件无法求解',
        firstAction: '立刻算出峰值速度 $v_m = \\frac{2\\times 20}{5} = 8\\text{ m/s}$，排除 C、D',
      },
      {
        signal: '加速段与减速段时长均小于总时间 $5\\text{ s}$',
        triggeredModel: '加速度下界 $a > \\frac{v_m}{t}$',
        hiddenTrap: '忘记在两段都存在的前提下 $t_1, t_2$ 不能等于 $5\\text{ s}$',
        firstAction: '算出下界 $\\frac{8}{5} = 1.6\\text{ m/s}^2$，排除 B',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '由 v-t 三角形面积锁定最大速度 v_m = 8 m/s',
        scorePoint: '速度上界',
        derivation:
          '该运动过程的 $v\\text{-}t$ 图像是一个以总时间 $t = 5\\text{ s}$ 为底、最大速度 $v_m$ 为高的三角形。\n' +
          '面积即位移：\n' +
          '$$x = \\frac{1}{2}v_m t \\implies v_m = \\frac{2x}{t} = \\frac{2 \\times 20}{5}\\,\\text{m/s} = 8\\,\\text{m/s}$$\n' +
          '因此任意时刻的速度大小都不可能超过 $8\\text{ m/s}$，故 C、D（$9\\text{ m/s}$）错误。',
      },
      {
        id: 'step-2',
        title: '胜负手：由两段时长均小于总时间推导加速度下界',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '为什么题目没给加减速时间比也能判断加速度？因为在 $v\\text{-}t$ 三角形里，不管顶点怎么左右移动，两段底边 $t_1$、$t_2$ 都小于 $5\\text{ s}$，所以两段加速度的大小都必然大于 $\\frac{8}{5} = 1.6\\text{ m/s}^2$！',
        derivation:
          '设匀加速阶段用时 $t_1$、加速度大小 $a_1$，匀减速阶段用时 $t_2$、加速度大小 $a_2$。\n' +
          '因 $t_1 + t_2 = 5\\text{ s}$ 且两段均不为零，必有 $0 < t_1 < 5\\text{ s}$，$0 < t_2 < 5\\text{ s}$。\n' +
          '故：\n' +
          '$$a_1 = \\frac{v_m}{t_1} > \\frac{8}{5}\\,\\text{m/s}^2 = 1.6\\,\\text{m/s}^2, \\quad a_2 = \\frac{v_m}{t_2} > 1.6\\,\\text{m/s}^2$$\n' +
          '所以任意时刻的加速度大小不可能为 $1\\text{ m/s}^2$（排除 B）。而 A 选项（$6\\text{ m/s}$，$2\\text{ m/s}^2$）满足 $v \\le 8\\text{ m/s}$ 且 $a > 1.6\\text{ m/s}^2$（例如 $a_1 = 2\\text{ m/s}^2$ 用时 $4\\text{ s}$，$a_2 = 8\\text{ m/s}^2$ 用时 $1\\text{ s}$）。故选 A。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '画 v-t 图',
        prompt: '静止出发、先匀加速再匀减速到停止，它的 $v\\text{-}t$ 图像是什么几何图形？面积等于多少？',
      },
      {
        level: 2,
        stage: '求峰值速度',
        prompt: '用三角形面积 $x = \\frac{1}{2}v_m t$ 算出最大速度 $v_m$，可以立刻排除哪两个选项？',
      },
      {
        level: 3,
        stage: '求加速度下界',
        prompt: '顶点必须在 $(0, 5)$ 之间，两段各自时间都小于 $5\\text{ s}$。那么加速和减速的加速度大小至少要大于多少？',
      },
    ],
    microVariant: {
      title: '微变式：若匀加速和匀减速加速度大小相等',
      statement: '若该队员先以大小 $a$ 匀加速，再以同样大小 $a$ 匀减速停止，全程仍用时 $5\\text{ s}$、位移 $20\\text{ m}$，求 $a$。',
      oralRequirement: '口述对称分配时间后的 $a$ 数值。',
      referenceApproach:
        '两段对称，各用时 $t_1 = t_2 = 2.5\\text{ s}$，峰值速度仍为 $v_m = 8\\text{ m/s}$，故 $a = \\frac{8}{2.5} = 3.2\\text{ m/s}^2$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道运动学小题用一张 $v\\text{-}t$ 三角形图就能秒破，先算出三角形的高——峰值速度 $v_m$！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '求最大速度 v_m',
        prompt: '总时间 $t = 5\\text{ s}$，总位移 $x = 20\\text{ m}$。由 $x = \\frac{1}{2}v_m t$ 求最大速度 $v_m$，可排除哪两项？',
        expectedKeywords: ['8', 'C', 'D'],
        successFeedback: '精准！$v_m = 8\\text{ m/s}$，所以 $9\\text{ m/s}$ 不可能，排除 C、D。',
        diagnostics: {
          missed_condition: '初速度和末速度都为 $0$，正好构成三角形。',
          wrong_model: '三角形面积公式是 $x = \\frac{1}{2} \\times \\text{底} \\times \\text{高}$。',
          tool_conversion_stuck: '$v_m = \\frac{2x}{t} = \\frac{40}{5}$。',
          calculation_slip: '$v_m = 8\\text{ m/s}$，排除 C、D。',
        },
      },
      {
        id: 'cp-2',
        title: '求加速度下界并选答案',
        prompt: '加速与减速各自用时都小于 $5\\text{ s}$，加速度大小必须大于多少 $\\text{m/s}^2$？最终选哪个选项？',
        expectedKeywords: ['1.6', 'A'],
        successFeedback: '通关！$a > \\frac{8}{5} = 1.6\\text{ m/s}^2$，B 项 $1\\text{ m/s}^2$ 不可能，故选 A。',
        diagnostics: {
          missed_condition: '先加速后减速，每段耗时都严格小于总时间 $5\\text{ s}$。',
          wrong_model: '用 $a = \\frac{v_m}{t_i}$ 判断斜率下界。',
          tool_conversion_stuck: '下界为 $\\frac{v_m}{t} = \\frac{8}{5} = 1.6\\text{ m/s}^2$。',
          calculation_slip: '唯一满足 $v \\le 8$ 且 $a > 1.6$ 的是 A。',
        },
      },
    ],
    closingSummary: [
      '第一，初末速度为 $0$ 的先匀加速后匀减速运动，最大速度恒为 $v_m = \\frac{2x}{t}$，与时间分配无关。',
      '第二，只要两段都存在，每段时长都小于总时间 $t$，故两段加速度大小都严格大于 $\\frac{v_m}{t}$。',
      '第三，以后遇到缺时间比例的运动学选择题，先画 $v\\text{-}t$ 图找不变量和极值边界。',
    ],
    variantQuestion:
      '如果该队员匀加速和匀减速的加速度大小刚好相等，口述这个加速度是多少？',
  },
}
