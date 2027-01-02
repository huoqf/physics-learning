import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2024_05: GaokaoProblem = {
  id: "prob-2024-guangdong-05",
  subject: "physics",
  year: 2024,
  province: "广东",
  paper: "广东卷",
  questionNumber: 5,
  totalScore: 4,
  category: "objective-finale",
  questionFormat: "single-choice",
  title: "卷轴弹簧插销圆周运动临界速度",
  topic: "kinematics-dynamics",
  topicLabel: "圆周运动与临界条件",
  knowledgeIds: ["mechanics-4-2", "mechanics-4-7"],
  masterModelId: "model-circular-critical",
  difficulty: 3,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/广东/2024年高考物理试卷（广东）（教师版）.pdf",
  sourcePages: "P3",
  diagramId: "prob-2024-guangdong-05",
  stem: "如图所示，在细绳的拉动下，半径为 $r$ 的卷轴可绕其固定的中心点 $O$ 在水平面内转动。卷轴上沿半径方向固定着长度为 $l$ 的细管，管底在 $O$ 点。细管内有一根原长为 $\\frac{l}{2}$、劲度系数为 $k$ 的轻质弹簧，弹簧底端固定在管底，顶端连接质量为 $m$、可视为质点的插销。当以速度 $v$ 匀速拉动细绳时，插销做匀速圆周运动。若 $v$ 过大，插销会卡进固定的端盖，使卷轴转动停止。忽略摩擦力，弹簧在弹性限度内。要使卷轴转动不停止，$v$ 的最大值为（  ）\n\nA. $r\\sqrt{\\frac{k}{2m}}$\n\nB. $l\\sqrt{\\frac{k}{2m}}$\n\nC. $r\\sqrt{\\frac{2k}{m}}$\n\nD. $l\\sqrt{\\frac{2k}{m}}$",
  officialAnswer: "A",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 广东卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  targetAnimation: {
    animId: "anim-circular-models",
    presetParams: {
      modelMode: 0,
      omega: 2,
      L: 0.5,
      r: 0.3,
      mu: 0
    },
    presetDescription: "对比水平面内弹簧提供向心力的圆周运动"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "胡克定律与弹簧伸长量",
          textbookModule: "必修一 · 相互作用",
          coreIdea: "$F=k\\Delta x$，插销刚卡进端盖时 $\\Delta x=\\frac{l}{2}$。",
          knowledgeId: "mechanics-2-3"
        },
        {
          name: "水平面内匀速圆周运动",
          textbookModule: "必修二 · 圆周运动",
          coreIdea: "弹簧弹力全部提供向心力 $k\\Delta x=m\\omega^2 l$，卷轴边缘线速度 $v=r\\omega$。",
          knowledgeId: "mechanics-4-2"
        }
      ],
      stitchingPoints: ["临界态是插销恰到管口（距 $O$ 为 $l$，弹簧伸长 $\\frac{l}{2}$），由弹力提供向心力求 $\\omega$，再乘卷轴半径 $r$ 得绳速。"],
      disguises: ["细管长 $l$ 决定插销旋转半径与弹簧伸长，但细绳绕在半径为 $r$ 的卷轴上，绳速只与 $r\\omega$ 有关。"]
    },
    conditionTable: [
      {
        signal: "插销刚要卡进固定端盖",
        triggeredModel: "旋转半径 $l$，弹簧伸长 $\\Delta x=l-\\frac{l}{2}=\\frac{l}{2}$",
        hiddenTrap: "忽略弹簧原长 $\\frac{l}{2}$，把管长 $l$ 直接当成伸长量",
        firstAction: "弹簧原长为 $\\frac{l}{2}$，插销恰到管口时伸长量 $\\Delta x=l-\\frac{l}{2}=\\frac{l}{2}$，$F=\\frac{kl}{2}$"
      },
      {
        signal: "细绳匀速拉动卷轴半径 $r$",
        triggeredModel: "$F=m\\omega^2 l$，$v=r\\omega$",
        hiddenTrap: "误用 $v=l\\omega$ 作为绳速",
        firstAction: "由 $\\frac{kl}{2}=m\\omega^2 l$ 得 $\\omega=\\sqrt{\\frac{k}{2m}}$，再算 $v=r\\sqrt{\\frac{k}{2m}}$"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "临界态弹力提供向心力并换算绳速",
        scorePoint: "临界转化",
        isDecisiveMove: true,
        motivation: "“要使卷轴转动不停止”对应临界态：插销恰好到达管口但还未卡进端盖，此时弹簧伸长量达到最大允许值，向心力刚好由最大弹力提供。",
        derivation: "插销位于管口时距 $O$ 为 $l$，弹簧伸长量为\n$$\\Delta x = l - \\frac{l}{2} = \\frac{l}{2}$$\n弹力 $F=k\\Delta x=\\frac{kl}{2}$ 水平指向 $O$，提供插销做圆周运动的向心力：\n$$\\frac{kl}{2}=m\\omega^2 l \\implies \\omega = \\sqrt{\\frac{k}{2m}}$$\n卷轴与插销同轴转动，细绳线速度为 $v=r\\omega$，故\n$$v_{\\max}=r\\sqrt{\\frac{k}{2m}}$$\n故选 A。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "临界位置",
        prompt: "插销刚要卡进端盖时，它距 $O$ 多远？弹簧相对原长伸长了多少？"
      },
      {
        level: 2,
        stage: "向心力",
        prompt: "插销在水平面内做圆周运动，沿半径方向只有哪个力？写出 $m\\omega^2 l$ 的方程。"
      },
      {
        level: 3,
        stage: "绳速换算",
        prompt: "细绳绕在半径为 $r$ 的卷轴上，绳速是 $r\\omega$ 还是 $l\\omega$？"
      }
    ],
    microVariant: {
      title: "微变式：弹簧原长改为 $\\frac{l}{3}$",
      statement: "其余条件不变，则 $v_{\\max}$ 变为多少？",
      oralRequirement: "口述伸长量变化与 $\\omega$ 的关系。",
      referenceApproach: "$\\Delta x=\\frac{2l}{3}$，由 $k\\frac{2l}{3}=m\\omega^2 l$ 得 $\\omega=\\sqrt{\\frac{2k}{3m}}$，$v_{\\max}=r\\sqrt{\\frac{2k}{3m}}$。"
    }
  },
  coachScript: {
    openingMessage: "临界题先找“恰好不卡住”的几何状态，再用向心力方程与卷轴半径把角速度换成绳速。",
    checkpoints: [
      {
        id: "cp-1",
        title: "确定临界伸长量与向心力方程",
        prompt: "插销恰到管口时弹簧伸长多少？写出弹力提供向心力的方程并求 $\\omega$。",
        expectedKeywords: ["l/2", "kl/2", "k/(2m)"],
        successFeedback: "精准！$\\Delta x=l/2$，$\\omega=\\sqrt{k/(2m)}$。",
        diagnostics: {
          missed_condition: "弹簧原长是 $l/2$，管口距 $O$ 为 $l$。",
          wrong_model: "水平面内只有弹簧弹力提供向心力。",
          tool_conversion_stuck: "向心加速度用 $\\omega^2 l$，不是 $\\omega^2(l/2)$。",
          calculation_slip: "约去 $l$ 后得 $\\omega^2=k/(2m)$。"
        }
      },
      {
        id: "cp-2",
        title: "换算绳速并选择答案",
        prompt: "细绳线速度与哪个半径有关？最终 $v_{\\max}$ 是多少？",
        expectedKeywords: ["r", "A"],
        successFeedback: "满分！$v_{\\max}=r\\sqrt{k/(2m)}$，选 A。",
        diagnostics: {
          missed_condition: "细绳绕在卷轴外缘，半径为 $r$。",
          wrong_model: "$v=r\\omega$。",
          tool_conversion_stuck: "把 $\\omega$ 代入 $v=r\\omega$。",
          calculation_slip: "核对系数为 $r$ 而非 $l$。"
        }
      }
    ],
    closingSummary: ["第一，“恰好不卡住”的临界态是插销恰到管口，弹簧伸出原长之外 $l/2$。", "第二，水平面内弹力独家提供向心力，$kl/2=m\\omega^2l$，得 $\\omega=\\sqrt{k/(2m)}$。", "第三，绳绕半径 $r$ 的卷轴，故绳速为 $r\\omega$，不是 $l\\omega$。"],
    variantQuestion: "若卷轴半径 $r$ 增大一倍，插销的最大角速度会改变吗？"
  }
}
