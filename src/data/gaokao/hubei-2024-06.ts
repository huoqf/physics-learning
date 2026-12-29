import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2024_06: GaokaoProblem = {
  id: 'prob-2024-hubei-06',
  subject: 'physics',
  year: 2024,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 6,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '双拖船匀速牵引货船动力矢量合成',
  topic: 'kinematics-dynamics',
  topicLabel: '共点力平衡与正交分解',
  knowledgeIds: ['mechanics-3-5', 'mechanics-3-method-1', 'mechanics-4-method-1'],
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2024年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P4–P5',
  diagramId: 'prob-2024-hubei-06',
  stem:
    '如图所示，两拖船 $P$、$Q$ 拉着无动力货船 $S$ 一起在静水中沿图中虚线方向匀速前进，两根水平缆绳与虚线的夹角均保持为 $30^\\circ$。假设水对三艘船在水平方向的作用力大小均为 $f$，方向与船的运动方向相反，则每艘拖船发动机提供的动力大小为（ ）\n\nA. $\\frac{\\sqrt{3}}{3}f$\nB. $\\frac{\\sqrt{21}}{3}f$\nC. $2f$\nD. $3f$',
  officialAnswer: 'B. $\\frac{\\sqrt{21}}{3}f$',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '2024 年湖北高考物理第 6 题，经文档页面渲染逐页核阅本地 2024 湖北卷解析卷 .docx（P4–P5）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-equilibrium',
    presetParams: { theta1: 30, theta2: 30 },
    presetDescription: '载入共点力平衡演示：观察对称夹角下的拉力分量与平衡关系',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '隔离法与共点力平衡',
          textbookModule: '必修一 · 相互作用——力',
          coreIdea: '分别隔离货船 $S$ 与拖船 $P$，利用水平面内 $x$、$y$ 两方向合力为零列平衡方程。',
          knowledgeId: 'mechanics-3-5',
          animId: 'anim-equilibrium',
          animParams: { theta1: 30, theta2: 30 },
          animLabel: '打开共点力平衡动画',
        },
        {
          name: '正交分解与矢量合成',
          textbookModule: '必修一 · 相互作用——力',
          coreIdea: '把斜向缆绳拉力正交分解到沿运动方向和垂直运动方向，拖船动力须同时克服阻力与侧向拉偏分量。',
          knowledgeId: 'mechanics-3-method-1',
        },
      ],
      stitchingPoints: [
        '通过两艘拖船“沿虚线前进”而非“沿缆绳前进”，迫使拖船动力除了向前拉船，还必须提供侧向分量抵消缆绳的横向拉力。',
      ],
      disguises: [
        '诱导学生直接用整体法口算总阻力 $3f$、除以 $2$ 得 $1.5f$，却忽略了侧向分力（实际答案 $\\frac{\\sqrt{21}}{3}f \\approx 1.53f$）。',
      ],
    },
    conditionTable: [
      {
        signal: '无动力货船 $S$ 沿虚线匀速前进',
        triggeredModel: '隔离 $S$ 列沿虚线平衡方程',
        hiddenTrap: '缆绳拉力大小不是 $\\frac{f}{2}$，而是倾斜拉货船，要乘 $\\cos 30^\\circ$',
        firstAction: '对 $S$ 列式 $2T\\cos 30^\\circ = f$，求出缆绳拉力 $T = \\frac{\\sqrt{3}}{3}f$',
      },
      {
        signal: '拖船 $P$ 与 $S$ 一起沿虚线方向匀速前进',
        triggeredModel: '隔离 $P$ 正交分解求动力 $\\vec{F}$',
        hiddenTrap: '水阻力水平向左，但缆绳对 $P$ 的拉力斜向左下 $30^\\circ$，故动力不能只算前进方向，还有垂直虚线向上的分量',
        firstAction: '写出 $F_x = f + T\\cos 30^\\circ$ 与 $F_y = T\\sin 30^\\circ$，再用勾股定理合成',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '隔离货船 $S$，求出缆绳张力 $T$',
        scorePoint: '1 分',
        derivation:
          '货船 $S$ 在水平面内受到向左的水阻力 $f$ 和两根缆绳的拉力 $T$（对称成 $30^\\circ$ 角），由沿虚线方向平衡有：\n$$2T\\cos 30^\\circ = f \\implies T = \\frac{\\sqrt{3}}{3}f$$',
      },
      {
        id: 'step-2',
        title: '胜负手：隔离拖船 $P$，把动力拆出侧向分量再合成',
        scorePoint: '3 分',
        isDecisiveMove: true,
        motivation:
          '很多同学算出 $F_x = f + \\frac{f}{2} = \\frac{3}{2}f$ 就卡住了，发现选项里没有 $\\frac{3}{2}f$。原因就在拖船没有“沿着缆绳方向走”，缆绳把 $P$ 往中间拽的侧向分力 $T\\sin 30^\\circ$ 也得由发动机推力来平衡！',
        derivation:
          '对拖船 $P$ 建立沿虚线向右（$x$）和垂直虚线向上（$y$）的直角坐标系。\n$P$ 受水平向左的水阻力 $f$、沿缆绳斜向左下的拉力 $T$ 和发动机动力 $\\vec{F}$。\n由平衡条件得：\n$$F_x = f + T\\cos 30^\\circ = f + \\frac{f}{2} = \\frac{3}{2}f$$\n$$F_y = T\\sin 30^\\circ = \\frac{\\sqrt{3}}{3}f \\cdot \\frac{1}{2} = \\frac{\\sqrt{3}}{6}f$$\n合动力大小为：\n$$F = \\sqrt{F_x^2 + F_y^2} = \\sqrt{\\frac{9}{4}f^2 + \\frac{3}{36}f^2} = \\sqrt{\\frac{7}{3}}f = \\frac{\\sqrt{21}}{3}f$$\n故选 B。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '整体法能不能直接算出发动机动力？想想两台发动机的动力方向是完全平行向前的吗？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '先隔离货船 $S$，它在水平方向一共受几个力？把缆绳拉力 $T$ 用 $f$ 表示出来。',
      },
      {
        level: 3,
        stage: '收尾自检',
        prompt: '再隔离拖船 $P$：除了向右抵抗水阻力和绳子的水平分力外，绳子还会把 $P$ 往哪个侧向拉？怎么平衡它？',
      },
    ],
    microVariant: {
      title: '微变式：增大缆绳夹角为 $60^\\circ$',
      statement: '若两根水平缆绳与虚线的夹角均变为 $60^\\circ$，其余条件不变，每艘拖船提供的动力大小会变大还是变小？',
      oralRequirement: '口述：先判断 $F_x$ 变不变，再判断 $F_y$ 怎么变。',
      referenceApproach:
        '无论夹角多大，两船的 $F_x$ 之和仍平衡总阻力 $3f$，故 $F_x = \\frac{3}{2}f$ 不变；但 $F_y = T\\sin\\theta = \\frac{f}{2}\\tan\\theta$ 随夹角 $\\theta$ 增大而增大，因此动力 $F$ 变大。',
    },
  },
  coachScript: {
    openingMessage:
      '双拖船拉货船这题有个隐藏细节：整体看三艘船总阻力是 $3f$，但两艘拖船的动力并不是简单的 $1.5f$。我们先隔离后面的无动力货船 $S$：每根缆绳的拉力 $T$ 是多少？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '求缆绳拉力 $T$',
        prompt: '货船 $S$ 受两根与虚线成 $30^\\circ$ 的缆绳和向左阻力 $f$，请列出平衡方程求出 $T$。',
        expectedKeywords: ['sqrt{3}', '3', 'cos30', 'f/√3', '0.577'],
        successFeedback: '很好！$2T\\cos 30^\\circ = f$，所以 $T = \\frac{\\sqrt{3}}{3}f$。',
        diagnostics: {
          missed_condition: '注意货船两侧各有一根缆绳，一共两根，而且和虚线成 $30^\\circ$ 角。',
          wrong_model: '匀速前进意味着沿虚线方向合力为零，需要把两根绳拉力投影到虚线方向相加。',
          tool_conversion_stuck: '写出 $2T\\cos 30^\\circ = f$，代入 $\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$。',
          calculation_slip: '核对一下 $2 \\times \\frac{\\sqrt{3}}{2} = \\sqrt{3}$，倒数分母有理化得 $\\frac{\\sqrt{3}}{3}$。',
        },
      },
      {
        id: 'cp-2',
        title: '正交合成拖船动力 $F$',
        prompt: '再看拖船 $P$：沿虚线要平衡 $f + T\\cos 30^\\circ = \\frac{3}{2}f$，垂直虚线还要平衡什么力？合成结果选哪个？',
        expectedKeywords: ['B', '21', 'Tsin30', '侧向', '垂直'],
        successFeedback: '太棒了！别忘了抵消绳子的侧向分力 $T\\sin 30^\\circ = \\frac{\\sqrt{3}}{6}f$，勾股定理合成得 $\\frac{\\sqrt{21}}{3}f$，选 B。',
        diagnostics: {
          missed_condition: '缆绳拉 $P$ 的方向斜向左下，除了往后拖，还会把 $P$ 往中线拉。',
          wrong_model: '拖船动力方向不一定沿船头方向，它是平衡阻力与缆绳拉力的矢量。',
          tool_conversion_stuck: '写出 $F_x = \\frac{3}{2}f$、$F_y = T\\sin 30^\\circ$，再用 $F = \\sqrt{F_x^2 + F_y^2}$。',
          calculation_slip: '算平方和：$\\frac{9}{4} + \\frac{1}{12} = \\frac{28}{12} = \\frac{7}{3}$，开根号有理化得 $\\frac{\\sqrt{21}}{3}$。',
        },
      },
    ],
    closingSummary: [
      '对称多物体牵引问题优先“先隔离被拖物求内力，再隔离动力源求动力”。',
      '如果拖船并非沿缆绳方向行驶，发动机动力必须同时平衡前进阻力与侧向拉偏分量。',
      '整体法只能直接锁定前进方向的分力之和，不能漏掉相互抵消但真实存在的内力侧向分量。',
    ],
    variantQuestion: '如果把缆绳与虚线的夹角从 $30^\\circ$ 增大到 $60^\\circ$，发动机动力 $F$ 会怎么变？',
  },
}
