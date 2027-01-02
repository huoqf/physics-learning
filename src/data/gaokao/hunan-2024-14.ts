import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2024_14: GaokaoProblem = {
  id: "prob-2024-hunan-14",
  subject: "physics",
  year: 2024,
  province: "湖南",
  paper: "湖南卷",
  questionNumber: 14,
  totalScore: 14,
  category: "free-response",
  questionFormat: "free-response",
  title: "圆筒内电子螺旋运动的磁聚焦与电场最大位移",
  topic: "magnetism-fields",
  topicLabel: "带电粒子在组合场中的运动",
  knowledgeIds: ["electricity-3-2", "electricity-3-3", "electricity-1-3"],
  masterModelId: "model-combined-fields",
  difficulty: 5,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/湖南/2024年高考物理试卷（湖南）（教师版）.pdf",
  sourcePages: "P12–P13",
  diagramId: "prob-2024-hunan-14",
  stem: "如图，有一内半径为 $2r$、长为 $L$ 的圆筒，左右端面圆心 $O'$、$O$ 处各开有一小孔。以 $O$ 为坐标原点，取 $O'O$ 方向为 $x$ 轴正方向建立 $xyz$ 坐标系。在筒内 $x\\le0$ 区域有一匀强磁场，磁感应强度大小为 $B$，方向沿 $x$ 轴正方向；筒外 $x\\ge0$ 区域有一匀强电场，场强大小为 $E$，方向沿 $y$ 轴正方向。一电子枪在 $O'$ 处向圆筒内多个方向发射电子，电子初速度方向均在 $xOy$ 平面内，且在 $x$ 轴正方向的分速度大小均为 $v_0$。已知电子的质量为 $m$、电荷量为 $e$，设电子始终未与筒壁碰撞，不计电子之间的相互作用及电子的重力。\n\n（1）若所有电子均能经过 $O$ 进入电场，求磁感应强度 $B$ 的最小值；\n\n（2）取（1）问中最小的磁感应强度 $B$，若进入磁场中电子的速度方向与 $x$ 轴正方向最大夹角为 $\\theta$，求 $\\tan\\theta$ 的绝对值；\n\n（3）取（1）问中最小的磁感应强度 $B$，求电子在电场中运动时 $y$ 轴正方向的最大位移。",
  officialAnswer: "（1）$B_{\\min}=\\frac{2\\pi m v_0}{eL}$；（2）$|\\tan\\theta|=\\frac{2\\pi r}{L}$；（3）$y_m=\\frac{2\\pi^2r^2v_0^2m}{EeL^2}$",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 湖南卷教师版 .pdf 文本层核阅（L1 解析）+ 教育考试院公开参考答案交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  targetAnimation: {
    animId: "anim-charge-in-bfield",
    presetParams: {
      mode: 2,
      boundaryType: 0,
      q: 1,
      m: 1,
      v: 2,
      B: 1,
      bDirection: 1,
      showGeometry: 1,
      showArc: 1
    },
    presetDescription: "观察带电粒子沿磁场方向的匀速与垂直方向的圆周合成"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "沿磁场与垂直磁场的速度分解",
          textbookModule: "选择性必修二 · 带电粒子在匀强磁场中的运动",
          coreIdea: "沿 $x$ 方向以 $v_0$ 匀速，垂直磁场平面内以 $v_y$ 做匀速圆周运动，周期 $T=\\frac{2\\pi m}{eB}$ 与 $v_y$ 无关。",
          knowledgeId: "electricity-3-3"
        },
        {
          name: "磁聚焦条件",
          textbookModule: "选择性必修二 · 带电粒子在匀强磁场中的运动",
          coreIdea: "所有电子均经过 $O$，要求沿 $x$ 走完筒长的时间恰为圆周运动整数个周期：$L/v_0=nT$。",
          knowledgeId: "electricity-3-2"
        },
        {
          name: "电场中类斜抛运动",
          textbookModule: "必修三 · 带电粒子在电场中的运动",
          coreIdea: "电子受沿 $-y$ 方向电场力 $eE$，加速度 $a=eE/m$，沿 $+y$ 最大位移 $y_m=v_{ym}^2/(2a)$。",
          knowledgeId: "electricity-1-3"
        }
      ],
      stitchingPoints: ["磁聚焦时间条件给出 $B=2\\pi nmv_0/(eL)$，取 $n=1$ 得最小值；不碰筒壁给出横向圆周半径上限 $R\\le r$，从而定出最大 $v_y$ 与最大位移。"],
      disguises: ["电子速度方向与 $x$ 轴夹角虽然各异，但回旋周期与横向速度无关，这是磁聚焦的关键。"]
    },
    conditionTable: [
      {
        signal: "所有电子均经 $O$ 出射、沿 $x$ 分速度均为 $v_0$",
        triggeredModel: "$L/v_0=nT=n\\cdot\\frac{2\\pi m}{eB}$",
        hiddenTrap: "误认为不同 $v_y$ 对应不同周期",
        firstAction: "取 $n=1$ 得 $B_{\\min}=\\frac{2\\pi mv_0}{eL}$"
      },
      {
        signal: "电子不与内半径 $2r$ 的筒壁碰撞",
        triggeredModel: "横向圆周半径 $R=\\frac{mv_y}{eB}\\le r$",
        hiddenTrap: "把筒半径 $2r$ 直接当成回旋半径上限",
        firstAction: "电子从轴线出发，横向最大距离为 $2R$，故 $R\\le r$，得 $v_{ym}=\\frac{2\\pi v_0r}{L}$"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "磁聚焦条件求最小磁感应强度",
        isDecisiveMove: true,
        motivation: "电子沿 $x$ 方向的位置只由 $v_0$ 决定，而横向圆周运动的周期与横向速度 $v_y$ 无关；要让不同发射角的电子同时回到轴线上的 $O$ 点，只需让轴向运动时间等于整数个回旋周期。",
        derivation: "电子沿 $x$ 轴匀速运动，到达 $O$ 的时间 $t=\\frac{L}{v_0}$。\n\n在垂直 $x$ 轴的平面内做匀速圆周运动，周期 $T=\\frac{2\\pi m}{eB}$。所有电子均经 $O$，须满足\n$$\\frac{L}{v_0}=nT=\\frac{2\\pi nm}{eB}\\quad(n=1,2,3,\\cdots)$$\n得 $B=\\frac{2\\pi nmv_0}{eL}$，取 $n=1$ 得最小值\n$$B_{\\min}=\\frac{2\\pi mv_0}{eL}$$"
      },
      {
        id: "step-2",
        title: "不碰筒壁定最大入射角",
        derivation: "横向圆周半径 $R=\\frac{mv_y}{eB}$，电子从轴线出发，离轴线最大距离为 $2R$。筒内半径为 $2r$，故 $2R\\le2r$，即 $R\\le r$。\n\n代入 $B_{\\min}$：$v_{ym}=\\frac{eB_{\\min}r}{m}=\\frac{2\\pi v_0r}{L}$，故\n$$|\\tan\\theta|=\\frac{v_{ym}}{v_0}=\\frac{2\\pi r}{L}$$"
      },
      {
        id: "step-3",
        title: "电场中沿 y 轴正方向最大位移",
        derivation: "电子进入 $x\\ge0$ 电场时沿 $+y$ 的最大分速度为 $v_{ym}=\\frac{2\\pi v_0r}{L}$，受沿 $-y$ 的电场力，加速度大小 $a=\\frac{eE}{m}$。\n\n匀减速到沿 $y$ 速度为零时位移最大：\n$$y_m=\\frac{v_{ym}^2}{2a}=\\frac{\\left(\\frac{2\\pi v_0r}{L}\\right)^2}{2\\cdot\\frac{eE}{m}}=\\frac{2\\pi^2r^2v_0^2m}{EeL^2}$$"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "速度分解",
        prompt: "沿 $x$ 方向和垂直 $x$ 方向的运动各是什么？横向圆周周期与 $v_y$ 有关吗？"
      },
      {
        level: 2,
        stage: "聚焦条件",
        prompt: "所有电子都要经过 $O$，轴向时间 $L/v_0$ 与回旋周期 $T$ 应满足什么关系？"
      },
      {
        level: 3,
        stage: "筒壁约束",
        prompt: "从轴线出发做横向圆周运动，离轴线最远是 $R$ 还是 $2R$？由此定 $v_{ym}$ 与 $y_m$。"
      }
    ],
    microVariant: {
      title: "微变式：取 n=2 的磁场",
      statement: "若取 $B=\\frac{4\\pi mv_0}{eL}$（$n=2$），所有电子是否仍能经过 $O$？",
      oralRequirement: "口述聚焦条件。",
      referenceApproach: "仍能，因为轴向时间等于 2 个回旋周期，电子回到轴线；此时最小 $B$ 不再是 $n=1$ 对应值。"
    }
  },
  coachScript: {
    openingMessage: "把电子运动拆成沿 $x$ 的匀速与横截面内的圆周，周期与横向速度无关是磁聚焦的灵魂。",
    checkpoints: [
      {
        id: "cp-1",
        title: "磁聚焦与最小 B",
        prompt: "轴向时间与回旋周期满足什么关系？取哪个 $n$ 得 $B_{\\min}$？",
        expectedKeywords: ["L/v0=nT", "n=1", "2πmv0/(eL)"],
        successFeedback: "正确！$L/v_0=nT$，取 $n=1$ 得 $B_{\\min}=2\\pi mv_0/(eL)$。",
        diagnostics: {
          missed_condition: "回旋周期与横向速度 $v_y$ 无关。",
          wrong_model: "$T=2\\pi m/(eB)$。",
          tool_conversion_stuck: "令 $L/v_0=n\\cdot 2\\pi m/(eB)$。",
          calculation_slip: "$n$ 越小 $B$ 越小。"
        }
      },
      {
        id: "cp-2",
        title: "最大角与最大位移",
        prompt: "不碰筒壁给出 $R$ 的上限是多少？求 $|\\tan\\theta|$ 与 $y_m$。",
        expectedKeywords: ["R≤r", "2πr/L", "2π²r²v0²m/(EeL²)"],
        successFeedback: "满分！$|\\tan\\theta|=2\\pi r/L$，$y_m=2\\pi^2r^2v_0^2m/(EeL^2)$。",
        diagnostics: {
          missed_condition: "从轴线出发横向最远距离为直径 $2R$。",
          wrong_model: "$R=mv_y/(eB)$，电场中 $y_m=v_{ym}^2/(2a)$。",
          tool_conversion_stuck: "$a=eE/m$。",
          calculation_slip: "核对 $y_m$ 系数中的 2。"
        }
      }
    ],
    closingSummary: ["第一，沿 $x$ 匀速 $L/v_0$ 与横向回旋周期 $T=2\\pi m/(eB)$ 成整数倍关系实现磁聚焦，$n=1$ 时 $B$ 最小。", "第二，从轴线出发横向最远达 $2R$，筒半径 $2r$ 给出 $R\\le r$，得 $|\\tan\\theta|=2\\pi r/L$。", "第三，进入电场后沿 $+y$ 减速，由 $y_m=v_{ym}^2/(2a)$ 得 $y_m=2\\pi^2r^2v_0^2m/(EeL^2)$。"],
    variantQuestion: "若电子发射时沿 $x$ 的分速度大小各不相同，磁聚焦条件还成立吗？"
  }
}
