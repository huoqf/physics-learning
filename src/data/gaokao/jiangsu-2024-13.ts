import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2024_13: GaokaoProblem = {
  id: "prob-2024-jiangsu-13",
  subject: "physics",
  year: 2024,
  province: "江苏",
  paper: "江苏卷",
  questionNumber: 13,
  totalScore: 6,
  category: "free-response",
  questionFormat: "free-response",
  title: "密闭容器移至月球的压强与压力",
  topic: "thermodynamics-optics",
  topicLabel: "查理定律与压强定义",
  knowledgeIds: ["thermodynamics-2-1", "thermodynamics-2-2"],
  difficulty: 2,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/江苏/2024年高考物理试卷（江苏）（教师版）.pdf",
  sourcePages: "P7",
  stem: "某科研实验站有一个密闭容器，容器内有温度为 $300\\,\\text{K}$、压强为 $10^5\\,\\text{Pa}$ 的气体，容器内有一个面积为 $0.06\\,\\text{m}^2$ 的观测台，现将这个容器移动到月球，容器内的温度变成 $240\\,\\text{K}$，整个过程可认为气体的体积不变，月球表面为真空状态。求：\n\n(1) 气体现在的压强；\n\n(2) 观测台对气体的压力。",
  officialAnswer: "(1) $8\\times10^4\\,\\text{Pa}$　(2) $4.8\\times10^3\\,\\text{N}$",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 江苏卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；本题原卷无题干配图。",
  targetAnimation: {
    animId: "anim-gas-laws",
    presetParams: {
      mode: 0,
      T: 240,
      V: 1
    },
    presetDescription: "等容过程压强与热力学温度成正比"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "等容变化查理定律",
          textbookModule: "选择性必修三 · 气体实验定律",
          coreIdea: "体积不变时 $\\dfrac{p_1}{T_1}=\\dfrac{p_2}{T_2}$，注意温度必须用热力学温度。",
          knowledgeId: "thermodynamics-2-1",
          animId: "anim-gas-laws",
          animParams: {
            mode: 0,
            T: 240,
            V: 1
          }
        },
        {
          name: "压强定义式",
          textbookModule: "选择性必修三 · 气体",
          coreIdea: "$F=pS$，月球真空只影响容器外壁压强差，容器内气体压强由状态方程决定。",
          knowledgeId: "thermodynamics-2-2"
        }
      ],
      stitchingPoints: ["先由等容关系求容器内气体末压强，再用 $F=p_2S$ 求观测台对气体的压力；月球真空不改变容器内气体压强方程。"],
      disguises: ["把热力学温度误用摄氏温度代入；把月球真空当作容器内压强为零。"]
    },
    conditionTable: [
      {
        signal: "密闭容器、体积不变，$T_1=300\\,\\text{K}\\to T_2=240\\,\\text{K}$，$p_1=10^5\\,\\text{Pa}$",
        triggeredModel: "$\\dfrac{p_1}{T_1}=\\dfrac{p_2}{T_2}$",
        hiddenTrap: "直接用摄氏度作比",
        firstAction: "得 $p_2=p_1\\dfrac{T_2}{T_1}=10^5\\times\\dfrac{240}{300}=8\\times10^4\\,\\text{Pa}$"
      },
      {
        signal: "观测台面积 $S=0.06\\,\\text{m}^2$，月球表面为真空",
        triggeredModel: "$F=p_2S$",
        hiddenTrap: "把外界真空压力计入观测台受力",
        firstAction: "观测台对气体的压力 $F=8\\times10^4\\times0.06=4.8\\times10^3\\,\\text{N}$"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "等容求末压强",
        isDecisiveMove: true,
        motivation: "先判封闭气体体积不变为等容过程，用查理定律求末压强，再由压强定义换算压力；容器外为真空并不改变内部气体压强。",
        derivation: "气体体积不变，由查理定律 $\\dfrac{p_1}{T_1}=\\dfrac{p_2}{T_2}$：\n\n$p_2=p_1\\dfrac{T_2}{T_1}=10^5\\times\\dfrac{240}{300}\\,\\text{Pa}=8\\times10^4\\,\\text{Pa}$。"
      },
      {
        id: "step-2",
        title: "由压强定义求压力",
        derivation: "由 $p=\\dfrac FS$ 得观测台对气体的压力 $F=p_2S=8\\times10^4\\times0.06\\,\\text{N}=4.8\\times10^3\\,\\text{N}$。月球表面真空只影响容器外壁所受压强差，不改变容器内气体压强。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "定过程",
        prompt: "体积不变属于哪个气体实验定律？温度用哪种温标？"
      },
      {
        level: 2,
        stage: "求压强",
        prompt: "由 $p_1/T_1=p_2/T_2$ 求 $p_2$。"
      },
      {
        level: 3,
        stage: "求压力",
        prompt: "用 $F=pS$ 求观测台对气体的压力，外界真空需要计入吗？"
      }
    ],
    microVariant: {
      title: "微变式：若容器体积也增大为原来的 1.5 倍",
      statement: "气体末压强变为多少？",
      oralRequirement: "口述理想气体状态方程的代入。",
      referenceApproach: "由 $\\dfrac{p_1V_1}{T_1}=\\dfrac{p_2V_2}{T_2}$ 得 $p_2=10^5\\times\\dfrac{240}{300}\\times\\dfrac{1}{1.5}=\\dfrac{16}{3}\\times10^4\\,\\text{Pa}\\approx5.33\\times10^4\\,\\text{Pa}$。"
    }
  },
  coachScript: {
    openingMessage: "密闭刚性容器只变温度，直接用等容查理定律；月球真空是背景条件，不影响容器内气体的状态方程。",
    checkpoints: [
      {
        id: "cp-1",
        title: "等容求压强",
        prompt: "体积不变用哪个定律？$p_2$ 是多少？",
        expectedKeywords: ["p/T", "8×10⁴"],
        successFeedback: "对！$p_2=p_1T_2/T_1=8\\times10^4\\,\\text{Pa}$。",
        diagnostics: {
          missed_condition: "回看条件表：密闭容器、体积不变，$T_1=300\\,\\text{K}\\to T_2=240\\,\\text{K}$，$p_1=10^5\\,\\text{Pa}$。",
          wrong_model: "本题应调用：$\\dfrac{p_1}{T_1}=\\dfrac{p_2}{T_2}$。",
          tool_conversion_stuck: "第一步先做条件转译：得 $p_2=p_1\\dfrac{T_2}{T_1}=10^5\\times\\dfrac{240}{300}=8\\times10^4\\,\\text{Pa}$。",
          calculation_slip: "对照条件表末行复核：观测台对气体的压力 $F=8\\times10^4\\times0.06=4.8\\times10^3\\,\\text{N}$。"
        }
      },
      {
        id: "cp-2",
        title: "求压力",
        prompt: "由 $F=p_2S$ 得压力是多少？",
        expectedKeywords: ["4.8×10³", "0.06"],
        successFeedback: "正确！$F=8\\times10^4\\times0.06=4.8\\times10^3\\,\\text{N}$。",
        diagnostics: {
          missed_condition: "回看条件表：密闭容器、体积不变，$T_1=300\\,\\text{K}\\to T_2=240\\,\\text{K}$，$p_1=10^5\\,\\text{Pa}$。",
          wrong_model: "本题应调用：$\\dfrac{p_1}{T_1}=\\dfrac{p_2}{T_2}$。",
          tool_conversion_stuck: "第一步先做条件转译：得 $p_2=p_1\\dfrac{T_2}{T_1}=10^5\\times\\dfrac{240}{300}=8\\times10^4\\,\\text{Pa}$。",
          calculation_slip: "对照条件表末行复核：观测台对气体的压力 $F=8\\times10^4\\times0.06=4.8\\times10^3\\,\\text{N}$。"
        }
      }
    ],
    closingSummary: ["第一，等容过程满足 $p/T=$ 常量，温度必须用热力学温度。", "第二，压强定义式 $F=pS$ 把气体压强与观测台受力联系起来。", "第三，外界真空只影响容器壁内外压强差，不改变密闭气体的压强计算。"],
    variantQuestion: "若容器壁并非刚性而能自由膨胀，压强还会按 $p\\propto T$ 变化吗？"
  }
}
