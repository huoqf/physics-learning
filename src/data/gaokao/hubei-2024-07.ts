import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2024_07: GaokaoProblem = {
  id: 'prob-2024-hubei-07',
  subject: 'physics',
  year: 2024,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 7,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '圆内外等大反向匀强磁场径向入射最短时间',
  topic: 'magnetism-fields',
  topicLabel: '带电粒子在组合磁场中运动',
  knowledgeIds: ['electricity-3-3', 'electricity-3-3-geom'],
  masterModelId: 'model-cyclotron-magnetic',
  difficulty: 5,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2024年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P5–P7',
  diagramId: 'prob-2024-hubei-07',
  stem:
    '如图所示，在以 $O$ 点为圆心、半径为 $R$ 的圆形区域内有垂直于纸面向里的匀强磁场，磁感应强度大小为 $B$。圆形区域外有大小相等、方向相反、范围足够大的匀强磁场。一质量为 $m$、电荷量为 $q$（$q > 0$）的带电粒子沿直径 $AC$ 方向从 $A$ 点射入圆形区域。不计重力，下列说法正确的是（ ）\n\nA. 粒子的运动轨迹可能经过 $O$ 点\nB. 粒子射出圆形区域时的速度方向不一定沿该区域的半径方向\nC. 粒子连续两次由 $A$ 点沿 $AC$ 方向射入圆形区域的最小时间间隔为 $\\frac{7\\pi m}{3qB}$\nD. 若粒子从 $A$ 点射入到从 $C$ 点射出圆形区域用时最短，粒子运动的速度大小为 $\\frac{\\sqrt{3}qBR}{3m}$',
  officialAnswer: 'D',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '2024 年湖北高考物理第 7 题，经文档页面渲染逐页核阅本地 2024 湖北卷解析卷 .docx（P5–P7）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-magnetic-circular-geom',
    presetParams: {
      particleSign: 1,
      step1_showPerp: 1,
      step2_showCenter: 1,
      step3_lockTriangle: 1,
    },
    presetDescription: '载入磁场圆周几何模型：复习圆形磁场“径向入、径向出”的对称圆心角关系',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '圆形磁场径向入射对称性',
          textbookModule: '选择性必修二 · 磁场',
          coreIdea: '沿圆形匀强磁场半径射入的粒子，出射时速度必沿该圆半径方向；半径 $R$、轨迹半径 $r$ 与单次圆内弧所对圆心角 $\\theta$ 满足 $\\tan\\frac{\\theta}{2} = \\frac{r}{R}$。',
          knowledgeId: 'electricity-3-3-geom',
          animId: 'anim-magnetic-circular-geom',
          animParams: {
            particleSign: 1,
            step1_showPerp: 1,
            step2_showCenter: 1,
            step3_lockTriangle: 1,
          },
          animLabel: '打开磁场圆周几何动画',
        },
        {
          name: '等大反向磁场周期拼接',
          textbookModule: '选择性必修二 · 磁场',
          coreIdea: '内外磁感应强度等大反向，粒子在内外区域轨迹半径相同、旋转方向相反；每完成“一段内弧 + 一段外弧”，总圆心角恰好拼满 $2\\pi$，耗时恒为一个整周期 $T = \\frac{2\\pi m}{qB}$。',
          knowledgeId: 'electricity-3-3',
        },
      ],
      stitchingPoints: [
        '将看似复杂的花瓣形往返轨迹拆成“基本周期单元（内弧 + 外弧）”，利用方位角等差推进与整周期守恒快速求解最短时间。',
      ],
      disguises: [
        'C 项给出看似像算出来一样的分数 $\\frac{7\\pi m}{3qB}$ 进行干扰；D 项隐含“从 $C$ 点射出（而非射入）”的边界数关系。',
      ],
    },
    conditionTable: [
      {
        signal: '粒子沿直径 $AC$ 方向从 $A$ 点射入',
        triggeredModel: '径向入必径向出 + 直角三角形 $\\tan\\frac{\\theta}{2} = \\frac{r}{R}$',
        hiddenTrap: '因为圆周轨迹与圆边界在 $A$ 点垂直相交、圆心在切线垂线上，轨迹不可能过圆心 $O$',
        firstAction: '排除 A、B，设每次圆内弧对应的圆边界圆心角为 $\\theta \\in (0, \\pi)$',
      },
      {
        signal: '内外磁场等大、反向',
        triggeredModel: '内外双弧拼接成完整周期',
        hiddenTrap: '单次内弧偏转角 $\\pi - \\theta$，单次外弧偏转角 $\\pi + \\theta$，两角相加恰好是 $2\\pi$',
        firstAction: '记每完成“1 内 + 1 外”耗时 $T = \\frac{2\\pi m}{qB}$，大圆方位角顺时针推进 $2\\theta$',
      },
      {
        signal: '从 $A$ 射入到从 $C$ 射出用时最短',
        triggeredModel: '半圆周角推进 + 段数奇偶计数',
        hiddenTrap: '到达 $C$ 并**射出**对应 $n$ 段内弧 + $(n-1)$ 段外弧，总推进角度 $(2n-1)\\theta = (2k-1)\\pi$',
        firstAction: '取最小正整数解 $n=2, k=1 \\Rightarrow \\theta = 60^\\circ$，求 $r$ 和 $v$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '判对称性（A、B 项）与内外弧几何关系',
        scorePoint: '1 分',
        derivation:
          'A、B．在圆形匀强磁场内，由圆的对称性可知：沿径向射入的粒子，出射速度方向必沿该圆形区域的半径方向。粒子沿 $AC$ 方向从 $A$ 点射入，轨迹圆与直径 $AC$ 相切于 $A$ 点，圆心必在过 $A$ 点且垂直于 $AC$ 的直线上；若轨迹还经过 $O$ 点，则圆心又须在弦 $AO$ 的垂直平分线上，这两条直线互相平行无交点（等价于切线 $AC$ 与圆有且仅有一个交点 $A$），故轨迹不可能经过 $O$ 点。A、B 均错误。',
      },
      {
        id: 'step-2',
        title: '胜负手：把“内弧 + 外弧”合并为方位角推进 $2\\theta$ 的整周期单元',
        scorePoint: '2 分',
        isDecisiveMove: true,
        motivation:
          '如果逐个画花瓣数角度极易画乱。注意到内外磁感应强度等大反向，内弧圆心角为 $\\pi - \\theta$，外弧圆心角为 $\\pi + \\theta$，它们一相加恰好恒等于 $2\\pi$！这意味着每走完一对“内弧 + 外弧”，时间永远是一个整周期 $T$，而粒子绕圆心 $O$ 转过的方位角固定推进 $2\\theta$。',
        derivation:
          '设每次圆内弧对应的圆区域圆心角为 $\\theta$（$0 < \\theta < \\pi$），由直角三角形关系有：\n$$\\tan\\frac{\\theta}{2} = \\frac{r}{R}$$\n正电荷在向里磁场中逆时针偏转（自 $A$ 向上偏），经内弧转过圆心角 $\\pi - \\theta$ 后径向向外射出；随后在向外磁场中顺时针偏转，经外弧转过圆心角 $\\pi + \\theta$ 后再次径向向内射入。\n因此每完成 1 次“内弧 + 外弧”：\n- 耗时恒为 $T = \\frac{2\\pi m}{qB}$；\n- 在大圆周上推进的方位角为 $2\\theta$。\n\nC．连续两次由 $A$ 点沿 $AC$ 方向射入，需满足 $n \\cdot 2\\theta = 2k\\pi$（$n, k$ 为正整数）。因 $0 < \\theta < \\pi$，故 $n \\ge 2$，最小时间间隔为 $2T = \\frac{4\\pi m}{qB}$（对应 $n=2, k=1, \\theta = \\frac{\\pi}{2}$）。C 错误。',
      },
      {
        id: 'step-3',
        title: '求从 $A$ 射入到从 $C$ 射出的最短时间对应速度（D 项）',
        scorePoint: '1 分',
        derivation:
          '从 $A$ 射入并从 $C$ 点**射出**，需要经历 $n$ 段内弧与 $(n - 1)$ 段外弧，总推进方位角满足：\n$$(2n - 1)\\theta = (2k - 1)\\pi \\quad (n, k \\text{ 为正整数})$$\n总时间为：\n$$t = (n - 1)T + \\frac{\\pi - \\theta}{2\\pi}T$$\n因 $0 < \\theta < \\pi$，单段 $n=1$ 时 $(2n-1)\\theta = \\theta < \\pi$ 无解，故至少取 $n = 2$。此时取 $k = 1$ 得 $\\theta = \\frac{\\pi}{3} = 60^\\circ$，对应最短时间 $t_{\\min} = \\frac{4}{3}T$。\n代入几何关系与洛伦兹力公式：\n$$r = R\\tan\\frac{\\theta}{2} = R\\tan 30^\\circ = \\frac{\\sqrt{3}}{3}R$$\n$$qvB = m\\frac{v^2}{r} \\implies v = \\frac{qBr}{m} = \\frac{\\sqrt{3}qBR}{3m}$$\nD 正确。故选 D。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先利用圆形匀强磁场的经典结论：沿直径方向射入，出射方向一定是怎样的？先排掉 A、B。',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '画一次“内弧 + 外弧”，设内弧对应的圆形边界圆心角为 $\\theta$，则粒子在内、外磁场中各自偏转多少度？两角之和是多少？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '从 $A$ 射入到从 $C$ **射出**，需要的是 $n$ 段内弧配 $(n-1)$ 段外弧。为什么 $n=1$ 不可能从 $C$ 点射出？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '最小正整数 $n=2$ 时，推进角 $3\\theta = \\pi$ 得出 $\\theta = 60^\\circ$，用 $\\tan\\frac{\\theta}{2} = \\frac{r}{R}$ 算速度 $v$ 吧。',
      },
    ],
    microVariant: {
      title: '微变式：从 $A$ 射入到第二次从 $C$ 射入',
      statement: '若把 D 项中的“从 $C$ 点射出”改为“从 $C$ 点沿 $CA$ 方向射入”，且用时最短，则 $\\theta$ 应为多大？',
      oralRequirement: '口述：此时推进的总方位角方程怎么写？最小 $n$ 是多少？',
      referenceApproach:
        '从 $C$ 点沿 $CA$ 射入需要完成完整周期单元，$n$ 段内弧配 $n$ 段外弧，推进角满足 $2n\\theta = (2k-1)\\pi$。因 $\\theta < \\pi$，取 $n=1, k=1 \\Rightarrow \\theta = \\frac{\\pi}{2} = 90^\\circ$，此时 $r = R$，耗时恰好为 $1$ 个整周期 $T$。',
    },
  },
  coachScript: {
    openingMessage:
      '这是 2024 湖北卷选择题的压轴第 7 题，也是经典的“花瓣轨迹”组合磁场问题。我们先拿下基础：沿圆形磁场半径射入，出射方向有什么特点？能经过圆心 $O$ 吗？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '锁定径向对称性并合并双弧',
        prompt: '设一次内弧所对大圆圆心角为 $\\theta$（$0<\\theta<\\pi$）。内弧偏转 $\\pi-\\theta$，外弧偏转 $\\pi+\\theta$，完成“1 内 + 1 外”耗时是多少？',
        expectedKeywords: ['T', '2π', '2\\pi', '周期', '2πm'],
        successFeedback: '神级化简！两角一加正好消掉 $\\theta$，永远等于 $2\\pi$，耗时恒为 1 个整周期 $T$。',
        diagnostics: {
          missed_condition: '注意圆外磁场与圆内等大反向，所以外弧半径与内弧相同、旋转方向相反。',
          wrong_model: '粒子在磁场里偏转速度大小不变，时间只取决于轨迹圆心角之和。',
          tool_conversion_stuck: '把内弧偏转角 $(\\pi - \\theta)$ 和外弧偏转角 $(\\pi + \\theta)$ 直接相加。',
          calculation_slip: '$-\\theta$ 和 $+\\theta$ 刚好抵消，结果是 $2\\pi$。',
        },
      },
      {
        id: 'cp-2',
        title: '算出最短时间到达 $C$ 射出的 $\\theta$ 与 $v$',
        prompt: '从 $A$ 入射到从 $C$ 射出需 $(2n-1)\\theta = \\pi$。最小取 $n=2$ 得 $\\theta=60^\\circ$，此时轨迹半径 $r$ 和速度 $v$ 是多少？',
        expectedKeywords: ['D', 'sqrt{3}', '60', 'tan30', '3m'],
        successFeedback: '满分通关！$r = R\\tan 30^\\circ = \\frac{\\sqrt{3}}{3}R$，代入 $v = \\frac{qBr}{m}$ 正好对应选项 D。',
        diagnostics: {
          missed_condition: '因为要从 $C$ 射出而非射入，总推进角是 $(2n-1)\\theta$，而且 $\\theta < \\pi$ 所以 $n=1$ 无解。',
          wrong_model: '直角三角形里 $R$ 是邻边、$r$ 是对边，半角是 $\\frac{\\theta}{2} = 30^\\circ$。',
          tool_conversion_stuck: '先用 $r = R\\tan 30^\\circ$ 求半径，再代回 $qvB = m\\frac{v^2}{r}$。',
          calculation_slip: '检查 $\\tan 30^\\circ = \\frac{\\sqrt{3}}{3}$ 不要错写成 $\\sqrt{3}$。',
        },
      },
    ],
    closingSummary: [
      '圆形匀强磁场具有“径向入必径向出”的刚性几何约束，且轨迹半径满足 $\\tan\\frac{\\theta}{2} = \\frac{r}{R}$。',
      '等大反向双磁场下，每对“内弧 + 外弧”偏转角恒为 $2\\pi$，耗时恒为整周期 $T$、方位角固定推进 $2\\theta$。',
      '区分“到达 $C$ 射出”（奇数倍 $\\theta$）与“回到 $A$ 射入”（偶数倍 $\\theta$），取最小正整数 $n$ 即可避开干扰项。',
    ],
    variantQuestion: '若把条件改为“从 $A$ 射入到第一次到达 $C$ 点并沿 $CA$ 方向再次射入”，最短时间是多少个周期？',
  },
}
