import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2026_02: GaokaoProblem = {
  id: 'prob-2026-shandong-02',
  subject: 'physics',
  year: 2026,
  province: '山东',
  paper: '山东卷',
  questionNumber: 2,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '等间距行道树视频 t-N 图像斜率与路程分析',
  topic: 'kinematics-dynamics',
  topicLabel: '运动与力学',
  knowledgeIds: ['mechanics-2-4', 'mechanics-1-3'],
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/山东/2026年高考物理试卷（山东）（教师版）.pdf',
  sourcePages: 'P1',
  diagramId: 'prob-2026-shandong-02',
  stem:
    '如图甲所示，汽车在平直公路上行驶，路边有等间距的树木，车载摄像机记录了沿途景色。某同学根据一段视频绘制了图乙，横坐标 $N$ 为树木序号，纵坐标 $t$ 为对应树木出现的时刻，$t_3 \\sim t_4$ 内汽车通过隧道。关于汽车的运动，下列说法合理的是（　　）\n\n' +
    'A. $t_1 \\sim t_2$ 内做加速运动\n' +
    'B. $t_2 \\sim t_3$ 内做减速运动\n' +
    'C. $t_1 \\sim t_2$ 内的路程小于 $t_2 \\sim t_3$ 内的路程\n' +
    'D. $t_2 \\sim t_3$ 内的路程大于 $t_4 \\sim t_5$ 内的路程',
  officialAnswer: 'B',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 山东卷教师版 .pdf（P1）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-kinematics-advanced',
    presetParams: { v0: 4.0, a: 2.0, t: 0, chartMode: 0, showAux: 1, showVectors: 1 },
    presetDescription: '载入运动学图像仿真，对比常规 x-t 图与横纵轴互换后的 t-x 图像斜率意义',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '坐标轴互换的 t-x 图像斜率意义',
          textbookModule: '必修一 · 运动学图像扩展',
          coreIdea: '树木等间距 $d$，故 $x = Nd$。常规 $x\\text{-}t$ 图斜率表示速度 $v$；本题横纵轴互换为 $t\\text{-}N$ 图，斜率 $\\frac{\\Delta t}{\\Delta N} = \\frac{d}{v}$ 表示速度的倒数！',
          knowledgeId: 'mechanics-2-4',
          animId: 'anim-kinematics-advanced',
          animParams: { v0: 4.0, a: 2.0, t: 0, chartMode: 0, showAux: 1, showVectors: 1 },
          animLabel: '打开运动学图像动画',
        },
        {
          name: '路程与间距计数',
          textbookModule: '必修一 · 位置变化快慢的描述——速度',
          coreIdea: '直线单向行驶时路程等于树序号差 $\\Delta N$ 乘以树间距 $d$。',
          knowledgeId: 'mechanics-1-3',
        },
      ],
      stitchingPoints: [
        '将生活视频数据“树木序号 $N$ — 时刻 $t$”等效转换为横纵轴互换的 $t\\text{-}x$ 图像。',
      ],
      disguises: [
        '绝大多数同学习惯了纵轴是 $x$、横轴是 $t$，这里特意把 $t$ 放到纵轴、把 $N$ 放到横轴，曲线越来越陡反而是减速！',
      ],
    },
    conditionTable: [
      {
        signal: '横坐标 $N$ 为树木序号，纵坐标 $t$ 为时刻',
        triggeredModel: '斜率 $k = \\frac{\\Delta t}{\\Delta N} \\propto \\frac{1}{v}$',
        hiddenTrap: '套用 $x\\text{-}t$ 图像习惯，误把变陡当成加速',
        firstAction: '写下 $v = \\frac{d}{\\Delta t / \\Delta N}$，斜率变大则速度变小',
      },
      {
        signal: '对比 $t_1 \\sim t_2$、$t_2 \\sim t_3$、$t_4 \\sim t_5$ 的路程',
        triggeredModel: '横轴投影差值 $\\Delta N$',
        hiddenTrap: '直接目测曲线弧长而不数横轴格子',
        firstAction: '分别读出 $\\Delta N_{12}=4$、$\\Delta N_{23}=3$、$\\Delta N_{45}=3$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：看清横纵轴互换，斜率增大代表减速',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '图像题第一动作永远是“先盯横纵轴！”这里纵轴是时间 $t$、横轴是位置序号 $N$，每走一棵树花的时间越来越长（曲线越来越陡），说明车子开得越来越慢。',
        derivation:
          '设相邻树木间距为 $d$，汽车位移 $x = Nd$，故 $t\\text{-}N$ 图线某段的斜率为：\n' +
          '$$k = \\frac{\\Delta t}{\\Delta N} = \\frac{d}{v}$$\n' +
          '即斜率越大，速度越小。由图乙可知，在 $t_1 \\sim t_2$ 和 $t_2 \\sim t_3$ 内图线切线斜率均不断增大，说明汽车速度均在减小（做减速运动），故 A 错误、B 正确。',
      },
      {
        id: 'step-2',
        title: '横轴读数比较各段路程：排除 C、D',
        scorePoint: '选项核验',
        derivation:
          '由图乙横轴刻度读得：\n' +
          '- $t_1 \\sim t_2$ 内经过 $4$ 个树间距（$N: 2 \\to 6$），路程 $s_{12} = 4d$；\n' +
          '- $t_2 \\sim t_3$ 内经过 $3$ 个树间距（$N: 6 \\to 9$），路程 $s_{23} = 3d$；\n' +
          '- $t_4 \\sim t_5$ 内经过 $3$ 个树间距（$N: 10 \\to 13$），路程 $s_{45} = 3d$。\n' +
          '故 $s_{12} > s_{23}$（C 错），$s_{23} = s_{45}$（D 错）。故选 B。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '先看坐标轴',
        prompt: '图乙的横轴和纵轴分别是什么物理量？它与平时的 $x\\text{-}t$ 图像有什么不同？',
      },
      {
        level: 2,
        stage: '斜率反推速度',
        prompt: '当曲线越来越陡（每增加 1 棵树所需时间 $\\Delta t$ 越来越长），车速是变快还是变慢？',
      },
      {
        level: 3,
        stage: '数间距比路程',
        prompt: '分别数出 $t_1 \\sim t_2$、$t_2 \\sim t_3$、$t_4 \\sim t_5$ 在横轴上跨过了几格树间距。',
      },
    ],
    microVariant: {
      title: '微变式：判断 t₄ ~ t₅ 内汽车的加减速状态',
      statement: '观察图乙中出隧道后的 $t_4 \\sim t_5$ 段曲线，汽车在这段时间内做加速运动还是减速运动？',
      oralRequirement: '口述曲线斜率变化方向与速度变化趋势。',
      referenceApproach:
        '$t_4 \\sim t_5$ 段曲线越来越平缓，斜率 $\\frac{\\Delta t}{\\Delta N}$ 减小，说明每过一棵树耗时变短，汽车在做加速运动。',
    },
  },
  coachScript: {
    openingMessage:
      '这道生活化图像题藏了一个经典的“坐标轴互换”陷阱。动笔前先大声读出横纵轴分别是什么！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '判别加减速状态',
        prompt: '图乙纵轴是 $t$、横轴是 $N$。曲线从 $t_1$ 到 $t_3$ 越来越陡，斜率增大，汽车是在加速还是减速？',
        expectedKeywords: ['减速', 'B'],
        successFeedback: '太稳了！斜率是 $\\Delta t / \\Delta N = d/v$，越来越陡说明耗时越长、速度越小，选 B！',
        diagnostics: {
          missed_condition: '注意本题纵轴是时间 $t$，横轴才是位置序号 $N$。',
          wrong_model: '$t\\text{-}N$ 图斜率等于速度的倒数，与常规 $x\\text{-}t$ 图相反。',
          tool_conversion_stuck: '看相同 $\\Delta N$ 对应的 $\\Delta t$ 是否越来越长。',
          calculation_slip: '$t_2 \\sim t_3$ 做减速运动，对应选项 B。',
        },
      },
    ],
    closingSummary: [
      '第一，拿到任何物理图像，第一动作永远是看清横轴与纵轴的物理量及单位。',
      '第二，当时间 $t$ 在纵轴、位移在横轴时，斜率越大代表速度越小（曲线越陡越慢）。',
      '第三，比较路程直接数横轴位置序号差 $\\Delta N$，绝不能目测曲线弧长。',
    ],
    variantQuestion:
      '观察图乙出隧道后的 $t_4 \\sim t_5$ 段，曲线越来越平缓，口述汽车是在加速还是减速？',
  },
}
