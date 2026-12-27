import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2024_14: GaokaoProblem = {
  id: 'prob-2024-hubei-14',
  subject: 'physics',
  year: 2024,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 14,
  totalScore: 16,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '水平传送带加速、反弹正碰与等高钉子竖直圆周临界',
  topic: 'energy-momentum',
  topicLabel: '功、能与动量',
  knowledgeIds: ['mechanics-4-7', 'mechanics-8-5', 'mechanics-5-6', 'mechanics-7-5'],
  masterModelId: 'model-conveyor-belt',
  difficulty: 4,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2024年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P16–P18',
  diagramId: 'prob-2024-hubei-14',
  stem:
    '如图所示，水平传送带以 $5\\text{ m/s}$ 的速度顺时针匀速转动，传送带左右两端的距离为 $3.6\\text{ m}$。传送带右端的正上方有一悬点 $O$，用长为 $0.3\\text{ m}$、不可伸长的轻绳悬挂一质量为 $0.2\\text{ kg}$ 的小球，小球与传送带上表面平齐但不接触。在 $O$ 点右侧的 $P$ 点固定一钉子，$P$ 点与 $O$ 点等高。将质量为 $0.1\\text{ kg}$ 的小物块无初速轻放在传送带左端，小物块运动到右端与小球正碰，碰撞时间极短，碰后瞬间小物块的速度大小为 $1\\text{ m/s}$、方向水平向左。小球碰后绕 $O$ 点做圆周运动，当轻绳被钉子挡住后，小球继续绕 $P$ 点向上运动。已知小物块与传送带间的动摩擦因数为 $0.5$，重力加速度大小 $g = 10\\text{ m/s}^2$。\n' +
    '（1）求小物块与小球碰撞前瞬间，小物块的速度大小；\n' +
    '（2）求小物块与小球碰撞过程中，两者构成的系统损失的总动能；\n' +
    '（3）若小球运动到 $P$ 点正上方，绳子不松弛，求 $P$ 点到 $O$ 点的最小距离。',
  officialAnswer:
    '（1）$5\\text{ m/s}$；\n' +
    '（2）$0.3\\text{ J}$；\n' +
    '（3）$0.2\\text{ m}$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2024 湖北卷解析卷 .docx（P16–P18）+ 公开原卷交叉核对 + 独立动力学与能量验算确认。',
  targetAnimation: {
    animId: 'anim-conveyor',
    presetParams: {
      conveyorMode: 0,
      vBelt: 5,
      v0: 0,
      mu: 0.5,
      L: 4,
      x0Ratio: 0,
      showSyncLine: 1,
      showScratch: 1,
    },
    presetDescription:
      '载入水平传送带模型（v带=5 m/s、μ=0.5；因滑块下限 L=4 m，用 L=4 m 近似原题 3.6 m），观察物块在 x=2.5 m 处共速后转为匀速运动',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '水平传送带共速判定',
          textbookModule: '必修一 · 牛顿运动定律',
          coreIdea:
            '无初速轻放的物块以 $a = \\mu g$ 匀加速，先算出达到传送带速度所需的位移 $x = \\frac{v_{\\text{带}}^2}{2a}$，再与传送带长度 $L_{\\text{带}}$ 比较。',
          knowledgeId: 'mechanics-4-7',
          animId: 'anim-conveyor',
          animParams: {
            conveyorMode: 0,
            vBelt: 5,
            v0: 0,
            mu: 0.5,
            L: 4,
            x0Ratio: 0,
            showSyncLine: 1,
            showScratch: 1,
          },
          animLabel: '打开传送带模型动画',
        },
        {
          name: '一维正碰动量守恒与动能损失',
          textbookModule: '选择性必修一 · 动量守恒定律',
          coreIdea:
            '碰撞时间极短忽略摩擦冲量，选定正方向列 $m_1 v = m_1 v_1 + m_2 v_2$，特别留意反弹速度的负号。',
          knowledgeId: 'mechanics-8-5',
          animId: 'anim-collision',
          animParams: { m1: 1, v1: 5, m2: 2, v2: 0, isElastic: 0, advancedMode: 0 },
          animLabel: '打开一维碰撞动画',
        },
        {
          name: '轻绳竖直圆周最高点临界条件',
          textbookModule: '必修二 · 圆周运动与机械能守恒',
          coreIdea:
            '绕钉子 $P$ 做半径为 $r = L - d$ 的竖直圆周，绳子在最高点不松弛的临界条件为 $mg = m\\frac{v_3^2}{r}$。',
          knowledgeId: 'mechanics-5-6',
          animId: 'anim-vertical-circular',
          animParams: { r: 3, v0: 12, m: 1, trackType: 0, showAcceleration: 1 },
          animLabel: '打开竖直圆模型动画',
        },
      ],
      stitchingPoints: [
        '第一、二问接口：传送带末速度即碰撞前物块初速度 $v = 5\\text{ m/s}$。',
        '第二、三问接口：碰后小球速度 $v_2 = 3\\text{ m/s}$ 即竖直圆周最低点初速度；绳子碰到钉子瞬间速率不变、圆周半径突变为 $L - d$。',
      ],
      disguises: [
        '第（3）问刻意把钉子 $P$ 放在与悬点 $O$ **等高**的右侧，而不是传统的 $O$ 点正下方。这改变了上升总高度：从最低点到 $P$ 点正上方高度差是 $L + (L - d) = 2L - d$，而非 $2(L - d)$！',
      ],
    },
    conditionTable: [
      {
        signal: '传送带长 $3.6\\text{ m}$、速度 $5\\text{ m/s}$、$\\mu = 0.5$',
        triggeredModel: '传送带先加速后匀速判定',
        hiddenTrap: '切忌不经判断就用 $v^2 = 2aL_{\\text{带}}$ 算到右端（会算出 $6\\text{ m/s} > 5\\text{ m/s}$）',
        firstAction: '算共速位移 $x = \\frac{v_{\\text{带}}^2}{2\\mu g} = 2.5\\text{ m}$，与 $3.6\\text{ m}$ 比较',
      },
      {
        signal: '碰后瞬间小物块速度 $1\\text{ m/s}$、方向水平向左',
        triggeredModel: '矢量动量守恒',
        hiddenTrap: '物块反弹向左，代入方程时必须写作 $v_1 = -1\\text{ m/s}$，漏负号会算错 $v_2$',
        firstAction: '规定向右为正方向，写 $m_1 v = m_1(-1) + m_2 v_2$',
      },
      {
        signal: '钉子 $P$ 与悬点 $O$ 等高，轻绳绕 $P$ 转到正上方不松弛',
        triggeredModel: '几何高度差 + 轻绳最高点临界',
        hiddenTrap: '绳子摆到水平位置才碰到钉子！总上升高度为 $L + (L - d) = 2L - d$，不是 $2(L - d)$',
        firstAction: '设 $OP = d$，标出新半径 $r = L - d$、高度差 $\\Delta h = 2L - d$，列机械能守恒与最高点牛顿第二定律',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：先算共速位移判定运动阶段',
        scorePoint: '4 分',
        derivation:
          '小物块刚放上传送带时，由牛顿第二定律得加速度：\n' +
          '$$\\mu mg = ma \\implies a = \\mu g = 5\\text{ m/s}^2$$\n' +
          '加速至与传送带共速（$v_{\\text{带}} = 5\\text{ m/s}$）所需的位移：\n' +
          '$$x = \\frac{v_{\\text{带}}^2}{2a} = \\frac{5^2}{2 \\times 5}\\text{ m} = 2.5\\text{ m} < 3.6\\text{ m}$$\n' +
          '故小物块在到达右端前已与传送带共速，之后匀速运动，碰前瞬间速度大小为 $v = 5\\text{ m/s}$。',
      },
      {
        id: 'step-2',
        title: '第（2）问：动量守恒求碰后球速与系统损失动能',
        scorePoint: '6 分',
        derivation:
          '取水平向右为正方向。碰撞时间极短，系统动量守恒：\n' +
          '$$m_1 v = m_1 v_1 + m_2 v_2$$\n' +
          '代入 $m_1 = 0.1\\text{ kg}$、$m_2 = 0.2\\text{ kg}$、$v = 5\\text{ m/s}$、$v_1 = -1\\text{ m/s}$：\n' +
          '$$0.1 \\times 5 = 0.1 \\times (-1) + 0.2 v_2 \\implies v_2 = 3\\text{ m/s}$$\n' +
          '系统损失的总动能为：\n' +
          '$$\\Delta E_k = \\frac{1}{2}m_1 v^2 - \\frac{1}{2}m_1 v_1^2 - \\frac{1}{2}m_2 v_2^2 = 1.25 - 0.05 - 0.90 = 0.3\\text{ J}$$',
      },
      {
        id: 'step-3',
        title: '第（3）问胜负手：看清“P 与 O 等高”的真实高度差 2L − d',
        scorePoint: '6 分',
        isDecisiveMove: true,
        motivation:
          '平时练的多是钉子在 $O$ 点正下方，习惯直接写上升高度 $2r$。但这题钉子 $P$ 与 $O$ 等高，绳子要从竖直摆到水平（升高 $L$）才撞上钉子，再绕 $P$ 转半个圆到正上方（再升高 $r = L - d$），把这段画出来就能彻底避坑。',
        derivation:
          '设 $O$、$P$ 间最小距离为 $d$，绳子在水平位置被钉子挡住后，剩余摆长为 $r = L - d$。\n' +
          '首先校验小球到达水平位置时绳子不松弛：$\\frac{1}{2}v_2^2 = 4.5\\text{ J/kg} > gL = 3\\text{ J/kg}$，能够顺利摆至水平位置。\n' +
          '在 $P$ 点正上方绳子恰好不松弛时，重力提供向心力：\n' +
          '$$m_2 g = m_2 \\frac{v_3^2}{L - d}$$\n' +
          '小球从最低点到 $P$ 点正上方上升的总高度为 $h = L + (L - d) = 2L - d$，由机械能守恒定律：\n' +
          '$$\\frac{1}{2}m_2 v_2^2 = \\frac{1}{2}m_2 v_3^2 + m_2 g(2L - d)$$\n' +
          '联立消去 $v_3^2$ 并代入 $v_2 = 3\\text{ m/s}$、$L = 0.3\\text{ m}$、$g = 10\\text{ m/s}^2$：\n' +
          '$$\\frac{9}{2} = \\frac{1}{2} \\times 10(0.3 - d) + 10(0.6 - d) \\implies 4.5 = 7.5 - 15d \\implies d = 0.2\\text{ m}$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '传送带判定',
        prompt: '物块加速度 $a = \\mu g = 5\\text{ m/s}^2$，先算加速到 $5\\text{ m/s}$ 需要滑多远，再和 $3.6\\text{ m}$ 比一比。',
      },
      {
        level: 2,
        stage: '动量方向',
        prompt: '碰后物块“向左”反弹，写动量守恒方程时 $v_1$ 该带什么符号？由此算出小球速度 $v_2$。',
      },
      {
        level: 3,
        stage: '等高钉子几何',
        prompt: '画出绳子刚碰到钉子 $P$ 时的位置：因为 $P$ 与 $O$ 等高，此时小球已经比最低点高了多少？再转到 $P$ 正上方又升高多少？',
      },
      {
        level: 4,
        stage: '临界联立',
        prompt: '把总上升高度 $2L - d$ 代入机械能守恒，并结合 $P$ 正上方临界条件 $v_3^2 = g(L - d)$ 即可解出最小距离 $d$。',
      },
    ],
    microVariant: {
      title: '若钉子 P 改在 O 点正下方距离 d 处',
      statement:
        '其他参数完全不变，只把钉子 $P$ 移到 $O$ 点正下方 $d$ 处，仍要求小球绕 $P$ 到最高点绳子不松弛。',
      oralRequirement:
        '请口述：此时机械能守恒方程中的上升高度怎么变？所需的最小距离 $d\'$ 会比 $0.2\\text{ m}$ 更大还是更小？',
      referenceApproach:
        '钉子在正下方时，绕 $P$ 的完整圆周最低点仍与原来重合，上升高度变为 $2(L - d\')$，方程化为 $\\frac{1}{2}v_2^2 = \\frac{5}{2}g(L - d\') \\implies L - d\' = 0.18\\text{ m} \\implies d\' = 0.12\\text{ m} < 0.2\\text{ m}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道 2024 湖北力学综合题是典型的“三段拼接”：传送带 → 一维碰撞 → 竖直圆周。我们一环扣一环拆开！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '判定传送带末速度',
        prompt: '物块加速的加速度 $a$ 和达到 $5\\text{ m/s}$ 所需的位移各是多少？到达右端碰前速度是多少？',
        expectedKeywords: ['2.5', '5'],
        successFeedback: '判断准确！加速 $2.5\\text{ m}$ 就共速了（$< 3.6\\text{ m}$），所以碰前速度是 $5\\text{ m/s}$。',
        diagnostics: {
          missed_condition: '传送带长度 $3.6\\text{ m}$ 需要和共速位移做比较。',
          wrong_model: '别直接套全长匀加速，必须先判断物块有没有共速。',
          tool_conversion_stuck: '用 $a = \\mu g$ 和 $x = \\frac{v_{\\text{带}}^2}{2a}$ 算共速位移。',
          calculation_slip: '$x = \\frac{25}{10} = 2.5\\text{ m} < 3.6\\text{ m}$。',
        },
      },
      {
        id: 'cp-2',
        title: '碰撞求球速与能量损失',
        prompt: '取向右为正，物块碰后向左 $1\\text{ m/s}$，算出小球碰后速度 $v_2$ 和系统损失的总动能 $\\Delta E_k$。',
        expectedKeywords: ['3', '0.3'],
        successFeedback: '稳！$v_2 = 3\\text{ m/s}$，系统损失动能 $0.3\\text{ J}$，没有踩中反弹负号陷阱。',
        diagnostics: {
          missed_condition: '题干明确说碰后物块方向“水平向左”。',
          wrong_model: '碰撞时间极短，用动量守恒，且不要假设它是弹性碰撞。',
          tool_conversion_stuck: '列式 $0.1\\times 5 = 0.1\\times(-1) + 0.2 v_2$，再算前后总动能之差。',
          calculation_slip: '核对动能：$1.25 - 0.05 - 0.90 = 0.3\\text{ J}$。',
        },
      },
      {
        id: 'cp-3',
        title: '等高钉子竖直圆周临界',
        prompt: '钉子 $P$ 与 $O$ 等高、间距 $d$。小球从最低点到 $P$ 点正上方一共升高了多少？最小距离 $d$ 是多少？',
        expectedKeywords: ['2L-d', '2L - d', '0.2'],
        successFeedback: '漂亮通关！总高度 $2L - d$、临界半径 $L - d$，联立解得 $d = 0.2\\text{ m}$。',
        diagnostics: {
          missed_condition: '关键在“$P$ 点与 $O$ 点等高”，绳子摆至水平位置才碰到钉子。',
          wrong_model: '轻绳最高点临界条件是重力恰好提供向心力 $v_3^2 = g(L - d)$。',
          tool_conversion_stuck: '先升高 $L$ 到水平位置，再以半径 $L - d$ 升高到正上方，所以总高 $2L - d$。',
          calculation_slip: '解方程 $4.5 = 5(0.3 - d) + 10(0.6 - d) \\implies 15d = 3 \\implies d = 0.2\\text{ m}$。',
        },
      },
    ],
    closingSummary: [
      '传送带问题铁律：先算共速位移再和带长比较，永远不要默认一路加速到底。',
      '一维正碰第一动作是规定正方向并标注每个速度的正负号，反弹必须写负值。',
      '绳-钉模型只要钉子不在悬点正下方，务必先画出撞钉瞬间位置再数真实高度差。',
    ],
    variantQuestion:
      '如果把钉子 $P$ 与 $O$ 的距离增大到 $0.25\\text{ m}$（仍与 $O$ 等高），小球运动到 $P$ 点正上方时绳子会松弛吗？请口述理由。',
  },
}
