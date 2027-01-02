import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2024_02: GaokaoProblem = {
  id: "prob-2024-hunan-02",
  subject: "physics",
  year: 2024,
  province: "湖南",
  paper: "湖南卷",
  questionNumber: 2,
  totalScore: 4,
  category: "objective-finale",
  questionFormat: "single-choice",
  title: "抖绳形成简谐横波的波长波速与质点速度",
  topic: "vibration-modern-experiment",
  topicLabel: "机械波",
  knowledgeIds: ["wave-optics-1-2", "wave-optics-1-3"],
  masterModelId: "model-harmonic-wave",
  difficulty: 2,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/湖南/2024年高考物理试卷（湖南）（教师版）.pdf",
  sourcePages: "P1–P2",
  diagramId: "prob-2024-hunan-02",
  stem: "如图，健身者在公园以每分钟 60 次的频率上下抖动长绳的一端，长绳自右向左呈现波浪状起伏，可近似为单向传播的简谐横波。长绳上 $A$、$B$ 两点平衡位置相距 $6\\,\\text{m}$，$t_0$ 时刻 $A$ 点位于波谷，$B$ 点位于波峰，两者之间还有一个波谷。下列说法正确的是（  ）\n\nA. 波长为 $3\\,\\text{m}$\n\nB. 波速为 $12\\,\\text{m/s}$\n\nC. $t_0+0.25\\,\\text{s}$ 时刻，$B$ 点速度为 0\n\nD. $t_0+0.50\\,\\text{s}$ 时刻，$A$ 点速度为 0",
  officialAnswer: "D",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 湖南卷教师版 .pdf 文本层核阅（L1 解析）+ 教育考试院公开参考答案交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  targetAnimation: {
    animId: "anim-mechanical-wave",
    presetParams: {
      A: 0.2,
      f: 1,
      v: 4,
      mode: 0
    },
    presetDescription: "演示波长 4 m、周期 1 s 的简谐横波振动"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "由波形相位关系定波长",
          textbookModule: "选择性必修一 · 机械波",
          coreIdea: "波谷与波峰间还有一个波谷，故 $AB=1.5\\lambda$。",
          knowledgeId: "wave-optics-1-2"
        },
        {
          name: "波速公式与质点周期振动",
          textbookModule: "选择性必修一 · 机械波",
          coreIdea: "$v=\\lambda f$，$T=1/f$；波峰（谷）处质点速度为零，平衡位置处速度最大。",
          knowledgeId: "wave-optics-1-3"
        }
      ],
      stitchingPoints: ["每分钟 60 次得 $f=1\\,\\text{Hz}$、$T=1\\,\\text{s}$；由 $1.5\\lambda=6\\,\\text{m}$ 得 $\\lambda=4\\,\\text{m}$，再按 $T/4$、$T/2$ 判断质点速度。"],
      disguises: ["“自右向左传播”干扰方向判断，但速度为零只取决于是否处于最大位移处。"]
    },
    conditionTable: [
      {
        signal: "$A$ 波谷、$B$ 波峰，两者之间还有一个波谷",
        triggeredModel: "$x_{AB}=1.5\\lambda=6\\,\\text{m}$",
        hiddenTrap: "漏数中间波谷，误得 $\\lambda=3\\,\\text{m}$",
        firstAction: "画波形确定 $1.5\\lambda=6$，得 $\\lambda=4\\,\\text{m}$、$v=4\\,\\text{m/s}$"
      },
      {
        signal: "$f=1\\,\\text{Hz}$，$t_0+0.50\\,\\text{s}$ 时刻 $A$ 点",
        triggeredModel: "$0.50\\,\\text{s}=T/2$，波谷变波峰",
        hiddenTrap: "把 $T/4$ 时刻的最大速度误认为零",
        firstAction: "$A$ 经 $T/2$ 到波峰、速度为零；$B$ 经 $T/4$ 到平衡位置、速度最大"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "求波长、波速与周期",
        isDecisiveMove: true,
        motivation: "由两者之间还有一个波谷判定 A、B 间距离为 1.5 个波长，再结合抖动频率定出波长、波速与周期，波形几何关系的确定是后续时间判断的基础。",
        derivation: "由题图与“两者之间还有一个波谷”可知 $x_{AB}=\\frac{3}{2}\\lambda=6\\,\\text{m}$，故 $\\lambda=4\\,\\text{m}$，A 错。\n\n抖动频率 $f=\\frac{60}{60}\\,\\text{Hz}=1\\,\\text{Hz}$，故 $v=\\lambda f=4\\,\\text{m/s}$，B 错；质点振动周期 $T=1\\,\\text{s}$。"
      },
      {
        id: "step-2",
        title: "判断指定时刻质点速度",
        derivation: "$t_0+0.25\\,\\text{s}=t_0+\\frac{T}{4}$：$B$ 从波峰运动到平衡位置，速度最大而非零，C 错。\n\n$t_0+0.50\\,\\text{s}=t_0+\\frac{T}{2}$：$A$ 从波谷运动到波峰，位移最大，速度为零，D 正确。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "相位间距",
        prompt: "从 $A$ 波谷到 $B$ 波峰，中间还隔一个波谷，共占几个半波长？"
      },
      {
        level: 2,
        stage: "周期",
        prompt: "每分钟 60 次对应频率与周期各是多少？"
      },
      {
        level: 3,
        stage: "质点速度",
        prompt: "经过 $T/4$ 与 $T/2$ 时，波峰、波谷处的质点分别到达何处、速度多大？"
      }
    ],
    microVariant: {
      title: "微变式：抖动频率加倍",
      statement: "抖动频率变为每分钟 120 次，波长与波速如何变化（介质不变）？",
      oralRequirement: "说明波速由介质决定。",
      referenceApproach: "波速仍为 $4\\,\\text{m/s}$，波长减半为 $2\\,\\text{m}$。"
    }
  },
  coachScript: {
    openingMessage: "先由波谷—波峰的相位关系定波长，再用 $v=\\lambda f$ 和 $T/4$、$T/2$ 的振动进程判速度。",
    checkpoints: [
      {
        id: "cp-1",
        title: "求波长与波速",
        prompt: "$AB=6\\,\\text{m}$ 对应 $1.5\\lambda$，求 $\\lambda$、$f$、$v$。",
        expectedKeywords: ["4", "1", "4"],
        successFeedback: "正确！$\\lambda=4\\,\\text{m}$、$f=1\\,\\text{Hz}$、$v=4\\,\\text{m/s}$。",
        diagnostics: {
          missed_condition: "波谷与波峰之间还有一个波谷，须数清 $1.5\\lambda$。",
          wrong_model: "$v=\\lambda f$。",
          tool_conversion_stuck: "每分钟 60 次即 $1\\,\\text{Hz}$。",
          calculation_slip: "$6/1.5=4$。"
        }
      },
      {
        id: "cp-2",
        title: "质点速度与答案",
        prompt: "$t_0+0.25\\,\\text{s}$、$t_0+0.50\\,\\text{s}$ 时 $B$、$A$ 的速度各如何？",
        expectedKeywords: ["平衡位置", "波峰", "D"],
        successFeedback: "满分！$B$ 到平衡位置速度最大，$A$ 到波峰速度为零，选 D。",
        diagnostics: {
          missed_condition: "质点速度在最大位移处为零。",
          wrong_model: "$T=1\\,\\text{s}$，$0.25\\,\\text{s}=T/4$。",
          tool_conversion_stuck: "从波谷出发经半周期到波峰。",
          calculation_slip: "波峰处位移最大、速度为零。"
        }
      }
    ],
    closingSummary: ["第一，$A$ 波谷与 $B$ 波峰间还有一个波谷，故 $1.5\\lambda=6\\,\\text{m}$、$\\lambda=4\\,\\text{m}$。", "第二，每分钟 60 次得 $f=1\\,\\text{Hz}$、$T=1\\,\\text{s}$、$v=\\lambda f=4\\,\\text{m/s}$。", "第三，$T/4$ 后 $B$ 在平衡位置速度最大，$T/2$ 后 $A$ 在波峰速度为零，故选 D。"],
    variantQuestion: "若 $t_0$ 时刻 $A$ 在波谷，经过 $0.75\\,\\text{s}$ 时 $A$ 的速度如何？"
  }
}
