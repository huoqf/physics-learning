import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2024_15: GaokaoProblem = {
  id: "prob-2024-jiangsu-15",
  subject: "physics",
  year: 2024,
  province: "江苏",
  paper: "江苏卷",
  questionNumber: 15,
  totalScore: 12,
  category: "free-response",
  questionFormat: "free-response",
  title: "粗糙斜面电动机牵引的能量转化",
  topic: "energy-momentum",
  topicLabel: "功率与功能关系",
  knowledgeIds: ["mechanics-7-2", "mechanics-7-3"],
  difficulty: 4,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/江苏/2024年高考物理试卷（江苏）（教师版）.pdf",
  sourcePages: "P8–P9",
  diagramId: "prob-2024-jiangsu-15",
  stem: "如图所示，粗糙斜面的动摩擦因数为 $\\mu$，倾角为 $\\theta$，斜面长为 $L$。一个质量为 $m$ 的物块，在电动机作用下，从 $A$ 点由静止加速至 $B$ 点时达到最大速度 $v$，之后作匀速运动至 $C$ 点，关闭电动机，从 $C$ 点又恰好到达最高点 $D$。求：\n\n(1) $CD$ 段长 $x$；\n\n(2) $BC$ 段电动机的输出功率 $P$；\n\n(3) 全过程物块增加的机械能 $E_1$ 和电动机消耗的总电能 $E_2$ 的比值。",
  officialAnswer: "(1) $x=\\dfrac{v^2}{2g(\\sin\\theta+\\mu\\cos\\theta)}$　(2) $P=mgv(\\sin\\theta+\\mu\\cos\\theta)$　(3) $\\dfrac{E_1}{E_2}=\\dfrac{\\sin\\theta}{\\sin\\theta+\\mu\\cos\\theta}$",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 江苏卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  targetAnimation: {
    animId: "anim-power",
    presetParams: {
      P: 100,
      m: 1,
      f: 0,
      a: 2,
      mode: 0
    },
    presetDescription: "恒定功率牵引与阻力做功"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "牛顿第二定律与运动学公式",
          textbookModule: "必修一 · 牛顿第二定律",
          coreIdea: "关闭电动机后沿斜面 $mg\\sin\\theta+\\mu mg\\cos\\theta=ma$，由 $0-v^2=-2ax$ 求 $x$。",
          knowledgeId: "mechanics-4-6"
        },
        {
          name: "功率与能量守恒",
          textbookModule: "必修二 · 功率与机械能",
          coreIdea: "匀速时牵引力 $F=mg\\sin\\theta+\\mu mg\\cos\\theta$，$P=Fv$；全程 $E_2=E_1+\\mu mgL\\cos\\theta$，而 $E_1=mgL\\sin\\theta$。",
          knowledgeId: "mechanics-7-2",
          animId: "anim-power",
          animParams: {
            P: 100,
            m: 1,
            f: 0,
            a: 2,
            mode: 0
          }
        }
      ],
      stitchingPoints: ["三段运动各用对应模型：$CD$ 段用牛顿第二定律加运动学、$BC$ 段用匀速受力平衡加 $P=Fv$、全过程用能量守恒把电动机消耗电能拆成机械能增量与摩擦生热。"],
      disguises: ["把 $CD$ 段摩擦力方向写反；把电动机消耗电能误认为只等于物块机械能增量。"]
    },
    conditionTable: [
      {
        signal: "关闭电动机后由 $C$ 恰好到 $D$，速度由 $v$ 减为 0",
        triggeredModel: "$mg\\sin\\theta+\\mu mg\\cos\\theta=ma$，$0-v^2=-2ax$",
        hiddenTrap: "漏掉沿斜面向下的摩擦力",
        firstAction: "得 $a=g(\\sin\\theta+\\mu\\cos\\theta)$，$x=\\dfrac{v^2}{2g(\\sin\\theta+\\mu\\cos\\theta)}$"
      },
      {
        signal: "$BC$ 段匀速运动，速度 $v$",
        triggeredModel: "$F=mg\\sin\\theta+\\mu mg\\cos\\theta$，$P=Fv$",
        hiddenTrap: "把匀速牵引力写成 $mg\\sin\\theta$",
        firstAction: "得 $P=mgv(\\sin\\theta+\\mu\\cos\\theta)$"
      },
      {
        signal: "全过程 $A\\to D$ 初末速度均为零、沿斜面总长 $L$",
        triggeredModel: "$E_1=mgL\\sin\\theta$，$E_2=E_1+\\mu mgL\\cos\\theta$",
        hiddenTrap: "把摩擦生热按 $CD$ 段长度算",
        firstAction: "摩擦生热覆盖整个 $A\\to D$ 长度 $L$，取比值化简"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "CD 段求长度 x",
        derivation: "关闭电动机后物块沿斜面向上减速，重力与摩擦力均沿斜面向下：\n$mg\\sin\\theta+\\mu mg\\cos\\theta=ma$，得 $a=g(\\sin\\theta+\\mu\\cos\\theta)$。\n由 $0-v^2=-2ax$ 得 $x=\\dfrac{v^2}{2g(\\sin\\theta+\\mu\\cos\\theta)}$。"
      },
      {
        id: "step-2",
        title: "BC 段求输出功率",
        derivation: "$BC$ 段匀速上滑，牵引力与阻力平衡：$F=mg\\sin\\theta+\\mu mg\\cos\\theta$，故输出功率 $P=Fv=mgv(\\sin\\theta+\\mu\\cos\\theta)$。"
      },
      {
        id: "step-3",
        title: "全过程能量守恒求比值",
        isDecisiveMove: true,
        motivation: "全过程初末速度均为零，电动机消耗的电能转化为物块机械能增量与全过程摩擦生热之和，先按能量流向写清 E2 的构成再求比值。",
        derivation: "从 $A$ 到 $D$ 物块初末速度均为零，增加的机械能即重力势能增量 $E_1=mgL\\sin\\theta$。\n\n电动机消耗的总电能转化为物块增加的机械能与全过程摩擦生热：$E_2=E_1+\\mu mgL\\cos\\theta$。\n\n故 $\\dfrac{E_1}{E_2}=\\dfrac{mgL\\sin\\theta}{mgL\\sin\\theta+\\mu mgL\\cos\\theta}=\\dfrac{\\sin\\theta}{\\sin\\theta+\\mu\\cos\\theta}$。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "CD 段受力",
        prompt: "关闭电动机后，重力与摩擦力沿斜面方向是同向还是反向？"
      },
      {
        level: 2,
        stage: "BC 段功率",
        prompt: "匀速时牵引力等于哪两个力之和？$P=Fv$ 如何代入？"
      },
      {
        level: 3,
        stage: "能量守恒",
        prompt: "全过程摩擦生热按哪一段长度计算？$E_2$ 等于哪两部分之和？"
      }
    ],
    microVariant: {
      title: "微变式：若电动机在 B 点即关闭",
      statement: "物块还能到达斜面顶端吗？应如何判断？",
      oralRequirement: "口述从 B 到停止的上滑距离与 B 到顶端距离的比较。",
      referenceApproach: "从 $B$ 以速度 $v$ 关闭电动机后上滑距离仍为 $x=\\dfrac{v^2}{2g(\\sin\\theta+\\mu\\cos\\theta)}$，应与 $B$ 到顶端的距离 $BD=L_{BC}+CD=L_{BC}+x$ 比较：只要 $L_{BC}>0$ 就有 $x<BD$，物块停在 $D$ 点之前，不能到达顶端。"
    }
  },
  coachScript: {
    openingMessage: "分段处理“加速—匀速—关闭电动机”三类过程，最后用全过程能量守恒把电能拆成机械能与摩擦生热。",
    checkpoints: [
      {
        id: "cp-1",
        title: "CD 段与 BC 段",
        prompt: "$CD$ 段加速度与 $x$ 各是多少？$BC$ 段输出功率是多少？",
        expectedKeywords: ["sinθ+μcosθ", "P=Fv"],
        successFeedback: "对！$a=g(\\sin\\theta+\\mu\\cos\\theta)$，$x=v^2/(2a)$，$P=mgv(\\sin\\theta+\\mu\\cos\\theta)$。",
        diagnostics: {
          missed_condition: "回看条件表：关闭电动机后由 $C$ 恰好到 $D$，速度由 $v$ 减为 0。",
          wrong_model: "本题应调用：$mg\\sin\\theta+\\mu mg\\cos\\theta=ma$，$0-v^2=-2ax$。",
          tool_conversion_stuck: "第一步先做条件转译：得 $a=g(\\sin\\theta+\\mu\\cos\\theta)$，$x=\\dfrac{v^2}{2g(\\sin\\theta+\\mu\\cos\\theta)}$。",
          calculation_slip: "对照条件表末行复核：摩擦生热覆盖整个 $A\\to D$ 长度 $L$，取比值化简。"
        }
      },
      {
        id: "cp-2",
        title: "能量守恒求比值",
        prompt: "$E_1$ 与 $E_2$ 各如何表示？比值是多少？",
        expectedKeywords: ["mgLsinθ", "μmgLcosθ", "sinθ/(sinθ+μcosθ)"],
        successFeedback: "正确！$E_2=E_1+\\mu mgL\\cos\\theta$，比值为 $\\sin\\theta/(\\sin\\theta+\\mu\\cos\\theta)$。",
        diagnostics: {
          missed_condition: "回看条件表：关闭电动机后由 $C$ 恰好到 $D$，速度由 $v$ 减为 0。",
          wrong_model: "本题应调用：$mg\\sin\\theta+\\mu mg\\cos\\theta=ma$，$0-v^2=-2ax$。",
          tool_conversion_stuck: "第一步先做条件转译：得 $a=g(\\sin\\theta+\\mu\\cos\\theta)$，$x=\\dfrac{v^2}{2g(\\sin\\theta+\\mu\\cos\\theta)}$。",
          calculation_slip: "对照条件表末行复核：摩擦生热覆盖整个 $A\\to D$ 长度 $L$，取比值化简。"
        }
      }
    ],
    closingSummary: ["第一，关闭电动机后上滑时重力分力与滑动摩擦力同向，共同使物块减速。", "第二，匀速牵引时功率 $P=Fv$，牵引力需同时平衡重力分力与摩擦力。", "第三，全过程电能等于机械能增量加摩擦生热，摩擦生热按全程相对路程计算。"],
    variantQuestion: "若电动机效率不是 100%，上式的 $E_2$ 还应如何区分输出电能与消耗电能？"
  }
}
