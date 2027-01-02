import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2024_11: GaokaoProblem = {
  id: "prob-2024-guangdong-11",
  subject: "physics",
  year: 2024,
  province: "广东",
  paper: "广东卷",
  questionNumber: 11,
  totalScore: 7,
  category: "experiment",
  questionFormat: "experiment",
  title: "必做实验：测加速度、游标卡尺读数与双缝干涉调节",
  topic: "vibration-modern-experiment",
  topicLabel: "物理实验",
  knowledgeIds: ["experiment-1-1", "experiment-3-1", "experiment-3-3"],
  difficulty: 2,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/广东/2024年高考物理试卷（广东）（教师版）.pdf",
  sourcePages: "P8–P9",
  diagramId: "prob-2024-guangdong-11",
  stem: "下列是《普通高中物理课程标准》中列出的三个必做实验的部分步骤，请完成实验操作和计算。\n\n（1）图甲是“探究加速度与物体受力、物体质量的关系”实验装置示意图。图中木板右端垫高的目的是____。图乙是实验得到纸带的一部分，每相邻两计数点间有四个点未画出。相邻计数点的间距已在图中给出。打点计时器电源频率为 $50\\,\\text{Hz}$，则小车的加速度大小为____$\\,\\text{m/s}^2$（结果保留 3 位有效数字）。\n\n（2）在“长度的测量及其测量工具的选用”实验中，某同学用 50 分度的游标卡尺测量一圆柱体的长度，示数如图丙所示，图丁为局部放大图，读数为____$\\,\\text{cm}$。\n\n（3）在“用双缝干涉实验测量光的波长”实验调节过程中，在光具座上安装光源、遮光筒和光屏。遮光筒不可调节。打开并调节____，使光束沿遮光筒的轴线把光屏照亮。取下光屏，装上单缝、双缝和测量头。调节测量头，并缓慢调节单缝的角度直到目镜中观察到____。",
  officialAnswer: "（1）平衡摩擦力，$2.86\\,\\text{m/s}^2$；（2）$4.122\\,\\text{cm}$；（3）光源（的高度和角度），清晰的干涉条纹",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 广东卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。第 11(2) 游标卡尺读数各整理版在 4.108–4.122 cm 间有差异，按本地教师版 4.122 cm 录入。",
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "逐差法求纸带加速度",
          textbookModule: "必修一 · 实验：探究加速度与力、质量的关系",
          coreIdea: "相邻计数点时间间隔 $T=5\\times0.02=0.1\\,\\text{s}$，用逐差法 $a=\\frac{(s_4+s_5+s_6)-(s_1+s_2+s_3)}{9T^2}$。",
          knowledgeId: "experiment-1-1"
        },
        {
          name: "50 分度游标卡尺读数",
          textbookModule: "必修三 · 实验：导体电阻率的测量（长度的测量）",
          coreIdea: "精度 $0.02\\,\\text{mm}$，读数 = 主尺整毫米数 + 对齐格数 $\\times0.02\\,\\text{mm}$。",
          knowledgeId: "experiment-3-1"
        },
        {
          name: "双缝干涉调节要点",
          textbookModule: "选择性必修一 · 实验：用双缝干涉测量光的波长",
          coreIdea: "先调光源使光束沿遮光筒轴线，再调单缝与双缝平行获得清晰干涉条纹。",
          knowledgeId: "experiment-3-3"
        }
      ],
      stitchingPoints: ["三个必做实验各自独立，按“仪器原理—读数/数据处理—调节目标”逐空填写。"],
      disguises: ["50 分度游标卡尺不估读；纸带计数点间有 4 个点未画出意味着 $T=0.1\\,\\text{s}$ 而非 $0.02\\,\\text{s}$。"]
    },
    conditionTable: [
      {
        signal: "相邻计数点间有 4 个点未画出，频率 $50\\,\\text{Hz}$",
        triggeredModel: "$T=5\\times0.02=0.1\\,\\text{s}$，逐差法求 $a$",
        hiddenTrap: "把计数点间隔当成 $0.02\\,\\text{s}$",
        firstAction: "代入 $a=\\frac{(16.29+13.43+10.59-7.72-4.88-2.01)\\times10^{-2}}{9\\times0.1^2}\\approx2.86\\,\\text{m/s}^2$"
      },
      {
        signal: "50 分度游标卡尺图丙、图丁",
        triggeredModel: "$41\\,\\text{mm}+11\\times0.02\\,\\text{mm}=41.22\\,\\text{mm}$",
        hiddenTrap: "误按 20 分度或 10 分度精度读数",
        firstAction: "读主尺 $41\\,\\text{mm}$ 加第 11 格 $0.22\\,\\text{mm}$，得 $4.122\\,\\text{cm}$"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "纸带逐差法求加速度",
        isDecisiveMove: true,
        motivation: "纸带每两个计数点间还有 4 个点未画出，周期应为 5×0.02 s=0.1 s 这一易错前提；再用逐差法分组求差，才能充分利用六段数据减小偶然误差。",
        derivation: "木板右端垫高是为了平衡摩擦力。\n\n每相邻两计数点间有 4 个点未画出，$T=5\\times0.02\\,\\text{s}=0.1\\,\\text{s}$。由逐差法：\n$$a=\\frac{(16.29+13.43+10.59-7.72-4.88-2.01)\\times10^{-2}}{9\\times0.1^2}\\,\\text{m/s}^2\\approx2.86\\,\\text{m/s}^2$$"
      },
      {
        id: "step-2",
        title: "游标卡尺读数与双缝干涉调节",
        derivation: "50 分度游标卡尺精度为 $0.02\\,\\text{mm}$，读数为\n$$41\\,\\text{mm}+11\\times0.02\\,\\text{mm}=41.22\\,\\text{mm}=4.122\\,\\text{cm}$$\n\n遮光筒不可调节，因此应调节光源的高度和角度使光束沿轴线照亮光屏；装上单缝、双缝和测量头后，缓慢调节单缝角度直到目镜中观察到清晰的干涉条纹。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "计数点周期",
        prompt: "相邻计数点间有 4 个点未画出，打点周期 $0.02\\,\\text{s}$，计数点间隔 $T$ 是多少？"
      },
      {
        level: 2,
        stage: "游标精度",
        prompt: "50 分度游标卡尺每格精度是多少毫米？主尺读数加游标读数得多少？"
      },
      {
        level: 3,
        stage: "光路调节",
        prompt: "遮光筒不能动，要让光束沿轴线应调哪个器材？观察到什么才算调好？"
      }
    ],
    microVariant: {
      title: "微变式：改用 20 分度游标卡尺",
      statement: "若主尺仍为 $41\\,\\text{mm}$、第 11 格对齐，用 20 分度游标卡尺读数应为多少？",
      oralRequirement: "口述精度变化。",
      referenceApproach: "20 分度精度 $0.05\\,\\text{mm}$，读数为 $41+11\\times0.05=41.55\\,\\text{mm}=4.155\\,\\text{cm}$。"
    }
  },
  coachScript: {
    openingMessage: "三个必做实验拼在一题，分别考逐差法、游标读数与光路调节，按空逐个核对。",
    checkpoints: [
      {
        id: "cp-1",
        title: "平衡摩擦力与纸带加速度",
        prompt: "木板右端垫高目的为何？$T$ 取多少？逐差法算出的加速度是多少？",
        expectedKeywords: ["平衡摩擦力", "0.1", "2.86"],
        successFeedback: "正确！$T=0.1\\,\\text{s}$，$a\\approx2.86\\,\\text{m/s}^2$。",
        diagnostics: {
          missed_condition: "4 个点未画出意味着 5 个打点间隔。",
          wrong_model: "逐差法分前后两组各三段。",
          tool_conversion_stuck: "先把厘米换成米再代入。",
          calculation_slip: "分母为 $9T^2=0.09$。"
        }
      },
      {
        id: "cp-2",
        title: "游标读数与干涉条纹调节",
        prompt: "50 分度游标卡尺读数是多少？遮光筒不可调时应调节什么、观察到什么？",
        expectedKeywords: ["4.122", "光源", "干涉条纹"],
        successFeedback: "满分！读数 $4.122\\,\\text{cm}$，调光源至出现清晰干涉条纹。",
        diagnostics: {
          missed_condition: "50 分度精度 $0.02\\,\\text{mm}$，不估读。",
          wrong_model: "主尺读数加游标格数乘精度。",
          tool_conversion_stuck: "注意单位由毫米换算为厘米。",
          calculation_slip: "$41+0.22=41.22\\,\\text{mm}$。"
        }
      }
    ],
    closingSummary: ["第一，纸带计数点间隔 $T=5\\times0.02=0.1\\,\\text{s}$，逐差法算得 $a\\approx2.86\\,\\text{m/s}^2$。", "第二，50 分度游标卡尺精度 $0.02\\,\\text{mm}$，读数为 $41+11\\times0.02=41.22\\,\\text{mm}$。", "第三，遮光筒不可调时先调光源对准轴线，再调单缝至目镜中出现清晰干涉条纹。"],
    variantQuestion: "若打点计时器频率为 $25\\,\\text{Hz}$、计数点间隔点数不变，逐差法分母 $9T^2$ 变为多少？"
  }
}
