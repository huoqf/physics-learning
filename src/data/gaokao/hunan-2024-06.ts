import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2024_06: GaokaoProblem = {
  id: "prob-2024-hunan-06",
  subject: "physics",
  year: 2024,
  province: "湖南",
  paper: "湖南卷",
  questionNumber: 6,
  totalScore: 4,
  category: "objective-finale",
  questionFormat: "single-choice",
  title: "风力发电输电网络线损功率变化",
  topic: "electrostatics-circuits",
  topicLabel: "远距离输电",
  knowledgeIds: ["electricity-6-2", "electricity-5-1"],
  masterModelId: "model-transformer-transmission",
  difficulty: 3,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/湖南/2024年高考物理试卷（湖南）（教师版）.pdf",
  sourcePages: "P3–P4",
  diagramId: "prob-2024-hunan-06",
  stem: "某实验小组模拟风力发电厂输电网络供电的装置如图所示。已知发电机转子以角速度 $\\omega$ 匀速转动，升、降压变压器均为理想变压器，输电线路上的总电阻可简化为一个定值电阻 $R_0$。当用户端接一个定值电阻 $R$ 时，$R_0$ 上消耗的功率为 $P$。不计其余电阻，下列说法正确的是（  ）\n\nA. 风速增加，若转子角速度增加一倍，则 $R_0$ 上消耗的功率为 $4P$\n\nB. 输电线路距离增加，若 $R_0$ 阻值增加一倍，则 $R_0$ 消耗的功率为 $4P$\n\nC. 若升压变压器的副线圈匝数增加一倍，则 $R_0$ 上消耗的功率为 $8P$\n\nD. 若在用户端再并联一个完全相同的电阻 $R$，则 $R_0$ 上消耗的功率为 $6P$",
  officialAnswer: "A",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 湖南卷教师版 .pdf 文本层核阅（L1 解析）+ 教育考试院公开参考答案交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  targetAnimation: {
    animId: "anim-power-transmission",
    presetParams: {
      mode: 0,
      P1: 1000,
      U2: 100,
      r: 2,
      N: 1,
      k: 10,
      showIdeal: 1
    },
    presetDescription: "调节升压电压观察输电线损耗功率变化"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "交流发电机电动势与角速度",
          textbookModule: "选择性必修二 · 交变电流",
          coreIdea: "$e=NBS\\omega\\sin\\omega t$，故电动势有效值 $E\\propto\\omega$。",
          knowledgeId: "electricity-5-1"
        },
        {
          name: "理想变压器与输电线损耗",
          textbookModule: "选择性必修二 · 远距离输电",
          coreIdea: "升压副线圈电压确定输电电流 $I_2=\\frac{U_2}{R_0+k^2R}$，线损 $P_{\\text{损}}=I_2^2R_0$。",
          knowledgeId: "electricity-6-2"
        }
      ],
      stitchingPoints: ["把发电机—升压—线路—降压—用户等效为单一回路，由 $I_2\\propto U_2$（其余电阻不变时）判断线损按平方变化。"],
      disguises: ["$R_0$ 加倍或负载并联时，回路总电阻同时变化，不能简单按 $P=U^2/R_0$ 或固定电流推算。"]
    },
    conditionTable: [
      {
        signal: "转子角速度 $\\omega$ 增加一倍",
        triggeredModel: "$E\\propto\\omega$，故 $U_2$ 加倍、$I_2$ 加倍，$P_{\\text{损}}\\to4P$",
        hiddenTrap: "以为频率变化会改变变压器匝数比",
        firstAction: "由 $e=NBS\\omega$ 得电压加倍，线损变 $4P$"
      },
      {
        signal: "$R_0$ 加倍或用户端并联 $R$",
        triggeredModel: "$I_2=\\frac{U_2}{R_0+k^2R_{\\text{负载}}}$，需重新算分母",
        hiddenTrap: "固定电流或固定电压直接套平方关系",
        firstAction: "分母改变，$P_{\\text{损}}$ 均不为 $4P$ 或 $6P$"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "等效回路与角速度加倍",
        isDecisiveMove: true,
        motivation: "把降压变压器与用户电阻折算到输电侧为 $k^2R$，整个输电回路变成单一串联电路，各扰动对电流的影响即可统一用欧姆定律判断。",
        derivation: "设降压变压器原副线圈匝数比为 $k:1$，则用户电阻折算到原线圈侧为 $k^2R$，输电电流\n$$I_2=\\frac{U_2}{R_0+k^2R}$$\n发电机电动势有效值 $E\\propto\\omega$。当 $\\omega$ 加倍，升压变压器原、副线圈电压均加倍，$I_2'=2I_2$，故\n$$P_{\\text{损}}'=I_2'^2R_0=4I_2^2R_0=4P$$\nA 正确。"
      },
      {
        id: "step-2",
        title: "排除其余三项",
        derivation: "B：$R_0$ 加倍时 $I_2''=\\frac{U_2}{2R_0+k^2R}$，$P''=I_2''^2\\cdot 2R_0\\neq4P$。\n\nC：升压副线圈匝数加倍使 $U_2$ 加倍，$I_2$ 加倍，线损为 $4P$ 而非 $8P$。\n\nD：用户并联相同 $R$ 后负载等效为 $k^2R/2$，线损不是 $6P$。故选 A。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "电源电压",
        prompt: "发电机转子角速度加倍时，感应电动势有效值如何变化？"
      },
      {
        level: 2,
        stage: "等效电阻",
        prompt: "降压变压器与用户电阻折算到输电侧是多少？输电电流怎么写？"
      },
      {
        level: 3,
        stage: "线损",
        prompt: "线损 $P=I^2R_0$；角速度加倍后电流加倍，线损变为几倍？"
      }
    ],
    microVariant: {
      title: "微变式：升压副线圈匝数加倍",
      statement: "其余条件不变，升压变压器副线圈匝数加倍，线损变为原来的几倍？",
      oralRequirement: "口述电压与电流变化。",
      referenceApproach: "$U_2$ 加倍、$I_2$ 加倍，线损变为 $4P$。"
    }
  },
  coachScript: {
    openingMessage: "把降压变压器和用户电阻折算到输电侧，整条线路化为一个串联回路，四个选项都能用欧姆定律解决。",
    checkpoints: [
      {
        id: "cp-1",
        title: "等效回路与角速度",
        prompt: "写出输电电流表达式；角速度加倍时电压、电流、线损如何变化？",
        expectedKeywords: ["NBSω", "2I", "4P", "A"],
        successFeedback: "正确！$E\\propto\\omega$，线损变为 $4P$，选 A。",
        diagnostics: {
          missed_condition: "角速度影响发电机电动势有效值。",
          wrong_model: "$I_2=U_2/(R_0+k^2R)$，$P_{\\text{损}}=I_2^2R_0$。",
          tool_conversion_stuck: "先定 $U_2\\propto\\omega$。",
          calculation_slip: "$2^2=4$。"
        }
      }
    ],
    closingSummary: ["第一，把降压变压器和用户电阻折算到输电侧为 $k^2R$，输电电流 $I_2=U_2/(R_0+k^2R)$。", "第二，发电机 $E\\propto\\omega$，角速度加倍使 $U_2$ 与 $I_2$ 均加倍。", "第三，线损 $I_2^2R_0$ 变为 $4P$，其余扰动因总电阻同时变化均不满足所给倍数。"],
    variantQuestion: "若要减小线损，应提高升压变压器的副线圈电压还是降低它？"
  }
}
