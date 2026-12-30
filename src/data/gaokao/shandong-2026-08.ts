import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2026_08: GaokaoProblem = {
  id: 'prob-2026-shandong-08',
  subject: 'physics',
  year: 2026,
  province: '山东',
  paper: '山东卷',
  questionNumber: 8,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '正四面体光滑刚性杆框架三球三弹簧三维共点力平衡',
  topic: 'kinematics-dynamics',
  topicLabel: '运动与力学',
  knowledgeIds: ['mechanics-3-5', 'mechanics-3-2'],
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/山东/2026年高考物理试卷（山东）（教师版）.pdf',
  sourcePages: 'P5–P6',
  diagramId: 'prob-2026-shandong-08',
  stem:
    '如图所示，由光滑刚性杆组成的正四面体框架放置在水平面上，三条棱上各套有一个质量为 $m$ 的小球。三个小球通过相同的轻质弹簧连接，静止时恰好处于同一水平面。已知弹簧始终在弹性限度内，劲度系数为 $k$，重力加速度大小为 $g$，则每根弹簧的伸长量为（　　）\n\n' +
    'A. $\\frac{2\\sqrt{3}mg}{3k}$\n' +
    'B. $\\frac{\\sqrt{6}mg}{3k}$\n' +
    'C. $\\frac{\\sqrt{2}mg}{k}$\n' +
    'D. $\\frac{\\sqrt{3}mg}{k}$',
  officialAnswer: 'B. $\\frac{\\sqrt{6}mg}{3k}$',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 山东卷教师版 .pdf（P5–P6）+ 公开原卷交叉核对 + 独立正四面体几何与共点力平衡验算确认。',
  targetAnimation: {
    animId: 'anim-spring-force',
    presetParams: { mode: 0, k: 100, m: 1.5, kAtoms: 120, kRope: 150 },
    presetDescription: '载入胡克定律与弹簧弹力仿真，回顾弹力 F = kΔx 与共点力平衡方法',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '三维共点力平衡（沿光滑杆正交分解）',
          textbookModule: '必修一 · 共点力的平衡',
          coreIdea: '杆光滑，弹力垂直于杆，故沿杆方向只有重力分力与两根弹簧合力分力平衡：$mg\\sin\\theta = F\\cos\\theta$。',
          knowledgeId: 'mechanics-3-5',
        },
        {
          name: '胡克定律与等边三角形弹簧合成',
          textbookModule: '必修一 · 重力与弹力',
          coreIdea: '三球构成水平正三角形，两根伸长量均为 $\\Delta x$ 的弹簧夹角为 $60^\\circ$，合力水平指向中心轴：$F = 2k\\Delta x\\cos 30^\\circ = \\sqrt{3}k\\Delta x$。',
          knowledgeId: 'mechanics-3-2',
          animId: 'anim-spring-force',
          animParams: { mode: 0, k: 100, m: 1.5, kAtoms: 120, kRope: 150 },
          animLabel: '打开弹簧弹力动画',
        },
      ],
      stitchingPoints: [
        '将正四面体空间立体角（侧棱与底面倾角 $\\theta$ 满足 $\\cos\\theta = \\frac{\\sqrt{3}}{3}$、$\\tan\\theta = \\sqrt{2}$）与水平面内两根弹簧夹角 $60^\\circ$ 的合力结合。',
      ],
      disguises: [
        '正四面体的“三条斜棱”看起来很复杂，其实每个小球都完全对称，只取一个小球并在“杆 + 竖直轴”组成的平面里列平衡方程即可！',
      ],
    },
    conditionTable: [
      {
        signal: '正四面体框架，三条棱各套一球，处于同一水平面',
        triggeredModel: '正四面体棱面角 $\\tan\\theta = \\sqrt{2}$',
        hiddenTrap: '把正四面体的棱面角 $\\theta$ 误记为 $60^\\circ$（$60^\\circ$ 是面内角，不是侧棱与底面夹角）',
        firstAction: '设棱长 $a$，底面外接圆半径 $R = \\frac{\\sqrt{3}}{3}a$，得 $\\cos\\theta = \\frac{R}{a} = \\frac{\\sqrt{3}}{3}$',
      },
      {
        signal: '三球通过相同轻弹簧连接，形成水平正三角形',
        triggeredModel: '两弹簧合力 $F = 2k\\Delta x\\cos 30^\\circ$',
        hiddenTrap: '忘记单个小球连着两根弹簧或误用 $\\cos 60^\\circ$',
        firstAction: '算 $F = \\sqrt{3}k\\Delta x$，方向水平指向正四面体中心轴',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '几何准备：求正四面体侧棱与水平面的夹角 θ',
        scorePoint: '立体几何',
        derivation:
          '设正四面体棱长为 $a$，底面正三角形的外接圆半径为 $R = \\frac{\\sqrt{3}}{3}a$。\n' +
          '因此每条光滑侧棱与水平面的夹角 $\\theta$ 满足：\n' +
          '$$\\cos\\theta = \\frac{R}{a} = \\frac{\\sqrt{3}}{3}, \\quad \\sin\\theta = \\sqrt{1 - \\cos^2\\theta} = \\frac{\\sqrt{6}}{3}, \\quad \\tan\\theta = \\sqrt{2}$$',
      },
      {
        id: 'step-2',
        title: '胜负手：沿光滑杆列平衡方程消去杆的弹力 F_N',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '光滑杆的弹力垂直于杆且方向不易直观写出，沿着杆建立坐标轴，弹力 $F_N$ 直接消失！只剩重力和两根弹簧的水平合力 $F = \\sqrt{3}k\\Delta x$ 对抗。',
        derivation:
          '三球静止于同一水平面，构成水平正三角形。隔离任一小球，它受到的两根弹簧弹力大小均为 $k\\Delta x$，夹角为 $60^\\circ$，其合力沿水平方向指向中心轴，大小为：\n' +
          '$$F = 2k\\Delta x\\cos 30^\\circ = \\sqrt{3}k\\Delta x$$\n' +
          '沿光滑杆方向由共点力平衡条件得：\n' +
          '$$mg\\sin\\theta = F\\cos\\theta \\implies F = mg\\tan\\theta = \\sqrt{2}mg$$\n' +
          '联立两式解得每根弹簧的伸长量为：\n' +
          '$$\\Delta x = \\frac{\\sqrt{2}mg}{\\sqrt{3}k} = \\frac{\\sqrt{6}mg}{3k}$$\n' +
          '故选 B。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '水平弹簧合力',
        prompt: '三球构成水平正三角形，每颗球受到两根夹角为 $60^\\circ$ 的弹簧拉力，合力 $F$ 等于多少 $k\\Delta x$？',
      },
      {
        level: 2,
        stage: '棱面角 θ',
        prompt: '棱长为 $a$ 的正四面体，底面中心到顶点的距离是多少？由此算出侧棱与水平面夹角的 $\\cos\\theta$ 和 $\\tan\\theta$。',
      },
      {
        level: 3,
        stage: '沿杆平衡',
        prompt: '光滑杆弹力垂直于杆，沿着杆列平衡式 $mg\\sin\\theta = F\\cos\\theta$，解出 $\\Delta x$。',
      },
    ],
    microVariant: {
      title: '微变式：若改为四棱锥（四球四弹簧）',
      statement: '保持侧棱与水平面夹角 $\\theta$ 不变，若四球套在正四棱锥的四条光滑侧棱上构成水平正方形，每根弹簧合力 $F$ 如何表示？',
      oralRequirement: '口述两根相邻弹簧夹角变为 $90^\\circ$ 后的合力。',
      referenceApproach:
        '正方形内角为 $90^\\circ$，故两弹簧合力变为 $F = 2k\\Delta x\\cos 45^\\circ = \\sqrt{2}k\\Delta x$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道三维平衡题其实非常优雅：正三角形水平面合弹簧力，再沿光滑杆消掉支持力！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '求两弹簧合力与棱面角',
        prompt: '每颗球受两根夹角 $60^\\circ$ 的弹簧拉拽，合力 $F$ 是多少 $k\\Delta x$？正四面体侧棱与水平面夹角的 $\\tan\\theta$ 是多少？',
        expectedKeywords: ['√3', '√2'],
        successFeedback: '精准！$F = \\sqrt{3}k\\Delta x$，正四面体棱面角 $\\tan\\theta = \\sqrt{2}$。',
        diagnostics: {
          missed_condition: '每颗球连着两根弹簧，两力夹角是 $60^\\circ$。',
          wrong_model: '棱长 $a$ 的正三角形外接圆半径是 $\\frac{\\sqrt{3}}{3}a$，故 $\\cos\\theta = \\frac{\\sqrt{3}}{3}$。',
          tool_conversion_stuck: '$F = 2k\\Delta x\\cos 30^\\circ$，$\\tan\\theta = \\frac{\\sqrt{6}/3}{\\sqrt{3}/3} = \\sqrt{2}$。',
          calculation_slip: '$F = \\sqrt{3}k\\Delta x$，$\\tan\\theta = \\sqrt{2}$。',
        },
      },
      {
        id: 'cp-2',
        title: '沿杆平衡求 Δx',
        prompt: '由 $mg\\sin\\theta = F\\cos\\theta$ 解出弹簧伸长量 $\\Delta x$，选哪一项？',
        expectedKeywords: ['√6', 'B'],
        successFeedback: '通关！$\\Delta x = \\frac{\\sqrt{2}mg}{\\sqrt{3}k} = \\frac{\\sqrt{6}mg}{3k}$，选 B！',
        diagnostics: {
          missed_condition: '沿光滑杆方向，支持力分量为 $0$。',
          wrong_model: '平衡式为 $F = mg\\tan\\theta$。',
          tool_conversion_stuck: '把 $\\frac{\\sqrt{2}}{\\sqrt{3}}$ 分母有理化。',
          calculation_slip: '结果为 $\\frac{\\sqrt{6}mg}{3k}$，对应 B。',
        },
      },
    ],
    closingSummary: [
      '第一，正四面体侧棱与底面夹角常考：$\\cos\\theta = \\frac{\\sqrt{3}}{3}$、$\\sin\\theta = \\frac{\\sqrt{6}}{3}$、$\\tan\\theta = \\sqrt{2}$。',
      '第二，光滑杆穿球问题沿杆方向建系，未知杆弹力直接消零。',
      '第三，同一水平面三球连弹簧，两弹簧夹角 $60^\\circ$ 合力为 $\\sqrt{3}k\\Delta x$ 指向中心轴。',
    ],
    variantQuestion:
      '如果三根杆换成四根杆构成正方形平面，每颗球受两根夹角 $90^\\circ$ 的弹簧拉力，口述合力等于多少 $k\\Delta x$？',
  },
}
