import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2024_02: GaokaoProblem = {
  id: "prob-2024-guangdong-02",
  subject: "physics",
  year: 2024,
  province: "广东",
  paper: "广东卷",
  questionNumber: 2,
  totalScore: 4,
  category: "objective-finale",
  questionFormat: "single-choice",
  title: "重离子加速器核反应守恒",
  topic: "vibration-modern-experiment",
  topicLabel: "原子核与核反应",
  knowledgeIds: ["nuclear-1-3", "nuclear-1-4"],
  difficulty: 2,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/广东/2024年高考物理试卷（广东）（教师版）.pdf",
  sourcePages: "P1–P2",
  stem: "我国正在建设的大科学装置——“强流重离子加速器”。其科学目标之一是探寻神秘的“119 号”元素，科学家尝试使用核反应 $Y + {}_{95}^{243}\\mathrm{Am} \\to {}_{119}^{A}\\mathrm{X} + 2{}_{0}^{1}\\mathrm{n}$ 产生该元素。关于原子核 $Y$ 和质量数 $A$，下列选项正确的是（  ）\n\nA. $Y$ 为 ${}_{26}^{58}\\mathrm{Fe}$，$A=299$\n\nB. $Y$ 为 ${}_{26}^{58}\\mathrm{Fe}$，$A=301$\n\nC. $Y$ 为 ${}_{24}^{54}\\mathrm{Cr}$，$A=295$\n\nD. $Y$ 为 ${}_{24}^{54}\\mathrm{Cr}$，$A=297$",
  officialAnswer: "C",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 广东卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；本题原卷无题干配图。",
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "核反应电荷数与质量数守恒",
          textbookModule: "选择性必修三 · 原子核",
          coreIdea: "核反应前后电荷数总和与质量数总和分别守恒，一次列出两个一次方程。",
          knowledgeId: "nuclear-1-3"
        }
      ],
      stitchingPoints: ["先由电荷数守恒定出 $Y$ 的质子数 24，再由质量数守恒定出 $A=295$。"],
      disguises: ["“119 号”元素名称与装置背景与计算无关，两个守恒量才是唯一依据。"]
    },
    conditionTable: [
      {
        signal: "核反应式 ${}_{Z}^{A_Y}Y+{}_{95}^{243}\\mathrm{Am}\\to{}_{119}^{A}\\mathrm{X}+2{}_{0}^{1}\\mathrm{n}$",
        triggeredModel: "电荷数守恒 $Z+95=119$；质量数守恒 $A_Y+243=A+2$",
        hiddenTrap: "漏算两个中子的质量数 2",
        firstAction: "先解 $Z=24$，再结合选项确定 $A_Y=54$，最后解 $A=295$"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "分别列电荷数与质量数守恒方程",
        isDecisiveMove: true,
        motivation: "核反应方程抓住电荷数与质量数分别守恒，先由电荷数定出元素种类，再由质量数补全核子数，最后对照选项取核素符号。",
        derivation: "电荷数守恒：$Z_Y+95=119+2\\times 0$，得 $Z_Y=24$，即 $Y$ 为铬（Cr）核，结合选项取 ${}_{24}^{54}\\mathrm{Cr}$。\n\n质量数守恒：$54+243=A+2\\times 1$，得 $A=295$。\n\n故正确选项为 C。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "守恒对象",
        prompt: "核反应方程中哪两个量在反应前后必须分别守恒？"
      },
      {
        level: 2,
        stage: "电荷数",
        prompt: "设 $Y$ 的质子数为 $Z_Y$，由 $Z_Y+95=119$ 求 $Z_Y$。"
      },
      {
        level: 3,
        stage: "质量数",
        prompt: "别漏掉右侧 2 个中子，由 $54+243=A+2$ 求 $A$。"
      }
    ],
    microVariant: {
      title: "微变式：若产物为 3 个中子",
      statement: "其余条件不变，反应放出 $3{}_{0}^{1}\\mathrm{n}$，则 $A$ 变为多少？",
      oralRequirement: "口述质量数守恒式。",
      referenceApproach: "$54+243=A+3$，得 $A=294$。"
    }
  },
  coachScript: {
    openingMessage: "核反应配平只需两条守恒律，先把方程写成电荷数与质量数两个一次方程。",
    checkpoints: [
      {
        id: "cp-1",
        title: "求 Y 的质子数与质量数 A",
        prompt: "由电荷数守恒求 $Y$ 的质子数，再由质量数守恒求 $A$，最终选什么？",
        expectedKeywords: ["24", "295", "C"],
        successFeedback: "正确！$Y={}_{24}^{54}\\mathrm{Cr}$，$A=295$，选 C。",
        diagnostics: {
          missed_condition: "两个中子贡献质量数 2、电荷数 0。",
          wrong_model: "电荷数与质量数必须分别守恒，不能混为一式。",
          tool_conversion_stuck: "查元素周期表，24 号元素是 Cr。",
          calculation_slip: "核对 $54+243-2=295$。"
        }
      }
    ],
    closingSummary: ["第一，核反应配平的依据是电荷数守恒与质量数守恒。", "第二，中子的电荷数为 0、质量数为 1，先定电荷数再定质量数最稳。", "第三，由 $Z_Y=24$ 锁定 Cr，由 $A=54+243-2=295$ 锁定选项 C。"],
    variantQuestion: "若入射粒子改为 ${}_{26}^{58}\\mathrm{Fe}$，为保持电荷数守恒，产物 X 的原子序数应是多少？"
  }
}
