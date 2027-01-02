import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2024_01: GaokaoProblem = {
  id: "prob-2024-guangdong-01",
  subject: "physics",
  year: 2024,
  province: "广东",
  paper: "广东卷",
  questionNumber: 1,
  totalScore: 4,
  category: "objective-finale",
  questionFormat: "single-choice",
  title: "正弦交流电压图像与有效值计算",
  topic: "electrostatics-circuits",
  topicLabel: "交变电流",
  knowledgeIds: ["electricity-5-1", "electricity-5-2"],
  difficulty: 2,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/广东/2024年高考物理试卷（广东）（教师版）.pdf",
  sourcePages: "P1",
  diagramId: "prob-2024-guangdong-01",
  stem: "将阻值为 $50\\,\\Omega$ 的电阻接在正弦式交流电源上。电阻两端电压随时间的变化规律如图所示。下列说法正确的是（  ）\n\nA. 该交流电的频率为 $100\\,\\text{Hz}$\n\nB. 通过电阻电流的峰值为 $0.2\\,\\text{A}$\n\nC. 电阻在 1 秒内消耗的电能为 $1\\,\\text{J}$\n\nD. 电阻两端电压表达式为 $u = 10\\sqrt{2}\\sin(100\\pi t)\\,\\text{V}$",
  officialAnswer: "D",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 广东卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  targetAnimation: {
    animId: "anim-ac-values",
    presetParams: {
      mode: 0,
      waveform: 0,
      Im: 0.28,
      R: 50,
      Idc: 0,
      duty: 50,
      showTheoretical: 1
    },
    presetDescription: "对比正弦交流电峰值、有效值与电阻热功率"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "正弦交变电流四要素",
          textbookModule: "选择性必修二 · 交变电流",
          coreIdea: "由 $u-t$ 图像读出周期 $T$ 与峰值 $U_m$，得 $\\omega=\\frac{2\\pi}{T}$ 与有效值 $U=\\frac{U_m}{\\sqrt{2}}$。",
          knowledgeId: "electricity-5-1"
        },
        {
          name: "纯电阻交流电路功率",
          textbookModule: "选择性必修二 · 交变电流",
          coreIdea: "求电功必须用有效值：$W=\\frac{U^2}{R}t$。",
          knowledgeId: "electricity-5-2"
        }
      ],
      stitchingPoints: ["先读 $T=0.02\\,\\text{s}$ 得 $\\omega=100\\pi\\,\\text{rad/s}$，再由 $U_m=10\\sqrt{2}\\,\\text{V}$ 得 $U=10\\,\\text{V}$，电功与电流峰值分别由有效值与峰值各算一次。"],
      disguises: ["选项把频率 $50\\,\\text{Hz}$ 与角频率 $100\\pi$ 混写，把电流有效值 $0.2\\,\\text{A}$ 冒充峰值。"]
    },
    conditionTable: [
      {
        signal: "电压峰值 $U_m=10\\sqrt{2}\\,\\text{V}$、周期 $T=0.02\\,\\text{s}$",
        triggeredModel: "$u=U_m\\sin\\omega t$，$\\omega=\\frac{2\\pi}{T}$",
        hiddenTrap: "把角频率 $100\\pi$ 当成频率 $100\\,\\text{Hz}$",
        firstAction: "先算 $f=\\frac{1}{T}=50\\,\\text{Hz}$、$\\omega=100\\pi\\,\\text{rad/s}$"
      },
      {
        signal: "电阻 $R=50\\,\\Omega$ 接在交流电源上 1 s",
        triggeredModel: "$I_m=\\frac{U_m}{R}$，$W=\\frac{U^2}{R}t$",
        hiddenTrap: "用峰值算电功，或把有效值 $0.2\\,\\text{A}$ 当峰值",
        firstAction: "分别算峰值电流 $0.2\\sqrt{2}\\,\\text{A}$ 与有效值 $I=0.2\\,\\text{A}$，再算 $W=I^2Rt=2\\,\\text{J}$"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "由图像读周期与峰值，逐项判别",
        isDecisiveMove: true,
        motivation: "交流电四值换算必须先由图读出周期与峰值，再用有效值定义核对每个选项，尤其不能把峰值当作有效值代入功率计算。",
        derivation: "$T=0.02\\,\\text{s}$，故 $f=\\frac{1}{T}=50\\,\\text{Hz}$，A 错；$\\omega=\\frac{2\\pi}{T}=100\\pi\\,\\text{rad/s}$。\n\n$U_m=10\\sqrt{2}\\,\\text{V}$，故 $I_m=\\frac{U_m}{R}=\\frac{10\\sqrt{2}}{50}\\,\\text{A}=0.2\\sqrt{2}\\,\\text{A}$，B 错。\n\n有效值 $I=\\frac{I_m}{\\sqrt{2}}=0.2\\,\\text{A}$，$W=I^2Rt=0.2^2\\times 50\\times 1\\,\\text{J}=2\\,\\text{J}$，C 错。\n\n$u=U_m\\sin\\omega t=10\\sqrt{2}\\sin(100\\pi t)\\,\\text{V}$，D 正确。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "读图",
        prompt: "横轴一个完整波形对应的时间是多少？纵轴最大电压是多少？"
      },
      {
        level: 2,
        stage: "峰值与有效值",
        prompt: "峰值电流 $I_m=U_m/R$ 与有效值 $I=I_m/\\sqrt{2}$ 分别是多少？"
      },
      {
        level: 3,
        stage: "电功口径",
        prompt: "求 1 s 内消耗的电能应当用峰值还是有效值？算出 $W$ 与选项 C 比较。"
      }
    ],
    microVariant: {
      title: "微变式：若电压峰值变为 $20\\,\\text{V}$",
      statement: "周期不变，电阻仍为 $50\\,\\Omega$，1 s 内消耗的电能变为多少？",
      oralRequirement: "口述有效值代入过程。",
      referenceApproach: "$U=\\frac{20}{\\sqrt{2}}=10\\sqrt{2}\\,\\text{V}$，$W=\\frac{U^2}{R}t=\\frac{200}{50}\\times 1=4\\,\\text{J}$。"
    }
  },
  coachScript: {
    openingMessage: "交变电流读图题，四个选项分别考频率、峰值电流、电功与瞬时表达式，逐个核对即可。",
    checkpoints: [
      {
        id: "cp-1",
        title: "读周期、峰值与角频率",
        prompt: "从 $u-t$ 图读出 $T$ 和 $U_m$，再算 $f$ 与 $\\omega$。",
        expectedKeywords: ["0.02", "50", "100π"],
        successFeedback: "正确！$T=0.02\\,\\text{s}$，$f=50\\,\\text{Hz}$，$\\omega=100\\pi\\,\\text{rad/s}$。",
        diagnostics: {
          missed_condition: "注意横轴单位是秒，一个完整正弦波为 $0.02\\,\\text{s}$。",
          wrong_model: "角频率 $\\omega=2\\pi f$，不是频率 $f$。",
          tool_conversion_stuck: "先由 $U_m=10\\sqrt{2}\\,\\text{V}$ 除以 $R$ 得峰值电流。",
          calculation_slip: "核对 $2\\pi/0.02=100\\pi$。"
        }
      },
      {
        id: "cp-2",
        title: "有效值算电功并选答案",
        prompt: "1 s 内消耗的电能用哪个值计算？结果是多少，最终选哪一个？",
        expectedKeywords: ["有效值", "2", "D"],
        successFeedback: "满分！$W=I^2Rt=2\\,\\text{J}$，正确选项为 D。",
        diagnostics: {
          missed_condition: "交流电功一律用有效值。",
          wrong_model: "$I=I_m/\\sqrt{2}=0.2\\,\\text{A}$。",
          tool_conversion_stuck: "代入 $W=I^2Rt$。",
          calculation_slip: "$0.2^2\\times 50=2$。"
        }
      }
    ],
    closingSummary: ["第一，从 $u-t$ 图先读周期 $T$ 得频率 $f=1/T$ 与角频率 $\\omega=2\\pi f$。", "第二，峰值 $U_m$ 与有效值 $U=U_m/\\sqrt{2}$ 分工明确：瞬时式和峰值电流用峰值，电功用有效值。", "第三，纯电阻电路的电功按 $W=I^2Rt$ 计算，避免把有效值当成峰值。"],
    variantQuestion: "若把电压的有效值保持不变、周期减半，电阻 1 s 内消耗的电能会变化吗？"
  }
}
