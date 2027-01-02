import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2024_01: GaokaoProblem = {
  id: "prob-2024-shandong-01",
  subject: "physics",
  year: 2024,
  province: "山东",
  paper: "山东卷",
  questionNumber: 1,
  totalScore: 3,
  category: "objective-finale",
  questionFormat: "single-choice",
  title: "核衰变类型与半衰期比较",
  topic: "vibration-modern-experiment",
  topicLabel: "原子核衰变与半衰期",
  knowledgeIds: ["nuclear-1-1", "nuclear-1-2"],
  difficulty: 2,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/山东/2024年高考物理试卷（山东）（教师版）.pdf",
  sourcePages: "P1",
  stem: "2024 年是中国航天大年，神舟十八号、嫦娥六号等已陆续飞天，部分航天器装载了具有抗干扰性强的核电池。已知 $^{90}_{38}\\mathrm{Sr}$ 衰变为 $^{90}_{39}\\mathrm{Y}$ 的半衰期约为 29 年；$^{238}_{94}\\mathrm{Pu}$ 衰变为 $^{234}_{92}\\mathrm{U}$ 的半衰期约 87 年。现用相同数目的 $^{90}_{38}\\mathrm{Sr}$ 和 $^{238}_{94}\\mathrm{Pu}$ 各做一块核电池，下列说法正确的是（  ）\n\nA. $^{90}_{38}\\mathrm{Sr}$ 衰变为 $^{90}_{39}\\mathrm{Y}$ 时产生 $\\alpha$ 粒子\n\nB. $^{238}_{94}\\mathrm{Pu}$ 衰变为 $^{234}_{92}\\mathrm{U}$ 时产生 $\\beta$ 粒子\n\nC. 50 年后，剩余的 $^{90}_{38}\\mathrm{Sr}$ 数目大于 $^{238}_{94}\\mathrm{Pu}$ 的数目\n\nD. 87 年后，剩余的 $^{90}_{38}\\mathrm{Sr}$ 数目小于 $^{238}_{94}\\mathrm{Pu}$ 的数目",
  officialAnswer: "D",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 山东卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；本题原卷无题干配图。",
  targetAnimation: {
    animId: "anim-nuclear-half-life",
    presetParams: {
      halfLife: 29,
      initCount: 100
    },
    presetDescription: "对比两种核素半衰期与剩余核数"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "衰变守恒定类型",
          textbookModule: "选择性必修三 · 原子核",
          coreIdea: "质量数与电荷数守恒：$\\alpha$ 衰变质量数减 4、电荷数减 2；$\\beta^-$ 衰变质量数不变、电荷数加 1。",
          knowledgeId: "nuclear-1-1"
        },
        {
          name: "半衰期指数衰减",
          textbookModule: "选择性必修三 · 原子核",
          coreIdea: "剩余核数 $N=N_0\\left(\\frac12\\right)^{t/T}$，半衰期越短，相同时间内剩余比例越小。",
          knowledgeId: "nuclear-1-2",
          animId: "anim-nuclear-half-life",
          animParams: {
            halfLife: 29,
            initCount: 100
          }
        }
      ],
      stitchingPoints: ["先用守恒律判定 A、B 的衰变粒子，再用同一时间比较经历过半衰期次数，注意初始核数相同。"],
      disguises: ["把 $\\beta^-$ 衰变与 $\\alpha$ 衰变对调；把“半衰期长”误判为“剩余少”。"]
    },
    conditionTable: [
      {
        signal: "$^{90}_{38}\\mathrm{Sr}\\to{}^{90}_{39}\\mathrm{Y}$ 与 $^{238}_{94}\\mathrm{Pu}\\to{}^{234}_{92}\\mathrm{U}$",
        triggeredModel: "质量数、电荷数守恒",
        hiddenTrap: "把电荷数加 1 当成放出 $\\alpha$ 粒子",
        firstAction: "分别算质量数差与电荷数差，判定 $\\beta^-$ 与 $\\alpha$"
      },
      {
        signal: "相同初始数目，半衰期 29 年与 87 年",
        triggeredModel: "$N=N_0(1/2)^{t/T}$",
        hiddenTrap: "只比较半衰期数值大小而不算经历次数",
        firstAction: "同一 $t$ 下 $T$ 小者指数 $t/T$ 大，剩余核数少"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "守恒判衰变类型并比较剩余数目",
        isDecisiveMove: true,
        motivation: "先由质量数与电荷数的变化判定衰变类型，再用半衰期公式比较相同时间内剩余核数，注意初始核数相同这一前提才能直接比指数。",
        derivation: "$^{90}_{38}\\mathrm{Sr}\\to{}^{90}_{39}\\mathrm{Y}$：质量数不变、电荷数加 1，放出的是电子即 $\\beta^-$ 粒子，A 错。\n\n$^{238}_{94}\\mathrm{Pu}\\to{}^{234}_{92}\\mathrm{U}$：质量数减 4、电荷数减 2，放出的是 $^{4}_{2}\\mathrm{He}$ 即 $\\alpha$ 粒子，B 错。\n\n初始核数相同，经过相同时间 $t$，$T_{\\mathrm{Sr}}=29\\,\\text{年}<T_{\\mathrm{Pu}}=87\\,\\text{年}$，故 $\\frac{t}{T_{\\mathrm{Sr}}}>\\frac{t}{T_{\\mathrm{Pu}}}$，由 $N=N_0(1/2)^{t/T}$ 知 $N_{\\mathrm{Sr}}<N_{\\mathrm{Pu}}$。50 年时 C 错，87 年时 D 正确。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "判衰变",
        prompt: "分别写出两个衰变方程中质量数与电荷数的变化量，判断放出的粒子。"
      },
      {
        level: 2,
        stage: "比半衰期",
        prompt: "初始核数相同时，半衰期短的核素在相同时间内哪个剩余更少？"
      },
      {
        level: 3,
        stage: "代入时间",
        prompt: "把 50 年与 87 年分别代入 $N=N_0(1/2)^{t/T}$，看 C、D 哪个成立。"
      }
    ],
    microVariant: {
      title: "微变式：若比较 29 年后的剩余数目",
      statement: "相同初始数目的两种核素经过 29 年后，剩余数目之比 $N_{\\mathrm{Sr}}:N_{\\mathrm{Pu}}$ 如何表示？",
      oralRequirement: "口述半衰期次数的计算过程。",
      referenceApproach: "$N_{\\mathrm{Sr}}=N_0(1/2)^1=\\frac{N_0}{2}$，$N_{\\mathrm{Pu}}=N_0(1/2)^{29/87}=N_0(1/2)^{1/3}$，故比值为 $(1/2)^{2/3}$。"
    }
  },
  coachScript: {
    openingMessage: "核电池题先靠质量数与电荷数守恒判粒子，再靠半衰期公式比较剩余核数，两件事分开做。",
    checkpoints: [
      {
        id: "cp-1",
        title: "判定两种衰变放出的粒子",
        prompt: "两个衰变各放出什么粒子？先说质量数和电荷数的变化。",
        expectedKeywords: ["β", "α", "质量数"],
        successFeedback: "对！Sr 衰变电荷数加 1 放 $\\beta^-$ 粒子，Pu 衰变质量数减 4 放 $\\alpha$ 粒子。",
        diagnostics: {
          missed_condition: "回看条件表：$^{90}_{38}\\mathrm{Sr}\\to{}^{90}_{39}\\mathrm{Y}$ 与 $^{238}_{94}\\mathrm{Pu}\\to{}^{234}_{92}\\mathrm{U}$。",
          wrong_model: "本题应调用：质量数、电荷数守恒。",
          tool_conversion_stuck: "第一步先做条件转译：分别算质量数差与电荷数差，判定 $\\beta^-$ 与 $\\alpha$。",
          calculation_slip: "对照条件表末行复核：同一 $t$ 下 $T$ 小者指数 $t/T$ 大，剩余核数少。"
        }
      },
      {
        id: "cp-2",
        title: "用半衰期公式比剩余数目",
        prompt: "初始数目相同，半衰期短的核素剩余多还是少？最终选哪个？",
        expectedKeywords: ["半衰期", "少", "D"],
        successFeedback: "正确！$T$ 越小经历半衰期次数越多、剩余越少，故选 D。",
        diagnostics: {
          missed_condition: "回看条件表：$^{90}_{38}\\mathrm{Sr}\\to{}^{90}_{39}\\mathrm{Y}$ 与 $^{238}_{94}\\mathrm{Pu}\\to{}^{234}_{92}\\mathrm{U}$。",
          wrong_model: "本题应调用：质量数、电荷数守恒。",
          tool_conversion_stuck: "第一步先做条件转译：分别算质量数差与电荷数差，判定 $\\beta^-$ 与 $\\alpha$。",
          calculation_slip: "对照条件表末行复核：同一 $t$ 下 $T$ 小者指数 $t/T$ 大，剩余核数少。"
        }
      }
    ],
    closingSummary: ["第一，质量数与电荷数守恒是判断 $\\alpha$、$\\beta$ 衰变唯一可靠依据。", "第二，半衰期只由核素本身决定，与初始数目无关。", "第三，初始数目相同时，相同时间内半衰期越短剩余越少，用 $N=N_0(1/2)^{t/T}$ 直接比较指数即可。"],
    variantQuestion: "若把两种核电池初始核数改为 Sr 是 Pu 的两倍，87 年后剩余的 Sr 一定更多吗？"
  }
}
