import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2023_02: GaokaoProblem = {
  id: 'prob-2023-hubei-02',
  subject: 'physics',
  year: 2023,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 2,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '火星冲日：开普勒第三定律与相对速度分析',
  topic: 'circular-gravitation',
  topicLabel: '万有引力与航天',
  knowledgeIds: ['mechanics-6-1', 'mechanics-6-2', 'mechanics-6-3'],
  masterModelId: 'model-gravitational-orbit',
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2023年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P2–P3',
  diagramId: 'prob-2023-hubei-02',
  stem:
    '2022 年 12 月 8 日，地球恰好运行到火星和太阳之间，且三者几乎排成一条直线，此现象被称为“火星冲日”。火星和地球几乎在同一平面内沿同一方向绕太阳做圆周运动，火星与地球的公转轨道半径之比约为 $3:2$，如图所示。根据以上信息可以得出（ ）\n\nA. 火星与地球绕太阳运动的周期之比约为 $27:8$\nB. 当火星与地球相距最远时，两者的相对速度最大\nC. 火星与地球表面的自由落体加速度大小之比约为 $9:4$\nD. 下一次“火星冲日”将出现在 2023 年 12 月 8 日之前',
  officialAnswer: 'B. 当火星与地球相距最远时，两者的相对速度最大',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '2023 年湖北高考物理第 2 题，经文档页面渲染逐页核阅本地 2023 湖北卷解析卷 .docx（P2–P3）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-kepler',
    presetParams: { a: 3.0, e: 0, a2: 4.5, e2: 0, mode: 0, mass: 36 },
    presetDescription:
      '载入开普勒定律仿真并将两条轨道设为偏心率 0、半径比 2:3 的同心圆，观察内外轨道角速度差异与再次共线所需时间',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '开普勒第三定律与同心圆共线追及',
          textbookModule: '必修二 · 万有引力与宇宙航行',
          coreIdea:
            '同一中心天体下满足 $\\frac{r^3}{T^2} = k$，半径越大周期越大、角速度越小；两次冲日间地球比火星多转一圈。',
          knowledgeId: 'mechanics-6-1',
          animId: 'anim-kepler',
          animParams: { a: 3.0, e: 0, a2: 4.5, e2: 0, mode: 0, mass: 36 },
          animLabel: '打开双轨道周期演示动画',
        },
        {
          name: '矢量相对速度合成',
          textbookModule: '必修一 · 运动描述',
          coreIdea:
            '两行星各自线速度大小不变，夹角为 $180^\\circ$（反向）时相对速度大小取最大值 $v_{\\text{地}} + v_{\\text{火}}$。',
          knowledgeId: 'mechanics-6-3',
        },
      ],
      stitchingPoints: [
        '把天文现象“火星冲日”翻译成角位移差追及方程 $(\\omega_{\\text{地}} - \\omega_{\\text{火}})t = 2\\pi$，并结合圆周运动速度方向判断相对速度极值。',
      ],
      disguises: [
        '选项 A 给出 $27:8$（正好是 $3^3:2^3$，漏开了平方根）；选项 C 故意混淆“公转半径”与“星球自身半径”。',
      ],
    },
    conditionTable: [
      {
        signal: '火星与地球公转轨道半径之比约为 $3:2$',
        triggeredModel: '开普勒第三定律 $\\frac{r^3}{T^2} = \\text{常量}$',
        hiddenTrap: '周期比是 $\\left(\\frac{r_{\\text{火}}}{r_{\\text{地}}}\\right)^{3/2}$，不是三次方比；且不能推出行星表面重力加速度比',
        firstAction: '算出 $\\frac{T_{\\text{火}}}{T_{\\text{地}}} = \\sqrt{\\frac{27}{8}} = \\frac{3\\sqrt{3}}{2\\sqrt{2}}$ 并排除 A、C',
      },
      {
        signal: '相距最远时两者的相对速度',
        triggeredModel: '圆周轨道位置对称性与矢量差',
        hiddenTrap: '两者在太阳两侧时不仅距离最远（$r_{\\text{火}} + r_{\\text{地}}$），而且切向速度恰好反向',
        firstAction: '判断此时相对速度大小为 $v_{\\text{地}} + v_{\\text{火}}$，取最大值',
      },
      {
        signal: '下一次“火星冲日”的时间',
        triggeredModel: '角度追及 $(\\omega_{\\text{地}} - \\omega_{\\text{火}})t = 2\\pi$',
        hiddenTrap: '地球转一圈时火星也向前转了一段角度，所以地球必须转超过一圈才能追上火星',
        firstAction: '写出 $t = \\frac{T_{\\text{地}} T_{\\text{火}}}{T_{\\text{火}} - T_{\\text{地}}} > T_{\\text{地}}$，判定在 1 年之后',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '逐项检验 A、C 选项（开普勒第三定律与适用边界）',
        scorePoint: '2 分',
        derivation:
          'A．火星与地球均绕太阳运行，由开普勒第三定律 $\\frac{r_{\\text{火}}^3}{r_{\\text{地}}^3} = \\frac{T_{\\text{火}}^2}{T_{\\text{地}}^2}$ 得：\n$$\\frac{T_{\\text{火}}}{T_{\\text{地}}} = \\sqrt{\\left(\\frac{3}{2}\\right)^3} = \\frac{3\\sqrt{3}}{2\\sqrt{2}} \\neq \\frac{27}{8}$$\n故 A 错误。\n\nC．星球表面自由落体加速度 $g = \\frac{GM_{\\text{星}}}{R_{\\text{星}}^2}$ 取决于行星自身的质量和半径，题目只给了公转轨道半径之比，无法求出表面 $g$ 之比，故 C 错误。',
      },
      {
        id: 'step-2',
        title: '胜负手：矢量反向判定最大相对速度，角度追及判定下次冲日',
        scorePoint: '2 分',
        isDecisiveMove: true,
        motivation:
          '匀速圆周运动中线速度大小恒定，相对速度大小只由夹角决定；同时“冲日”意味着内圈地球比外圈火星多转一整圈，不用算具体天数就能一眼判断时间超过 1 年。',
        derivation:
          'B．两行星线速度大小 $v_{\\text{地}}$、$v_{\\text{火}}$ 均不变。当火星与地球相距最远时，太阳位于二者之间且三者共线，此时两行星线速度方向恰好相反，相对速度大小达到最大 $v_{\\text{相对 max}} = v_{\\text{地}} + v_{\\text{火}}$，故 B 正确。\n\nD．由 $(\\omega_{\\text{地}} - \\omega_{\\text{火}})t = 2\\pi$ 得相邻两次冲日时间间隔：\n$$t = \\frac{T_{\\text{火}} T_{\\text{地}}}{T_{\\text{火}} - T_{\\text{地}}}$$\n因为 $\\frac{T_{\\text{火}}}{T_{\\text{火}} - T_{\\text{地}}} > 1$，所以 $t > T_{\\text{地}} = 1\\,\\text{年}$，下一次火星冲日必在 2023 年 12 月 8 日之后，故 D 错误。故选 B。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先检查选项 A 里的 $27:8$，开普勒第三定律里 $T$ 的指数是 $1$ 还是 $2$？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '画出火星与地球相距最远时的位置图，此时两个行星的速度方向是什么关系？',
      },
      {
        level: 3,
        stage: '收尾自检',
        prompt: '地球转一圈回到原位时，火星还停在原地吗？地球要追上它需要的时间比一年长还是短？',
      },
    ],
    microVariant: {
      title: '微变式：改问“相距最近时”的相对速度',
      statement: '在火星冲日时刻（地球恰好位于太阳和火星之间），两行星的相对速度有什么特点？',
      oralRequirement: '口述：此时相对速度最大还是最小？大小等于什么？',
      referenceApproach:
        '相距最近时两行星在同一侧且绕行方向相同，切向速度同向，相对速度大小最小，等于 $|v_{\\text{地}} - v_{\\text{火}}|$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道“火星冲日”题把开普勒定律和圆周追及放在一起考查。我们先排掉两个常见陷阱：周期比和 $27:8$ 一样吗？公转半径比能推出星球表面 $g$ 之比吗？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '辨析 A、C 选项',
        prompt: '火星和地球公转轨道半径比 $3:2$，周期比 $\\frac{T_{\\text{火}}}{T_{\\text{地}}}$ 是多少？能否求表面重力加速度比？',
        expectedKeywords: ['不能', '平方根', '开方', '3√3', '质量'],
        successFeedback: '判断很准！周期比是 $\\frac{3\\sqrt{3}}{2\\sqrt{2}}$（不是 $27:8$），而且缺少行星自身质量和半径，无法求表面 $g$ 之比。',
        diagnostics: {
          missed_condition: '注意题干给的是“公转轨道半径”，不是火星和地球自身的半径。',
          wrong_model: '开普勒第三定律是 $r^3 / T^2 = k$，求 $T$ 的比值时别忘了开平方。',
          tool_conversion_stuck: '把 $r_{\\text{火}}^3 : r_{\\text{地}}^3 = 27:8$ 开平方，就是 $T_{\\text{火}} : T_{\\text{地}}$。',
          calculation_slip: '$27:8$ 是 $T^2$ 的比值，开方后才是 $T$ 的比值。',
        },
      },
      {
        id: 'cp-2',
        title: '锁定 B 与排除 D',
        prompt: '当两行星相距最远时速度方向怎样？下一次冲日会在一年前还是后？选哪个选项？',
        expectedKeywords: ['相反', 'B', '后', '最大'],
        successFeedback: '完美通关！最远时位于太阳两侧、速度反向，相对速度大小 $v_{\\text{地}}+v_{\\text{火}}$ 最大；地球需多转一圈才再冲日，故在一年之后。选 B。',
        diagnostics: {
          missed_condition: '地球绕行 1 年回到原处时，火星已经往前跑了一段，所以还要继续追。',
          wrong_model: '两个定长矢量相减，方向相反时差的模长最大。',
          tool_conversion_stuck: '用 $(\\omega_{\\text{地}} - \\omega_{\\text{火}})t = 2\\pi$ 比较 $t$ 与 $T_{\\text{地}}$ 的大小。',
          calculation_slip: '核对 $t = \\frac{T_{\\text{火}} T_{\\text{地}}}{T_{\\text{火}} - T_{\\text{地}}}$ 中分母比分子小 $T_{\\text{地}}$，因此结果大于 $T_{\\text{地}}$。',
        },
      },
    ],
    closingSummary: [
      '开普勒第三定律求周期比务必记得开平方：$T \\propto r^{3/2}$。',
      '匀速圆周运动两星在太阳两侧（最远）时速度反向，相对速度最大；同侧（最近）时同向，相对速度最小。',
      '两次冲日时间间隔 $t = \\frac{T_{\\text{内}} T_{\\text{外}}}{T_{\\text{外}} - T_{\\text{内}}}$ 必定大于内行星公转周期 $T_{\\text{内}}$。',
    ],
    variantQuestion: '若另一颗外行星公转周期很大（几乎静止在远方），相邻两次“冲日”的时间间隔会趋近于多久？',
  },
}
