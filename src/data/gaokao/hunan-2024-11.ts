import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2024_11: GaokaoProblem = {
  id: "prob-2024-hunan-11",
  subject: "physics",
  year: 2024,
  province: "湖南",
  paper: "湖南卷",
  questionNumber: 11,
  totalScore: 9,
  category: "experiment",
  questionFormat: "experiment",
  title: "金属丝阻值随气压变化实验与电表内阻误差",
  topic: "electrostatics-circuits",
  topicLabel: "电阻测量实验",
  knowledgeIds: ["experiment-3-2", "electricity-2-4"],
  difficulty: 3,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/湖南/2024年高考物理试卷（湖南）（教师版）.pdf",
  sourcePages: "P8–P9",
  diagramId: "prob-2024-hunan-11",
  stem: "某实验小组要探究一金属丝的阻值随气压变化的规律，搭建了如图 a 所示的装置。电阻测量原理如图 b 所示，$E$ 是电源，$V$ 为电压表，$A$ 为电流表。\n\n（1）保持玻璃管内压强为 1 个标准大气压，电流表示数为 $100\\,\\text{mA}$，电压表量程为 $3\\,\\text{V}$，表盘如图 c 所示，示数为____$\\,\\text{V}$，此时金属丝阻值的测量值 $R$ 为____$\\Omega$（保留 3 位有效数字）；\n\n（2）打开抽气泵，降低玻璃管内气压 $p$，保持电流 $I$ 不变，读出电压表示数 $U$，计算出对应的金属丝阻值；\n\n（3）根据测量数据绘制 $R-p$ 关系图线，如图 d 所示；\n\n（4）如果玻璃管内气压是 0.5 个标准大气压，保持电流为 $100\\,\\text{mA}$，电压表指针应该在图 c 指针位置的____侧（填“左”或“右”）；\n\n（5）若电压表是非理想电压表，则金属丝电阻的测量值____真实值（填“大于”“小于”或“等于”）。",
  officialAnswer: "（1）$1.23\\,\\text{V}$，$12.3\\,\\Omega$；（4）右；（5）小于",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 湖南卷教师版 .pdf 文本层核阅（L1 解析）+ 教育考试院公开参考答案交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "伏安法测电阻与读数",
          textbookModule: "必修三 · 实验：测量金属的电阻率",
          coreIdea: "电压表 $0\\sim3\\,\\text{V}$ 分度值 $0.1\\,\\text{V}$、估读一位；$R=U/I$。",
          knowledgeId: "experiment-3-2"
        },
        {
          name: "电流表外接法系统误差",
          textbookModule: "必修三 · 电流表内接与外接",
          coreIdea: "外接法中电流表测得的是金属丝与电压表电流之和，$I_{\\text{测}}>I_{\\text{真}}$，故 $R_{\\text{测}}<R_{\\text{真}}$。",
          knowledgeId: "electricity-2-4"
        }
      ],
      stitchingPoints: ["先读 $U=1.23\\,\\text{V}$ 得 $R=12.3\\,\\Omega$，再由 $R-p$ 图像判断气压降低时 $R$ 增大、电压指针右偏，最后用外接法分流判断误差方向。"],
      disguises: ["非理想电压表分流使电流表读数偏大，测量值偏小而非偏大。"]
    },
    conditionTable: [
      {
        signal: "电压表量程 $3\\,\\text{V}$、示数 $1.23\\,\\text{V}$，$I=100\\,\\text{mA}$",
        triggeredModel: "$R=U/I=1.23/0.100=12.3\\,\\Omega$",
        hiddenTrap: "忘记把 mA 换算成 A，或未按估读规则读数",
        firstAction: "读数 $1.23\\,\\text{V}$，得 $R=12.3\\,\\Omega$"
      },
      {
        signal: "电流表外接法、电压表内阻有限",
        triggeredModel: "$I_{\\text{测}}=I_{\\text{真}}+U/R_V$，$R_{\\text{测}}=U/I_{\\text{测}}<R_{\\text{真}}$",
        hiddenTrap: "把外接法误差方向记反",
        firstAction: "电压表分流使电流偏大，故电阻测量值偏小"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "读数与阻值计算、指针移动方向",
        derivation: "电压表量程 $0\\sim3\\,\\text{V}$，分度值 $0.1\\,\\text{V}$，估读一位得 $U=1.23\\,\\text{V}$。\n$$R=\\frac{U}{I}=\\frac{1.23}{0.100}\\,\\Omega=12.3\\,\\Omega$$\n\n由图 d 可知气压越小金属丝电阻越大，$p=0.5$ 个标准大气压时 $R$ 增大；保持 $I$ 不变，$U=IR$ 增大，指针向右偏。"
      },
      {
        id: "step-2",
        title: "非理想电压表引起的系统误差",
        isDecisiveMove: true,
        motivation: "外接法中电流表位于电压表分流点之外，读数包含了流过电压表的电流，必须把这部分额外电流计入才不会判反误差。",
        derivation: "$I_{\\text{测}}=I_{\\text{真}}+\\frac{U}{R_V}>I_{\\text{真}}$，而电压表读数 $U$ 就是金属丝两端真实电压，故\n$$R_{\\text{测}}=\\frac{U}{I_{\\text{测}}}<\\frac{U}{I_{\\text{真}}}=R_{\\text{真}}$$\n测量值小于真实值。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "电表读数",
        prompt: "电压表量程 $3\\,\\text{V}$、分度值 $0.1\\,\\text{V}$，需要估读几位？读数与 $R=U/I$ 是多少？"
      },
      {
        level: 2,
        stage: "图像趋势",
        prompt: "图 d 中 $R$ 随 $p$ 减小而增大还是减小？保持 $I$ 不变时 $U$ 怎么变？"
      },
      {
        level: 3,
        stage: "外接法误差",
        prompt: "电流表外接时，电流表读数比流过金属丝的真实电流大还是小？对 $R_{\\text{测}}$ 有何影响？"
      }
    ],
    microVariant: {
      title: "微变式：改用电流表内接法",
      statement: "若改用电流表内接法，金属丝电阻的测量值与真实值相比如何？",
      oralRequirement: "说明电流表分压的影响。",
      referenceApproach: "内接法电压表测得金属丝与电流表总电压，$U_{\\text{测}}>U_{\\text{真}}$，故 $R_{\\text{测}}>R_{\\text{真}}$。"
    }
  },
  coachScript: {
    openingMessage: "伏安法实验三件事：读数、由图像判趋势、由内外接法判系统误差。",
    checkpoints: [
      {
        id: "cp-1",
        title: "读数与阻值",
        prompt: "电压表读数是多少？$I=100\\,\\text{mA}$ 时 $R$ 是多少？",
        expectedKeywords: ["1.23", "12.3"],
        successFeedback: "正确！$U=1.23\\,\\text{V}$，$R=12.3\\,\\Omega$。",
        diagnostics: {
          missed_condition: "量程 $3\\,\\text{V}$ 分度值 $0.1\\,\\text{V}$，需估读一位。",
          wrong_model: "$R=U/I$。",
          tool_conversion_stuck: "$100\\,\\text{mA}=0.100\\,\\text{A}$。",
          calculation_slip: "$1.23/0.1=12.3$。"
        }
      },
      {
        id: "cp-2",
        title: "指针方向与误差",
        prompt: "气压减半时指针向哪偏？非理想电压表下 $R_{\\text{测}}$ 偏大还是偏小？",
        expectedKeywords: ["右", "小于"],
        successFeedback: "满分！指针右偏，$R_{\\text{测}}<R_{\\text{真}}$。",
        diagnostics: {
          missed_condition: "由图 d 知气压越低电阻越大。",
          wrong_model: "外接法电压表分流使电流测量值偏大。",
          tool_conversion_stuck: "$R_{\\text{测}}=U/(I_{\\text{真}}+U/R_V)$。",
          calculation_slip: "分母偏大则比值偏小。"
        }
      }
    ],
    closingSummary: ["第一，电压表读数 $1.23\\,\\text{V}$，$R=U/I=12.3\\,\\Omega$。", "第二，由 $R-p$ 图像知气压降低时电阻增大，恒流下电压增大，指针右偏。", "第三，电流表外接法中电压表分流使电流读数偏大，故 $R_{\\text{测}}<R_{\\text{真}}$。"],
    variantQuestion: "若电压表内阻趋于无穷大，外接法的系统误差会怎样？"
  }
}
