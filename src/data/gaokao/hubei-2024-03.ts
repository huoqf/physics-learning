import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2024_03: GaokaoProblem = {
  id: 'prob-2024-hubei-03',
  subject: 'physics',
  year: 2024,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 3,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '荷叶青蛙平抛初速度最小值判定',
  topic: 'kinematics-dynamics',
  topicLabel: '平抛运动',
  knowledgeIds: ['mechanics-5-2'],
  masterModelId: 'model-projectile-motion',
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2024年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P2–P3',
  diagramId: 'prob-2024-hubei-03',
  stem:
    '如图所示，有五片荷叶伸出荷塘水面，一只青蛙要从高处荷叶跳到低处荷叶上。设低处荷叶 $a$、$b$、$c$、$d$ 和青蛙在同一竖直平面内，$a$、$b$ 高度相同，$c$、$d$ 高度相同，$a$、$b$ 分别在 $c$、$d$ 正上方。将青蛙的跳跃视为平抛运动，若以最小的初速度完成跳跃，则它应跳到（ ）\n\nA. 荷叶 $a$\nB. 荷叶 $b$\nC. 荷叶 $c$\nD. 荷叶 $d$',
  officialAnswer: 'C. 荷叶 c',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '2024 年湖北高考物理第 3 题，经文档页面渲染逐页核阅本地 2024 湖北卷解析卷 .docx（P2–P3）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-projectile',
    presetParams: { v0x: 8, g: 9.8, modelMode: 0 },
    presetDescription: '载入平抛运动演示：对比下落高度与水平射程对初速度的影响',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '平抛运动位移分解',
          textbookModule: '必修二 · 抛体运动',
          coreIdea: '水平方向匀速直线 $x = v_0 t$，竖直方向自由落体 $h = \\frac{1}{2}gt^2$，消去时间 $t$ 得 $v_0 = x\\sqrt{\\frac{g}{2h}}$。',
          knowledgeId: 'mechanics-5-2',
          animId: 'anim-projectile',
          animParams: { v0x: 8, g: 9.8, modelMode: 0 },
          animLabel: '打开平抛运动动画',
        },
      ],
      stitchingPoints: [
        '将四片荷叶的二维位置比较，转化为由 $x$ 与 $h$ 共同决定的单调性表达式 $v_0 = x\\sqrt{\\frac{g}{2h}}$。',
      ],
      disguises: [
        '借助荷叶高低错落的自然情境，诱导凭直觉误选距离最近的高处荷叶 $a$。',
      ],
    },
    conditionTable: [
      {
        signal: '$a$、$b$ 高度相同，$c$、$d$ 高度相同',
        triggeredModel: '平抛竖直下落高度决定飞行时间 $t = \\sqrt{\\frac{2h}{g}}$',
        hiddenTrap: '只看直线距离最近会错选 $a$，忽视了 $c$ 下落更多、滞空时间更长',
        firstAction: '分别比较 $x$（水平距离）和 $h$（竖直高度差）',
      },
      {
        signal: '$a$、$b$ 分别在 $c$、$d$ 正上方',
        triggeredModel: '水平位移同列相等：$x_a = x_c < x_b = x_d$',
        hiddenTrap: '必须把 $v_0$ 写成形如 $v_0 = \\frac{x}{t}$ 的显式关系后再比大小',
        firstAction: '写出 $v_0 = x\\sqrt{\\frac{g}{2h}}$，选 $x$ 最小且 $h$ 最大的点',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '建立平抛运动水平与竖直方程',
        scorePoint: '2 分',
        derivation:
          '设青蛙的水平位移为 $x$、竖直下落高度为 $h$，由平抛运动规律有：\n$$x = v_0 t,\\quad h = \\frac{1}{2}gt^2$$',
      },
      {
        id: 'step-2',
        title: '胜负手：消去时间 $t$ 锁定 $x$ 最小且 $h$ 最大',
        scorePoint: '2 分',
        isDecisiveMove: true,
        motivation:
          '飞得低（$h$ 大）意味着下落时间更长，飞得近（$x$ 小）意味着所需水平位移更短。只有把 $t$ 消掉写出 $v_0 = x\\sqrt{\\frac{g}{2h}}$，才能同时权衡“近”和“低”两个维度。',
        derivation:
          '由竖直方向解得 $t = \\sqrt{\\frac{2h}{g}}$，代入水平位移公式得：\n$$v_0 = \\frac{x}{t} = x\\sqrt{\\frac{g}{2h}}$$\n由于 $x_a = x_c < x_b = x_d$ 且 $h_c = h_d > h_a = h_b$，要使 $v_0$ 最小，应使 $x$ 最小、$h$ 最大，因此应跳到荷叶 $c$。故选 C。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '直线距离最短就一定所需初速度最小吗？青蛙是“斜向下飞”还是“水平跳出做平抛”？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '平抛运动里，决定青蛙在空中停留时间长短的物理量是水平位移 $x$ 还是下落高度 $h$？',
      },
      {
        level: 3,
        stage: '收尾自检',
        prompt: '把 $v_0$ 写成只含 $x$、$h$、$g$ 的公式，看看 $a$ 和 $c$ 在同一竖直线上时谁需要的 $v_0$ 更小？',
      },
    ],
    microVariant: {
      title: '微变式：以最大初速度完成跳跃',
      statement: '在这四片荷叶中，若青蛙以最大的初速度平抛跳落，应跳到哪一片荷叶？',
      oralRequirement: '口述：需要把 $x$ 和 $h$ 往哪个方向选？',
      referenceApproach:
        '由 $v_0 = x\\sqrt{\\frac{g}{2h}}$，要使 $v_0$ 最大，应选水平位移 $x$ 最大、竖直下落高度 $h$ 最小的荷叶，即荷叶 $b$。',
    },
  },
  coachScript: {
    openingMessage:
      '青蛙跳荷叶这题很爱骗直觉！不少人第一眼会觉得 $a$ 离青蛙最近、肯定最省力。我们先用平抛公式检验一下：青蛙跳到目标荷叶的初速度 $v_0$ 怎么用水平位移 $x$ 和下落高度 $h$ 表示？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '写出初速度与 $x, h$ 的关系',
        prompt: '由 $x = v_0 t$ 和 $h = \\frac{1}{2}gt^2$ 消去 $t$，请写出 $v_0$ 与 $x$、$h$ 的关系。',
        expectedKeywords: ['sqrt', '2h', 'x', '正比', '反比'],
        successFeedback: '漂亮！$v_0 = x\\sqrt{\\frac{g}{2h}}$，初速度与 $x$ 成正比、与 $\\sqrt{h}$ 成反比。',
        diagnostics: {
          missed_condition: '注意竖直方向是从静止开始的自由落体，高度是下落高度 $h$。',
          wrong_model: '本题是平抛不是斜抛，水平方向速度不变，竖直方向决定时间。',
          tool_conversion_stuck: '先从 $h = \\frac{1}{2}gt^2$ 算出 $t$，再代进 $v_0 = \\frac{x}{t}$。',
          calculation_slip: '核对一下分母里 $2h$ 和分子 $g$ 的位置不要写反。',
        },
      },
      {
        id: 'cp-2',
        title: '选出初速度最小的荷叶',
        prompt: '已知 $a$ 在 $c$ 正上方、$b$ 在 $d$ 正上方，哪片荷叶的 $x$ 最小且 $h$ 最大？',
        expectedKeywords: ['c', 'C', '荷叶c'],
        successFeedback: '答对了！荷叶 $c$ 水平最近且下落最多、时间最长，所以所需初速度最小，选 C。',
        diagnostics: {
          missed_condition: '再看一下图：$a$ 和 $c$ 在同一竖直线上，水平距离 $x$ 相同，但 $c$ 更低。',
          wrong_model: '平抛飞行时间由下落高度决定，越低的荷叶留给青蛙飞行的“时间预算”越多。',
          tool_conversion_stuck: '先比 $a, c$（同 $x$ 比 $h$），再比 $c, d$（同 $h$ 比 $x$）。',
          calculation_slip: '把各荷叶对应的 $x$ 越小、$h$ 越大同时满足的那一片挑出来。',
        },
      },
    ],
    closingSummary: [
      '平抛运动初速度公式 $v_0 = x\\sqrt{\\frac{g}{2h}}$ 是比较不同落点的利器。',
      '不要凭直线距离选落点：下落高度越大，滞空时间越长，所需水平初速度反而越小。',
      '同列比高度（越低越好），同行比水平距离（越近越好），立刻锁定最小值点 $c$。',
    ],
    variantQuestion: '如果题目改成要求“以最大初速度跳到这四片荷叶之一”，你应该选哪片？',
  },
}
