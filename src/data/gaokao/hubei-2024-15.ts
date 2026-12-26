import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2024_15: GaokaoProblem = {
  id: 'prob-2024-hubei-15',
  subject: 'physics',
  year: 2024,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 15,
  totalScore: 18,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '圆弧导轨金属棒切割与金属圆环双体电磁感应',
  topic: 'electromagnetic-induction',
  topicLabel: '电磁感应',
  knowledgeIds: ['electricity-4-5', 'electricity-4-6', 'mechanics-7-5'],
  masterModelId: 'model-induction-dual-rods',
  difficulty: 5,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/2024/2024_物理_湖北_解析版.pdf',
  sourcePages: 'P8',
  diagramId: 'prob-2024-hubei-15',
  stem:
    '如图所示，两足够长平行金属直导轨 $MN$、$PQ$ 的间距为 $L$，固定在同一水平面内，直导轨在左端 $M$、$P$ 点分别与两条竖直固定、半径为 $L$ 的 $\\frac{1}{4}$ 圆弧导轨相切。$MP$ 连线与直导轨垂直，其左侧无磁场，右侧存在磁感应强度大小为 $B$、方向竖直向下的匀强磁场。长为 $L$、质量为 $m$、电阻为 $R$ 的金属棒 $ab$ 跨放在两圆弧导轨的最高点。质量为 $2m$、电阻为 $6R$ 的均匀金属丝制成一个半径为 $L$ 的圆环，水平放置在两直导轨上，其圆心到两直导轨的距离相等。忽略导轨的电阻、所有摩擦以及金属环的可能形变，金属棒、金属环均与导轨始终接触良好，重力加速度大小为 $g$。现将金属棒 $ab$ 由静止释放，求：\n' +
    '（1）$ab$ 刚越过 $MP$ 时产生的感应电动势大小；\n' +
    '（2）金属环刚开始运动时的加速度大小；\n' +
    '（3）为使 $ab$ 在整个运动过程中不与金属环接触，金属环圆心初始位置到 $MP$ 的最小距离。',
  officialAnswer:
    '（1）$E = BL\\sqrt{2gL}$；\n' +
    '（2）$a = \\frac{B^2L^2\\sqrt{2gL}}{3mR}$；\n' +
    '（3）$d_{\\min} = \\frac{mR\\sqrt{2gL}}{B^2L^2} + L$。',
  answerAnchorStatus: 'official_with_pdf_typo_fixed',
  answerAnchorNote:
    '基于本地网络整理版 PDF 核阅 + 公开原卷交叉核对 + 独立物理验算；原 PDF 解析第（2）（3）问中手写将 $m$ 误作 $M$、$L$ 误作 $l$，已统一修正为题干符号 $m$ 与 $L$。',
  targetAnimation: {
    animId: 'anim-induction-dual-rods',
    presetParams: { scenario: 0, massA: 0.2, massB: 0.4, fieldB: 1.0, railL: 0.5, resSum: 1.0, initialV0: 6.0 },
    presetDescription: '载入电磁感应双杆模型仿真，观察双体受等大反向安培力后的动量守恒与共速收敛过程',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '机械能守恒 + 动生电动势',
          textbookModule: '必修二 + 选择性必修二',
          coreIdea: '金属棒从 $\\frac{1}{4}$ 圆弧最高点下落高度 $L$ 得 $v_0 = \\sqrt{2gL}$，进入磁场瞬间 $E = BLv_0$。',
          knowledgeId: 'electricity-4-5',
          animId: 'anim-induction-single-rod',
          animParams: { startMechanism: 0, driveForce: 1.2, magneticB: 1.0, resistance: 1.5, rodMass: 0.2, railSpacing: 0.8 },
          animLabel: '打开单杆切割动画',
        },
        {
          name: '圆弧几何截弦与并联等效电阻',
          textbookModule: '必修三 · 电路与电阻并联',
          coreIdea: '半径 $L$ 的圆环放在间距 $L$ 的对称导轨上，截出两段 $60^\\circ$ 圆弧并联接入电路，阻值各为 $R$，并联后为 $0.5R$。',
          knowledgeId: 'electricity-2-2',
        },
        {
          name: '自由双杆动量守恒与电荷量法',
          textbookModule: '选择性必修一 + 选择性必修二',
          coreIdea: '棒与环所受安培力等大反向、系统水平动量守恒，且相对位移 $\\Delta x$ 由动量定理 + 电荷量 $q = \\frac{BL\\Delta x}{R_{\\text{总}}}$ 一步求得。',
          knowledgeId: 'electricity-4-6',
          animId: 'anim-induction-dual-rods',
          animParams: { scenario: 0, massA: 0.2, massB: 0.4, fieldB: 1.0, railL: 0.5, resSum: 1.0, initialV0: 6.0 },
          animLabel: '打开双杆动量守恒动画',
        },
      ],
      stitchingPoints: [
        '用“两平行导轨截圆环”把几何弦长问题转化为等效并联电阻 $R_{\\text{环}} = 0.5R$ 与等效切割长度 $L$。',
        '用“动量守恒 + 动量定理”的经典双杆耦合，避开变电流加速度变化而直接算出棒环相对位移。',
      ],
      disguises: [
        '把第二根导体棒伪装成“半径为 $L$、电阻 $6R$ 的金属圆环”，同时在问“圆心到 $MP$ 最小距离”时埋下圆环半径 $L$ 的几何加项陷阱。',
      ],
    },
    conditionTable: [
      {
        signal: '金属环半径 $L$、电阻 $6R$、居中置于间距 $L$ 的导轨',
        triggeredModel: '几何弦长定弧角 + 电阻并联',
        hiddenTrap: '电流只走**导轨间的两段 $60^\\circ$ 圆弧**（不是整个圆环！），导轨外侧被短路；每段 $60^\\circ$ 弧占整圆 $1/6$，阻值 $1R$，两段并联得 $0.5R$',
        firstAction: '画出导轨与圆环 4 个交点，标出圆心角 $60^\\circ$，算出 $R_{\\text{环}} = \\frac{R\\cdot R}{R+R} = 0.5R$',
      },
      {
        signal: '忽略所有摩擦、导轨电阻不计',
        triggeredModel: '双体系统动量守恒 + 闭合电路欧姆定律',
        hiddenTrap: '金属环两端导轨间虽是两条圆弧，但其切割有效长度仍等于导轨间距 $L$',
        firstAction: '写总电阻 $R_{\\text{总}} = R + 0.5R = 1.5R$，动量守恒 $mv_0 = (m+2m)v_{\\text{共}}$',
      },
      {
        signal: 'ab 不与金属环接触，求圆心到 MP 最小距离',
        triggeredModel: '安培力冲量与电荷量关联相对位移',
        hiddenTrap: '算出的最小距离 $\\Delta x$ 是棒到圆环**左侧最外缘**的距离，求“圆心”距离必须再加一个圆环半径 $L$',
        firstAction: '对棒列动量定理 $-B\\bar{I}Lt = m(v_{\\text{共}}-v_0)$，代入 $q = \\bar{I}t = \\frac{BL\\Delta x}{R_{\\text{总}}}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：机械能守恒求速度与感应电动势',
        scorePoint: '4 分',
        derivation:
          '金属棒 $ab$ 沿光滑 $\\frac{1}{4}$ 圆弧导轨下滑高度 $L$，机械能守恒：\n' +
          '$$mgL = \\frac{1}{2}mv_0^2 \\implies v_0 = \\sqrt{2gL}$$\n' +
          '刚越过 $MP$ 进入磁场瞬间：\n' +
          '$$E = BLv_0 = BL\\sqrt{2gL}$$',
      },
      {
        id: 'step-2',
        title: '第（2）问胜负手：算清圆环的并联等效电阻 0.5R',
        scorePoint: '6 分',
        isDecisiveMove: true,
        motivation:
          '如果直接把圆环当成“整个 $6R$”或者“左右各一半 $3R$ 并联成 $1.5R$”，就会在第一步算出错误的电流和加速度。因为两根无电阻的直导轨（图中上下两条水平线）是等势线，它们把圆环截成 4 段：落在导轨外侧（上下）的两段圆弧被导轨直接短路，只有跨接在两导轨之间（左右）的两段 $60^\\circ$ 圆弧真正接入回路并联。',
        derivation:
          '圆环半径为 $L$，导轨间距为 $L$ 且圆心居中，故两导轨与圆环交点所对圆心角满足 $\\sin\\frac{\\theta}{2} = \\frac{L/2}{L} = \\frac{1}{2}$，得 $\\theta = 60^\\circ$。\n' +
          '两段 $60^\\circ$ 弧各占全圆周的 $\\frac{1}{6}$，每段电阻为 $\\frac{1}{6}\\times 6R = R$。两段并联等效电阻为 $R_{\\text{环}} = \\frac{R}{2} = 0.5R$。\n' +
          '回路总电阻 $R_{\\text{总}} = R + 0.5R = 1.5R$，初始感应电流 $I = \\frac{E}{1.5R} = \\frac{2BL\\sqrt{2gL}}{3R}$。\n' +
          '金属环受到的安培力（有效长度等于间距 $L$）为 $F = BIL$，故初始加速度为：\n' +
          '$$a = \\frac{F}{2m} = \\frac{B^2L^2\\sqrt{2gL}}{3mR}$$',
      },
      {
        id: 'step-3',
        title: '第（3）问胜负手：动量定理+电荷量一步求相对位移，别忘加半径 L',
        scorePoint: '8 分',
        isDecisiveMove: true,
        motivation:
          '棒和环的速度都在不断变化，加速度也在变，用牛顿第二定律硬算位移会卡死。换成“动量视角”：因为两边导轨无限长且光滑，系统动量守恒直接给终态共速；再把安培力对时间的累积写成 $BLq$，而 $q = \\Delta\\Phi / R_{\\text{总}}$ 只取决于相对位移 $\\Delta x$，瞬间绕开所有变力过程！',
        derivation:
          '最终棒与环共速且回路电流为零，由动量守恒得：\n' +
          '$$mv_0 = (m + 2m)v_{\\text{共}} \\implies v_{\\text{共}} = \\frac{v_0}{3}$$\n' +
          '对金属棒 $ab$ 在整个减速过程中应用动量定理：\n' +
          '$$-BLq = m(v_{\\text{共}} - v_0) = -\\frac{2}{3}mv_0$$\n' +
          '其中流过回路的电荷量 $q = \\frac{\\Delta\\Phi}{R_{\\text{总}}} = \\frac{BL\\Delta x}{1.5R}$。\n' +
          '联立解得棒与环的相对位移：\n' +
          '$$\\Delta x = \\frac{1.5R \\cdot \\frac{2}{3}mv_0}{B^2L^2} = \\frac{mR\\sqrt{2gL}}{B^2L^2}$$\n' +
          '题目要求圆环**圆心**到 $MP$ 的最小距离，需加上圆环半径 $L$：\n' +
          '$$d_{\\min} = \\Delta x + L = \\frac{mR\\sqrt{2gL}}{B^2L^2} + L$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先画俯视图：两根平行导轨放在圆环上面，哪些部分的圆弧被无电阻的直导轨“短路”了？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '圆环半径是 $L$，两条导轨间距是 $L$，求导轨截取的每一段圆弧所对的圆心角是多少度？',
      },
      {
        level: 3,
        stage: '临界与细节防坑',
        prompt: '动量守恒算出共速 $v_{\\text{共}}$ 后，如何不求时间 $t$、不求变加速度，直接把棒的速度变化量与相对位移 $\\Delta x$ 联系起来？',
      },
      {
        level: 4,
        stage: '收尾自检',
        prompt: '最后一步核对审题：题目问的是圆环“最左端”还是圆环“圆心”到 $MP$ 的最小距离？',
      },
    ],
    microVariant: {
      title: '微变式：金属环电阻变为 $6R$ 但导轨间距改为 $\\sqrt{3}L$',
      statement: '保持圆环半径 $L$ 和总电阻 $6R$ 不变，只把两直导轨间距改为 $\\sqrt{3}L$。',
      oralRequirement: '只口述：圆环接入回路的每段圆弧圆心角和并联等效电阻变成多少？',
      referenceApproach:
        '此时 $\\sin\\frac{\\theta}{2} = \\frac{\\sqrt{3}L/2}{L} = \\frac{\\sqrt{3}}{2}$，故每段圆弧圆心角变为 $120^\\circ$（占整圆 $1/3$），每段电阻为 $2R$，并联等效电阻变为 $R$（而不是 $0.5R$）。',
    },
  },
  coachScript: {
    openingMessage:
      '2024 湖北卷这道电磁感应压轴题的伪装非常经典——把第二根导体棒换成了圆环。先过第一关：导轨间距是 $L$，圆环半径也是 $L$，圆环实际接入电路的等效电阻是多少？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '圆环等效并联电阻',
        prompt: '导轨无电阻会把圆环外侧（上下）两段短路，跨接在两导轨之间（左右）的两段圆弧各对多少度圆心角？它们并联后的阻值是多少？',
        expectedKeywords: ['60', '0.5R', 'R/2', '1/2R'],
        successFeedback: '非常棒！这一关挡住了最多考生。',
        diagnostics: {
          missed_condition: '回看“忽略导轨电阻”，两根直导轨各自是等势体，导轨外侧弧段两端电势相等，没有电流。',
          wrong_model: '不是整个 $6R$ 圆环串联，也不是左右两半 $3R$ 并联；而是被两条导轨截出的两段圆弧并联。',
          tool_conversion_stuck: '在俯视图中连接圆心与导轨同侧交点，直角边为 $L/2$、斜边为 $L$，用 $\\sin$ 求半角。',
          calculation_slip: '$60^\\circ$ 占全圆 $1/6$，故每段电阻 $1R$；两段相同电阻并联再除以 2。',
        },
      },
      {
        id: 'cp-2',
        title: '双体共速与电荷量求相对位移',
        prompt: '棒最终不撞上圆环，共速 $v_{\\text{共}}$ 是多少？用什么定理能不求变电流就一步算出相对位移 $\\Delta x$？',
        expectedKeywords: ['v0/3', '动量定理', '电荷量', 'q='],
        successFeedback: '漂亮！算出 $\\Delta x$ 后别忘了加圆环半径 $L$ 才是圆心最小距离。',
        diagnostics: {
          missed_condition: '注意金属环质量是 $2m$、棒质量是 $m$，且两物体受力等大反向、合外力为零。',
          wrong_model: '变力过程中不要套匀变速公式求位移；应借助安培力冲量与磁通量变化量挂钩。',
          tool_conversion_stuck: '先写系统动量守恒 $mv_0 = 3mv_{\\text{共}}$，再对棒写 $-BLq = m(v_{\\text{共}}-v_0)$ 并代入 $q = BL\\Delta x / R_{\\text{总}}$。',
          calculation_slip: '核对系数：$R_{\\text{总}} = 1.5R$ 乘 $\\frac{2}{3}mv_0$ 恰好把分数消成了 $1$！',
        },
      },
    ],
    closingSummary: [
      '无电阻平行导轨跨在金属环上，外侧圆弧被短路，只有导轨间的两段圆弧并联接入回路，等效切割长度仍为间距 $L$。',
      '自由双杆（或棒+环）模型遇到变电流求相对位移，黄金搭档是“动量守恒定终态 + 动量定理配电荷量”。',
      '设问求“圆心最小距离”时，永远要回看几何尺寸，把刚体半径 $L$ 加回相对位移 $\\Delta x$。',
    ],
    variantQuestion: '如果把两直导轨间距改成 $\\sqrt{3}L$，圆环接入电路的两段圆弧圆心角和并联等效电阻各是多少？',
  },
}
