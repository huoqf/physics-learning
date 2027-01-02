import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2024_03: GaokaoProblem = {
  id: "prob-2024-guangdong-03",
  subject: "physics",
  year: 2024,
  province: "广东",
  paper: "广东卷",
  questionNumber: 3,
  totalScore: 4,
  category: "objective-finale",
  questionFormat: "single-choice",
  title: "简谐横波传播与质点位移",
  topic: "vibration-modern-experiment",
  topicLabel: "机械波",
  knowledgeIds: ["wave-optics-1-2", "wave-optics-1-3"],
  masterModelId: "model-harmonic-wave",
  difficulty: 2,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/广东/2024年高考物理试卷（广东）（教师版）.pdf",
  sourcePages: "P2",
  diagramId: "prob-2024-guangdong-03",
  stem: "一列简谐横波沿 $x$ 轴正方向传播，波速为 $1\\,\\text{m/s}$，$t=0$ 时的波形如图所示。$t=1\\,\\text{s}$ 时，$x=1.5\\,\\text{m}$ 处的质点相对平衡位置的位移为（  ）\n\nA. $0$\n\nB. $0.1\\,\\text{m}$\n\nC. $-0.1\\,\\text{m}$\n\nD. $0.2\\,\\text{m}$",
  officialAnswer: "B",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 广东卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  targetAnimation: {
    animId: "anim-mechanical-wave",
    presetParams: {
      A: 0.1,
      f: 0.5,
      v: 1,
      mode: 0
    },
    presetDescription: "演示波长 2 m、周期 2 s 的简谐横波传播"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "波形图读波长与振幅",
          textbookModule: "选择性必修一 · 机械波",
          coreIdea: "相邻同相位点间距为波长 $\\lambda$，最大位移为振幅 $A$。",
          knowledgeId: "wave-optics-1-2"
        },
        {
          name: "波的传播与质点振动周期",
          textbookModule: "选择性必修一 · 机械波",
          coreIdea: "$T=\\lambda/v$，经过半个周期质点位移与初始时刻相反。",
          knowledgeId: "wave-optics-1-3"
        }
      ],
      stitchingPoints: ["由波形得 $\\lambda=2\\,\\text{m}$、$A=0.1\\,\\text{m}$，由 $v=1\\,\\text{m/s}$ 得 $T=2\\,\\text{s}$，$t=1\\,\\text{s}=T/2$，再看 $t=0$ 时 $x=1.5\\,\\text{m}$ 的质点位置。"],
      disguises: ["质点只在平衡位置附近上下振动，并不随波沿 $x$ 轴迁移。"]
    },
    conditionTable: [
      {
        signal: "$t=0$ 波形图与 $v=1\\,\\text{m/s}$",
        triggeredModel: "$T=\\lambda/v=2\\,\\text{s}$",
        hiddenTrap: "把质点位置当成波形平移的距离直接代入",
        firstAction: "先读 $\\lambda=2\\,\\text{m}$、$A=0.1\\,\\text{m}$"
      },
      {
        signal: "$t=1\\,\\text{s}$、$x=1.5\\,\\text{m}$",
        triggeredModel: "半周期后质点位移反号",
        hiddenTrap: "误判 $t=0$ 时 $x=1.5\\,\\text{m}$ 处为波峰或波谷",
        firstAction: "由图看出 $t=0$ 时该处位于波谷 $-A$，半周期后到达波峰 $+A=0.1\\,\\text{m}$"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "求周期并判断半周期后位移",
        isDecisiveMove: true,
        motivation: "先由波长与波速求周期，把 1 s 换算为半个周期，用波谷与波峰关于半周期的对称关系判断位移，避免陷入波形方程硬算。",
        derivation: "由图得 $\\lambda=2\\,\\text{m}$，$A=0.1\\,\\text{m}$，故 $T=\\frac{\\lambda}{v}=\\frac{2}{1}\\,\\text{s}=2\\,\\text{s}$。\n\n$t=1\\,\\text{s}=\\frac{T}{2}$。$t=0$ 时 $x=1.5\\,\\text{m}$ 处质点位于波谷，位移为 $-0.1\\,\\text{m}$；经半个周期到达波峰，位移为 $+0.1\\,\\text{m}$。\n\n故选 B。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "读波长",
        prompt: "从 $t=0$ 波形图读出相邻波峰（或波谷）间距 $\\lambda$ 与振幅 $A$。"
      },
      {
        level: 2,
        stage: "求周期",
        prompt: "用 $T=\\lambda/v$ 求周期，判断 $1\\,\\text{s}$ 占周期的几分之几。"
      },
      {
        level: 3,
        stage: "定位质点",
        prompt: "$t=0$ 时 $x=1.5\\,\\text{m}$ 在波谷还是波峰？半周期后位移如何变化？"
      }
    ],
    microVariant: {
      title: "微变式：波沿 $x$ 轴负方向传播",
      statement: "其余条件不变，波沿 $x$ 轴负方向传播，$t=1\\,\\text{s}$ 时 $x=1.5\\,\\text{m}$ 处质点的位移是多少？",
      oralRequirement: "说明是否依赖传播方向。",
      referenceApproach: "仍为 $0.1\\,\\text{m}$；半周期后所有质点位移均反号，与该处初相位和传播方向无关。"
    }
  },
  coachScript: {
    openingMessage: "机械波题先读图得 $\\lambda$ 与 $A$，再由 $T=\\lambda/v$ 定周期，最后只盯指定质点。",
    checkpoints: [
      {
        id: "cp-1",
        title: "求周期并定半周期后位移",
        prompt: "波长与周期各是多少？$t=0$ 时 $x=1.5\\,\\text{m}$ 处质点在何处，半周期后位移是多少？",
        expectedKeywords: ["2", "波谷", "0.1"],
        successFeedback: "正确！$T=2\\,\\text{s}$，半周期后从波谷到波峰，位移 $0.1\\,\\text{m}$，选 B。",
        diagnostics: {
          missed_condition: "质点不随波迁移，只做周期性振动。",
          wrong_model: "$T=\\lambda/v$。",
          tool_conversion_stuck: "由图读 $x=1.5\\,\\text{m}$ 处的初始位移。",
          calculation_slip: "$1\\,\\text{s}$ 恰为半个周期，位移反号。"
        }
      }
    ],
    closingSummary: ["第一，波形图直接给出波长 $\\lambda$ 与振幅 $A$，由 $T=\\lambda/v$ 得周期。", "第二，经过半周期，任一质点位移与初始位移等大反向。", "第三，质点并不随波迁移，只盯 $x=1.5\\,\\text{m}$ 处的振动相位即可。"],
    variantQuestion: "若 $t=0.5\\,\\text{s}$ 时观察该质点，位移又是多少？"
  }
}
