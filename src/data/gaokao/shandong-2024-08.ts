import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2024_08: GaokaoProblem = {
  id: "prob-2024-shandong-08",
  subject: "physics",
  year: 2024,
  province: "山东",
  paper: "山东卷",
  questionNumber: 8,
  totalScore: 3,
  category: "objective-finale",
  questionFormat: "single-choice",
  title: "转动线圈与磁场区域变化",
  topic: "electromagnetic-induction",
  topicLabel: "交变电动势与磁通量",
  knowledgeIds: ["electricity-4-1", "electricity-4-3", "electricity-4-7"],
  difficulty: 4,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/山东/2024年高考物理试卷（山东）（教师版）.pdf",
  sourcePages: "P4–P5",
  diagramId: "prob-2024-shandong-08",
  stem: "如图甲所示，在 $-d\\le x\\le d$，$-d\\le y\\le d$ 的区域中存在垂直 $Oxy$ 平面向里、磁感应强度大小为 $B$ 的匀强磁场（用阴影表示磁场的区域），边长为 $2d$ 的正方形线圈与磁场边界重合。线圈以 $y$ 轴为转轴匀速转动时，线圈中产生的交变电动势如图乙所示。若仅磁场的区域发生了变化，线圈中产生的电动势变为图丙所示实线部分，则变化后磁场的区域可能为（  ）\n\nA. 　B. 　C. 　D. （四个磁场区域选项见图）",
  officialAnswer: "C",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 山东卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。 四个磁场区域选项图（A～D 的磁场阴影区与刻度）已按原卷图补绘于配图，图丙实线与虚线部分已按原卷还原。",
  targetAnimation: {
    animId: "anim-ac-generation",
    presetParams: {
      mode: 0,
      B: 0.5,
      S: 0.04,
      omega: 10,
      N: 1
    },
    presetDescription: "线圈匀速转动产生正弦交变电动势"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "转动线圈磁通量与感应电动势",
          textbookModule: "选择性必修二 · 交变电流",
          coreIdea: "$\\Phi=B S_{\\text{有效}}\\cos\\omega t$，线框两边切割磁感线产生正弦交变电动势 $e=NBS\\omega\\sin\\omega t$；线圈侧边未离开磁场时磁通按 $\\cos\\omega t$ 变化。",
          knowledgeId: "electricity-4-3",
          animId: "anim-ac-generation",
          animParams: {
            mode: 0,
            B: 0.5,
            S: 0.04,
            omega: 10,
            N: 1
          }
        },
        {
          name: "磁场区域截断磁通",
          textbookModule: "选择性必修二 · 电磁感应",
          coreIdea: "当线圈投影宽度大于磁场 $x$ 向宽度时，有效面积由磁场宽度决定，磁通恒定、电动势为零。",
          knowledgeId: "electricity-4-7"
        }
      ],
      stitchingPoints: ["图丙实线在 $\\omega t<\\pi/3$ 段为零、到 $\\omega t=\\pi/3$ 时跳变到 $\\frac{\\sqrt3}{2}E$，用线圈侧边投影 $d\\cos\\omega t$ 与磁场半宽的几何关系反推磁场 $x$ 向宽度。"],
      disguises: ["把电动势为零的区间误认为线圈未进入磁场；把 $\\sin(\\pi/3)$ 对应的转角算错。"]
    },
    conditionTable: [
      {
        signal: "原磁场 $x$ 向宽 $2d$，线圈边长 $2d$ 绕 $y$ 轴转动得 $e=E\\sin\\omega t$",
        triggeredModel: "线圈投影半宽 $d\\cos\\omega t\\le d$，全程在磁场内",
        hiddenTrap: "认为磁通与转角无关的区间也会产生电动势",
        firstAction: "写出 $\\Phi=4Bd^2\\cos\\omega t$，$e=4Bd^2\\omega\\sin\\omega t$"
      },
      {
        signal: "图丙实线从 $\\omega t=\\pi/3$ 起才有 $e=\\frac{\\sqrt3}{2}E$",
        triggeredModel: "磁场 $x$ 向半宽 $=d\\cos\\frac{\\pi}{3}=\\frac d2$，即宽度 $d$",
        hiddenTrap: "把 $\\pi/3$ 当成线圈完全转出磁场的角",
        firstAction: "令 $d\\cos\\omega_0t=d/2$ 得临界角 $\\pi/3$，确定磁场 $x$ 向宽度为 $d$"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "由电动势起跳角反推磁场宽度",
        isDecisiveMove: true,
        motivation: "线圈在磁场中转动时有效投影宽度决定磁通；磁场变窄后出现磁通被限定为常量、电动势为零的阶段，由电动势开始出现的转角反推磁场宽度。",
        derivation: "原磁场 $x$ 向宽 $2d$，线圈绕 $y$ 轴转角为 $\\omega t$ 时，线圈在 $x$ 方向的投影半宽为 $d\\cos\\omega t\\le d$，始终完全处于磁场内，故 $\\Phi=4Bd^2\\cos\\omega t$，$e=4Bd^2\\omega\\sin\\omega t=E\\sin\\omega t$。\n\n若磁场 $x$ 向宽度缩小为 $d'$（关于 $y$ 轴对称，半宽 $d'/2$）：当 $d\\cos\\omega t>d'/2$ 时，穿过线圈的磁通由磁场宽度限定为常量 $2Bdd'$，故 $e=0$；当 $d\\cos\\omega t<d'/2$ 时线圈侧边进入磁场内部，磁通恢复按 $\\cos\\omega t$ 变化，$e=E\\sin\\omega t$。\n\n图丙实线在 $E\\sin\\omega t=\\dfrac{\\sqrt3}{2}E$ 即 $\\omega t=\\dfrac{\\pi}{3}$ 处开始有电动势，故 $d\\cos\\dfrac{\\pi}{3}=\\dfrac{d'}2$，得 $d'=2d\\cos\\dfrac{\\pi}{3}=d$。磁场改为 $x$ 向宽 $d$、$y$ 向仍为 $2d$ 的区域，对应选项 C。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "读图丙",
        prompt: "实线部分从哪个角度开始出现电动势？此时 $e$ 占峰值 $E$ 的多少？"
      },
      {
        level: 2,
        stage: "看投影",
        prompt: "线圈绕 $y$ 轴转过 $\\omega t$ 时，它在 $x$ 方向的投影半宽是多少？"
      },
      {
        level: 3,
        stage: "定宽度",
        prompt: "令投影半宽等于磁场半宽，求磁场 $x$ 向总宽度。"
      }
    ],
    microVariant: {
      title: "微变式：若实线从 $\\omega t=\\pi/6$ 开始",
      statement: "变化后磁场区域平行于 $x$ 轴的边长应为多少？",
      oralRequirement: "口述临界角与磁场半宽的几何关系。",
      referenceApproach: "$d'=2d\\cos\\dfrac{\\pi}{6}=\\sqrt3\\,d$。"
    }
  },
  coachScript: {
    openingMessage: "这题要把“电动势为零”翻译成磁通被磁场宽度截断，再用线圈侧边投影的几何关系定宽度。",
    checkpoints: [
      {
        id: "cp-1",
        title: "读出开始切割的转角",
        prompt: "由 $E\\sin\\omega t=\\frac{\\sqrt3}{2}E$ 求临界转角。",
        expectedKeywords: ["π/3", "60"],
        successFeedback: "对！临界转角为 $\\omega t=\\pi/3$。",
        diagnostics: {
          missed_condition: "回看条件表：原磁场 $x$ 向宽 $2d$，线圈边长 $2d$ 绕 $y$ 轴转动得 $e=E\\sin\\omega t$。",
          wrong_model: "本题应调用：线圈投影半宽 $d\\cos\\omega t\\le d$，全程在磁场内。",
          tool_conversion_stuck: "第一步先做条件转译：写出 $\\Phi=4Bd^2\\cos\\omega t$，$e=4Bd^2\\omega\\sin\\omega t$。",
          calculation_slip: "对照条件表末行复核：令 $d\\cos\\omega_0t=d/2$ 得临界角 $\\pi/3$，确定磁场 $x$ 向宽度为 $d$。"
        }
      },
      {
        id: "cp-2",
        title: "由几何关系定磁场宽度",
        prompt: "投影半宽 $d\\cos\\omega t$ 与磁场半宽相等时，磁场 $x$ 向宽度是多少？选哪个？",
        expectedKeywords: ["d", "C"],
        successFeedback: "正确！$d'=2d\\cos(\\pi/3)=d$，选 C。",
        diagnostics: {
          missed_condition: "回看条件表：原磁场 $x$ 向宽 $2d$，线圈边长 $2d$ 绕 $y$ 轴转动得 $e=E\\sin\\omega t$。",
          wrong_model: "本题应调用：线圈投影半宽 $d\\cos\\omega t\\le d$，全程在磁场内。",
          tool_conversion_stuck: "第一步先做条件转译：写出 $\\Phi=4Bd^2\\cos\\omega t$，$e=4Bd^2\\omega\\sin\\omega t$。",
          calculation_slip: "对照条件表末行复核：令 $d\\cos\\omega_0t=d/2$ 得临界角 $\\pi/3$，确定磁场 $x$ 向宽度为 $d$。"
        }
      }
    ],
    closingSummary: ["第一，线圈投影完全覆盖磁场时磁通由磁场宽度限定，为常量，电动势为零。", "第二，线圈侧边进入磁场内部后磁通按 $\\cos\\omega t$ 变化，电动势恢复正弦规律。", "第三，临界角由 $d\\cos\\omega t=d'/2$ 确定，据此反推磁场 $x$ 向宽度。"],
    variantQuestion: "若把磁场改成沿 $y$ 向缩窄而 $x$ 向不变，电动势图像会怎样变化？"
  }
}
