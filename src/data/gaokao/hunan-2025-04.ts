import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2025_04: GaokaoProblem = {
  id: 'prob-2025-hunan-04',
  subject: 'physics',
  year: 2025,
  province: '湖南',
  paper: '湖南卷',
  questionNumber: 4,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '天问二号绕小行星同步轨道与近表面轨道测半径和质量',
  topic: 'circular-gravitation',
  topicLabel: '圆周与万有引力',
  knowledgeIds: ['mechanics-6-1', 'mechanics-6-3'],
  masterModelId: 'model-gravitational-orbit',
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖南/2025年高考物理试卷（湖南）（教师版）.pdf',
  sourcePages: 'P3–P4',
  stem:
    '我国研制的“天问二号”探测器，任务是对伴地小行星及彗星交会等进行多目标探测。某同学提出探究方案，通过释放卫星绕小行星进行圆周运动，可测得小行星半径 $R$ 和质量 $M$。为探测某自转周期为 $T_0$ 的小行星，卫星先在其同步轨道上运行，测得距离小行星表面高度为 $h$，接下来变轨到小行星表面附近绕其做匀速圆周运动，测得周期为 $T_1$。已知引力常量为 $G$，不考虑其他天体对卫星的引力，可根据以上物理量得到 $R = \\frac{a^{\\frac{2}{3}}}{b^{\\frac{2}{3}} - a^{\\frac{2}{3}}}h$，$M = \\frac{4\\pi^2 R^3}{Gc^2}$。下列选项正确的是（　　）\n\n' +
    'A. $a$ 为 $T_1$，$b$ 为 $T_0$，$c$ 为 $T_1$\n' +
    'B. $a$ 为 $T_1$，$b$ 为 $T_0$，$c$ 为 $T_0$\n' +
    'C. $a$ 为 $T_0$，$b$ 为 $T_1$，$c$ 为 $T_1$\n' +
    'D. $a$ 为 $T_0$，$b$ 为 $T_1$，$c$ 为 $T_0$',
  officialAnswer: 'A',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 湖南卷教师版 .pdf（P3–P4）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-kepler',
    presetParams: { a: 5, e: 0, mass: 1, mode: 0 },
    presetDescription: '载入开普勒定律动画，对比不同轨道半径与公转周期的平方立方比值',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '开普勒第三定律',
          textbookModule: '必修二 · 行星的运动',
          coreIdea: '同一中心天体周围的所有卫星满足 $\\frac{r^3}{T^2} = k$，因此 $\\frac{(R+h)^3}{T_0^2} = \\frac{R^3}{T_1^2}$。',
          knowledgeId: 'mechanics-6-1',
          animId: 'anim-kepler',
          animParams: { a: 5, e: 0, mass: 1, mode: 0 },
          animLabel: '打开开普勒定律动画',
        },
        {
          name: '万有引力提供向心力测天体质量',
          textbookModule: '必修二 · 宇宙航行',
          coreIdea: '近表面卫星轨道半径近似为 $R$，周期为 $T_1$，由 $G\\frac{Mm}{R^2} = m\\frac{4\\pi^2}{T_1^2}R$ 得 $M = \\frac{4\\pi^2 R^3}{GT_1^2}$。',
          knowledgeId: 'mechanics-6-3',
        },
      ],
      stitchingPoints: [
        '将同步轨道高度 $h$ 与近表面周期 $T_1$ 通过开普勒第三定律耦合，先消去 $M$ 求 $R$，再回代求 $M$。',
      ],
      disguises: [
        '题目已经给出了最终公式形状，但故意把 $T_0$、$T_1$ 挖空替换成字母 $a, b, c$，防止死记公式而要求真正理解谁大谁小。',
      ],
    },
    conditionTable: [
      {
        signal: '同步轨道距离表面高度为 $h$，自转周期为 $T_0$',
        triggeredModel: '同步卫星轨道参数',
        hiddenTrap: '同步卫星周期等于小行星自转周期 $T_0$，轨道半径是 $R + h$ 而不是 $h$',
        firstAction: '写下同步轨道 $(R+h, T_0)$ 与近表面轨道 $(R, T_1)$',
      },
      {
        signal: '$R = \\frac{a^{2/3}}{b^{2/3} - a^{2/3}}h > 0$',
        triggeredModel: '半径正值约束与高轨长周期规律',
        hiddenTrap: '分母必须为正，即 $b > a$；同步轨道比近表面更高，故 $T_0 > T_1$',
        firstAction: '用分母正负直接检验 $b = T_0$、$a = T_1$，再用 $M = \\frac{4\\pi^2 R^3}{GT_1^2}$ 锁定 $c = T_1$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：由开普勒第三定律解出 R 并核验正负',
        scorePoint: '2 分',
        isDecisiveMove: true,
        motivation:
          '不用怕 $2/3$ 次方！直接列出 $\\frac{(R+h)^3}{T_0^2} = \\frac{R^3}{T_1^2}$，两边同时开立方就能变成一次方程；同时物理上“高轨低速大周期”保证 $T_0 > T_1$，分母必须大减小。',
        derivation:
          '卫星在同步轨道的半径为 $R+h$、周期为 $T_0$；在近表面轨道的半径为 $R$、周期为 $T_1$。\n' +
          '由开普勒第三定律：\n' +
          '$$\\frac{(R+h)^3}{T_0^2} = \\frac{R^3}{T_1^2} \\implies \\frac{R+h}{R} = \\left(\\frac{T_0}{T_1}\\right)^{\\frac{2}{3}}$$\n' +
          '变形解得：\n' +
          '$$R = \\frac{T_1^{\\frac{2}{3}}}{T_0^{\\frac{2}{3}} - T_1^{\\frac{2}{3}}}h$$\n' +
          '对照题目表达式可知 $a$ 为 $T_1$，$b$ 为 $T_0$。',
      },
      {
        id: 'step-2',
        title: '由近表面卫星圆周运动求小行星质量 M',
        scorePoint: '2 分',
        derivation:
          '卫星绕小行星表面附近做匀速圆周运动，半径为 $R$、周期为 $T_1$，由万有引力提供向心力：\n' +
          '$$G\\frac{Mm}{R^2} = m\\frac{4\\pi^2}{T_1^2}R \\implies M = \\frac{4\\pi^2 R^3}{GT_1^2}$$\n' +
          '对照题目表达式可知 $c$ 为 $T_1$。综上选 A。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '轨道对应',
        prompt: '小行星同步轨道高度更高，根据“高轨低速大周期”，$T_0$ 和 $T_1$ 谁更大？',
      },
      {
        level: 2,
        stage: '分母正负',
        prompt: '半径 $R$ 必须为正数，观察分母 $b^{2/3} - a^{2/3}$，可以立刻判断 $a$ 和 $b$ 分别是谁？',
      },
      {
        level: 3,
        stage: '配对质量公式',
        prompt: '公式 $M = \\frac{4\\pi^2 R^3}{Gc^2}$ 里的半径取的是 $R$（表面），应该配哪个周期？',
      },
    ],
    microVariant: {
      title: '微变式：改用同步轨道求小行星质量 M',
      statement: '若已知小行星半径 $R$、同步轨道高度 $h$ 和自转周期 $T_0$，如何表示小行星的质量 $M$？',
      oralRequirement: '口述对应公式与关键注意点。',
      referenceApproach:
        '半径必须与周期严格配对：用同步轨道周期 $T_0$ 时半径应取 $R + h$，故 $M = \\frac{4\\pi^2 (R+h)^3}{GT_0^2}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道天体题把字母挖空了，我们用“物理大小比较 + 开普勒第三定律”两步秒辨 $a, b, c$。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '确定 a 和 b',
        prompt: '同步轨道高于近表面轨道，故 $T_0 > T_1$。要使 $R = \\frac{a^{2/3}}{b^{2/3}-a^{2/3}}h > 0$，$a$ 和 $b$ 分别是哪个？',
        expectedKeywords: ['T1', 'T0', 'T_1', 'T_0'],
        successFeedback: '精准！分母必须为正，所以 $b = T_0$、$a = T_1$，这与开普勒第三定律推导完全一致。',
        diagnostics: {
          missed_condition: '半径 $R$ 是正数，所以 $b^{2/3} - a^{2/3} > 0$ 即 $b > a$。',
          wrong_model: '同步轨道半径更大，周期更长，即 $T_0 > T_1$。',
          tool_conversion_stuck: '列 $\\frac{(R+h)^3}{T_0^2} = \\frac{R^3}{T_1^2}$ 后两边开立方整理。',
          calculation_slip: '核对分子上是小周期 $T_1$。',
        },
      },
      {
        id: 'cp-2',
        title: '确定 c 并选选项',
        prompt: '公式 $M = \\frac{4\\pi^2 R^3}{Gc^2}$ 分子用的是表面半径 $R$，周期 $c$ 必须配谁？最终选哪个选项？',
        expectedKeywords: ['T1', 'T_1', 'A'],
        successFeedback: '通关！轨道半径与周期必须配对，$c = T_1$，故选 A。',
        diagnostics: {
          missed_condition: '近表面轨道半径才是 $R$，周期是 $T_1$。',
          wrong_model: '若用 $T_0$，分子必须是 $(R+h)^3$。',
          tool_conversion_stuck: '万有引力提供向心力：$G\\frac{Mm}{R^2} = m\\frac{4\\pi^2}{T_1^2}R$。',
          calculation_slip: '核对选项字母：$a=T_1, b=T_0, c=T_1$ 对应 A。',
        },
      },
    ],
    closingSummary: [
      '第一，处理天体挖空题时，先用“高轨低速大周期”判断周期大小关系，可迅速排除一半选项。',
      '第二，由 $\\frac{(R+h)^3}{T_0^2} = \\frac{R^3}{T_1^2}$ 开立方是求未知天体半径 $R$ 的通法。',
      '第三，中心天体质量公式 $M = \\frac{4\\pi^2 r^3}{GT^2}$ 中的 $r$ 和 $T$ 必须来自同一条轨道。',
    ],
    variantQuestion:
      '如果题目直接给出了小行星密度 $\\rho$ 的表达式 $\\rho = \\frac{3\\pi}{GT_1^2}$，这个公式为什么不包含半径 $R$？',
  },
}
