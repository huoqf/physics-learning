import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2024_03: GaokaoProblem = {
  id: "prob-2024-jiangsu-03",
  subject: "physics",
  year: 2024,
  province: "江苏",
  paper: "江苏卷",
  questionNumber: 3,
  totalScore: 4,
  category: "objective-finale",
  questionFormat: "single-choice",
  title: "核反应方程守恒判粒子",
  topic: "vibration-modern-experiment",
  topicLabel: "核反应方程",
  knowledgeIds: ["nuclear-1-4"],
  difficulty: 2,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/江苏/2024年高考物理试卷（江苏）（教师版）.pdf",
  sourcePages: "P1",
  stem: "用粒子轰击氮核从原子核中打出了质子，该实验的核反应方程式是 $X+{}^{14}_{7}\\mathrm{N}\\to{}^{1}_{1}\\mathrm{H}+{}^{14}_{6}\\mathrm{C}$，粒子 $X$ 为（  ）\n\nA. 正电子 $ {}^{0}_{1}\\mathrm{e}$　　B. 中子 $ {}^{1}_{0}\\mathrm{n}$　　C. 氘核 $ {}^{2}_{1}\\mathrm{H}$　　D. 氦核 $ {}^{4}_{2}\\mathrm{He}$",
  officialAnswer: "B",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 江苏卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；本题原卷无题干配图。",
  targetAnimation: {
    animId: "anim-nuclear-reaction",
    presetParams: {
      mode: 0,
      reactionType: 0
    },
    presetDescription: "核反应中的质量数与电荷数守恒"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "核反应守恒律",
          textbookModule: "选择性必修三 · 原子核",
          coreIdea: "核反应前后质量数总和与电荷数总和分别守恒，据此求未知粒子的质量数与电荷数。",
          knowledgeId: "nuclear-1-4",
          animId: "anim-nuclear-reaction",
          animParams: {
            mode: 0,
            reactionType: 0
          }
        }
      ],
      stitchingPoints: ["分别列质量数守恒与电荷数守恒两个独立方程，算出 $X$ 的质量数 1、电荷数 0，即中子。"],
      disguises: ["只验算质量数就选氘核；把正电子的电荷数记成 0。"]
    },
    conditionTable: [
      {
        signal: "$X+{}^{14}_{7}\\mathrm{N}\\to{}^{1}_{1}\\mathrm{H}+{}^{14}_{6}\\mathrm{C}$",
        triggeredModel: "质量数：$A_X+14=1+14$；电荷数：$Z_X+7=1+6$",
        hiddenTrap: "把电荷数守恒写成质子数加中子数守恒",
        firstAction: "解得 $A_X=1$、$Z_X=0$，即 ${}^{1}_{0}\\mathrm{n}$"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "两守恒方程定 X",
        isDecisiveMove: true,
        motivation: "核反应方程先分别列质量数守恒与电荷数守恒两个独立方程，解出 X 的质量数和电荷数后再对照核素符号，不能只凭记忆猜。",
        derivation: "质量数守恒：$A_X+14=1+14$，得 $A_X=1$。\n\n电荷数守恒：$Z_X+7=1+6$，得 $Z_X=0$。\n\n故 $X$ 为质量数 1、电荷数 0 的中子 $ {}^{1}_{0}\\mathrm{n}$，选 B。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "列守恒",
        prompt: "核反应方程必须同时满足哪两个守恒？"
      },
      {
        level: 2,
        stage: "算质量数",
        prompt: "由反应前后质量数之和相等求 $X$ 的质量数。"
      },
      {
        level: 3,
        stage: "算电荷数",
        prompt: "由电荷数守恒求 $X$ 的电荷数，确定是哪种粒子。"
      }
    ],
    microVariant: {
      title: "微变式：若产物为 ${}^{1}_{1}\\mathrm{H}+{}^{17}_{8}\\mathrm{O}$",
      statement: "入射粒子 $X$ 应是什么？",
      oralRequirement: "口述两守恒方程的改写。",
      referenceApproach: "$A_X=1+17-14=4$，$Z_X=1+8-7=2$，故 $X$ 为氦核 ${}^{4}_{2}\\mathrm{He}$。",
    }
  },
  coachScript: {
    openingMessage: "核反应方程只靠质量数与电荷数双守恒，两个方程联立就能唯一确定未知粒子。",
    checkpoints: [
      {
        id: "cp-1",
        title: "质量数守恒",
        prompt: "由质量数守恒求 $X$ 的质量数 $A_X$。",
        expectedKeywords: ["1"],
        successFeedback: "对！$A_X=1+14-14=1$。",
        diagnostics: {
          missed_condition: "回看条件表：$X+{}^{14}_{7}\\mathrm{N}\\to{}^{1}_{1}\\mathrm{H}+{}^{14}_{6}\\mathrm{C}$。",
          wrong_model: "本题应调用：质量数：$A_X+14=1+14$；电荷数：$Z_X+7=1+6$。",
          tool_conversion_stuck: "第一步先做条件转译：解得 $A_X=1$、$Z_X=0$，即 ${}^{1}_{0}\\mathrm{n}$。",
          calculation_slip: "对照条件表末行复核：解得 $A_X=1$、$Z_X=0$，即 ${}^{1}_{0}\\mathrm{n}$。"
        }
      },
      {
        id: "cp-2",
        title: "电荷数守恒定粒子",
        prompt: "由电荷数守恒求 $Z_X$，确定 $X$ 并选答案。",
        expectedKeywords: ["0", "中子", "B"],
        successFeedback: "正确！$Z_X=0$，$X$ 是中子，选 B。",
        diagnostics: {
          missed_condition: "回看条件表：$X+{}^{14}_{7}\\mathrm{N}\\to{}^{1}_{1}\\mathrm{H}+{}^{14}_{6}\\mathrm{C}$。",
          wrong_model: "本题应调用：质量数：$A_X+14=1+14$；电荷数：$Z_X+7=1+6$。",
          tool_conversion_stuck: "第一步先做条件转译：解得 $A_X=1$、$Z_X=0$，即 ${}^{1}_{0}\\mathrm{n}$。",
          calculation_slip: "对照条件表末行复核：解得 $A_X=1$、$Z_X=0$，即 ${}^{1}_{0}\\mathrm{n}$。"
        }
      }
    ],
    closingSummary: ["第一，核反应方程配平依据是质量数守恒与电荷数守恒。", "第二，两个守恒方程互相独立，缺一不可。", "第三，由 $(A,Z)=(1,0)$ 唯一确定为中子。"],
    variantQuestion: "若反应前氮核换成 ${}^{15}_{7}\\mathrm{N}$ 而仍放出质子，产物核会是什么？"
  }
}
