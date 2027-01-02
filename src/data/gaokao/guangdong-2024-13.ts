import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2024_13: GaokaoProblem = {
  id: "prob-2024-guangdong-13",
  subject: "physics",
  year: 2024,
  province: "广东",
  paper: "广东卷",
  questionNumber: 13,
  totalScore: 9,
  category: "free-response",
  questionFormat: "free-response",
  title: "差压阀双气缸降温与加砂平衡",
  topic: "thermodynamics-optics",
  topicLabel: "理想气体状态变化",
  knowledgeIds: ["thermodynamics-1-2", "thermodynamics-1-3"],
  masterModelId: "model-gas-thermodynamics",
  difficulty: 3,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/广东/2024年高考物理试卷（广东）（教师版）.pdf",
  sourcePages: "P11–P12",
  diagramId: "prob-2024-guangdong-13",
  stem: "差压阀可控制气体进行单向流动，广泛应用于减震系统。如图所示，$A$、$B$ 两个导热良好的气缸通过差压阀连接，$A$ 内轻质活塞的上方与大气连通，$B$ 内气体体积不变。当 $A$ 内气体压强减去 $B$ 内气体压强大于 $\\Delta p$ 时差压阀打开，$A$ 内气体缓慢进入 $B$ 中；当该差值小于或等于 $\\Delta p$ 时差压阀关闭。当环境温度 $T_1=300\\,\\text{K}$ 时，$A$ 内气体体积 $V_{A1}=4.0\\times10^{-2}\\,\\text{m}^3$，$B$ 内气体压强 $p_{B1}$ 等于大气压强 $p_0$，已知活塞的横截面积 $S=0.10\\,\\text{m}^2$，$\\Delta p=0.11p_0$，$p_0=1.0\\times10^5\\,\\text{Pa}$，重力加速度大小取 $g=10\\,\\text{m/s}^2$，$A$、$B$ 内的气体可视为理想气体，忽略活塞与气缸间的摩擦、差压阀与连接管内的气体体积不计。当环境温度降到 $T_2=270\\,\\text{K}$ 时：\n\n（1）求 $B$ 内气体压强 $p_{B2}$；\n\n（2）求 $A$ 内气体体积 $V_{A2}$；\n\n（3）在活塞上缓慢倒入铁砂，若 $B$ 内气体压强回到 $p_0$ 并保持不变，求已倒入铁砂的质量 $m$。",
  officialAnswer: "（1）$p_{B2}=9\\times10^4\\,\\text{Pa}$；（2）$V_{A2}=3.6\\times10^{-2}\\,\\text{m}^3$；（3）$m=1.1\\times10^2\\,\\text{kg}$",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 广东卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  targetAnimation: {
    animId: "anim-gas-laws",
    presetParams: {
      mode: 1,
      T: 270,
      V: 3.6
    },
    presetDescription: "等压降温与等容降温的气体状态变化对照"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "等容变化（查理定律）",
          textbookModule: "选择性必修三 · 气体实验定律",
          coreIdea: "$B$ 缸体积不变，$\\frac{p_{B1}}{T_1}=\\frac{p_{B2}}{T_2}$。",
          knowledgeId: "thermodynamics-1-2"
        },
        {
          name: "等压变化（盖—吕萨克定律）",
          textbookModule: "选择性必修三 · 气体实验定律",
          coreIdea: "轻质活塞上方通大气，$A$ 缸压强恒为 $p_0$，$\\frac{V_{A1}}{T_1}=\\frac{V_{A2}}{T_2}$。",
          knowledgeId: "thermodynamics-1-3"
        },
        {
          name: "活塞受力平衡",
          textbookModule: "必修一 · 相互作用",
          coreIdea: "倒入铁砂后 $p_A S=p_0 S+mg$，差压阀关闭时 $p_A-p_B=\\Delta p$。",
          knowledgeId: "mechanics-2-2"
        }
      ],
      stitchingPoints: ["先假设差压阀不开，分别用查理定律与盖—吕萨克定律求降温后的状态，再检验 $p_{A2}-p_{B2}=0.1p_0<\\Delta p$ 确认假设；第（3）问用“阀恰好关闭时压强差等于 $\\Delta p$”锁定 $p_A$。"],
      disguises: ["差压阀是否打开必须先检验压强差，不能直接假设气体从 $A$ 流入 $B$。"]
    },
    conditionTable: [
      {
        signal: "降温过程 $B$ 体积不变、$A$ 活塞轻质且通大气",
        triggeredModel: "$B$ 等容、$A$ 等压（$p_A=p_0$）",
        hiddenTrap: "未验证压强差就认定差压阀打开",
        firstAction: "先算 $p_{B2}=0.9p_0$，检验 $p_0-p_{B2}=0.1p_0<0.11p_0$，阀未开"
      },
      {
        signal: "$B$ 内压强回到 $p_0$ 并保持不变",
        triggeredModel: "差压阀恰好关闭，$p_A=p_0+\\Delta p=1.11p_0$",
        hiddenTrap: "误把 $p_A$ 取为 $p_0$ 或把 $\\Delta p$ 加到 $B$ 缸",
        firstAction: "对活塞列 $p_AS=p_0S+mg$ 求 $m$"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "假设阀关闭，求降温后两缸状态并检验",
        derivation: "假设降温到 $T_2$ 时差压阀仍关闭。\n\n$B$ 缸等容：$\\frac{p_{B1}}{T_1}=\\frac{p_{B2}}{T_2}$，得\n$$p_{B2}=p_0\\times\\frac{270}{300}=9.0\\times10^4\\,\\text{Pa}$$\n\n$A$ 缸等压（$p_{A2}=p_0$）：$\\frac{V_{A1}}{T_1}=\\frac{V_{A2}}{T_2}$，得\n$$V_{A2}=4.0\\times10^{-2}\\times\\frac{270}{300}=3.6\\times10^{-2}\\,\\text{m}^3$$\n\n检验：$p_{A2}-p_{B2}=1.0\\times10^5-9.0\\times10^4=1.0\\times10^4\\,\\text{Pa}=0.1p_0<\\Delta p=0.11p_0$，差压阀确实未打开，假设成立。"
      },
      {
        id: "step-2",
        title: "倒砂后由阀关闭临界条件求质量",
        isDecisiveMove: true,
        motivation: "要问铁砂质量，须先知道 $A$ 缸压强；而 $B$ 缸压强稳定在 $p_0$ 的时刻，正是差压阀由开转关的临界态，此时两缸压强差恰好等于 $\\Delta p$。",
        derivation: "倒入铁砂使 $A$ 缸压强升高、差压阀打开向 $B$ 缸补气；当 $B$ 缸压强回到 $p_0$ 并保持不变时阀恰好关闭，故\n$$p_A-p_B=\\Delta p \\implies p_A=p_0+\\Delta p=1.11p_0$$\n对 $A$ 缸活塞列平衡方程：\n$$p_A S = p_0 S + mg \\implies mg = (p_A-p_0)S=\\Delta p\\,S$$\n$$m=\\frac{0.11\\times1.0\\times10^5\\times0.10}{10}\\,\\text{kg}=1.1\\times10^2\\,\\text{kg}$$"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "判断阀状态",
        prompt: "先假设差压阀关闭，$B$ 缸和 $A$ 缸各做什么变化？求出压强差后如何检验假设？"
      },
      {
        level: 2,
        stage: "两缸定律",
        prompt: "$B$ 缸用查理定律、$A$ 缸用盖—吕萨克定律，分别求 $p_{B2}$ 与 $V_{A2}$。"
      },
      {
        level: 3,
        stage: "临界压强差",
        prompt: "$B$ 缸压强稳定在 $p_0$ 时差压阀状态如何？$p_A$ 与 $p_B$ 的差是多少？再对活塞列平衡式。"
      }
    ],
    microVariant: {
      title: "微变式：若 $\\Delta p=0.05p_0$",
      statement: "降温到 $270\\,\\text{K}$ 时差压阀是否会打开？",
      oralRequirement: "比较压强差与阈值。",
      referenceApproach: "此时 $p_0-p_{B2}=0.1p_0>\\Delta p=0.05p_0$，差压阀会打开，部分气体由 $A$ 进入 $B$。"
    }
  },
  coachScript: {
    openingMessage: "差压阀题必须先验证阀门开闭，第（3）问则抓住“$B$ 压强稳定即阀恰好关闭”这一临界点。",
    checkpoints: [
      {
        id: "cp-1",
        title: "假设阀关并求两缸状态",
        prompt: "假设阀未打开，$p_{B2}$ 和 $V_{A2}$ 各是多少？压强差是否满足阀关条件？",
        expectedKeywords: ["9×10^4", "3.6×10^-2", "0.1p0"],
        successFeedback: "正确！$p_{B2}=9\\times10^4\\,\\text{Pa}$，$V_{A2}=3.6\\times10^{-2}\\,\\text{m}^3$，压强差 $0.1p_0<\\Delta p$。",
        diagnostics: {
          missed_condition: "$B$ 缸等容、$A$ 缸等压（活塞轻质通大气）。",
          wrong_model: "查理定律与盖—吕萨克定律分别用于 $B$、$A$。",
          tool_conversion_stuck: "温度用热力学温标直接成比例。",
          calculation_slip: "$270/300=0.9$。"
        }
      },
      {
        id: "cp-2",
        title: "倒砂质量",
        prompt: "$B$ 压强回到 $p_0$ 时 $p_A$ 是多少？由活塞平衡求铁砂质量 $m$。",
        expectedKeywords: ["1.11p0", "110"],
        successFeedback: "满分！$p_A=1.11p_0$，$m=110\\,\\text{kg}$。",
        diagnostics: {
          missed_condition: "阀恰好关闭时压强差等于 $\\Delta p$。",
          wrong_model: "$p_AS=p_0S+mg$。",
          tool_conversion_stuck: "$mg=\\Delta p\\cdot S$。",
          calculation_slip: "$0.11\\times10^5\\times0.1/10=110$。"
        }
      }
    ],
    closingSummary: ["第一，先假设差压阀关闭，$B$ 缸等容用查理定律、$A$ 缸等压用盖—吕萨克定律，再检验压强差确认假设。", "第二，$B$ 缸压强稳定在 $p_0$ 时差压阀恰好关闭，$p_A=p_0+\\Delta p=1.11p_0$。", "第三，对活塞列 $p_AS=p_0S+mg$，得 $m=\\Delta p S/g=110\\,\\text{kg}$。"],
    variantQuestion: "若活塞质量不可忽略，铁砂质量的表达式需要如何修正？"
  }
}
