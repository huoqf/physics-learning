import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2023_15: GaokaoProblem = {
  id: 'prob-2023-hubei-15',
  subject: 'physics',
  year: 2023,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 15,
  totalScore: 18,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '匀强磁场中双带电粒子周期性弹性正碰与双态循环',
  topic: 'magnetism-fields',
  topicLabel: '磁场与组合场',
  knowledgeIds: ['electricity-3-3', 'mechanics-8-5', 'mechanics-8-4'],
  masterModelId: 'model-cyclotron-magnetic',
  difficulty: 5,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2023年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P20–P23',
  diagramId: 'prob-2023-hubei-15',
  stem:
    '如图所示，空间存在磁感应强度大小为 $B$、垂直于 $xOy$ 平面向里的匀强磁场。$t = 0$ 时刻，一带正电粒子甲从点 $P(2a, 0)$ 沿 $y$ 轴正方向射入，第一次到达点 $O$ 时与运动到该点的带正电粒子乙发生正碰。碰撞后，粒子甲的速度方向反向、大小变为碰前的 $3$ 倍，粒子甲运动一个圆周时，粒子乙刚好运动了两个圆周。已知粒子甲的质量为 $m$，两粒子所带电荷量均为 $q$。假设所有碰撞均为弹性正碰，碰撞时间忽略不计，碰撞过程中不发生电荷转移，不考虑重力和两粒子间库仑力的影响。求：\n' +
    '（1）第一次碰撞前粒子甲的速度大小；\n' +
    '（2）粒子乙的质量和第一次碰撞后粒子乙的速度大小；\n' +
    '（3）$t = \\frac{18\\pi m}{qB}$ 时刻粒子甲、乙的位置坐标，及从第一次碰撞到 $t = \\frac{18\\pi m}{qB}$ 的过程中粒子乙运动的路程。（本小问不要求写出计算过程，只写出答案即可）',
  officialAnswer:
    '（1）$\\frac{qBa}{m}$；\n' +
    '（2）$m_{\\text{乙}} = \\frac{1}{2}m$，$v_{\\text{乙}1} = \\frac{3qBa}{m}$；\n' +
    '（3）甲 $(-6a, 0)$，乙 $(0, 0)$，路程 $67\\pi a$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2023 湖北卷解析卷 .docx（P20–P23）+ 公开原卷交叉核对 + 独立动量/周期验算确认；已剔除早期网络整理版 PDF 第（3）问误印为 (2a, 0) 与 75πa/2 的错误答案。',
  targetAnimation: {
    animId: 'anim-charge-in-bfield',
    presetParams: {
      mode: 0,
      boundaryType: 0,
      dynamicType: 0,
      q: 1,
      m: 1,
      v: 12,
      B: 1.2,
      bDirection: 1,
      theta: 90,
      magneticWidth: 5,
      magneticRadius: 4,
      showGeometry: 1,
      showArc: 1,
      showEnvelope: 0,
    },
    presetDescription:
      '载入带电粒子在匀强磁场中运动仿真（垂直向里磁场），观察正电荷垂直射入时的偏转方向、半径与周期特性',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '洛伦兹力提供向心力与回旋周期',
          textbookModule: '选择性必修二 · 带电粒子在匀强磁场中的运动',
          coreIdea:
            '半径 $r = \\frac{mv}{qB}$、周期 $T = \\frac{2\\pi m}{qB}$ 与速率无关。因此质量为一半的乙粒子，无论碰后速度怎么变，周期永远是甲的一半。',
          knowledgeId: 'electricity-3-3',
          animId: 'anim-charge-in-bfield',
          animParams: {
            mode: 0,
            boundaryType: 0,
            dynamicType: 0,
            q: 1,
            m: 1,
            v: 12,
            B: 1.2,
            bDirection: 1,
            theta: 90,
            magneticWidth: 5,
            magneticRadius: 4,
            showGeometry: 1,
            showArc: 1,
            showEnvelope: 0,
          },
          animLabel: '打开磁场圆周运动动画',
        },
        {
          name: '一维弹性正碰与可逆双态',
          textbookModule: '选择性必修一 · 动量守恒与碰撞',
          coreIdea:
            '弹性正碰同时满足动量守恒和相对速度等大反向（$v_{1} + v_{1}\' = v_{2} + v_{2}\'$）；速度组在相邻两次碰撞之间完全可逆循环！',
          knowledgeId: 'mechanics-8-5',
          animId: 'anim-collision',
          animParams: { m1: 2, v1: 1, m2: 1, v2: -5, isElastic: 1, advancedMode: 0 },
          animLabel: '打开弹性正碰动画',
        },
      ],
      stitchingPoints: [
        '周期比 $T_{\\text{甲}} = 2T_{\\text{乙}}$ 锁定了两大铁律：质量比 $m_{\\text{乙}} = \\frac{1}{2}m$，以及每次碰撞后甲转 1 圈、乙恰好转 2 圈，双方必然在原点 $O$ 准时重逢！',
        '弹性正碰具有时间可逆性：第 2 次碰撞把速度组原封不动还原成第 1 次碰撞前的状态（只是左右半平面角色互换），从而把 9 次碰撞塌缩成“奇态 / 偶态”交替循环。',
      ],
      disguises: [
        '问到 $t = \\frac{18\\pi m}{qB}$（共发生 9 次碰撞），看似计算量吓人，其实每两秒（$\\Delta t = \\frac{2\\pi m}{qB}$）一个完全相同的碰撞间隔，只需算清奇数态和偶数态各 4 段 + 最后半周期。',
      ],
    },
    conditionTable: [
      {
        signal: '甲从 $P(2a,0)$ 沿 $+y$ 射入，第一次到达 $O(0,0)$',
        triggeredModel: '半圆轨迹定半径与周期',
        hiddenTrap: '直径是 $2a$ 所以半径 $r_{\\text{甲}0} = a$；到达 $O$ 点时速度方向转为 $-y$，历时半个周期 $t_1 = \\frac{\\pi m}{qB}$',
        firstAction: '由 $qv_{\\text{甲}0}B = m\\frac{v_{\\text{甲}0}^2}{a}$ 求 $v_{\\text{甲}0}$，标出第一次碰撞时刻 $t_1 = \\frac{\\pi m}{qB}$',
      },
      {
        signal: '甲运动一个圆周时乙刚好运动两个圆周，均带正电 $q$',
        triggeredModel: '周期公式反解质量比',
        hiddenTrap: '周期与速度无关，所以 $T_{\\text{甲}} = 2T_{\\text{乙}}$ 直接锁定 $m_{\\text{乙}} = \\frac{1}{2}m$',
        firstAction: '写 $\\frac{T_{\\text{甲}}}{T_{\\text{乙}}} = \\frac{m}{m_{\\text{乙}}} = 2 \\implies m_{\\text{乙}} = \\frac{1}{2}m$',
      },
      {
        signal: '所有碰撞均为弹性正碰，碰后甲反向、大小变 3 倍',
        triggeredModel: '弹性碰撞可逆双态循环',
        hiddenTrap: '取 $-y$ 为正方向时，碰后甲速度是 $v_{\\text{甲}1} = -3v_{\\text{甲}0}$，切勿漏掉负号',
        firstAction: '联立动量守恒与 $v_{\\text{甲}0} + v_{\\text{甲}1} = v_{\\text{乙}0} + v_{\\text{乙}1}$ 求出 $v_{\\text{乙}0}$ 与 $v_{\\text{乙}1}$',
      },
      {
        signal: '求 $t = \\frac{18\\pi m}{qB}$ 时位置与从第一次碰撞起的乙路程',
        triggeredModel: '碰撞时刻计数 + 奇偶态分段',
        hiddenTrap: '第一次碰撞在 $t_1 = \\frac{\\pi m}{qB}$，之后每隔 $\\frac{2\\pi m}{qB}$ 碰一次，到 $t = \\frac{18\\pi m}{qB}$ 共有 9 次碰撞（4 段奇 + 4 段偶 + 最后 $\\frac{\\pi m}{qB}$）',
        firstAction: '写出碰撞时刻数列 $t_k = \\frac{(2k-1)\\pi m}{qB}$，定位最后一次碰撞为 $t_9 = \\frac{17\\pi m}{qB}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：由半圆几何求第一次碰前甲的速度',
        scorePoint: '4 分',
        derivation:
          '粒子甲带正电、磁场向里，从 $P(2a, 0)$ 沿 $+y$ 方向射入，由左手定则向 $-x$ 方向偏转，经半个圆周到达原点 $O(0,0)$，故轨道半径 $r_{\\text{甲}0} = a$，到达 $O$ 点时速度方向沿 $-y$ 方向，历时 $t_1 = \\frac{T_{\\text{甲}}}{2} = \\frac{\\pi m}{qB}$。\n' +
          '由洛伦兹力提供向心力：\n' +
          '$$qv_{\\text{甲}0}B = m\\frac{v_{\\text{甲}0}^2}{a} \\implies v_{\\text{甲}0} = \\frac{qBa}{m}$$',
      },
      {
        id: 'step-2',
        title: '第（2）问：周期比定乙质量 + 弹性正碰定乙速度',
        scorePoint: '8 分',
        derivation:
          '由 $T = \\frac{2\\pi m}{qB}$ 及 $T_{\\text{甲}} = 2T_{\\text{乙}}$（两粒子电荷量均为 $q$）得：\n' +
          '$$\\frac{m}{m_{\\text{乙}}} = \\frac{T_{\\text{甲}}}{T_{\\text{乙}}} = 2 \\implies m_{\\text{乙}} = \\frac{1}{2}m$$\n' +
          '取 $-y$ 方向为正方向，第一次碰撞前后有 $v_{\\text{甲}1} = -3v_{\\text{甲}0}$。弹性正碰同时满足动量守恒与机械能守恒：\n' +
          '$$mv_{\\text{甲}0} + m_{\\text{乙}}v_{\\text{乙}0} = mv_{\\text{甲}1} + m_{\\text{乙}}v_{\\text{乙}1}$$\n' +
          '$$\\frac{1}{2}mv_{\\text{甲}0}^2 + \\frac{1}{2}m_{\\text{乙}}v_{\\text{乙}0}^2 = \\frac{1}{2}mv_{\\text{甲}1}^2 + \\frac{1}{2}m_{\\text{乙}}v_{\\text{乙}1}^2$$\n' +
          '由能量守恒与动量守恒联立可得弹性正碰速度关系 $v_{\\text{甲}0} + v_{\\text{甲}1} = v_{\\text{乙}0} + v_{\\text{乙}1}$，即 $v_{\\text{乙}0} + v_{\\text{乙}1} = -2v_{\\text{甲}0}$；再结合动量守恒 $v_{\\text{乙}1} - v_{\\text{乙}0} = 8v_{\\text{甲}0}$，联立解得：\n' +
          '$$v_{\\text{乙}0} = -5v_{\\text{甲}0}, \\quad v_{\\text{乙}1} = 3v_{\\text{甲}0} = \\frac{3qBa}{m}$$',
      },
      {
        id: 'step-3',
        title: '第（3）问胜负手 1：识别弹性正碰的奇偶双态循环',
        scorePoint: '3 分',
        isDecisiveMove: true,
        motivation:
          '9 次碰撞不可能靠蛮力逐个硬算到天荒地老！只要把第 2 次碰撞后的速度解出来，就会发现甲乙速度恰恰与第 1 次碰撞前反向对称——从此奇数次、偶数次碰撞永远在这两个状态之间来回乒乓！',
        derivation:
          '第一次碰撞发生在 $t_1 = \\frac{\\pi m}{qB}$。此后甲每转 $1$ 圈（$\\Delta t = T_{\\text{甲}} = \\frac{2\\pi m}{qB}$），乙恰好转 $2$ 圈，两粒子必在原点 $O$ 再次迎面正碰。\n' +
          '• **奇数态（第 1、3、5、7、9 次碰撞后）**：$v_{\\text{甲}} = -3v_{\\text{甲}0}$（沿 $+y$ 入左半平面，半径 $r_{\\text{甲}1} = 3a$），$v_{\\text{乙}} = 3v_{\\text{甲}0}$（沿 $-y$ 入右半平面，半径 $r_{\\text{乙}1} = \\frac{1/2\\cdot 3}{1}a = \\frac{3}{2}a$）。两圆仅在 $O$ 点相切，期间不发生其他碰撞；每次间隔内乙转 2 圈，路程为：\n' +
          '$$S_{\\text{奇}} = 2 \\times 2\\pi\\left(\\frac{3}{2}a\\right) = 6\\pi a$$\n' +
          '• **偶数态（第 2、4、6、8 次碰撞后）**：由弹性正碰可逆性，速度完全还原为 $(v_{\\text{甲}0}, -5v_{\\text{甲}0})$（甲沿 $-y$ 入右半平面，半径 $a$；乙沿 $+y$ 入左半平面，半径 $r_{\\text{乙}2} = \\frac{5}{2}a$），期间同样仅在 $O$ 点相切；每次间隔内乙转 2 圈，路程为：\n' +
          '$$S_{\\text{偶}} = 2 \\times 2\\pi\\left(\\frac{5}{2}a\\right) = 10\\pi a$$',
      },
      {
        id: 'step-4',
        title: '第（3）问胜负手 2：精准数出 9 次碰撞与最后半周期终态',
        scorePoint: '3 分',
        isDecisiveMove: true,
        motivation:
          '很多同学错在把 $t = 0 \\to t_1$ 这段乙的路程也加了进去，或者把第 9 次碰撞后的最后半周期算漏。把碰撞时刻 $t_k = (2k-1)\\frac{\\pi m}{qB}$ 列出来，一目了然！',
        derivation:
          '碰撞时刻依次为 $t_1 = \\frac{\\pi m}{qB}$、$t_2 = \\frac{3\\pi m}{qB}$、$\\cdots$、$t_9 = \\frac{17\\pi m}{qB}$。\n' +
          '在 $t_9 = \\frac{17\\pi m}{qB}$ 到 $t = \\frac{18\\pi m}{qB}$ 的最后 $\\Delta t = \\frac{\\pi m}{qB} = \\frac{1}{2}T_{\\text{甲}} = T_{\\text{乙}}$ 内，系统处于**奇数态**：\n' +
          '• 甲沿 $+y$ 以半径 $3a$ 进入左半平面运动**半周**，到达 $(-6a, 0)$；\n' +
          '• 乙沿 $-y$ 以半径 $\\frac{3}{2}a$ 进入右半平面运动**整整一周**，回到 $(0, 0)$，此段路程为 $S_0 = 2\\pi\\left(\\frac{3}{2}a\\right) = 3\\pi a$。\n' +
          '从第一次碰撞（$t_1$）到 $t = \\frac{18\\pi m}{qB}$，包含 $4$ 段奇数态、$4$ 段偶数态与最后 $1$ 段 $S_0$，故乙的总路程为：\n' +
          '$$S = 4 \\times 6\\pi a + 4 \\times 10\\pi a + 3\\pi a = 67\\pi a$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '几何定速度',
        prompt: '甲从 $(2a,0)$ 沿 $+y$ 射入，第一次到原点 $O$ 走了半圆，轨道半径是多少？到达 $O$ 点时速度朝哪个方向？',
      },
      {
        level: 2,
        stage: '质量与碰撞',
        prompt: '磁场中周期 $T = \\frac{2\\pi m}{qB}$ 与速率无关。甲转一圈乙转两圈直接给出了什么质量比？再联立弹性正碰求 $v_{\\text{乙}1}$。',
      },
      {
        level: 3,
        stage: '双态循环',
        prompt: '试算一下第 2 次碰撞后的甲、乙速度——是不是刚好还原成第 1 次碰撞前的大小与方向？之后每次碰撞间隔 $\\frac{2\\pi m}{qB}$ 内乙各走了多少路程？',
      },
      {
        level: 4,
        stage: '终点定位',
        prompt: '第 1 次碰撞在 $t_1 = \\frac{\\pi m}{qB}$，那第 9 次在什么时候？最后剩下的 $\\frac{\\pi m}{qB}$ 里甲走了几圈、乙走了几圈？',
      },
    ],
    microVariant: {
      title: '把终点时刻改为 t = 16πm/(qB)',
      statement:
        '其他条件完全不变，只将第（3）问中的时刻改为 $t = \\frac{16\\pi m}{qB}$。',
      oralRequirement:
        '请口述：此时刚过第几次碰撞？甲、乙分别停在哪个坐标点？乙从第 1 次碰撞到该时刻的路程是多少？',
      referenceApproach:
        '第 8 次碰撞在 $t_8 = \\frac{15\\pi m}{qB}$，之后进入偶数态；剩下 $\\frac{\\pi m}{qB}$ 内甲走半圈到 $(2a, 0)$，乙走 1 圈回 $(0, 0)$（路程 $5\\pi a$）；总路程为 $4\\times 6\\pi a + 3\\times 10\\pi a + 5\\pi a = 59\\pi a$。',
    },
  },
  coachScript: {
    openingMessage:
      '2023 湖北压轴第 15 题把磁场圆周和弹性碰撞焊在一起，看似要算 9 次碰撞，其实暗藏极其优雅的“奇偶双态循环”。我们一起把它拆穿！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '求碰前甲速度与乙质量',
        prompt: '甲从 $(2a,0)$ 经半圆到 $O$ 点，半径是多少？甲转 1 圈乙转 2 圈，说明 $m_{\\text{乙}}$ 等于多少？',
        expectedKeywords: ['a', '1/2', '0.5', 'm/2'],
        successFeedback: '精准！半径 $r_{\\text{甲}0} = a$，由周期公式 $T = \\frac{2\\pi m}{qB}$ 直接锁定 $m_{\\text{乙}} = \\frac{1}{2}m$。',
        diagnostics: {
          missed_condition: '“甲运动一个圆周时乙刚好运动两个圆周”，说明 $T_{\\text{甲}} = 2T_{\\text{乙}}$。',
          wrong_model: '周期只和 $m, q, B$ 有关，与速度无关；两粒子电荷量相同。',
          tool_conversion_stuck: '由 $P(2a,0)$ 到 $O(0,0)$ 是直径 $2a$，故半径为 $a$。',
          calculation_slip: '$T_{\\text{甲}}/T_{\\text{乙}} = m/m_{\\text{乙}} = 2 \\implies m_{\\text{乙}} = m/2$。',
        },
      },
      {
        id: 'cp-2',
        title: '弹性正碰求第一次碰后乙速度',
        prompt: '取 $-y$ 为正方向，甲碰前 $v_{\\text{甲}0}$、碰后 $-3v_{\\text{甲}0}$。用弹性正碰条件算出碰前、碰后乙的速度分别是 $v_{\\text{甲}0}$ 的多少倍？',
        expectedKeywords: ['-5', '3'],
        successFeedback: '太棒了！碰前 $v_{\\text{乙}0} = -5v_{\\text{甲}0}$，碰后 $v_{\\text{乙}1} = 3v_{\\text{甲}0} = \\frac{3qBa}{m}$！',
        diagnostics: {
          missed_condition: '碰后甲速度“方向反向、大小变 3 倍”，取碰前为正时碰后必须写 $-3v_{\\text{甲}0}$。',
          wrong_model: '弹性正碰联立动量守恒与相对速度关系 $v_{\\text{甲}0} + v_{\\text{甲}1} = v_{\\text{乙}0} + v_{\\text{乙}1}$ 最快。',
          tool_conversion_stuck: '代入 $m_{\\text{乙}} = m/2$，得 $v_{\\text{乙}1} - v_{\\text{乙}0} = 8v_{\\text{甲}0}$ 与 $v_{\\text{乙}1} + v_{\\text{乙}0} = -2v_{\\text{甲}0}$。',
          calculation_slip: '两式相加除以 2 得 $v_{\\text{乙}1} = 3v_{\\text{甲}0}$，相减除以 2 得 $v_{\\text{乙}0} = -5v_{\\text{甲}0}$。',
        },
      },
      {
        id: 'cp-3',
        title: '奇偶双态循环与终态坐标',
        prompt: '第 1 次碰撞在 $\\frac{\\pi m}{qB}$，每 $\\frac{2\\pi m}{qB}$ 再碰一次。到 $\\frac{18\\pi m}{qB}$ 刚过第 9 次碰撞（奇数态），甲、乙位置和乙总路程各是多少？',
        expectedKeywords: ['-6a', '67'],
        successFeedback: '硬核满分通关！甲 $(-6a, 0)$、乙 $(0, 0)$，乙从第一次碰撞起共走 $4\\times 6\\pi a + 4\\times 10\\pi a + 3\\pi a = 67\\pi a$！',
        diagnostics: {
          missed_condition: '题目问的是“从第一次碰撞到 $t = \\frac{18\\pi m}{qB}$”的路程，不含 $0 \\to t_1$ 段。',
          wrong_model: '奇数态甲速度 $-3v_{\\text{甲}0}$ 入左半平面（半径 $3a$），乙速度 $3v_{\\text{甲}0}$ 入右半平面（半径 $1.5a$）。',
          tool_conversion_stuck: '第 9 次碰撞在 $17\\pi m/(qB)$，剩下 $\\pi m/(qB)$ 里甲走半圆、乙走满 1 圈。',
          calculation_slip: '4 段奇态 $24\\pi a$ + 4 段偶态 $40\\pi a$ + 最后 1 圈 $3\\pi a = 67\\pi a$。',
        },
      },
    ],
    closingSummary: [
      '磁场中多粒子周期性碰撞，永远先抓周期比 $T_1/T_2 = (m_1/q_1)/(m_2/q_2)$——只要成整数比，就能锁定重逢位置。',
      '弹性正碰在速度反转意义下天然可逆，遇到很多次碰撞时先算第 2 次，多半直接还原成循环。',
      '算累计路程前先写出碰撞时刻数列 $t_k$，严防把首段未碰撞时间混入或漏掉最后半个周期。',
    ],
    variantQuestion:
      '若仅将粒子乙改为带负电 $-q$，且第一次在 $O$ 点碰后甲、乙速度方向仍与原题相同（甲沿 $+y$、乙沿 $-y$），两粒子碰后圆周轨迹会分居左右半平面，还是落入同一侧半平面？请用左手定则口述判断。',
  },
}
