import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2024_05: GaokaoProblem = {
  id: "prob-2024-hunan-05",
  subject: "physics",
  year: 2024,
  province: "湖南",
  paper: "湖南卷",
  questionNumber: 5,
  totalScore: 4,
  category: "objective-finale",
  questionFormat: "single-choice",
  title: "两个异号点电荷电势随位置变化图像",
  topic: "electrostatics-circuits",
  topicLabel: "电势叠加",
  knowledgeIds: ["electricity-1-5"],
  difficulty: 3,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/湖南/2024年高考物理试卷（湖南）（教师版）.pdf",
  sourcePages: "P3",
  diagramId: "prob-2024-hunan-05",
  stem: "真空中有电荷量为 $+4q$ 和 $-q$ 的两个点电荷，分别固定在 $x$ 轴上 $-1$ 和 $0$ 处。设无限远处电势为 0，$x$ 正半轴上各点电势 $\\varphi$ 随 $x$ 变化的图像正确的是（  ）",
  officialAnswer: "D",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 湖南卷教师版 .pdf 文本层核阅（L1 解析）+ 教育考试院公开参考答案交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "点电荷电势叠加",
          textbookModule: "必修三 · 电势",
          coreIdea: "$\\varphi=k\\frac{Q_1}{r_1}+k\\frac{Q_2}{r_2}$，按正负代数相加。",
          knowledgeId: "electricity-1-5"
        }
      ],
      stitchingPoints: ["先求 $x>0$ 上 $\\varphi=0$ 的位置 $x=\\frac13$，再判断近 $0$ 处为负、远处趋于正且趋近 0。"],
      disguises: ["$+4q$ 电量虽大但距离更远，近 $-q$ 处负电势占优。"]
    },
    conditionTable: [
      {
        signal: "$+4q$ 在 $x=-1$，$-q$ 在 $x=0$，考察 $x>0$",
        triggeredModel: "$\\varphi(x)=k\\frac{4q}{x+1}-k\\frac{q}{x}$",
        hiddenTrap: "只看电荷量大小就判定电势恒为正",
        firstAction: "令 $\\varphi=0$ 解出 $x'=1/3$"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "求电势零点并判符号",
        isDecisiveMove: true,
        motivation: "两个异号电荷产生的电势在正半轴会反号，找到零点位置即可锁定正确图线。",
        derivation: "对 $x>0$，$\\varphi=k\\frac{4q}{x+1}+k\\frac{-q}{x}$。令 $\\varphi=0$：\n$$\\frac{4}{x+1}=\\frac{1}{x}\\implies 4x=x+1\\implies x=\\frac{1}{3}$$\n故 $0<x<\\frac{1}{3}$ 时 $\\varphi<0$，$x>\\frac{1}{3}$ 时 $\\varphi>0$，且 $x\\to0^+$ 时 $\\varphi\\to-\\infty$，$x\\to+\\infty$ 时 $\\varphi\\to0^+$。对应图 D。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "电势公式",
        prompt: "点电荷电势 $\\varphi=kQ/r$ 是标量，如何对两个电荷求和？"
      },
      {
        level: 2,
        stage: "零点位置",
        prompt: "令 $k\\frac{4q}{x+1}-k\\frac{q}{x}=0$，解出 $x$。"
      },
      {
        level: 3,
        stage: "极限行为",
        prompt: "$x\\to0^+$ 和 $x\\to+\\infty$ 时 $\\varphi$ 分别趋于多少？"
      }
    ],
    microVariant: {
      title: "微变式：负电荷电量变为 $-2q$",
      statement: "其余条件不变，$\\varphi=0$ 的点移到何处？",
      oralRequirement: "口述方程。",
      referenceApproach: "$\\frac{4}{x+1}=\\frac{2}{x}\\implies x=1$。"
    }
  },
  coachScript: {
    openingMessage: "电势是标量直接代数叠加，找出正半轴电势为零的点，符号分布就清楚了。",
    checkpoints: [
      {
        id: "cp-1",
        title: "求电势零点并选图",
        prompt: "写出 $\\varphi(x)$ 表达式，求 $\\varphi=0$ 的 $x$ 并判断两侧符号。",
        expectedKeywords: ["1/3", "负", "正", "D"],
        successFeedback: "满分！零点 $x=1/3$，近处负、远处正，选 D。",
        diagnostics: {
          missed_condition: "正半轴上距 $-q$ 更近，近处负电势占优。",
          wrong_model: "$\\varphi=kQ_1/r_1+kQ_2/r_2$ 标量叠加。",
          tool_conversion_stuck: "解 $\\frac{4}{x+1}=\\frac1x$。",
          calculation_slip: "$4x=x+1$ 得 $x=1/3$。"
        }
      }
    ],
    closingSummary: ["第一，电势是标量，两电荷在 $x>0$ 的电势按 $\\varphi=k4q/(x+1)-kq/x$ 叠加。", "第二，令 $\\varphi=0$ 得零点 $x=1/3$。", "第三，$0<x<1/3$ 为负、$x>1/3$ 为正且趋于 0，对应图 D。"],
    variantQuestion: "若两点电荷同为正电荷，$x$ 正半轴电势会有零点吗？"
  }
}
