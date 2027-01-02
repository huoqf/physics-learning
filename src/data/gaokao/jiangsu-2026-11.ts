import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2026_11: GaokaoProblem = {
  id: 'prob-2026-jiangsu-11',
  subject: 'physics',
  year: 2026,
  province: '江苏',
  paper: '江苏卷',
  questionNumber: 11,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '圆内接与外切正方形弹性反射轨道顶点冲量与动量之比',
  topic: 'energy-momentum',
  topicLabel: '动量与能量',
  knowledgeIds: ['mechanics-8-3', 'mechanics-8-1'],
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/江苏/2026年高考物理试卷（江苏）（教师版）.pdf',
  sourcePages: 'P5–P6',
  diagramId: 'prob-2026-jiangsu-11',
  stem:
    '如图所示，$abcd$、$efgh$ 分别为圆内接、外切正四边形，$efgh$ 与圆相切于 $a$、$b$、$c$、$d$。一小球在圆内运动，与圆内壁发生弹性碰撞，运动轨迹为 $abcd$。小球在顶点受到的冲量大小与其动量大小之比为（　　）\n\n' +
    'A. $\\frac{ab}{bf}$\n' +
    'B. $\\frac{ab}{ac}$\n' +
    'C. $\\frac{ab}{da}$\n' +
    'D. $\\frac{ab}{fh}$',
  officialAnswer: 'A. $\\frac{ab}{bf}$',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 江苏卷教师版 .pdf（P5–P6）+ 公开原卷交叉核对 + 独立动量定理与正方形几何验算确认。',
  targetAnimation: {
    animId: 'anim-impulse-concept',
    presetParams: { F: 10, t_duration: 3, FMax: 10, t_total: 3, forceType: 0, advancedMode: 0 },
    presetDescription: '载入动量与冲量仿真，回顾冲量等于矢量动量变化量 I = Δp',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '动量定理矢量减法',
          textbookModule: '选择性必修一 · 动量定理',
          coreIdea: '弹性反射前后速率不变（$p_1 = p_2 = p$），轨迹为正方形故前后速度夹角 $90^\\circ$，冲量大小 $I = |\\vec{p}_2 - \\vec{p}_1| = \\sqrt{p^2 + p^2} = \\sqrt{2}p$，比值为 $\\sqrt{2}$。',
          knowledgeId: 'mechanics-8-3',
          animId: 'anim-impulse-concept',
          animParams: { F: 10, t_duration: 3, FMax: 10, t_total: 3, forceType: 0, advancedMode: 0 },
          animLabel: '打开动量与冲量动画',
        },
        {
          name: '内接与外切正方形几何比值',
          textbookModule: '平面几何工具',
          coreIdea: '$\\triangle afb$ 为等腰直角三角形（$\\angle afb = 90^\\circ$，$af = bf$），故斜边与直角边之比 $\\frac{ab}{bf} = \\sqrt{2}$！',
          knowledgeId: 'mechanics-8-1',
        },
      ],
      stitchingPoints: [
        '把物理矢量三角形（等腰直角动量差三角形）直接映射到题目几何图中的 $\\triangle afb$，比值恰好均为 $\\sqrt{2}$！',
      ],
      disguises: [
        '选项全部写成线段比值，故意隐藏了简洁的数字 $\\sqrt{2}$；需分别口算四个选项的比值。',
      ],
    },
    conditionTable: [
      {
        signal: '弹性碰撞，运动轨迹为正方形 $abcd$',
        triggeredModel: '速率不变 + 转向 $90^\\circ$ $\\implies |\\Delta\\vec{p}| = \\sqrt{2}p$',
        hiddenTrap: '把矢量动量变化误算成标量差 $0$ 或 $2p$',
        firstAction: '画出水平向右 $\\vec{p}_1$ 与竖直向下 $\\vec{p}_2$，斜边长 $\\sqrt{2}p$',
      },
      {
        signal: '比较四个线段比值 $\\frac{ab}{bf}, \\frac{ab}{ac}, \\frac{ab}{da}, \\frac{ab}{fh}$',
        triggeredModel: '正方形几何比例',
        hiddenTrap: '看错外切正方形顶点 $f, h$ 的位置',
        firstAction: '逐一算得四个比值依次为 $\\sqrt{2},\\, \\frac{\\sqrt{2}}{2},\\, 1,\\, \\frac{1}{2}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：动量矢量差算出 I/p = √2，再逐项匹配线段比值',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '这题把两道极其简单的题拼在了一起：物理算出来就是 $\\sqrt{2}$，几何只需要在图里找哪两条线段之比等于 $\\sqrt{2}$！',
        derivation:
          '设小球运动速率为 $v$，动量大小 $p = mv$。由于小球与光滑圆内壁发生弹性碰撞，碰撞前后速率不变；轨迹 $abcd$ 为正方形，在顶点 $b$ 处速度由向右变为向下，夹角为 $90^\\circ$。\n' +
          '由动量定理，顶点处受到的冲量大小等于动量变化量的大小：\n' +
          '$$I = |\\Delta\\vec{p}| = \\sqrt{p^2 + p^2} = \\sqrt{2}p \\implies \\frac{I}{p} = \\sqrt{2}$$\n' +
          '对照题图（设内接正方形边长 $ab = s$，则圆直径 $ac = \\sqrt{2}s$，外切正方形对角线 $fh = 2s$，等腰直角 $\\triangle afb$ 中 $bf = \\frac{\\sqrt{2}}{2}s$）：\n' +
          '- A．$\\frac{ab}{bf} = \\frac{s}{\\frac{\\sqrt{2}}{2}s} = \\sqrt{2}$，符合；\n' +
          '- B．$\\frac{ab}{ac} = \\frac{\\sqrt{2}}{2}$，不符；\n' +
          '- C．$\\frac{ab}{da} = 1$，不符；\n' +
          '- D．$\\frac{ab}{fh} = \\frac{1}{2}$，不符。\n' +
          '故选 A。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '矢量动量差',
        prompt: '小球在顶点 $b$ 处速度从向右变成向下（大小不变），画首尾相连矢量图，$|\\Delta\\vec{p}|$ 等于多少 $p$？',
      },
      {
        level: 2,
        stage: '找等腰直角三角形',
        prompt: '看图中由 $a$、$f$、$b$ 围成的三角形，它是什么三角形？斜边 $ab$ 与直角边 $bf$ 的比值是多少？',
      },
      {
        level: 3,
        stage: '核对全部选项',
        prompt: '逐个口算四个选项的数值，选出等于 $\\sqrt{2}$ 的那一项。',
      },
    ],
    microVariant: {
      title: '微变式：若轨迹改为圆内接正六边形',
      statement: '若小球与圆内壁弹性碰撞后沿正六边形轨迹运动，每次碰撞在顶点受到的冲量大小与其动量大小之比是多少？',
      oralRequirement: '口述转向角 $60^\\circ$ 时构成的等边动量三角形比值。',
      referenceApproach:
        '正六边形外角为 $60^\\circ$，碰撞前后动量等大且夹角 $60^\\circ$，故 $\\vec{p}_1, \\vec{p}_2, \\Delta\\vec{p}$ 构成等边三角形，$|\\Delta\\vec{p}| = p$，比值为 $1$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道江苏压轴单选题把动量定理和正方形几何结合得太巧妙了！先算出 $\\frac{I}{p}$ 的数值。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '计算 I/p 并匹配选项',
        prompt: '小球在正方形顶点以等速率转弯 $90^\\circ$，冲量与动量之比 $\\frac{I}{p}$ 等于多少？哪个选项的线段比等于它？',
        expectedKeywords: ['√2', 'A'],
        successFeedback: '通关！$\\frac{I}{p} = \\sqrt{2}$，等腰直角 $\\triangle afb$ 中 $\\frac{ab}{bf} = \\sqrt{2}$，选 A！',
        diagnostics: {
          missed_condition: '弹性碰撞速率不变，正方形相邻边互相垂直。',
          wrong_model: '动量是矢量，用勾股定理算 $|\\Delta\\vec{p}| = \\sqrt{p^2 + p^2}$。',
          tool_conversion_stuck: '逐个核对：$\\frac{ab}{bf} = \\sqrt{2}$，$\\frac{ab}{ac} = \\frac{\\sqrt{2}}{2}$。',
          calculation_slip: '唯一正确的选项是 A。',
        },
      },
    ],
    closingSummary: [
      '第一，动量定理是矢量方程，转向 $90^\\circ$ 的等速率碰撞满足 $I = \\sqrt{2}p$。',
      '第二，题目把数值藏进线段比值时，先算物理数值，再逐个翻译几何线段比值。',
      '第三，牢记常用多边形弹性反射冲量比：正方形为 $\\sqrt{2}$，正三角形为 $\\sqrt{3}$，正六边形为 $1$。',
    ],
    variantQuestion:
      '如果轨迹改成圆内接正六边形，口述顶点处冲量与动量大小之比是多少？',
  },
}
