import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2023_10: GaokaoProblem = {
  id: 'prob-2023-hubei-10',
  subject: 'physics',
  year: 2023,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 10,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'multi-choice',
  title: '斜射入水平平行板电容器的带正电微粒轨迹分析',
  topic: 'electrostatics-circuits',
  topicLabel: '带电粒子在电场中运动',
  knowledgeIds: ['electricity-1-3', 'mechanics-5-3'],
  masterModelId: 'model-alternating-field',
  difficulty: 4,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2023年高考物理试卷（湖北）（解析卷）.docx',
  sourcePages: 'P10–P13',
  diagramId: 'prob-2023-hubei-10',
  stem:
    '一带正电微粒从静止开始经电压 $U_1$ 加速后，射入水平放置的平行板电容器，极板间电压为 $U_2$。微粒射入时紧靠下极板边缘，速度方向与极板夹角为 $45^\\circ$，微粒运动轨迹的最高点到极板左右两端的水平距离分别为 $2L$ 和 $L$，到两极板距离均为 $d$，如图所示。忽略边缘效应，不计重力。下列说法正确的是（ ）\n\nA. $L:d = 2:1$\nB. $U_1:U_2 = 1:1$\nC. 微粒穿过电容器区域的偏转角度的正切值为 $2$\nD. 仅改变微粒的质量或者电荷数量，微粒在电容器中的运动轨迹不变',
  officialAnswer: 'BD',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '2023 年湖北高考物理第 10 题，经文档页面渲染逐页核阅本地 2023 湖北卷解析卷 .docx（P10–P13）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-charge-in-efield',
    presetParams: { U: 150, v0: 15, q: 2, isAC: 0, useGravity: 0 },
    presetDescription:
      '载入带电粒子在匀强电场中运动仿真（不计重力），观察类抛体运动与加速电压、偏转电压的比例关系',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '直线加速与斜抛（类斜抛）正交分解',
          textbookModule: '必修三 · 带电粒子在电场中的运动',
          coreIdea:
            '加速过程 $qU_1 = \\frac{1}{2}mv_0^2$；偏转过程水平匀速、竖直匀减速到最高点再匀加速下降，极板总间距为 $2d$。',
          knowledgeId: 'electricity-1-3',
          animId: 'anim-charge-in-efield',
          animParams: { U: 150, v0: 15, q: 2, isAC: 0, useGravity: 0 },
          animLabel: '打开带电粒子在电场中运动动画',
        },
        {
          name: '斜抛偏角与总偏转角几何关系',
          textbookModule: '必修二 · 抛体运动',
          coreIdea:
            '总偏转角是**出射速度相对于入射速度**的夹角 $\\theta = 45^\\circ + \\alpha$，而不是出射速度与水平极板的夹角 $\\alpha$！',
          knowledgeId: 'mechanics-5-3',
        },
      ],
      stitchingPoints: [
        '抓住“$45^\\circ$ 射入”这一极强对称条件，立刻得 $v_x = v_{y0}$，从而把水平位移 $2L$ 和竖直位移 $d$ 的时间比例一眼钉死。',
      ],
      disguises: [
        '最高点“到两极板距离均为 $d$”暗藏总板间距是 $2d$ 而不是 $d$，直接关系到场强 $E = \\frac{U_2}{2d}$；选项 C 的“偏转角度”指速度总转角 $45^\\circ + \\alpha$。',
      ],
    },
    conditionTable: [
      {
        signal: '最高点到两极板距离均为 $d$',
        triggeredModel: '板间距为 $2d \\implies E = \\frac{U_2}{2d}$',
        hiddenTrap: '若误把板间距写成 $d$，会错算出 $U_1:U_2 = 1:2$',
        firstAction: '写下 $E = \\frac{U_2}{2d}$，以及上抛半程电势差 $U_{\\text{半}} = Ed = \\frac{U_2}{2}$',
      },
      {
        signal: '射入速度与极板夹角 $45^\\circ$，最高点水平距左端 $2L$、右端 $L$',
        triggeredModel: '水平匀速 + 竖直匀变速（$v_x = v_{y0}$）',
        hiddenTrap: '上升时间 $t_1$ 是下降时间 $t_2$ 的 $2$ 倍，故出射竖直速度 $v_{y2} = \\frac{1}{2}v_{y0}$',
        firstAction: '写 $2L = v_x t_1$、$d = \\frac{v_{y0}}{2}t_1$，立即得出 $L = d$',
      },
      {
        signal: '穿过电容器区域的偏转角度的正切值',
        triggeredModel: '速度总偏转角 $\\theta = \\beta + \\alpha$',
        hiddenTrap: '切忌错把 $\\tan\\alpha = \\frac{1}{2}$ 或它的倒数 $2$ 当作总偏转角的正切值',
        firstAction: '套正切和角公式 $\\tan(45^\\circ + \\alpha) = \\frac{1 + \\frac{1}{2}}{1 - \\frac{1}{2}} = 3$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '由最高点条件求解 L:d 与 U1:U2（检验 A、B）',
        scorePoint: '2 分',
        derivation:
          '粒子射入速度为 $v_0$，夹角 $45^\\circ$，故水平与竖直初分速度相等：\n$$v_x = v_{y0} = \\frac{\\sqrt{2}}{2}v_0$$\n从射入到最高点耗时 $t_1$：\n- 水平方向：$2L = v_x t_1$\n- 竖直方向：$d = \\frac{v_{y0} + 0}{2}t_1 = \\frac{v_x t_1}{2} = L$\n\n故 $L:d = 1:1$，A 错误。\n\n由直线加速与竖直方向动能定理（板间距为 $2d$，故 $E = \\frac{U_2}{2d}$）：\n$$qU_1 = \\frac{1}{2}mv_0^2 \\implies \\frac{1}{2}mv_{y0}^2 = \\frac{1}{2}qU_1$$\n$$\\frac{1}{2}mv_{y0}^2 = qEd = q\\cdot \\frac{U_2}{2d}\\cdot d = \\frac{1}{2}qU_2$$\n联立得 $U_1:U_2 = 1:1$，B 正确。',
      },
      {
        id: 'step-2',
        title: '胜负手：区分总偏转角与水平夹角，消去 m、q 验证轨迹方程（检验 C、D）',
        scorePoint: '2 分',
        isDecisiveMove: true,
        motivation:
          '带电微粒在电场中“先直线加速、后电场偏转”的经典结论就是轨迹只由电压比 $U_2/U_1$ 和几何尺寸决定，与荷质比完全无关；同时 C 项务必看清“偏转角度”是速度转过的总角！',
        derivation:
          '- C 项：从最高点到右边缘水平位移为 $L = \\frac{1}{2}(2L)$，故下降时间 $t_2 = \\frac{1}{2}t_1$。竖直加速度 $a$ 恒定，因此出射时向下竖直分速度为：\n$$v_{y2} = a t_2 = \\frac{1}{2}a t_1 = \\frac{1}{2}v_{y0} = \\frac{1}{2}v_x$$\n设出射速度与水平极板夹角为 $\\alpha$，则 $\\tan\\alpha = \\frac{v_{y2}}{v_x} = \\frac{1}{2}$。微粒穿过电容器的速度**总偏转角**为 $\\theta = 45^\\circ + \\alpha$，故：\n$$\\tan\\theta = \\tan(45^\\circ + \\alpha) = \\frac{\\tan 45^\\circ + \\tan\\alpha}{1 - \\tan 45^\\circ\\tan\\alpha} = \\frac{1 + \\frac{1}{2}}{1 - \\frac{1}{2}} = 3 \\neq 2$$\nC 错误。\n\n- D 项：以射入点为原点，水平为 $x$ 轴、竖直向上为 $y$ 轴，有 $x = v_x t$、$y = v_{y0}t - \\frac{1}{2}at^2$。消去 $t$ 并代入 $a = \\frac{qU_2}{2md}$、$v_x^2 = v_{y0}^2 = \\frac{qU_1}{m}$ 得轨迹方程：\n$$y = x - \\frac{U_2}{4dU_1}x^2$$\n方程中质量 $m$ 和电荷量 $q$ 完全消去，故仅改变 $m$ 或 $q$ 大小（不改变电性），运动轨迹不变，D 正确。故选 BD。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '先圈出“最高点到**两**极板距离均为 $d$”，电容器两板之间的总间距是多少？',
      },
      {
        level: 2,
        stage: '核心转化',
        prompt: '因为 $45^\\circ$ 射入，所以 $v_x = v_{y0}$。比较 $2L = v_x t_1$ 和 $d = \\frac{v_{y0}}{2}t_1$，立即得出 $L:d$。',
      },
      {
        level: 3,
        stage: '收尾自检',
        prompt: '算 C 项时画一个出射速度箭头：它从“斜向上 $45^\\circ$”转到“斜向下 $\\alpha$”，总偏转角是 $\\alpha$ 还是 $45^\\circ + \\alpha$？',
      },
    ],
    microVariant: {
      title: '微变式：若极板右端延长到水平总长 $4L$',
      statement: '如果把平行板电容器向右延长，使总长度变为 $4L$（最高点距左端 $2L$、距右端 $2L$），微粒出射时速度总偏转角的正切值是多少？',
      oralRequirement: '口述：下降段和上升段完全对称时，$\\tan\\alpha$ 等于多少？',
      referenceApproach:
        '此时完全对称，出射角度为斜向下 $45^\\circ$（即 $\\alpha = 45^\\circ$），总偏转角 $\\theta = 45^\\circ + 45^\\circ = 90^\\circ$，其正切值不存在（速度方向恰好与入射方向垂直）。',
    },
  },
  coachScript: {
    openingMessage:
      '这道斜射电容器压轴多选题把 $45^\\circ$ 对称性藏在题干里，只要用好“先加速、后偏转”两组方程就能连破四项。我们先算 $L:d$ 和 $U_1:U_2$！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '求 L:d 与 U1:U2',
        prompt: '射入夹角 $45^\\circ$ 得 $v_x = v_{y0}$，结合 $2L = v_x t_1$ 和 $d = \\frac{v_{y0}}{2}t_1$，$L:d$ 是多少？再注意总板距 $2d$，$U_1:U_2$ 是多少？',
        expectedKeywords: ['1:1', '1', 'B'],
        successFeedback: '非常稳！$L:d = 1:1$（A 错）；因竖直初动能 $\\frac{1}{2}qU_1$ 恰好等于克服电场力做功 $qEd = \\frac{1}{2}qU_2$，得 $U_1:U_2 = 1:1$（B 对）！',
        diagnostics: {
          missed_condition: '最高点到**两**极板距离均为 $d$，所以总板距是 $2d$，电场强度 $E = \\frac{U_2}{2d}$。',
          wrong_model: '竖直方向到最高点平均速度是 $\\frac{v_{y0}}{2}$，位移 $d = \\frac{v_{y0}}{2}t_1$。',
          tool_conversion_stuck: '把 $v_x t_1 = 2L$ 代入 $d = \\frac{1}{2}(v_x t_1)$，立刻得出 $d = L$。',
          calculation_slip: '核对一下：$2L$ 除以 $2$ 就是 $L$，所以 $L:d = 1:1$ 而不是 $2:1$。',
        },
      },
      {
        id: 'cp-2',
        title: '求总偏转角正切并定答案',
        prompt: '出射时 $\\tan\\alpha = \\frac{1}{2}$，那么速度总偏转角 $\\theta = 45^\\circ + \\alpha$ 的正切值是多少？本题选哪两项？',
        expectedKeywords: ['3', 'BD'],
        successFeedback: '满分拿下！$\\tan(45^\\circ + \\alpha) = \\frac{1 + 0.5}{1 - 0.5} = 3$（C 错）；消去 $m, q$ 后轨迹只取决于电压比，故仅改质量或电量轨迹不变（D 对）。选 BD！',
        diagnostics: {
          missed_condition: '“穿过电容器区域的偏转角度”是出射速度相对于**入射速度**转过的角度，不是相对于极板的夹角。',
          wrong_model: '下降时间只有上升时间的一半，所以 $v_{y2} = \\frac{1}{2}v_{y0} = \\frac{1}{2}v_x$。',
          tool_conversion_stuck: '用高中三角函数和角公式 $\\tan(45^\\circ + \\alpha) = \\frac{1 + \\tan\\alpha}{1 - \\tan\\alpha}$。',
          calculation_slip: '$\\frac{1.5}{0.5} = 3$，不是 $2$。',
        },
      },
    ],
    closingSummary: [
      '看到“最高点到两极板距离均为 $d$”立刻在图上标总板距 $2d$，避免 $E$ 错写一倍。',
      '斜射进电容器的“偏转角”指总转角 $\\beta + \\alpha$，需要用正切和角公式计算。',
      '“经同一电场加速后再进同一偏转电场”的轨迹方程中 $m$ 与 $q$ 必然约掉，仅取决于电压比 $U_2/U_1$。',
    ],
    variantQuestion: '若把这道题中带电微粒的质量和电荷量都变为原来的 $2$ 倍，它射出电容器时的速度大小会变吗？轨迹会变吗？',
  },
}
