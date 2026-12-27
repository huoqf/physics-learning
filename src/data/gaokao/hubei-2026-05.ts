import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2026_05: GaokaoProblem = {
  id: 'prob-2026-hubei-05',
  subject: 'physics',
  year: 2026,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 5,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '竖直光滑圆环套球与压缩轻质弹簧三力平衡求劲度系数',
  topic: 'kinematics-dynamics',
  topicLabel: '运动与力学',
  knowledgeIds: ['mechanics-3-2', 'mechanics-3-5'],
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/2026/2026年高考湖北卷物理高考真题（网络 收集版）（原卷版）.docx',
  sourcePages: 'P2',
  diagramId: 'prob-2026-hubei-05',
  stem:
    '如图所示，半径为 $R$ 的光滑圆环固定在竖直平面内，原长为 $2\\sqrt{3}R$ 的轻质弹簧一端固定在圆环上与圆心 $O$ 等高的位置，另一端连接一个套在圆环上质量为 $m$ 的小球，平衡时弹簧与水平方向的夹角为 $30^\\circ$。弹簧在弹性限度内，重力加速度大小为 $g$，弹簧的劲度系数为（　　）\n\n' +
    'A. $\\frac{\\sqrt{3}mg}{6R}$\n' +
    'B. $\\frac{mg}{2R}$\n' +
    'C. $\\frac{\\sqrt{3}mg}{3R}$\n' +
    'D. $\\frac{mg}{R}$',
  officialAnswer: 'C. $\\frac{\\sqrt{3}mg}{3R}$',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 湖北原卷版 .docx（P2）与解析版 .docx（P4–P5）+ 公开原卷交叉核对 + 几何弦长（压缩态）与封闭力三角形独立验算确认。',
  targetAnimation: {
    animId: 'anim-equilibrium',
    presetParams: { mode: 3, m: 2.0, theta1: 30, theta2: 60 },
    presetDescription:
      '载入共点力平衡封闭三角形仿真，对比三力夹角与边长比例快速求弹力',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '胡克定律与弹簧压缩形变量',
          textbookModule: '必修一 · 相互作用',
          coreIdea:
            '先由圆的弦长几何算出弹簧当前长度 $L$，再与原长 $L_0$ 比较，确定弹簧处于拉伸还是压缩以及形变量 $\\Delta x = |L_0 - L|$。',
          knowledgeId: 'mechanics-3-2',
          animId: 'anim-spring-force',
          animParams: { mode: 0, k: 100, m: 1.5 },
          animLabel: '打开胡克定律动画',
        },
        {
          name: '三力平衡与封闭力三角形',
          textbookModule: '必修一 · 共点力的平衡',
          coreIdea:
            '套在光滑圆环上的小球受重力、弹簧弹力与沿半径方向的圆环弹力，三力平衡可组成等腰三角形直接读出弹力大小。',
          knowledgeId: 'mechanics-3-5',
          animId: 'anim-equilibrium',
          animParams: { mode: 3, m: 2.0, theta1: 30, theta2: 60 },
          animLabel: '打开共点力平衡动画',
        },
      ],
      stitchingPoints: [
        '等腰 $\\triangle OAB$（$OA = OB = R$）同时决定了两件事：几何上算出弹簧被压缩 $\\sqrt{3}R$，力学上使力三角形与几何三角形相似直接秒出 $F = mg$。',
      ],
      disguises: [
        '原长故意给成 $2\\sqrt{3}R$，很多同学没比较 $L$ 和 $L_0$ 就想当然把弹簧当成拉伸状态，或者把圆环支持力画反方向。',
      ],
    },
    conditionTable: [
      {
        signal: '原长为 $2\\sqrt{3}R$，圆环半径为 $R$，夹角 $30^\\circ$',
        triggeredModel: '圆的弦长公式 + 胡克定律',
        hiddenTrap: '务必先比 $L$ 与 $L_0$！本题 $L = \\sqrt{3}R < 2\\sqrt{3}R$，弹簧是被**压缩**的',
        firstAction: '算 $L = 2R\\cos 30^\\circ = \\sqrt{3}R$，得压缩量 $\\Delta x = \\sqrt{3}R$',
      },
      {
        signal: '套在光滑圆环上平衡',
        triggeredModel: '圆环弹力沿半径方向 + 三力平衡',
        hiddenTrap: '因弹簧被压缩推球向左下，故圆环对球的支持力沿半径 $BO$ 指向右上方',
        firstAction: '对小球做正交分解或画 $30^\\circ\\text{–}30^\\circ\\text{–}120^\\circ$ 封闭力三角形',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '几何求形变量：确认弹簧处于压缩状态',
        scorePoint: '关键几何',
        derivation:
          '设弹簧固定端为 $A$，小球位置为 $B$。在等腰 $\\triangle OAB$ 中，$OA = OB = R$，底角 $\\angle OAB = \\angle OBA = 30^\\circ$，顶角 $\\angle AOB = 120^\\circ$。\n' +
          '当前弹簧长度（弦长）为：\n' +
          '$$L = 2R\\cos 30^\\circ = \\sqrt{3}R$$\n' +
          '因为 $L = \\sqrt{3}R < L_0 = 2\\sqrt{3}R$，弹簧被压缩，形变量为：\n' +
          '$$\\Delta x = L_0 - L = 2\\sqrt{3}R - \\sqrt{3}R = \\sqrt{3}R$$',
      },
      {
        id: 'step-2',
        title: '胜负手：抓等腰力三角形（或正交分解）直接锁死 $F = mg$',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '三个共点力分别是竖直向下的 $mg$、沿 $AB$ 向左下方的弹力 $F$、沿 $BO$ 向右上方的圆环弹力 $F_N$。把它们平移成封闭三角形，一眼就能看出它和 $\\triangle OAB$ 相似！',
        derivation:
          '由几何角度，$F$ 与水平方向成 $30^\\circ$（指向左下方），$F_N$ 沿半径 $BO$ 与水平方向成 $60^\\circ$（指向右上方）。\n' +
          '正交分解得：\n' +
          '$$F_N\\cos 60^\\circ = F\\cos 30^\\circ \\implies F_N = \\sqrt{3}F$$\n' +
          '$$F_N\\sin 60^\\circ = F\\sin 30^\\circ + mg \\implies \\frac{3}{2}F = \\frac{1}{2}F + mg \\implies F = mg$$\n' +
          '再由胡克定律 $F = k\\Delta x$：\n' +
          '$$k = \\frac{mg}{\\sqrt{3}R} = \\frac{\\sqrt{3}mg}{3R}$$\n' +
          '故正确选项为 C。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '圆心 $O$、固定点 $A$、小球 $B$ 组成了一个怎样的三角形？已知 $OA = OB = R$、底角 $30^\\circ$，先算出弦长 $AB$。',
      },
      {
        level: 2,
        stage: '拉压判断',
        prompt: '把算出的弹簧现长 $\\sqrt{3}R$ 与原长 $2\\sqrt{3}R$ 比一比：弹簧是被拉长了还是被压缩了？形变量 $\\Delta x$ 是多少？',
      },
      {
        level: 3,
        stage: '受力求解',
        prompt: '弹簧沿 $AB$ 往左下推小球，圆环弹力沿 $BO$ 往右上拉小球。画出三力正交分解或封闭三角形求出 $F$，再算 $k = F/\\Delta x$。',
      },
    ],
    microVariant: {
      title: '微变式：若弹簧原长改为 $\\frac{\\sqrt{3}}{2}R$（拉伸态平衡于上半圆 $B\'$）',
      statement:
        '假设其他条件不变，将弹簧原长改为 $\\frac{\\sqrt{3}}{2}R$（此时弹簧被拉伸），小球平衡位置上移至与原位置 $B$ 关于水平直径对称的上半圆 $B\'$ 处，弹簧与水平方向夹角仍为 $30^\\circ$，劲度系数 $k$ 变为多少？',
      oralRequirement: '口述为何下半圆原位置 $B$ 不可能平衡、以及 $B\'$ 处弹力大小与伸长量 $\\Delta x$。',
      referenceApproach:
        '拉伸态下在原位置 $B$ 时，重力与沿 $BA$ 向右上的拉力沿切向同向，无法平衡。上移至上半圆 $B\'$ 后，弹簧拉力沿 $B\'A$ 指向右下方（与水平成 $30^\\circ$），圆环弹力沿 $OB\'$ 向外指向左上方（与水平成 $60^\\circ$）；由正交分解 $F_N\\cos 60^\\circ = F\\cos 30^\\circ$、$F_N\\sin 60^\\circ = F\\sin 30^\\circ + mg$（或相似力三角形）仍得 $F = mg$，伸长量 $\\Delta x = \\sqrt{3}R - \\frac{\\sqrt{3}}{2}R = \\frac{\\sqrt{3}}{2}R$，故 $k = \\frac{2\\sqrt{3}mg}{3R}$（原劲度系数的 2 倍）。',
    },
  },
  coachScript: {
    openingMessage:
      '这道圆环弹簧平衡题有个极易踩的坑：先判断弹簧是拉长还是压缩！在等腰 $\\triangle OAB$ 里，底角 $30^\\circ$、腰长 $R$，当前弹簧长度 $AB$ 是多少 $R$？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '求弹簧现长与压缩量',
        prompt: '算出弦长 $L = 2R\\cos 30^\\circ$ 后，与原长 $2\\sqrt{3}R$ 比较：弹簧是拉伸还是压缩？形变量 $\\Delta x$ 是多少？',
        expectedKeywords: ['压缩', '3'],
        successFeedback: '太棒了！现长 $\\sqrt{3}R < 2\\sqrt{3}R$，弹簧被压缩，形变量 $\\Delta x = \\sqrt{3}R$。',
        diagnostics: {
          missed_condition: '一定把现长和原长 $2\\sqrt{3}R$ 比大小，不要默认弹簧是拉长的。',
          wrong_model: '圆心和两端点构成等腰三角形，弦长 $L = 2R\\cos 30^\\circ$。',
          tool_conversion_stuck: '$\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$，所以 $L = \\sqrt{3}R$。',
          calculation_slip: '$\\Delta x = 2\\sqrt{3}R - \\sqrt{3}R = \\sqrt{3}R$。',
        },
      },
      {
        id: 'cp-2',
        title: '三力平衡求劲度系数',
        prompt: '由正交分解或封闭等腰力三角形算出弹簧弹力 $F$ 是多少 $mg$？代入 $k = F/\\Delta x$ 选哪项？',
        expectedKeywords: ['C', 'mg'],
        successFeedback: '完美通关！$F = mg$，所以 $k = \\frac{mg}{\\sqrt{3}R} = \\frac{\\sqrt{3}mg}{3R}$，选 C！',
        diagnostics: {
          missed_condition: '注意弹簧被压缩时弹力沿 $AB$ 指向左下方，不要画成沿 $BA$ 拉球。',
          wrong_model: '圆环光滑，所以圆环给小球的弹力必定沿半径 $BO$ 方向。',
          tool_conversion_stuck: '水平方向 $F_N\\cos 60^\\circ = F\\cos 30^\\circ$ 得 $F_N = \\sqrt{3}F$，代入竖直方向求解。',
          calculation_slip: '分母有理化：$\\frac{1}{\\sqrt{3}} = \\frac{\\sqrt{3}}{3}$，对应选项 C。',
        },
      },
    ],
    closingSummary: [
      '第一，圆环套球配弹簧，先用弦长公式算现长，再和原长比大小定“拉还是压”。',
      '第二，光滑圆环的弹力永远沿半径方向，和重力、弹簧弹力刚好构成与 $\\triangle OAB$ 相似的力三角形。',
      '第三，算出 $F = mg$ 后除以形变量 $\\Delta x = \\sqrt{3}R$，别忘了分母有理化。',
    ],
    variantQuestion:
      '如果弹簧原长改成 $\\frac{\\sqrt{3}}{2}R$（拉伸态），平衡位置上移到上半圆对称点 $B\'$（仍成 $30^\\circ$），口述此时弹簧拉力方向及劲度系数变成原来的几倍？',
  },
}
