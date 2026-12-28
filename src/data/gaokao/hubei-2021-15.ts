import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2021_15: GaokaoProblem = {
  id: 'prob-2021-hubei-15',
  subject: 'physics',
  year: 2021,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 15,
  totalScore: 15,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '等质量正碰后双物块同入光滑竖直半圆弧轨道',
  topic: 'energy-momentum',
  topicLabel: '功、能与动量',
  knowledgeIds: ['mechanics-5-6', 'mechanics-5-2', 'mechanics-7-2', 'mechanics-7-5', 'mechanics-8-5'],
  masterModelId: 'model-circular-critical',
  difficulty: 4,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2021年高考物理试卷（湖北）（解析卷）.doc',
  sourcePages: 'P16–P18',
  diagramId: 'prob-2021-hubei-15',
  stem:
    '如图所示，一圆心为 $O$、半径为 $R$ 的光滑半圆弧轨道固定在竖直平面内，其下端与光滑水平面在 $Q$ 点相切。在水平面上，质量为 $m$ 的小物块 $A$ 以某一速度向质量也为 $m$ 的静止小物块 $B$ 运动。$A$、$B$ 发生正碰后，$B$ 到达半圆弧轨道最高点时对轨道压力恰好为零，$A$ 沿半圆弧轨道运动到与 $O$ 点等高的 $C$ 点时速度为零。已知重力加速度大小为 $g$，忽略空气阻力。\n' +
    '（1）求 $B$ 从半圆弧轨道飞出后落到水平面的位置到 $Q$ 点的距离；\n' +
    '（2）当 $A$ 由 $C$ 点沿半圆弧轨道下滑到 $D$ 点时，$OD$ 与 $OQ$ 夹角为 $\\theta$，求此时 $A$ 所受力对 $A$ 做功的功率；\n' +
    '（3）求碰撞过程中 $A$ 和 $B$ 损失的总动能。',
  officialAnswer:
    '（1）$2R$；\n' +
    '（2）$mg\\sin\\theta\\sqrt{2gR\\cos\\theta}$；\n' +
    '（3）$\\sqrt{10}mgR$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2021 湖北卷解析卷 .doc（P16–P18）+ 公开原卷交叉核对 + 独立动量、机械能与瞬时功率验算确认。',
  targetAnimation: {
    animId: 'anim-vertical-circular',
    presetParams: { r: 3, v0: 12.2, m: 1, trackType: 0, showAcceleration: 1 },
    presetDescription:
      '载入竖直圆模型（单面轨/绳模型临界演示），观察物块在轨道最高点压力为零时的临界运动特征',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '竖直圆最高点临界 + 平抛落地',
          textbookModule: '必修二 · 圆周运动与抛体运动',
          coreIdea:
            '最高点压力为零即 $v_2\' = \\sqrt{gR}$，再平抛下落 $2R$ 得水平射程 $x = 2R$（与半径成固定倍数关系）。',
          knowledgeId: 'mechanics-5-6',
          animId: 'anim-vertical-circular',
          animParams: { r: 3, v0: 12.2, m: 1, trackType: 0, showAcceleration: 1 },
          animLabel: '打开竖直圆模型动画',
        },
        {
          name: '瞬时功率与圆弧切线投影',
          textbookModule: '必修二 · 功与功率',
          coreIdea:
            '支持力始终垂直速度不做功，仅重力做功；$D$ 点切线速度与竖直方向夹角为 $90^\\circ - \\theta$，故 $P = mgv_D\\sin\\theta$。',
          knowledgeId: 'mechanics-7-2',
        },
        {
          name: '等质量一维非弹性正碰逆推',
          textbookModule: '选择性必修一 · 动量守恒定律',
          coreIdea:
            '先逆推碰后两物块速度 $v_1 = \\sqrt{2gR}$、$v_2 = \\sqrt{5gR}$，等质量动量守恒直接给出 $v_0 = v_1 + v_2$，动能损失巧化为 $mv_1 v_2$。',
          knowledgeId: 'mechanics-8-5',
          animId: 'anim-collision',
          animParams: { m1: 2, v1: 5, m2: 2, v2: 0, isElastic: 0, advancedMode: 0 },
          animLabel: '打开一维碰撞动画',
        },
      ],
      stitchingPoints: [
        '第（3）问巧妙地让两个物块碰后都向右滑上同一圆弧轨道，用“最高点临界”与“等高 $C$ 点静止”分别锁死 $v_2$ 与 $v_1$。',
      ],
      disguises: [
        '平时等质量碰撞常见的是完全弹性交换速度，这题故意设计成非弹性正碰，且问的“$A$ 所受力对 $A$ 做功的功率”暗含支持力功率为零、只需算重力瞬时功率。',
      ],
    },
    conditionTable: [
      {
        signal: '$B$ 到达半圆弧轨道最高点时对轨道压力恰好为零',
        triggeredModel: '单面轨道临界 + 平抛',
        hiddenTrap: '最高点离水平面高度是**直径 $2R$**，不是半径 $R$',
        firstAction: '写 $mg = m\\frac{v_2\'^2}{R}$ 和 $2R = \\frac{1}{2}gt^2$',
      },
      {
        signal: '$A$ 从 $C$ 下滑到 $D$，$OD$ 与 $OQ$ 夹角为 $\\theta$',
        triggeredModel: '机械能守恒 + 瞬时功率',
        hiddenTrap: '从 $C$（水平半径）到 $D$ 下降高度是 $R\\cos\\theta$（不是 $R(1-\\cos\\theta)$）；切线方向与竖直夹角是 $90^\\circ - \\theta$，重力功率含 $\\sin\\theta$',
        firstAction: '写 $mgR\\cos\\theta = \\frac{1}{2}mv_D^2$ 与 $P = mgv_D\\sin\\theta$',
      },
      {
        signal: '质量均为 $m$，$A$、$B$ 正碰后分别到达 $C$ 和最高点',
        triggeredModel: '逆推 + 等质量动量守恒',
        hiddenTrap: '碰后 $A$ 继续向右滑上圆弧（没有反弹），所以 $v_1$ 与 $v_2$ 同向，动量守恒写 $v_0 = v_1 + v_2$',
        firstAction: '分别由机械能守恒算 $v_1 = \\sqrt{2gR}$、$v_2 = \\sqrt{5gR}$，再算 $\\Delta E_k = mv_1 v_2$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：最高点临界速度与平抛水平射程',
        scorePoint: '4 分',
        derivation:
          '$B$ 在最高点对轨道压力为零，重力恰好提供向心力：\n' +
          '$$mg = m\\frac{v_2\'^2}{R} \\implies v_2\' = \\sqrt{gR}$$\n' +
          '离开最高点后做平抛运动，下落高度为 $2R$：\n' +
          '$$2R = \\frac{1}{2}gt^2 \\implies t = 2\\sqrt{\\frac{R}{g}}$$\n' +
          '落到水平面的位置到 $Q$ 点的距离为：\n' +
          '$$x = v_2\' t = \\sqrt{gR} \\cdot 2\\sqrt{\\frac{R}{g}} = 2R$$',
      },
      {
        id: 'step-2',
        title: '第（2）问胜负手：算准下降高度 Rcosθ 与重力功率投影 sinθ',
        scorePoint: '5 分',
        isDecisiveMove: true,
        motivation:
          '问“$A$ 所受力对 $A$ 做功的功率”，先排掉垂直速度不做功的轨道支持力，只剩重力。在圆弧上投影角度极易混淆，画出 $D$ 点半径 $OD$ 与竖直方向夹角 $\\theta$，切线与竖直夹角就是 $90^\\circ - \\theta$。',
        derivation:
          '$A$ 从与圆心 $O$ 等高的 $C$ 点下滑到 $D$ 点，下降高度为 $R\\cos\\theta$。由机械能守恒定律：\n' +
          '$$mgR\\cos\\theta = \\frac{1}{2}mv_D^2 \\implies v_D = \\sqrt{2gR\\cos\\theta}$$\n' +
          '因轨道光滑，支持力始终与速度垂直不做功，仅重力做功；$D$ 点速度沿切线方向，与竖直向下重力的夹角为 $90^\\circ - \\theta$，故总功率等于重力功率：\n' +
          '$$P = mgv_D\\cos(90^\\circ - \\theta) = mgv_D\\sin\\theta = mg\\sin\\theta\\sqrt{2gR\\cos\\theta}$$',
      },
      {
        id: 'step-3',
        title: '第（3）问胜负手：逆推速度后用等质量代数捷径秒解 ΔE_k',
        scorePoint: '6 分',
        isDecisiveMove: true,
        motivation:
          '碰后两物块速度都是带根号的表达式，直接展开 $\\frac{1}{2}mv_0^2 - \\frac{1}{2}mv_1^2 - \\frac{1}{2}mv_2^2$ 前先把 $v_0 = v_1 + v_2$ 代进去，平方项全部抵消，只剩一个干干净净的交叉项 $mv_1 v_2$！',
        derivation:
          '设碰后瞬间 $A$、$B$ 的速度大小分别为 $v_1$、$v_2$（均水平向右）。\n' +
          '对 $B$ 由 $Q$ 到最高点机械能守恒：\n' +
          '$$\\frac{1}{2}mv_2^2 = \\frac{1}{2}mv_2\'^2 + mg\\cdot 2R \\implies v_2 = \\sqrt{5gR}$$\n' +
          '对 $A$ 由 $Q$ 到 $C$ 机械能守恒：\n' +
          '$$\\frac{1}{2}mv_1^2 = mgR \\implies v_1 = \\sqrt{2gR}$$\n' +
          '由等质量正碰动量守恒 $mv_0 = mv_1 + mv_2$ 得 $v_0 = v_1 + v_2$。因此碰撞过程中损失的总动能为：\n' +
          '$$\\Delta E_k = \\frac{1}{2}m(v_1 + v_2)^2 - \\frac{1}{2}mv_1^2 - \\frac{1}{2}mv_2^2 = mv_1 v_2 = m\\sqrt{2gR}\\sqrt{5gR} = \\sqrt{10}mgR$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '临界平抛',
        prompt: '在光滑半圆弧最高点压力为零时 $v_2\' = \\sqrt{gR}$，再平抛下落高度 $2R$，射程是 $R$ 的几倍？',
      },
      {
        level: 2,
        stage: '瞬时功率',
        prompt: '滑到 $D$ 点时哪些力对 $A$ 做功？先算从 $C$ 到 $D$ 的下降高度（$\\theta$ 是 $OD$ 与竖直 $OQ$ 夹角），再看重力与速度的夹角。',
      },
      {
        level: 3,
        stage: '代数化简',
        prompt: '逆推出 $v_1 = \\sqrt{2gR}$、$v_2 = \\sqrt{5gR}$ 后，把 $v_0 = v_1 + v_2$ 代进 $\\Delta E_k$，看看能不能先消掉平方项！',
      },
    ],
    microVariant: {
      title: '若碰后 A、B 粘在一起共同运动',
      statement:
        '其他条件不变，将碰撞改为完全非弹性碰撞，碰后 $A$、$B$ 粘在一起以共同速率滑上圆弧轨道并恰好到达 $C$ 点。',
      oralRequirement:
        '请口述：此时碰前 $A$ 的速度 $v_0\'$ 是多少？碰撞损失的动能占碰前总动能的比例是多少？',
      referenceApproach:
        '共同速率 $v_{\\text{共}} = \\sqrt{2gR}$，等质量完全非弹性碰撞满足 $mv_0\' = 2mv_{\\text{共}} \\implies v_0\' = 2\\sqrt{2gR}$；损失动能占碰前总动能的一半（$50\\%$）。',
    },
  },
  coachScript: {
    openingMessage:
      '这道 2021 湖北第 15 题是经典力学三件套组合：圆周临界平抛 + 瞬时功率 + 等质量碰撞逆推。我们分三关拿下它。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '最高点临界与平抛射程',
        prompt: '$B$ 到达最高点压力恰好为零，飞出后落回水平面，落点到 $Q$ 点的距离是多少？',
        expectedKeywords: ['2R', '2'],
        successFeedback: '正确！$v_2\' = \\sqrt{gR}$、下落时间 $2\\sqrt{R/g}$，水平距离刚好是 $2R$。',
        diagnostics: {
          missed_condition: '最高点离水平面的高度是直径 $2R$。',
          wrong_model: '单面轨道压力为零时重力提供向心力，飞出后做平抛运动。',
          tool_conversion_stuck: '联立 $mg = m\\frac{v^2}{R}$、$2R = \\frac{1}{2}gt^2$ 和 $x = vt$。',
          calculation_slip: '核对代数：$x = \\sqrt{gR}\\cdot 2\\sqrt{R/g} = 2R$。',
        },
      },
      {
        id: 'cp-2',
        title: 'D 点瞬时功率',
        prompt: '$A$ 从等高 $C$ 点滑到 $D$ 点（$OD$ 与竖直 $OQ$ 夹角 $\\theta$），写出速度 $v_D$ 和重力做功的瞬时功率 $P$。',
        expectedKeywords: ['sin', 'cos', '2gR'],
        successFeedback: '精准！$v_D = \\sqrt{2gR\\cos\\theta}$，投影因子是 $\\sin\\theta$，故 $P = mg\\sin\\theta\\sqrt{2gR\\cos\\theta}$。',
        diagnostics: {
          missed_condition: '$\\theta$ 是 $OD$ 与竖直半径 $OQ$ 的夹角，所以 $D$ 比 $C$ 低 $R\\cos\\theta$。',
          wrong_model: '支持力始终垂直速度不做功，仅重力做功，且 $P = mgv_D\\cos(90^\\circ - \\theta) = mgv_D\\sin\\theta$。',
          tool_conversion_stuck: '检查极限：$\\theta = 0^\\circ$（最低点）速度水平，重力功率应为 $0$，对应 $\\sin 0^\\circ = 0$。',
          calculation_slip: '别漏掉根号外的 $\\sin\\theta$ 和根号内的 $\\cos\\theta$。',
        },
      },
      {
        id: 'cp-3',
        title: '碰撞损失总动能',
        prompt: '逆推得 $v_1 = \\sqrt{2gR}$、$v_2 = \\sqrt{5gR}$，等质量动量守恒 $v_0 = v_1 + v_2$，算出损失的总动能 $\\Delta E_k$。',
        expectedKeywords: ['√10', 'sqrt{10}', '10'],
        successFeedback: '满分通关！平方项全抵消，直接得出 $\\Delta E_k = mv_1 v_2 = \\sqrt{10}mgR$！',
        diagnostics: {
          missed_condition: '碰后 $A$、$B$ 质量相等且都向右运动，所以 $v_0 = v_1 + v_2$。',
          wrong_model: '用 $\\Delta E_k = \\frac{1}{2}m(v_1+v_2)^2 - \\frac{1}{2}mv_1^2 - \\frac{1}{2}mv_2^2 = mv_1 v_2$。',
          tool_conversion_stuck: '先分别用机械能守恒求出 $v_1 = \\sqrt{2gR}$ 和 $v_2 = \\sqrt{5gR}$。',
          calculation_slip: '交叉相乘：$m\\sqrt{2gR}\\cdot\\sqrt{5gR} = \\sqrt{10}mgR$。',
        },
      },
    ],
    closingSummary: [
      '沿光滑轨道求“所有力的瞬时功率”，第一步永远是排除始终垂直速度的支持力，只算重力功率。',
      '带角度的功率结果用极限检验最保险：在最低点 $\\theta = 0^\\circ$ 时速度水平，功率必须为零（必含 $\\sin\\theta$）。',
      '等质量一维碰撞逆推动能损失时，记住黄金恒等式 $\\Delta E_k = mv_1 v_2$，既快又零出错。',
    ],
    variantQuestion:
      '如果第（2）问中让 $A$ 从 $C$ 点下滑到 $D$ 点，那么重力做功的瞬时功率在 $\\theta$ 从 $90^\\circ$ 减小到 $0^\\circ$ 的过程中是单调变化还是先增大后减小？请口述判断。',
  },
}
