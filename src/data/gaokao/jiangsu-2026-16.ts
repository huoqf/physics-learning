import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2026_16: GaokaoProblem = {
  id: 'prob-2026-jiangsu-16',
  subject: 'physics',
  year: 2026,
  province: '江苏',
  paper: '江苏卷',
  questionNumber: 16,
  totalScore: 15,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '双平行光滑细杆双弹簧三球耦合与弹性碰撞二次相遇',
  topic: 'energy-momentum',
  topicLabel: '动量与能量',
  knowledgeIds: ['mechanics-8-5', 'mechanics-8-4', 'mechanics-8-6-2'],
  masterModelId: 'model-momentum-collision',
  difficulty: 5,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/江苏/2026年高考物理试卷（江苏）（教师版）.pdf',
  sourcePages: 'P11–P12',
  diagramId: 'prob-2026-jiangsu-16',
  stem:
    '如图所示，光滑水平面上质量为 $m$ 的小球 $\\text{A}$ 通过两根相同的轻质弹簧分别与质量均为 $\\frac{3}{5}m$ 的小球 $\\text{A}_1$、$\\text{A}_2$ 连接，$\\text{A}_1$、$\\text{A}_2$ 分别套在两根平行的细杆上，细杆固定、光滑且足够长。初始时 $\\text{A}$、$\\text{A}_1$、$\\text{A}_2$ 位于垂直于细杆的直线上且处于静止状态，每根弹簧都处于原长。现有质量为 $M$ 的小球 $\\text{B}$ 以速度 $v_0$ 沿平行于细杆的方向与 $\\text{A}$ 发生弹性正碰。\n' +
    '（1）求 $\\text{A}$ 获得的速度大小 $v_1$；\n' +
    '（2）在弹簧再次恢复原长的过程中，若 $\\text{B}$ 与 $\\text{A}$ 不发生碰撞，求此过程中每根弹簧的最大弹性势能 $E_{p\\max}$；\n' +
    '（3）在弹簧再次恢复原长时，若 $\\text{B}$ 又恰能与 $\\text{A}$ 碰撞，求 $\\text{A}$、$\\text{B}$ 两球的质量之比 $\\frac{m}{M}$。',
  officialAnswer:
    '（1）$v_1 = \\frac{2M}{M + m}v_0$；\n' +
    '（2）$E_{p\\max} = \\frac{6mM^2 v_0^2}{11(M + m)^2}$；\n' +
    '（3）$\\frac{m}{M} = \\frac{1}{11}$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 江苏卷教师版 .pdf（P11–P12）+ 公开原卷交叉核对 + 独立动量守恒、机械能守恒与质心等位移验算确认。',
  targetAnimation: {
    animId: 'anim-spring-blocks',
    presetParams: { mA_spring: 2, mB_spring: 3, v0_spring: 5, k_spring: 20, connectionMode_spring: 0 },
    presetDescription: '载入弹簧-双滑块耦合仿真，直观观察共速时刻弹簧弹性势能最大与动量守恒规律',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '一维完全弹性正碰',
          textbookModule: '选择性必修一 · 弹性碰撞与非弹性碰撞',
          coreIdea: '碰撞瞬间弹簧弹力尚为零，只涉及 B 和 A 两球：动量守恒 + 机械能守恒得 $v_1 = \\frac{2M}{M+m}v_0$，$v_2 = \\frac{M-m}{M+m}v_0$。',
          knowledgeId: 'mechanics-8-5',
        },
        {
          name: '弹簧耦合系统共速最大弹性势能',
          textbookModule: '选择性必修一 · 弹簧-双滑块',
          coreIdea: '沿细杆方向系统不受外力，动量守恒！当 $\\text{A}$、$\\text{A}_1$、$\\text{A}_2$ 沿杆速度相等（$v_{\\text{共}} = \\frac{5}{11}v_1$）时两根弹簧同时达最大形变，由机械能守恒除以 $2$ 得**每根**弹簧最大弹性势能。',
          knowledgeId: 'mechanics-8-6-2',
          animId: 'anim-spring-blocks',
          animParams: { mA_spring: 2, mB_spring: 3, v0_spring: 5, k_spring: 20, connectionMode_spring: 0 },
          animLabel: '打开弹簧双滑块动画',
        },
        {
          name: '质心位置守恒与累计动量求和',
          textbookModule: '选择性必修一 · 动量守恒定律',
          coreIdea: '任意时刻沿杆方向系统总动量恒等于 $mv_1$，乘以时间累加得 $mv_1 t = mx_A + \\frac{6}{5}mx_{A_1}$；再次恢复原长时三球共线（$x_A = x_{A_1} = x$），立刻解出 $x = \\frac{5}{11}v_1 t = v_2 t$！',
          knowledgeId: 'mechanics-8-4',
        },
      ],
      stitchingPoints: [
        '沿细杆方向的细杆支持力垂直于杆（零水平分量），故 $\\text{A}$、$\\text{A}_1$、$\\text{A}_2$ 三球沿杆方向动量严格守恒——把二维对称系统降维成完美的一维“A + (A₁+A₂)”人船/双滑块模型！',
      ],
      disguises: [
        '第（2）问求的是“**每根**弹簧的最大弹性势能”，极易忘记把总势能除以 $2$；第（3）问完全不知道弹簧劲度系数 $k$ 和时间 $t$，却能靠累计动量方程一秒消掉时间 $t$！',
      ],
    },
    conditionTable: [
      {
        signal: '碰撞瞬间弹簧处于原长，B 撞 A 弹性正碰',
        triggeredModel: '弹性正碰公式（与 A₁、A₂ 无关）',
        hiddenTrap: '错误地把 A₁、A₂ 的质量算进第一次碰撞',
        firstAction: '写 $v_1 = \\frac{2M}{M+m}v_0$，$v_2 = \\frac{M-m}{M+m}v_0$',
      },
      {
        signal: '求**每根**弹簧的最大弹性势能 $E_{p\\max}$',
        triggeredModel: '沿杆动量守恒 + 机械能守恒',
        hiddenTrap: '忘记两根弹簧平分总势能（漏除 $2$）',
        firstAction: '总质量 $m + \\frac{3}{5}m + \\frac{3}{5}m = \\frac{11}{5}m$，势能项写 $2E_{p\\max}$',
      },
      {
        signal: '在弹簧再次恢复原长时 B 又恰能与 A 碰撞',
        triggeredModel: '累计动量方程 $mv_1 t = \\frac{11}{5}mx$',
        hiddenTrap: '试图用简谐周期硬解而找不到 $k$',
        firstAction: '代入 $x = v_2 t$，两边约去 $t$ 直接解出 $\\frac{m}{M}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：弹性正碰求 A、B 碰后速度',
        scorePoint: '4 分',
        derivation:
          '碰撞时间极短且弹簧原长，碰撞瞬间 $\\text{A}_1$、$\\text{A}_2$ 尚未受力。对 $\\text{B}$、$\\text{A}$ 系统由动量守恒和机械能守恒得：\n' +
          '$$Mv_0 = Mv_2 + mv_1, \\quad \\frac{1}{2}Mv_0^2 = \\frac{1}{2}Mv_2^2 + \\frac{1}{2}mv_1^2$$\n' +
          '联立解得：\n' +
          '$$v_1 = \\frac{2M}{M + m}v_0, \\quad v_2 = \\frac{M - m}{M + m}v_0$$',
      },
      {
        id: 'step-2',
        title: '第（2）问：三球共速求每根弹簧最大弹性势能',
        scorePoint: '5 分',
        derivation:
          '碰后两细杆光滑，沿杆方向 $\\text{A}$、$\\text{A}_1$、$\\text{A}_2$ 系统不受外力，沿杆总动量守恒。总质量为 $m + \\frac{3}{5}m + \\frac{3}{5}m = \\frac{11}{5}m$。\n' +
          '三球共速时两弹簧同时达到最大伸长量，总弹性势能最大：\n' +
          '$$mv_1 = \\frac{11}{5}mv_{\\text{共}} \\implies v_{\\text{共}} = \\frac{5}{11}v_1$$\n' +
          '由机械能守恒（两根完全相同的弹簧各存 $E_{p\\max}$）：\n' +
          '$$\\frac{1}{2}mv_1^2 = \\frac{1}{2}\\cdot\\frac{11}{5}mv_{\\text{共}}^2 + 2E_{p\\max}$$\n' +
          '解得：\n' +
          '$$2E_{p\\max} = \\frac{1}{2}mv_1^2\\left(1 - \\frac{5}{11}\\right) = \\frac{3}{11}mv_1^2 \\implies E_{p\\max} = \\frac{3}{22}mv_1^2 = \\frac{6mM^2 v_0^2}{11(M + m)^2}$$',
      },
      {
        id: 'step-3',
        title: '第（3）问胜负手：由质心匀速运动锁定再次恢复原长时的共同位移 x',
        scorePoint: '6 分',
        isDecisiveMove: true,
        motivation:
          '题目根本没给弹簧劲度系数 $k$，别去算弹簧振动周期！不管过程里弹簧怎么拉怎么缩，三球沿杆系统的总动量永远等于 $mv_1$，**质心永远以 $v_{\\text{共}} = \\frac{5}{11}v_1$ 匀速往前走**。再次恢复原长时三球刚好又排成一条直线，此时 A 的位移就等于质心位移！要恰好追上，只要 $v_2 = v_{\\text{共}}$！',
        derivation:
          '设从第一次碰撞后到两弹簧再次恢复原长所用时间为 $t$。因沿杆方向任意时刻总动量满足 $mv_1 = mv_A + \\frac{6}{5}mv_{A_1}$，对时间累计得：\n' +
          '$$mv_1 t = mx_A + \\frac{6}{5}mx_{A_1}$$\n' +
          '当两弹簧再次恢复原长时，由对称性 $\\text{A}$、$\\text{A}_1$、$\\text{A}_2$ 再次位于垂直于细杆的同一直线上，故 $x_A = x_{A_1} = x$，即：\n' +
          '$$mv_1 t = \\frac{11}{5}mx \\implies x = \\frac{5}{11}v_1 t$$\n' +
          '（期间 $\\text{A}$ 速度始终先大于 $v_{\\text{共}}$ 后再减速，故 $x_A > v_{\\text{共}}t = v_2 t$，不会提前相撞。）\n' +
          '若此时 $\\text{B}$ 又恰能与 $\\text{A}$ 碰撞，则须满足 $x = v_2 t$，即：\n' +
          '$$\\frac{5}{11}\\cdot\\frac{2M}{M + m}v_0 t = \\frac{M - m}{M + m}v_0 t$$\n' +
          '两边约去 $\\frac{v_0 t}{M + m}$ 得 $10M = 11(M - m) \\implies M = 11m$，故：\n' +
          '$$\\frac{m}{M} = \\frac{1}{11}$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '碰撞瞬间',
        prompt: '弹簧处于原长，碰撞瞬间 $\\text{A}_1$、$\\text{A}_2$ 还没来得及被拉动。直接套弹性正碰公式写出 $v_1$ 和 $v_2$。',
      },
      {
        level: 2,
        stage: '最大势能',
        prompt: '三球共速时总质量是多少？算出的总势能别忘了除以 $2$（求的是“每根”弹簧）。',
      },
      {
        level: 3,
        stage: '绕开 k 求位移',
        prompt: '题干没给劲度系数 $k$，说明时间 $t$ 必约掉！想一想：再次恢复原长时三球共线，它们的共同位移 $x$ 等于质心速度 $v_{\\text{共}}$ 乘时间 $t$ 吗？',
      },
    ],
    microVariant: {
      title: '微变式：判断 m = M 时 B 能否二次追上 A',
      statement: '若把球 $\\text{B}$ 换成与 $\\text{A}$ 质量相等（$M = m$），弹簧再次恢复原长时 $\\text{B}$ 能否再次与 $\\text{A}$ 碰撞？',
      oralRequirement: '口述 $M = m$ 时 $v_2$ 的数值与 $\\text{A}$ 运动方向。',
      referenceApproach:
        '$M = m$ 时弹性正碰交换速度，$v_2 = 0$（$\\text{B}$ 静止在原地）；而 $\\text{A}$ 始终沿 $+x$ 向前运动（$x = \\frac{5}{11}v_1 t > 0$），故 $\\text{B}$ 永远无法再次追上 $\\text{A}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道 2026 江苏压轴大题用“沿杆动量守恒 + 质心匀速”做起来简直丝滑！先拿稳前两问。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '求 v₁ 与每根弹簧最大势能',
        prompt: '弹性正碰得 $v_1 = \\frac{2M}{M+m}v_0$。三球总质量 $\\frac{11}{5}m$，求共速 $v_{\\text{共}}$ 和每根弹簧的最大势能 $E_{p\\max}$。',
        expectedKeywords: ['5/11', '6'],
        successFeedback: '漂亮！$v_{\\text{共}} = \\frac{5}{11}v_1$，总势能 $\\frac{3}{11}mv_1^2$，平分到每根弹簧得 $E_{p\\max} = \\frac{6mM^2 v_0^2}{11(M+m)^2}$！',
        diagnostics: {
          missed_condition: '题目问的是“每根”弹簧的最大弹性势能，要除以 $2$。',
          wrong_model: '机械能守恒：$\\frac{1}{2}mv_1^2 = \\frac{1}{2}(\\frac{11}{5}m)v_{\\text{共}}^2 + 2E_{p\\max}$。',
          tool_conversion_stuck: '先得出 $E_{p\\max} = \\frac{3}{22}mv_1^2$，再代入 $v_1$。',
          calculation_slip: '系数化简：$\\frac{3}{22} \\times 4 = \\frac{6}{11}$。',
        },
      },
      {
        id: 'cp-2',
        title: '求二次碰撞的质量比 m/M',
        prompt: '恢复原长时三球共线，共同位移 $x = v_{\\text{共}}t = \\frac{5}{11}v_1 t$。令 $x = v_2 t$，解出 $\\frac{m}{M}$。',
        expectedKeywords: ['1/11'],
        successFeedback: '满分通关！$10M = 11(M - m) \\implies \\frac{m}{M} = \\frac{1}{11}$！',
        diagnostics: {
          missed_condition: '不需要知道弹簧劲度系数 $k$，两边时间 $t$ 直接约掉。',
          wrong_model: '代入 $v_1 = \\frac{2M}{M+m}v_0$ 和 $v_2 = \\frac{M-m}{M+m}v_0$。',
          tool_conversion_stuck: '化简为 $\\frac{10M}{11} = M - m$。',
          calculation_slip: '注意题问是 $\\frac{m}{M} = \\frac{1}{11}$，不是 $11$。',
        },
      },
    ],
    closingSummary: [
      '第一，光滑平行细杆的弹力垂直于杆，沿杆方向三球总动量严格守恒。',
      '第二，求“每根弹簧”的最大势能时一定记住除以 $2$。',
      '第三，没有给劲度系数 $k$ 时果断用累计动量（质心匀速），恢复原长三球共线时 $x_A = v_{\\text{共}}t$。',
    ],
    variantQuestion:
      '如果 $M = m$，口述碰撞后 $\\text{B}$ 球静止在原地，弹簧恢复原长时 $\\text{B}$ 还能撞上 $\\text{A}$ 吗？',
  },
}
