import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2025_15: GaokaoProblem = {
  id: 'prob-2025-shandong-15',
  subject: 'physics',
  year: 2025,
  province: '山东',
  paper: '山东卷',
  questionNumber: 15,
  totalScore: 8,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '双圆弧光学器件折射率计算与对称四次全反射路径时间',
  topic: 'thermodynamics-optics',
  topicLabel: '热学与光学',
  knowledgeIds: ['optics-1-2', 'optics-1-3'],
  masterModelId: 'model-optics-refraction',
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/山东/2025年高考物理试卷（山东）（教师版）.pdf',
  sourcePages: 'P12–P14',
  diagramId: 'prob-2025-shandong-15',
  stem:
    '由透明介质制作的光学功能器件截面如图所示，器件下表面圆弧以 $O$ 点为圆心，上表面圆弧以 $O\'$ 点为圆心，两圆弧的半径及 $O$、$O\'$ 两点间距离均为 $R$，点 $A$、$B$、$C$ 在下表面圆弧上。左界面 $AF$ 和右界面 $CH$ 与 $OO\'$ 平行，到 $OO\'$ 的距离均为 $\\frac{9}{10}R$。\n' +
    '（1）$B$ 点与 $OO\'$ 的距离为 $\\frac{\\sqrt{3}}{2}R$，单色光线从 $B$ 点平行于 $OO\'$ 射入介质，射出后恰好经过 $O\'$ 点，求介质对该单色光的折射率 $n$；\n' +
    '（2）若该单色光线从 $G$ 点沿 $GE$ 方向垂直 $AF$ 射入介质，并垂直 $CH$ 射出，出射点在 $GE$ 的延长线上，$E$ 点在 $OO\'$ 上，$O\'$、$E$ 两点间的距离为 $\\frac{\\sqrt{2}}{2}R$，空气中的光速为 $c$，求该光在介质中的传播时间 $t$。',
  officialAnswer: '（1）$n = \\sqrt{3}$；（2）$t = \\frac{19\\sqrt{3}R}{5c}$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 山东卷教师版 .pdf（P12–P14）+ 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-total-reflection',
    presetParams: { mode: 0, theta1: 45, depth: 2, n: 1.73 },
    presetDescription: '载入全反射与临界角动画，验证折射率 √3 时临界角正弦为 √3/3 ≈ 0.577 < √2/2 ≈ 0.707',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '圆心正射法线与折射定律',
          textbookModule: '选择性必修一 · 光的折射',
          coreIdea: '上表面射出后经过圆心 $O\'$，说明光线沿上表面半径方向**垂直出射不偏折**，直接连接 $BO\'$ 就是介质内折射光！',
          knowledgeId: 'optics-1-2',
        },
        {
          name: '全反射对称路径折线长度计算',
          textbookModule: '选择性必修一 · 全反射',
          coreIdea: '在 $D$ 点入射角 $\\sin\\theta = \\frac{\\sqrt{2}}{2} > \\frac{1}{\\sqrt{3}}$ 发生全反射！反射光线在距 $OO\'$ 为 $\\frac{\\sqrt{2}}{2}R$ 处竖直向下射至下圆弧 $45^\\circ$ 点，再水平向右穿过 $O$ 点正下方，由对称性经右侧全反射垂直射出，总路程为 $2(GE + R) = \\frac{19}{5}R$。',
          knowledgeId: 'optics-1-3',
          animId: 'anim-total-reflection',
          animParams: { mode: 0, theta1: 45, depth: 2, n: 1.73 },
          animLabel: '打开全反射动画',
        },
      ],
      stitchingPoints: ['第（2）问把所有反射折线拼接成等长直段：上圆弧 $D$ 处入射角 $45^\\circ$，反射光线恰好斜向下 $45^\\circ$ 打在 $B$ 点，完美绕行下圆弧对称回到右侧！'],
      disguises: ['看似复杂的四次反射光路，因 $O, O\'$ 相距 $R$ 且两圆半径都是 $R$，实际上每一段长度直接由 $GE = 0.9R$ 与 $OO\' = R$ 凑出 $\\frac{19}{5}R$！'],
    },
    conditionTable: [
      {
        signal: '$B$ 距 $OO\'$ 为 $\\frac{\\sqrt{3}}{2}R$，射出经过 $O\'$',
        triggeredModel: '等腰 $\\triangle OBO\'$ 找折射角',
        hiddenTrap: '过 $O\'$ 说明在上圆弧垂直出射不偏折',
        firstAction: '$\\sin\\theta_1 = \\frac{\\sqrt{3}}{2} \\implies \\theta_1 = 60^\\circ$，由 $OB = OO\' = R$ 得 $\\theta_2 = 30^\\circ$',
      },
      {
        signal: '$O\'E = \\frac{\\sqrt{2}}{2}R$，光从 $G$ 垂直 $AF$ 射入',
        triggeredModel: '全反射判定 + 对称光路总长',
        hiddenTrap: '$\\sin 45^\\circ = \\frac{\\sqrt{2}}{2} > \\sin C = \\frac{\\sqrt{3}}{3}$ 必全反射',
        firstAction: '算总光程 $L = 2(GE + OO\') = \\frac{19}{5}R$，再除以 $v = c/\\sqrt{3}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：利用 BO\' 过圆心直接得折射角 30°',
        scorePoint: '3 分',
        derivation:
          '光线从 $B$ 平行于 $OO\'$ 射入，法线沿半径 $OB$。由 $B$ 到 $OO\'$ 的距离为 $\\frac{\\sqrt{3}}{2}R$ 得入射角正弦 $\\sin\\theta_1 = \\frac{\\sqrt{3}}{2}$，即 $\\theta_1 = 60^\\circ$（$\\angle BOO\' = 120^\\circ$）。\n' +
          '出射光线经过上圆弧圆心 $O\'$，说明在上表面垂直出射不偏折，故介质内光线沿 $BO\'$ 传播。在等腰 $\\triangle OBO\'$ 中 $OB = OO\' = R$，故底角 $\\theta_2 = \\angle OBO\' = 30^\\circ$。\n' +
          '由折射定律得：\n' +
          '$$n = \\frac{\\sin 60^\\circ}{\\sin 30^\\circ} = \\sqrt{3}$$',
      },
      {
        id: 'step-2',
        title: '第（2）问胜负手：判定 45° 全反射并算出对称总光程 19R/5',
        scorePoint: '5 分',
        isDecisiveMove: true,
        motivation: '先算临界角 $\\sin C = \\frac{1}{\\sqrt{3}} = \\frac{\\sqrt{3}}{3} \\approx 0.577$，再看 $D$ 点入射角 $\\sin\\theta = \\frac{\\sqrt{2}}{2} \\approx 0.707 > \\sin C$，一举确认发生全反射！对称画图后每一段都是 $45^\\circ$ 反射！',
        derivation:
          '光线沿 $GE$ 垂直 $AF$ 射入介质后不偏折，第一次射至上圆弧 $D$ 点。因 $O\'E = \\frac{\\sqrt{2}}{2}R$，由 $O\'D = R$ 得 $D$ 点入射角 $\\sin\\theta = \\frac{\\sqrt{2}}{2}$，即 $\\theta = 45^\\circ$。\n' +
          '又介质全反射临界角满足 $\\sin C = \\frac{1}{n} = \\frac{\\sqrt{3}}{3} < \\frac{\\sqrt{2}}{2}$，故光线在 $D$ 点发生全反射，反射光在距 $OO\'$ 为 $\\frac{\\sqrt{2}}{2}R$ 处竖直向下射至下圆弧 $45^\\circ$ 点，再水平向右穿过 $O$ 点正下方（并不经过 $B$、$O$、$C$），继而按对称路径经右圆弧全反射后垂直 $CH$ 射出。\n' +
          '由几何对称性，光在介质中传播的总距离为：\n' +
          '$$L = 2\\left(GE + R\\right) = 2\\left(\\frac{9}{10}R + R\\right) = \\frac{19}{5}R$$\n' +
          '光在介质中的传播速度为 $v = \\frac{c}{n} = \\frac{\\sqrt{3}c}{3}$，故传播时间为：\n' +
          '$$t = \\frac{L}{v} = \\frac{\\frac{19}{5}R}{\\frac{\\sqrt{3}c}{3}} = \\frac{19\\sqrt{3}R}{5c}$$',
      },
    ],
    hintCards: [
      { level: 1, stage: '上表面不偏折', prompt: '光线射出后经过上圆弧圆心 $O\'$，说明它在介质内的传播路径就是哪条线段？' },
      { level: 2, stage: '全反射比较', prompt: '比较 $\\sin\\theta = \\frac{\\sqrt{2}}{2}$ 与 $\\sin C = \\frac{1}{\\sqrt{3}}$，光线在 $D$ 点会射出还是全反射？' },
      { level: 3, stage: '对称总路程', prompt: '由对称性，$L = 2(GE + R)$，代入 $GE = \\frac{9}{10}R$ 并除以 $v = c/n$。' },
    ],
    microVariant: {
      title: '微变式：检查若 n = √2 时在 D 点会怎样？',
      statement: '若换用折射率 $n = \\sqrt{2}$ 的介质，光线从 $G$ 点沿 $GE$ 射入后在 $D$ 点处于什么状态？',
      oralRequirement: '口述临界条件。',
      referenceApproach: '此时 $\\sin C = \\frac{1}{\\sqrt{2}} = \\sin 45^\\circ$，恰好达到全反射临界角，折射光线将沿 $D$ 点上圆弧切线方向掠出。',
    },
  },
  coachScript: {
    openingMessage: '山东光学题最爱考“圆心作法线 + 等腰三角形找角”。第一问连接 $BO\'$，答案立刻跳出来！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '求折射率 n',
        prompt: '在 $B$ 点入射角 $\\theta_1 = 60^\\circ$，折射光沿 $BO\'$ 传播，等腰 $\\triangle OBO\'$ 给出折射角 $\\theta_2 = 30^\\circ$。折射率 $n$ 是多少？',
        expectedKeywords: ['√3', '3'],
        successFeedback: '精准！$n = \\frac{\\sin 60^\\circ}{\\sin 30^\\circ} = \\sqrt{3}$。',
        diagnostics: {
          missed_condition: '过圆心 $O\'$ 的光线垂直上圆弧，不偏折。',
          wrong_model: '折射定律 $n = \\sin\\theta_1 / \\sin\\theta_2$。',
          tool_conversion_stuck: '$(\\sqrt{3}/2)/(1/2) = \\sqrt{3}$。',
          calculation_slip: '结果是 $\\sqrt{3}$。',
        },
      },
      {
        id: 'cp-2',
        title: '求总传播时间 t',
        prompt: '$D$ 点入射角 $45^\\circ$ 大于临界角，发生全反射后对称出射，总路程 $L = \\frac{19}{5}R$。除以 $v = c/\\sqrt{3}$，时间 $t$ 是多少？',
        expectedKeywords: ['19', '5c'],
        successFeedback: '通关！$t = \\frac{19\\sqrt{3}R}{5c}$！',
        diagnostics: {
          missed_condition: '不要忘了光在介质中速度是 $v = c/n = \\frac{\\sqrt{3}}{3}c$。',
          wrong_model: '用 $t = L / v = nL / c$。',
          tool_conversion_stuck: '$\\frac{19}{5} \\times \\sqrt{3} = \\frac{19\\sqrt{3}}{5}$。',
          calculation_slip: '核对分子分母。',
        },
      },
    ],
    closingSummary: [
      '第一，光束过圆心等价于垂直圆弧面不偏折，是最强的几何捷径。',
      '第二，判全反射直接比 $\\sin\\theta$ 与 $1/n$ 的大小，无需计算反三角函数。',
      '第三，对称光学器件反射总光程常可合并成若干个已知水平/竖直边长之和。',
    ],
    variantQuestion: '若把该单色光改为频率更高的紫光从 $G$ 点射入，它在 $D$ 点是否仍然一定发生全反射？',
  },
}
