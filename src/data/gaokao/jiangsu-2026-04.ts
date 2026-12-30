import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2026_04: GaokaoProblem = {
  id: 'prob-2026-jiangsu-04',
  subject: 'physics',
  year: 2026,
  province: '江苏',
  paper: '江苏卷',
  questionNumber: 4,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '排球同高水平击出落于端线三点的初速度比较',
  topic: 'kinematics-dynamics',
  topicLabel: '运动与力学',
  knowledgeIds: ['mechanics-5-2'],
  masterModelId: 'model-projectile-motion',
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/江苏/2026年高考物理试卷（江苏）（教师版）.pdf',
  sourcePages: 'P2',
  diagramId: 'prob-2026-jiangsu-04',
  stem:
    '如图所示，运动员从 $P$ 点击打排球，排球以 $v_A$、$v_B$、$v_C$ 的速度水平飞出，分别落在对方端线上的 $A$、$B$、$C$ 三点，若不计空气阻力，则（　　）\n\n' +
    'A. $v_A = v_B = v_C$\n' +
    'B. $v_A > v_B > v_C$\n' +
    'C. $v_A < v_B < v_C$\n' +
    'D. $v_B > v_A$ 且 $v_B > v_C$',
  officialAnswer: 'B. $v_A > v_B > v_C$',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 江苏卷教师版 .pdf（P2）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-projectile',
    presetParams: { v0x: 10, g: 9.8, t: 0, modelMode: 0, airResistance: 0, showProjections: 1 },
    presetDescription: '载入平抛运动仿真，观察下落高度相同时水平射程与初速度的正比关系',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '平抛运动等时性与射程公式',
          textbookModule: '必修二 · 抛体运动的规律',
          coreIdea: '下落高度 $h$ 相同时飞行时间 $t = \\sqrt{\\frac{2h}{g}}$ 完全相等；水平方向 $x = v_0 t$，故初速度越大水平射程越远。',
          knowledgeId: 'mechanics-5-2',
          animId: 'anim-projectile',
          animParams: { v0x: 10, g: 9.8, t: 0, modelMode: 0, airResistance: 0, showProjections: 1 },
          animLabel: '打开平抛运动动画',
        },
      ],
      stitchingPoints: [
        '在立体球场中利用直角关系判断 $P$ 的地面投影点到端线三点 $A, B, C$ 的水平距离：$x_A > x_B > x_C$。',
      ],
      disguises: [
        '立体透视图中 $A$ 点看起来和 $B$、$C$ 在同一直线上，其实是沿着端线越往远处斜距离 $x_A$ 越大。',
      ],
    },
    conditionTable: [
      {
        signal: '均从同一高度 $P$ 点水平飞出，落在同一水平地面',
        triggeredModel: '平抛飞行时间相同 $t = \\sqrt{\\frac{2h}{g}}$',
        hiddenTrap: '误以为落点越远飞行时间越长',
        firstAction: '锁定 $t_A = t_B = t_C$',
      },
      {
        signal: '$A$ 在对方边角远处，$C$ 最靠近正面投影点',
        triggeredModel: '$v_0 = \\frac{x}{t}$',
        hiddenTrap: '透视图误看斜边长短',
        firstAction: '比水平距离 $x_A > x_B > x_C \\implies v_A > v_B > v_C$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：高度定时间，水平距离定初速度',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '平抛运动的两条腿各自独立：竖直下落高度一样，三次落地时间就分秒不差！谁在地面飞得最远，谁的初速度就最大。',
        derivation:
          '三次排球均从同一位置 $P$ 水平抛出且落在同一水平地面端线上，竖直高度 $h$ 相同，由 $h = \\frac{1}{2}gt^2$ 得三次飞行时间相等：$t = \\sqrt{\\frac{2h}{g}}$。\n' +
          '水平方向做匀速直线运动 $x = v_0 t$。由立体几何关系（勾股定理），$P$ 点在地面投影点到对方端线三点的水平距离满足 $x_A > x_B > x_C$，故初速度满足：\n' +
          '$$v_A > v_B > v_C$$\n' +
          '故选 B。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '比较时间',
        prompt: '三次击球高度相同、落点在同一水平地面上，飞行时间谁长谁短？',
      },
      {
        level: 2,
        stage: '比较水平位移',
        prompt: '从 $P$ 点的正下方到端线上的 $A, B, C$ 三点，哪一条水平连线最长？',
      },
      {
        level: 3,
        stage: '得出速度序',
        prompt: '时间相等时，由 $v_0 = x/t$ 排列 $v_A, v_B, v_C$ 的大小。',
      },
    ],
    microVariant: {
      title: '微变式：比较三球落地瞬间的竖直分速度',
      statement: '三次排球落地瞬间，它们的竖直分速度 $v_{yA}$、$v_{yB}$、$v_{yC}$ 有什么关系？',
      oralRequirement: '口述竖直分速度与下落高度的关系。',
      referenceApproach:
        '下落高度相同，由 $v_y = \\sqrt{2gh}$ 得三球落地瞬间竖直分速度完全相等：$v_{yA} = v_{yB} = v_{yC}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道排球平抛题抓稳两句话就行：同高落地同时间，谁飞越远谁越快！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '比较初速度大小',
        prompt: '三次飞行的高度相同，所以时间相等。由图判断 $x_A, x_B, x_C$ 的大小顺序，并选出正确选项。',
        expectedKeywords: ['B', 'vA>vB>vC', '>'],
        successFeedback: '通关！$x_A > x_B > x_C$，故 $v_A > v_B > v_C$，选 B。',
        diagnostics: {
          missed_condition: '三球均从同一高度 $P$ 水平抛出。',
          wrong_model: '时间 $t = \\sqrt{2h/g}$ 相同，故 $v_0 \\propto x$。',
          tool_conversion_stuck: '按斜线距离由大到小排序：$A$ 最远、$C$ 最近。',
          calculation_slip: '对应选项 B。',
        },
      },
    ],
    closingSummary: [
      '第一，平抛运动飞行时间只由竖直高度决定，与水平初速度无关。',
      '第二，高度相同时水平射程与初速度成正比：$x_A > x_B > x_C \\implies v_A > v_B > v_C$。',
      '第三，立体球场透视图可用勾股定理判断落点到投影点的真实水平距离。',
    ],
    variantQuestion:
      '口述这三次击球落地瞬间，排球的竖直分速度大小关系是什么？',
  },
}
