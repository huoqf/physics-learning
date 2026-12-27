import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2023_14: GaokaoProblem = {
  id: 'prob-2023-hubei-14',
  subject: 'physics',
  year: 2023,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 14,
  totalScore: 16,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '水平半圆挡板摩擦、平抛切入与竖直圆弧轨道最高点临界',
  topic: 'circular-gravitation',
  topicLabel: '圆周与天体',
  knowledgeIds: ['mechanics-5-6', 'mechanics-5-2', 'mechanics-7-3'],
  masterModelId: 'model-circular-critical',
  difficulty: 4,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2023年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P18–P20',
  diagramId: 'prob-2023-hubei-14',
  stem:
    '如图为某游戏装置原理示意图。水平桌面上固定一半圆形竖直挡板，其半径为 $2R$、内表面光滑，挡板的两端 $A$、$B$ 在桌面边缘，$B$ 与半径为 $R$ 的固定光滑圆弧轨道 $\\widehat{CDE}$ 在同一竖直平面内，过 $C$ 点的轨道半径与竖直方向的夹角为 $60^\\circ$。小物块以某一水平初速度由 $A$ 点切入挡板内侧，从 $B$ 点飞出桌面后，在 $C$ 点沿圆弧切线方向进入轨道 $\\widehat{CDE}$ 内侧，并恰好能到达轨道的最高点 $D$。小物块与桌面之间的动摩擦因数为 $\\frac{1}{2\\pi}$，重力加速度大小为 $g$，忽略空气阻力，小物块可视为质点。求：\n' +
    '（1）小物块到达 $D$ 点的速度大小；\n' +
    '（2）$B$ 和 $D$ 两点的高度差；\n' +
    '（3）小物块在 $A$ 点的初速度大小。',
  officialAnswer:
    '（1）$\\sqrt{gR}$；\n' +
    '（2）$0$；\n' +
    '（3）$\\sqrt{3gR}$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2023 湖北卷解析卷 .docx（P18–P20）+ 公开原卷交叉核对 + 独立能量与平抛验算确认。',
  targetAnimation: {
    animId: 'anim-vertical-circular',
    presetParams: { r: 3, v0: 12.5, m: 1, trackType: 0, showAcceleration: 1 },
    presetDescription:
      '载入竖直圆模型（单面轨道/绳模型临界演示），观察物块在轨道最高点满足重力恰好提供向心力的临界状态',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '竖直圆弧轨道最高点临界模型',
          textbookModule: '必修二 · 圆周运动',
          coreIdea:
            '内侧光滑圆弧轨道属单面约束，物块恰好到达最高点 $D$ 时轨道弹力为零，仅重力提供向心力：$mg = m\\frac{v_D^2}{R}$。',
          knowledgeId: 'mechanics-5-6',
          animId: 'anim-vertical-circular',
          animParams: { r: 3, v0: 12.5, m: 1, trackType: 0, showAcceleration: 1 },
          animLabel: '打开竖直圆模型动画',
        },
        {
          name: '平抛运动切入圆弧速度分解',
          textbookModule: '必修二 · 抛体运动',
          coreIdea:
            '平抛水平分速度恒定为 $v_B$；在 $C$ 点沿切线入轨时，速度方向与水平夹角等于半径与竖直方向夹角 $60^\\circ$，故 $v_B = v_C\\cos 60^\\circ$。',
          knowledgeId: 'mechanics-5-2',
          animId: 'anim-projectile',
          animParams: {
            v0x: 10,
            g: 9.8,
            t: 0,
            modelMode: 0,
            inclineAngle: 30,
            airResistance: 0,
            showProjections: 1,
            showTangentMidpoint: 1,
          },
          animLabel: '打开平抛运动动画',
        },
        {
          name: '滑动摩擦力沿曲线路径做功',
          textbookModule: '必修二 · 动能定理',
          coreIdea:
            '挡板光滑无摩擦、弹力始终垂直速度不做功；桌面滑动摩擦力大小恒为 $\\mu mg$、方向始终反向，故做功为 $-\\mu mg\\cdot s_{\\text{弧长}}$。',
          knowledgeId: 'mechanics-7-3',
        },
      ],
      stitchingPoints: [
        '从终点 $D$ 逆向倒推：最高点临界 $v_D \\xrightarrow{\\text{动能定理}} C$ 点速度 $v_C \\xrightarrow{\\text{平抛分解}} B$ 点速度 $v_B \\xrightarrow{\\text{动能定理}} A$ 点速度 $v_A$。',
        '对 $B \\to C \\to D$ 全过程直接列动能定理，$mgH_{BD} = \\frac{1}{2}mv_D^2 - \\frac{1}{2}mv_B^2$ 瞬间算出高度差 $H_{BD} = 0$。',
      ],
      disguises: [
        '用动摩擦因数 $\\mu = \\frac{1}{2\\pi}$ 与挡板半圆弧长 $s = 2\\pi R$ 配出干净的乘积 $\\mu s = R$，专门提醒学生用曲线路程算滑动摩擦力做功。',
        '第（2）问答案恰好为 $0$（$B$ 与 $D$ 等高），极具反直觉震撼感，若不老老实实列动能定理很容易怀疑自己算错了。',
      ],
    },
    conditionTable: [
      {
        signal: '恰好能到达轨道 $\\widehat{CDE}$ 最高点 $D$',
        triggeredModel: '单面轨道最高点临界',
        hiddenTrap: '是轨道内侧单面约束，临界速度为 $\\sqrt{gR}$，绝不是 $0$',
        firstAction: '写 $mg = m\\frac{v_D^2}{R} \\implies v_D = \\sqrt{gR}$',
      },
      {
        signal: '从 $B$ 点水平飞出，在 $C$ 点沿切线入轨，半径与竖直夹角 $60^\\circ$',
        triggeredModel: '平抛速度分解 + 动能定理',
        hiddenTrap: '圆弧切线与**水平**方向夹角才是 $60^\\circ$（切线垂直于半径），所以水平分速度是 $v_C\\cos 60^\\circ$，不是 $\\sin 60^\\circ$',
        firstAction: '先算 $C$ 到 $D$ 高度差 $R(1+\\cos 60^\\circ) = \\frac{3}{2}R$ 求 $v_C$，再用 $v_B = v_C\\cos 60^\\circ$ 求 $v_B$',
      },
      {
        signal: '半圆形挡板半径 $2R$ 内表面光滑，桌面动摩擦因数 $\\mu = \\frac{1}{2\\pi}$',
        triggeredModel: '恒大小反向滑动摩擦力做功',
        hiddenTrap: '摩擦力做功按**路程** $s = \\pi(2R) = 2\\pi R$ 计算，绝不能用直线位移 $4R$',
        firstAction: '列 $-\\mu mg(2\\pi R) = \\frac{1}{2}mv_B^2 - \\frac{1}{2}mv_A^2$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：最高点临界条件',
        scorePoint: '4 分',
        derivation:
          '小物块在光滑圆弧轨道内侧恰好到达最高点 $D$ 时，轨道支持力为 $0$，仅重力提供向心力：\n' +
          '$$mg = m\\frac{v_D^2}{R} \\implies v_D = \\sqrt{gR}$$',
      },
      {
        id: 'step-2',
        title: '第（2）问胜负手：逆推 v_B 后用整体动能定理直出高度差',
        scorePoint: '7 分',
        isDecisiveMove: true,
        motivation:
          '算出 $v_B = \\sqrt{gR}$ 后会惊喜地发现它和 $v_D = \\sqrt{gR}$ 一模一样！立刻对 $B \\to C \\to D$ 整体列动能定理，直接就能得出 $H_{BD} = 0$，无需绕弯分别算平抛下落再减圆弧上升。',
        derivation:
          '过 $C$ 点半径与竖直方向夹角为 $60^\\circ$，故 $C$ 到 $D$ 上升的高度为 $h_{CD} = R + R\\cos 60^\\circ = \\frac{3}{2}R$。\n' +
          '对 $C \\to D$ 过程由动能定理得：\n' +
          '$$-mg\\cdot\\frac{3}{2}R = \\frac{1}{2}mv_D^2 - \\frac{1}{2}mv_C^2 \\implies v_C^2 = gR + 3gR = 4gR \\implies v_C = 2\\sqrt{gR}$$\n' +
          '因 $C$ 点切线与水平方向夹角为 $60^\\circ$，且平抛水平速度不变：\n' +
          '$$v_B = v_C\\cos 60^\\circ = 2\\sqrt{gR}\\times\\frac{1}{2} = \\sqrt{gR}$$\n' +
          '对 $B \\to C \\to D$ 全过程（忽略空气阻力且轨道光滑，仅有重力做功）列动能定理：\n' +
          '$$mgH_{BD} = \\frac{1}{2}mv_D^2 - \\frac{1}{2}mv_B^2 = 0 \\implies H_{BD} = 0$$\n' +
          '（也可交叉核验：$B \\to C$ 平抛下落高度 $h_{BC} = \\frac{(v_C\\sin 60^\\circ)^2}{2g} = \\frac{3gR}{2g} = \\frac{3}{2}R = h_{CD}$，故 $B$、$D$ 等高。）',
      },
      {
        id: 'step-3',
        title: '第（3）问胜负手：沿半圆弧路程计算滑动摩擦力做功',
        scorePoint: '5 分',
        isDecisiveMove: true,
        motivation:
          '物块做曲线运动时切勿套用“位移”算滑动摩擦力做功。桌面摩擦力大小恒定为 $\\mu mg$、方向始终与瞬时速度反向，必须乘以半圆弧轨迹长度 $\\pi\\cdot 2R$。',
        derivation:
          '从 $A$ 到 $B$ 过程中，光滑挡板弹力始终垂直于速度，不做功；仅桌面滑动摩擦力做负功，路程 $s = \\pi\\cdot 2R = 2\\pi R$。由动能定理：\n' +
          '$$-\\mu mgs = \\frac{1}{2}mv_B^2 - \\frac{1}{2}mv_A^2$$\n' +
          '代入 $\\mu = \\frac{1}{2\\pi}$、$s = 2\\pi R$、$v_B = \\sqrt{gR}$：\n' +
          '$$-mgR = \\frac{1}{2}mgR - \\frac{1}{2}mv_A^2 \\implies v_A^2 = 3gR \\implies v_A = \\sqrt{3gR}$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '终点切入',
        prompt: '在光滑圆弧内侧恰好过最高点 $D$，此时轨道对物块的弹力是多少？由此先算出 $v_D$。',
      },
      {
        level: 2,
        stage: '逆推速度',
        prompt: '从 $C$ 到 $D$ 上升的高度是 $R + R\\cos 60^\\circ$，先求 $v_C$；再思考 $C$ 点切线与水平方向的夹角是多少，从而求出 $v_B$。',
      },
      {
        level: 3,
        stage: '全局守恒',
        prompt: '比较一下刚算出的 $v_B$ 和 $v_D$！$B \\to C \\to D$ 只有重力做功，能直接看出 $B$ 和 $D$ 的高度差吗？',
      },
      {
        level: 4,
        stage: '曲线摩擦功',
        prompt: '从 $A$ 到 $B$ 是沿着半径 $2R$ 的半圆运动，滑动摩擦力做功该乘直线距离 $4R$ 还是弧长 $2\\pi R$？',
      },
    ],
    microVariant: {
      title: '若将过 C 点半径与竖直夹角改为 45°',
      statement:
        '其他条件不变，将过 $C$ 点的轨道半径与竖直方向的夹角由 $60^\\circ$ 改为 $45^\\circ$，仍恰好到达最高点 $D$。',
      oralRequirement:
        '请口述：此时 $B$ 点高于 $D$ 点还是低于 $D$ 点？请定性说明比较依据。',
      referenceApproach:
        '$h_{CD} = R(1 + \\frac{\\sqrt{2}}{2})$，故 $v_C^2 = gR(3 + \\sqrt{2})$；$v_B^2 = v_C^2\\cos^2 45^\\circ = gR\\frac{3+\\sqrt{2}}{2} > gR = v_D^2$。由动能定理 $B \\to D$ 动能减小、重力做负功，故 $B$ 点低于 $D$ 点。',
    },
  },
  coachScript: {
    openingMessage:
      '这道 2023 湖北第 14 题是经典的“逆向倒推”力学题：从最高点 $D$ 一路倒推回起点 $A$，每一步都会豁然开朗。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '最高点临界速度',
        prompt: '物块恰好到达光滑圆弧轨道最高点 $D$，此时速度 $v_D$ 等于多少？',
        expectedKeywords: ['gR', '√gR', 'sqrt{gR}'],
        successFeedback: '正确！$v_D = \\sqrt{gR}$，单面轨临界条件稳稳拿下。',
        diagnostics: {
          missed_condition: '物块在轨道内侧“恰好”到达最高点 $D$。',
          wrong_model: '内侧单面圆弧轨道相当于绳模型，最高点支持力为零，重力提供向心力。',
          tool_conversion_stuck: '列式 $mg = m\\frac{v_D^2}{R}$ 解出 $v_D$。',
          calculation_slip: '开根号后是 $\\sqrt{gR}$，别漏掉根号。',
        },
      },
      {
        id: 'cp-2',
        title: '逆推 B 点速度与高度差',
        prompt: '先由 $C \\to D$ 算出 $v_C$，再用平抛切线条件求出 $v_B$，并据此得出 $B$、$D$ 高度差 $H_{BD}$。',
        expectedKeywords: ['2√gR', '√gR', '0'],
        successFeedback: '太漂亮了！$v_C = 2\\sqrt{gR}$、$v_B = \\sqrt{gR} = v_D$，所以高度差 $H_{BD} = 0$，两位置恰好等高！',
        diagnostics: {
          missed_condition: '过 $C$ 点半径与竖直方向夹角 $60^\\circ$，所以 $h_{CD} = R + R\\cos 60^\\circ = \\frac{3}{2}R$。',
          wrong_model: '切线垂直于半径，所以切线与水平夹角是 $60^\\circ$，水平分速度 $v_B = v_C\\cos 60^\\circ$。',
          tool_conversion_stuck: '算出 $v_B$ 后直接对 $B \\to C \\to D$ 用动能定理 $mgH_{BD} = \\frac{1}{2}mv_D^2 - \\frac{1}{2}mv_B^2$。',
          calculation_slip: '$v_C^2 = gR + 3gR = 4gR \\implies v_C = 2\\sqrt{gR}$，$v_B = 2\\sqrt{gR}\\times\\frac{1}{2} = \\sqrt{gR}$。',
        },
      },
      {
        id: 'cp-3',
        title: 'A 到 B 曲线摩擦功求初速度',
        prompt: '沿半径 $2R$ 的光滑半圆挡板滑行时，桌面动摩擦因数 $\\mu = \\frac{1}{2\\pi}$。算出 $A$ 点初速度 $v_A$。',
        expectedKeywords: ['3gR', '√3gR', 'sqrt{3gR}'],
        successFeedback: '满分通关！半圆弧长 $2\\pi R$ 配 $\\mu = \\frac{1}{2\\pi}$ 恰好消掉 $\\pi$，得出 $v_A = \\sqrt{3gR}$。',
        diagnostics: {
          missed_condition: '半圆挡板半径是 $2R$（不是 $R$），内表面光滑所以没有挡板摩擦。',
          wrong_model: '滑动摩擦力始终与瞬时速度反向，做功必须按弧长路程计算，不能用直线位移 $4R$。',
          tool_conversion_stuck: '列式 $-\\mu mg(2\\pi R) = \\frac{1}{2}mv_B^2 - \\frac{1}{2}mv_A^2$。',
          calculation_slip: '代入 $\\mu = \\frac{1}{2\\pi}$ 得 $-mgR = \\frac{1}{2}mgR - \\frac{1}{2}mv_A^2 \\implies v_A = \\sqrt{3gR}$。',
        },
      },
    ],
    closingSummary: [
      '面对“从起点出发最终恰好通过终点”的综合题，逆向倒推永远是最稳最快的主线。',
      '机械能守恒段首尾速度相等时，直接意味着首尾等高，大胆相信公式结果。',
      '滑动摩擦力沿着曲线运动时，做功一定等于 $-\\mu mg \\times \\text{路程}$，看到 $\\mu$ 含 $\\frac{1}{\\pi}$ 就是最强提示。',
    ],
    variantQuestion:
      '如果桌面摩擦因数 $\\mu$ 未知，但给出物块在 $A$ 点初速度为 $2\\sqrt{gR}$ 且最终仍恰好过 $D$ 点，请口述 $\\mu$ 等于多少？',
  },
}
