import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2026_13: GaokaoProblem = {
  id: 'prob-2026-hunan-13',
  subject: 'physics',
  year: 2026,
  province: '湖南',
  paper: '湖南卷',
  questionNumber: 13,
  totalScore: 10,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '车载摄像头透明介质扩角：掠射折射与侧后方全反射',
  topic: 'thermodynamics-optics',
  topicLabel: '热学与光学',
  knowledgeIds: ['optics-1-2', 'optics-1-3'],
  masterModelId: 'model-optics-refraction',
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖南/2026年高考物理试卷（湖南）（解析卷）.docx',
  sourcePages: 'P7, P11',
  diagramId: 'prob-2026-hunan-13',
  stem:
    '车载摄像头需要有较大的拍摄角度。一摄像头由于结构限制，拍摄角度为 $120^\\circ$。如图，将摄像头嵌入均匀透明介质，介质截面为矩形。只考虑该截面内光线传播情况，通过空气与介质间界面的折射，可将实际拍摄角度扩大。\n' +
    '（1）若希望几乎贴着介质表面入射的光线 1 能够以图示路径恰好射入摄像头，即拍摄角度扩大为 $180^\\circ$，求介质的折射率；\n' +
    '（2）若介质折射率为 $1.8$，从侧后方向入射的光线 2 能够以图示路径折射之后发生一次全反射，然后恰好射入摄像头，求光线 2 的入射角 $\\theta$ 的正弦值。',
  officialAnswer:
    '（1）$\\frac{2\\sqrt{3}}{3}$；\n' +
    '（2）$0.9$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 湖南卷解析卷 .docx（P7, P11）+ 公开原卷交叉核对 + 独立几何光学与全反射条件验算确认。',
  targetAnimation: {
    animId: 'anim-total-reflection',
    presetParams: { mode: 0, theta1: 60, depth: 2, n: 1.8 },
    presetDescription:
      '载入全反射与临界角仿真（n=1.8 时临界角约 33.7°），入射角 60° 远大于临界角，直观展示光线 2 在顶面发生全反射',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '光的折射定律与掠射临界角',
          textbookModule: '选择性必修一 · 光的折射',
          coreIdea:
            '几乎贴着表面入射（掠射）即入射角 $i_1 = 90^\\circ$，此时对应的折射角就是该介质的临界角 $60^\\circ$，满足 $n = \\frac{\\sin 90^\\circ}{\\sin 60^\\circ}$。',
          knowledgeId: 'optics-1-2',
          animId: 'anim-refraction',
          animParams: { theta1: 64, n: 1.8, advancedMode: 0, glassThickness: 20 },
          animLabel: '打开光的折射定律动画',
        },
        {
          name: '全反射定律与直角矩形导角',
          textbookModule: '选择性必修一 · 全反射',
          coreIdea:
            '光线 2 在矩形顶面发生一次全反射（入射角与反射角均为 $60^\\circ$），因右侧面垂直于顶面，故在右侧面的折射角为互余角 $30^\\circ$。',
          knowledgeId: 'optics-1-3',
          animId: 'anim-total-reflection',
          animParams: { mode: 0, theta1: 60, depth: 2, n: 1.8 },
          animLabel: '打开全反射临界角动画',
        },
      ],
      stitchingPoints: [
        '摄像头的固有结构视角 $120^\\circ$ 左右对称，锁定了进入摄像头的极限光线与竖直法线的夹角恒为 $60^\\circ$。',
        '矩形相邻界面相互垂直，使顶面反射角 $60^\\circ$ 与右侧面折射角 $\\beta = 30^\\circ$ 严格互余。',
      ],
      disguises: [
        '题干用“车载摄像头拍摄角度扩大为 $180^\\circ$”包装了光学最基础的掠射入射角 $90^\\circ$，且“从侧后方入射”实指从右侧垂直界面由下向上斜射入。',
      ],
    },
    conditionTable: [
      {
        signal: '摄像头拍摄角度 $120^\\circ$，光线 1 几乎贴着表面入射',
        triggeredModel: '对称半角 + 掠射折射',
        hiddenTrap: '$120^\\circ$ 是**全视角**，相对于顶面竖直法线的折射角是半角 $60^\\circ$（不是 $120^\\circ$ 或 $30^\\circ$）',
        firstAction: '画出顶面法线标出 $i_1 = 90^\\circ$、$r_1 = 60^\\circ$，列 $n = \\frac{\\sin 90^\\circ}{\\sin 60^\\circ}$',
      },
      {
        signal: '介质折射率 $n\' = 1.8$，光线 2 在顶面发生一次全反射',
        triggeredModel: '全反射条件校验 + 互余导角',
        hiddenTrap: '顶面反射角等于入射角 $60^\\circ$，同时须确认 $\\sin 60^\\circ > \\frac{1}{1.8}$ 确实满足全反射；矩形邻边垂直得右侧面折射角 $\\beta = 30^\\circ$',
        firstAction: '标出顶面入射角 $60^\\circ$、右侧面折射角 $\\beta = 90^\\circ - 60^\\circ = 30^\\circ$',
      },
      {
        signal: '求光线 2 的入射角 $\\theta$ 的正弦值',
        triggeredModel: '光的折射定律',
        hiddenTrap: '光线 2 是从空气（右侧）斜射入介质，$n\' = \\frac{\\sin\\theta}{\\sin\\beta}$',
        firstAction: '写 $\\sin\\theta = 1.8\\sin 30^\\circ = 0.9$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：利用掠射入射角 90° 与对称半角 60° 求折射率',
        scorePoint: '4 分',
        derivation:
          '摄像头固有拍摄角 $120^\\circ$ 左右对称，故极限光线进入摄像头时与竖直法线的夹角为 $60^\\circ$。\n' +
          '光线 1 几乎贴着介质顶面入射，入射角 $i_1 = 90^\\circ$，由内错角关系在顶面的折射角为 $r_1 = 60^\\circ$。\n' +
          '由光的折射定律得：\n' +
          '$$n = \\frac{\\sin 90^\\circ}{\\sin 60^\\circ} = \\frac{1}{\\sqrt{3}/2} = \\frac{2\\sqrt{3}}{3}$$',
      },
      {
        id: 'step-2',
        title: '第（2）问胜负手：由顶面全反射对称逆推出右侧面折射角 30°',
        scorePoint: '6 分',
        isDecisiveMove: true,
        motivation:
          '题图中的全反射发生在顶面，折射发生在右侧面。只要抓住“顶面反射角 = $60^\\circ$”和“矩形顶面垂直右侧面”，两个直角一凑，右侧面折射角立刻就是 $30^\\circ$！',
        derivation:
          '光线 2 经顶面一次全反射后以与竖直方向成 $60^\\circ$ 角射入摄像头，由反射定律，其在顶面的入射角与反射角均为 $60^\\circ$。\n' +
          '校验全反射条件：临界角正弦 $\\sin C = \\frac{1}{1.8} = \\frac{5}{9} \\approx 0.556 < \\sin 60^\\circ = \\frac{\\sqrt{3}}{2} \\approx 0.866$，确实在顶面发生全反射。\n' +
          '因透明介质截面为矩形，右侧面与顶面相互垂直，故光线 2 从右侧面射入介质后的折射角为：\n' +
          '$$\\beta = 90^\\circ - 60^\\circ = 30^\\circ$$\n' +
          '由光的折射定律 $n\' = \\frac{\\sin\\theta}{\\sin\\beta}$ 得：\n' +
          '$$\\sin\\theta = 1.8 \\times \\sin 30^\\circ = 1.8 \\times 0.5 = 0.9$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '对称半角',
        prompt: '摄像头总视角是 $120^\\circ$，它相对于竖直方向左右各能看到多少度？“几乎贴着表面入射”对应的入射角是多少？',
      },
      {
        level: 2,
        stage: '顶面全反射',
        prompt: '光线 2 在顶面反射后进入摄像头，与竖直法线夹角为 $60^\\circ$，那么反射前它与顶面法线的夹角是多少？',
      },
      {
        level: 3,
        stage: '互余求θ',
        prompt: '矩形介质的顶面和右侧面相互垂直，右侧面的法线是水平的！求出右侧面折射角 $\\beta$ 后再套折射定律。',
      },
    ],
    microVariant: {
      title: '若将介质右侧面改为与顶面成 120° 钝角的斜面',
      statement:
        '其他条件不变，将介质截面右侧边改为向下向右倾斜，使顶面与右侧面夹角为 $120^\\circ$，折射率仍为 $1.8$。',
      oralRequirement:
        '请口述：顶面入射角 $60^\\circ$ 仍全反射时，光线从右侧面进入后的折射角 $\\beta\'$ 怎么变？还能按原方式射入摄像头吗？',
      referenceApproach:
        '光线与顶面夹角仍为 $30^\\circ$，顶面与右侧面夹角 $120^\\circ$，在右上角三角形内光线与右侧面夹角为 $180^\\circ - 120^\\circ - 30^\\circ = 30^\\circ$，故折射角变为 $\\beta\' = 60^\\circ$；此时需 $\\sin\\theta\' = 1.8\\sin 60^\\circ \\approx 1.56 > 1$，无法从空气折射进入。',
    },
  },
  coachScript: {
    openingMessage:
      '2026 湖南第 13 题把车载摄像头扩角做成一道非常清爽的几何光学题，记住“画全两个法线：顶面竖直、侧面水平”就能秒懂。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '第（1）问掠射求折射率',
        prompt: '摄像头视角 $120^\\circ$，光线 1 几乎贴着顶面入射（$i_1 = 90^\\circ$），折射角是多少？介质折射率 $n$ 等于多少？',
        expectedKeywords: ['60', '2√3/3', '2/√3'],
        successFeedback: '精准！折射角 $60^\\circ$，折射率 $n = \\frac{\\sin 90^\\circ}{\\sin 60^\\circ} = \\frac{2\\sqrt{3}}{3}$。',
        diagnostics: {
          missed_condition: '“几乎贴着介质表面入射”即入射角为 $90^\\circ$。',
          wrong_model: '视角 $120^\\circ$ 左右对称，单侧折射角是半角 $60^\\circ$。',
          tool_conversion_stuck: '列式 $n = \\frac{\\sin 90^\\circ}{\\sin 60^\\circ} = \\frac{1}{\\sqrt{3}/2}$ 并分母有理化。',
          calculation_slip: '有理化结果是 $\\frac{2\\sqrt{3}}{3}$。',
        },
      },
      {
        id: 'cp-2',
        title: '第（2）问全反射与 sinθ',
        prompt: '光线 2 在顶面全反射后与竖直成 $60^\\circ$ 入镜。右侧面垂直于顶面，折射角 $\\beta$ 是多少？结合 $n\'=1.8$ 求 $\\sin\\theta$。',
        expectedKeywords: ['30', '0.9'],
        successFeedback: '满分通关！$\\beta = 30^\\circ$，$\\sin\\theta = 1.8\\times 0.5 = 0.9$！',
        diagnostics: {
          missed_condition: '透明介质截面是矩形，顶面与右侧面垂直。',
          wrong_model: '光线在顶面发生全反射，入射角等于反射角 $60^\\circ$，在直角三角形中与右侧面法线夹角互余。',
          tool_conversion_stuck: '先求 $\\beta = 90^\\circ - 60^\\circ = 30^\\circ$，再代入 $\\sin\\theta = 1.8\\sin\\beta$。',
          calculation_slip: '$1.8 \\times 0.5 = 0.9$。',
        },
      },
    ],
    closingSummary: [
      '题目给出“总拍摄角/全张角”时，第一动作一定是除以 $2$ 得到与法线的夹角。',
      '遇到“几乎贴着表面入射”，立刻翻译为入射角 $90^\\circ$，对应介质内部角就是临界角。',
      '矩形介质中互相垂直的两个界面，法线也互相垂直，反射角与折射角天然互余（相加等于 $90^\\circ$）。',
    ],
    variantQuestion:
      '如果第（2）问中的透明介质折射率增大到 $2.0$，要在右侧面仍能射入摄像头，光线 2 的入射角 $\\theta$ 会如何变化？请口述判断依据。',
  },
}
