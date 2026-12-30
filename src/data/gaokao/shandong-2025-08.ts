import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2025_08: GaokaoProblem = {
  id: 'prob-2025-shandong-08',
  subject: 'physics',
  year: 2025,
  province: '山东',
  paper: '山东卷',
  questionNumber: 8,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '斜面上靠斜向挡板下滑的双面摩擦力与加速度计算',
  topic: 'kinematics-dynamics',
  topicLabel: '运动与力学',
  knowledgeIds: ['mechanics-3-3', 'mechanics-4-2', 'mechanics-4-6'],
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/山东/2025年高考物理试卷（山东）（教师版）.pdf',
  sourcePages: 'P4–P5',
  diagramId: 'prob-2025-shandong-08',
  stem:
    '工人在河堤的硬质坡面上固定一垂直坡面的挡板，向坡底运送长方体建筑材料。如图所示，坡面与水平面夹角为 $\\theta$，交线为 $PN$，坡面内 $QN$ 与 $PN$ 垂直，挡板平面与坡面的交线为 $MN$，$\\angle MNQ = \\theta$。若建筑材料与坡面、挡板间的动摩擦因数均为 $\\mu$，重力加速度大小为 $g$，则建筑材料沿 $MN$ 向下匀加速滑行的加速度大小为（　　）\n\n' +
    'A. $g\\sin^2\\theta - \\mu g\\cos\\theta - \\mu g\\sin\\theta\\cos\\theta$\n' +
    'B. $g\\sin\\theta\\cos\\theta - \\mu g\\cos\\theta - \\mu g\\sin^2\\theta$\n' +
    'C. $g\\sin\\theta\\cos\\theta - \\mu g\\cos\\theta - \\mu g\\sin\\theta\\cos\\theta$\n' +
    'D. $g\\cos^2\\theta - \\mu g\\cos\\theta - \\mu g\\sin^2\\theta$',
  officialAnswer: 'B',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 山东卷教师版 .pdf（P4–P5）+ 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-inclined-plane',
    presetParams: { theta: 30, mu: 0.2, m: 2, showDecomposition: 1, mode: 0 },
    presetDescription: '载入斜面模型受力分解动画，先理解重力分力 mg sinθ 与 mg cosθ，再在坡面内二次分解',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '重力两次正交分解（空间三维）',
          textbookModule: '必修一 · 力的合成与分解',
          coreIdea: '第一次垂直/平行坡面得 $mg\\cos\\theta$ 和 $mg\\sin\\theta$；第二次在坡面内沿/垂直挡板 $MN$ 把 $mg\\sin\\theta$ 分成 $mg\\sin\\theta\\cos\\theta$ 和 $mg\\sin^2\\theta$！',
          knowledgeId: 'mechanics-4-6',
          animId: 'anim-inclined-plane',
          animParams: { theta: 30, mu: 0.2, m: 2, showDecomposition: 1, mode: 0 },
          animLabel: '打开斜面模型动画',
        },
        {
          name: '双面滑动摩擦力叠加',
          textbookModule: '必修一 · 摩擦力与牛顿第二定律',
          coreIdea: '坡面正压力为 $N_1 = mg\\cos\\theta$，挡板正压力为 $N_2 = mg\\sin^2\\theta$，总阻力为 $\\mu(N_1 + N_2)$。',
          knowledgeId: 'mechanics-3-3',
        },
      ],
      stitchingPoints: ['先把空间受力降维到“垂直坡面”和“坡面平面”两个正交问题，再在坡面平面内沿 $MN$ 列牛顿第二定律。'],
      disguises: ['两个不同的角度刚好都叫 $\\theta$（坡面倾角是 $\\theta$，坡面内 $\\angle MNQ$ 也是 $\\theta$），于是出现了 $\\sin\\theta\\cos\\theta$ 和 $\\sin^2\\theta$。'],
    },
    conditionTable: [
      {
        signal: '挡板垂直坡面，$\\angle MNQ = \\theta$',
        triggeredModel: '重力二次正交分解',
        hiddenTrap: '挡板对材料的正压力来自 $mg\\sin\\theta$ 再乘 $\\sin\\theta$，即 $mg\\sin^2\\theta$',
        firstAction: '写三个分量：$N_1 = mg\\cos\\theta$、$F_{\\parallel MN} = mg\\sin\\theta\\cos\\theta$、$N_2 = mg\\sin^2\\theta$',
      },
      {
        signal: '材料与坡面、挡板间动摩擦因数均为 $\\mu$',
        triggeredModel: '两滑动摩擦力同向叠加',
        hiddenTrap: '两面都有摩擦，阻力为 $\\mu N_1 + \\mu N_2$',
        firstAction: '$a = g\\sin\\theta\\cos\\theta - \\mu g\\cos\\theta - \\mu g\\sin^2\\theta$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：在坡面内把 mg sinθ 二次分解',
        scorePoint: '3 分',
        isDecisiveMove: true,
        motivation: '别被立体图吓到！第一步垂直坡面得 $N_1 = mg\\cos\\theta$；第二步把纸拍平到坡面上，只剩一个“向坡底的力 $mg\\sin\\theta$”，按 $\\angle MNQ = \\theta$ 再分解一次就全解开了！',
        derivation:
          '将重力 $mg$ 沿垂直坡面与沿坡面（$NQ$ 方向向下）分解：\n' +
          '- 垂直坡面分力：$mg\\cos\\theta = N_1$，坡面滑动摩擦力 $f_1 = \\mu mg\\cos\\theta$。\n' +
          '- 沿坡面 $NQ$ 方向分力：$G_\\parallel = mg\\sin\\theta$。\n' +
          '再在坡面内将 $G_\\parallel$ 沿挡板 $MN$ 方向和垂直挡板方向分解（因 $\\angle MNQ = \\theta$）：\n' +
          '- 沿 $MN$ 向下的动力：$G_\\parallel\\cos\\theta = mg\\sin\\theta\\cos\\theta$。\n' +
          '- 垂直挡板的压力：$N_2 = G_\\parallel\\sin\\theta = mg\\sin^2\\theta$，挡板滑动摩擦力 $f_2 = \\mu mg\\sin^2\\theta$。\n' +
          '沿 $MN$ 方向列牛顿第二定律：\n' +
          '$$mg\\sin\\theta\\cos\\theta - \\mu mg\\cos\\theta - \\mu mg\\sin^2\\theta = ma \\implies a = g\\sin\\theta\\cos\\theta - \\mu g\\cos\\theta - \\mu g\\sin^2\\theta$$\n' +
          '故选 B。',
      },
    ],
    hintCards: [
      { level: 1, stage: '第一次分解', prompt: '重力垂直坡面分力和沿坡面 $NQ$ 向下的分力各是多少？' },
      { level: 2, stage: '第二次分解', prompt: '在坡面内 $MN$ 与 $NQ$ 夹角为 $\\theta$，沿 $MN$ 方向和垂直挡板方向的分力各是多少？' },
      { level: 3, stage: '双面摩擦', prompt: '把坡面摩擦力 $\\mu N_1$ 和挡板摩擦力 $\\mu N_2$ 全减掉，除以 $m$ 得加速度！' },
    ],
    microVariant: {
      title: '微变式：检查 θ → 0° 与 θ → 90° 的极限',
      statement: '在答案 $a = g\\sin\\theta\\cos\\theta - \\mu g\\cos\\theta - \\mu g\\sin^2\\theta$ 中，检验 $\\theta \\to 90^\\circ$（竖直墙面）时合外力是什么？',
      oralRequirement: '口述极限物理含义。',
      referenceApproach: '$\\theta \\to 90^\\circ$ 时 $MN$ 变成水平交线，驱动力为 $0$、坡面压力为 $0$、挡板压力变为全部重力 $mg$（最大静/滑动摩擦为 $\\mu mg$），完全自洽！',
    },
  },
  coachScript: {
    openingMessage: '立体坡面滑块题秘诀：二次正交分解，先“竖直→坡面”，再“坡面→挡板”！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '求坡面正压力与沿挡板动力',
        prompt: '垂直坡面正压力 $N_1$ 是多少？沿坡面 $NQ$ 的 $mg\\sin\\theta$ 投影到 $MN$ 方向的动力和垂直挡板的压力 $N_2$ 各是多少？',
        expectedKeywords: ['cos', 'sin^2'],
        successFeedback: '精准！$N_1 = mg\\cos\\theta$，沿 $MN$ 动力为 $mg\\sin\\theta\\cos\\theta$，$N_2 = mg\\sin^2\\theta$。',
        diagnostics: {
          missed_condition: '$\\angle MNQ = \\theta$，所以沿 $MN$ 乘 $\\cos\\theta$，垂直 $MN$ 乘 $\\sin\\theta$。',
          wrong_model: '二次分解的对象是 $mg\\sin\\theta$ 而不是 $mg$。',
          tool_conversion_stuck: '$(mg\\sin\\theta)\\sin\\theta = mg\\sin^2\\theta$。',
          calculation_slip: '核对三项三角函数。',
        },
      },
      {
        id: 'cp-2',
        title: '写出加速度并选选项',
        prompt: '减去两个面的滑动摩擦力并除以 $m$，本题选哪个字母？',
        expectedKeywords: ['B'],
        successFeedback: '通关！选 B（$g\\sin\\theta\\cos\\theta - \\mu g\\cos\\theta - \\mu g\\sin^2\\theta$）！',
        diagnostics: {
          missed_condition: '两个接触面都有摩擦，不能漏减挡板的摩擦力。',
          wrong_model: '总合力 = 沿 $MN$ 动力 - $\\mu N_1$ - $\\mu N_2$。',
          tool_conversion_stuck: '对照选项 B。',
          calculation_slip: '核对选项字母为 B。',
        },
      },
    ],
    closingSummary: [
      '第一，立体斜坡双接触面问题，降维做两次正交分解最为稳妥。',
      '第二，挡板垂直坡面时，两个法向正压力彼此垂直互不影响：$N_1 = mg\\cos\\theta$、$N_2 = mg\\sin^2\\theta$。',
      '第三，最后用 $\\theta = 0^\\circ, 90^\\circ$ 做极限检验，能一秒排掉错误三角项。',
    ],
    variantQuestion: '如果坡面光滑而仅挡板粗糙，材料下滑加速度公式会简化成什么？',
  },
}
