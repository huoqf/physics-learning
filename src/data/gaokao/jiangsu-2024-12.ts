import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2024_12: GaokaoProblem = {
  id: "prob-2024-jiangsu-12",
  subject: "physics",
  year: 2024,
  province: "江苏",
  paper: "江苏卷",
  questionNumber: 12,
  totalScore: 15,
  category: "experiment",
  questionFormat: "experiment",
  title: "测金属块电阻率与电表误差分析",
  topic: "vibration-modern-experiment",
  topicLabel: "测量金属丝的电阻率",
  knowledgeIds: ["experiment-3-1", "experiment-3-5"],
  difficulty: 4,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/江苏/2024年高考物理试卷（江苏）（教师版）.pdf",
  sourcePages: "P5–P7",
  diagramId: "prob-2024-jiangsu-12",
  stem: "某同学在实验室测定金属块的电阻率，电路如图 1 所示，除被测金属块（图 2）外，还有如下实验器材可供选择：\n\nA. 直流电源：电动势约为 $3\\,\\text{V}$，内阻可忽略不计；\n\nB. 电流表 $A_1$：量程 $0\\sim100\\,\\text{mA}$，内阻 $1\\,\\Omega$；\n\nC. 电流表 $A_2$：量程 $0\\sim10\\,\\text{mA}$，内阻 $4\\,\\Omega$；\n\nD. 电压表 $V$：量程 $0\\sim3\\,\\text{V}$，内阻约 $3\\,\\text{k}\\Omega$；\n\nE. 滑动变阻器 $R_1$：$0\\sim10\\,\\Omega$；　　F. 滑动变阻器 $R_2$：$0\\sim50\\,\\Omega$；\n\nG. 开关、导线等。\n\n(1) 用多用电表欧姆挡粗测金属块电阻，测得 $A$、$B$ 端电阻 $R_{AB}=4\\,\\Omega$，测 $C$、$D$ 端电阻时如图 3 所示，则 $R_{CD}=\\underline{\\quad}\\,\\Omega$；\n\n(2) 测 $C$、$D$ 间电阻时滑动变阻器应选 $\\underline{\\quad}$（填“$E$”或“$F$”）；\n\n(3) 实物连线如图 4 所示，连错了的部分是 $\\underline{\\quad}$（填序号）；\n\n(4) 连通电路时，滑动变阻器滑片应置于最 $\\underline{\\quad}$ 端（填“左”或“右”）；\n\n(5) 实验中测量 $A$、$B$ 间电阻时选用电流表 $A_1$，测量 $C$、$D$ 间电阻时选用电流表 $A_2$，经过一系列测量得到如下结果：\n\n| 测量部位 | 选用电流表 | $\\rho/(10^{-6}\\,\\Omega\\cdot\\text{m})$ |\n| --- | --- | --- |\n| $A$、$B$ 间 | $A_1$ | 1.02 |\n| $C$、$D$ 间 | $A_2$ | 1.06 |\n\n小明认为由 $A$、$B$ 间测得的电阻计算电阻率更准确，因为测 $A$、$B$ 间电阻时所用电流表 $A_1$ 的内阻小，你认为小明的说法是否正确，说明你的理由。",
  officialAnswer: "(1) $320\\,\\Omega$（$310\\sim340\\,\\Omega$ 均正确）　(2) $F$　(3) ②　(4) 右　(5) 不正确。电流表内阻已知，采用内接法可扣除电流表分压得到被测电阻值，误差原因不是电流表内阻大小；测 $A$、$B$ 间电阻时电压表指针偏转未达满偏的 $\\dfrac13$，而测 $C$、$D$ 间电阻时指针偏转超过半偏，电压表读数相对误差较小，故测得的 $C$、$D$ 间电阻更准确，算得的电阻率更准确。",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 江苏卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  targetAnimation: {
    animId: "anim-experiment-resistivity",
    presetParams: {
      L: 40.68,
      d_mm: 2,
      wiring: 0,
      R_slider: 50
    },
    presetDescription: "伏安法测电阻率的电表选择与误差分析"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "多用电表欧姆挡读数",
          textbookModule: "必修三 · 多用电表",
          coreIdea: "欧姆挡读数＝指针示数×倍率；本图为“×100”挡、指针约 3.2，得 $320\\,\\Omega$。",
          knowledgeId: "experiment-3-5",
          animId: "anim-multimeter-ohm",
          animParams: {
            opMode: 0,
            multiplier: 100,
            R_adjust: 0,
            Rx: 320
          }
        },
        {
          name: "电流表内接法与电表读数相对误差",
          textbookModule: "必修三 · 测量电阻",
          coreIdea: "电流表内阻已知时内接法可扣除其分压；电压表读数相对误差由指针偏转比例决定，偏转越大相对误差越小。",
          knowledgeId: "experiment-3-1",
          animId: "anim-experiment-resistivity",
          animParams: {
            L: 40.68,
            d_mm: 2,
            wiring: 0,
            R_slider: 50
          }
        }
      ],
      stitchingPoints: ["先由欧姆挡粗测得 $R_{CD}\\approx320\\,\\Omega$，据此选阻值接近的滑动变阻器并识别错误连线；评价准确度时把“电流表内阻已知可修正”与“电压表偏转比例决定读数相对误差”两条合起来。"],
      disguises: ["把电表内阻小直接等同于测量更准；忽略电流表内阻已知的修正作用。"]
    },
    conditionTable: [
      {
        signal: "欧姆挡“×100”，指针约 3.2",
        triggeredModel: "$R_{CD}=3.2\\times100=320\\,\\Omega$",
        hiddenTrap: "忘记乘倍率",
        firstAction: "读数 $320\\,\\Omega$（$310\\sim340\\,\\Omega$ 均正确）"
      },
      {
        signal: "$R_{CD}\\approx320\\,\\Omega$，电源 $3\\,\\text{V}$，$A_2$ 量程 $10\\,\\text{mA}$",
        triggeredModel: "选与被测电阻接近的变阻器 $R_2$（$0\\sim50\\,\\Omega$）",
        hiddenTrap: "只按额定电流选 $10\\,\\Omega$ 变阻器",
        firstAction: "选 $F$ 以便调节范围大、取得多组有效数据"
      },
      {
        signal: "$A_1$、$A_2$ 内阻已知，两次电压表指针偏转分别为不足 $1/3$ 与超过半偏",
        triggeredModel: "内接法可扣除电流表分压；电压表偏转越大相对误差越小",
        hiddenTrap: "把小内阻电流表当成误差小的直接理由",
        firstAction: "判小明不正确，$C$、$D$ 间测得电阻及电阻率更准确"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "欧姆挡读数、选器材与查连线",
        derivation: "(1) 选择开关置于欧姆“×100”挡，指针约在 3.0 到 3.5 中间，读数约 3.2，故 $R_{CD}\\approx3.2\\times100=320\\,\\Omega$（$310\\sim340\\,\\Omega$ 均正确）。\n\n(2) 电源、电压表、电流表均满足安全要求，滑动变阻器宜选阻值较接近被测电阻、调节范围较大的 $R_2$（$0\\sim50\\,\\Omega$），即 $F$。\n\n(3) 电压表不应只与电流表并联，其 $3\\,\\text{V}$ 接线柱应接在电阻右端接线柱，故连错的是②。\n\n(4) 连通电路前应使滑动变阻器接入电阻最大、电流最小，故滑片置于最右端。"
      },
      {
        id: "step-2",
        title: "评价电阻率准确度",
        isDecisiveMove: true,
        motivation: "电阻率测量准确度要回到电压表指针偏转程度：偏转越大读数相对误差越小，而不是简单看电流表内阻大小，内阻已知时内接法可扣除分压。",
        derivation: "(5) 小明的说法不正确。电流表内阻已知，采用内接法可以扣除电流表分压求得被测电阻值，误差原因并不是电流表内阻大小；测 $A$、$B$ 间电阻时电压表指针偏转未达满偏的 $\\dfrac13$，而测 $C$、$D$ 间电阻时指针偏转超过半偏，后者电压表读数的相对误差较小，故测得的 $C$、$D$ 间电阻更准确，算得的电阻率更准确。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "欧姆读数",
        prompt: "选择开关的倍率是多少？指针示数乘以倍率得多少？"
      },
      {
        level: 2,
        stage: "选变阻器与查线",
        prompt: "为方便调节，变阻器阻值应与被测电阻接近还是远小于它？图 4 中电压表接错了哪一段？"
      },
      {
        level: 3,
        stage: "误差分析",
        prompt: "电流表内阻已知意味着什么？两次测量中电压表指针偏转比例谁更大？"
      }
    ],
    microVariant: {
      title: "微变式：若电流表内阻未知",
      statement: "对小明的判断会产生什么影响？",
      oralRequirement: "口述内接法修正需要已知内阻这一前提。",
      referenceApproach: "内阻未知时内接法无法扣除电流表分压，内阻 $1\\,\\Omega$ 相对 $4\\,\\Omega$ 已不可忽略，此时小明“小内阻更准”的理由才有讨论价值，但仍需结合电压表偏转共同判断。"
    }
  },
  coachScript: {
    openingMessage: "电学实验综合题按“粗测读数 → 选器材 → 查连线 → 安全位置 → 误差来源”逐项核对，误差分析要同时看电表内阻是否已知与指针偏转比例。",
    checkpoints: [
      {
        id: "cp-1",
        title: "读数、选变阻器与连线",
        prompt: "$R_{CD}$ 约多少？变阻器选哪个？连错的是哪一段？滑片在哪端？",
        expectedKeywords: ["320", "F", "②", "右"],
        successFeedback: "对！$320\\,\\Omega$、选 $F$、②连错、滑片置最右端。",
        diagnostics: {
          missed_condition: "回看条件表：欧姆挡“×100”，指针约 3.2。",
          wrong_model: "本题应调用：$R_{CD}=3.2\\times100=320\\,\\Omega$。",
          tool_conversion_stuck: "第一步先做条件转译：读数 $320\\,\\Omega$（$310\\sim340\\,\\Omega$ 均正确）。",
          calculation_slip: "对照条件表末行复核：判小明不正确，$C$、$D$ 间测得电阻及电阻率更准确。"
        }
      },
      {
        id: "cp-2",
        title: "评价小明说法",
        prompt: "电流表内阻已知有什么用？哪次电压表读数相对误差更小？结论是什么？",
        expectedKeywords: ["内接", "半偏", "不正确"],
        successFeedback: "正确！内接法可扣除电流表分压，$C$、$D$ 间电压表偏转过半、相对误差更小，小明说法不正确。",
        diagnostics: {
          missed_condition: "回看条件表：欧姆挡“×100”，指针约 3.2。",
          wrong_model: "本题应调用：$R_{CD}=3.2\\times100=320\\,\\Omega$。",
          tool_conversion_stuck: "第一步先做条件转译：读数 $320\\,\\Omega$（$310\\sim340\\,\\Omega$ 均正确）。",
          calculation_slip: "对照条件表末行复核：判小明不正确，$C$、$D$ 间测得电阻及电阻率更准确。"
        }
      }
    ],
    closingSummary: ["第一，欧姆挡读数等于表盘示数乘所选倍率，粗测值用于后续器材选型。", "第二，滑动变阻器阻值宜与被测电阻接近，以获得较大的有效调节范围。", "第三，电流表内阻已知时内接法可修正，电压表指针偏转越大读数相对误差越小。"],
    variantQuestion: "若电源电动势改为 $6\\,\\text{V}$ 而电压表量程仍为 $3\\,\\text{V}$，实验操作需注意什么？"
  }
}
