import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2024_06: GaokaoProblem = {
  id: "prob-2024-shandong-06",
  subject: "physics",
  year: 2024,
  province: "山东",
  paper: "山东卷",
  questionNumber: 6,
  totalScore: 3,
  category: "objective-finale",
  questionFormat: "single-choice",
  title: "理想气体循环过程热力学第一定律",
  topic: "thermodynamics-optics",
  topicLabel: "热力学第一定律与气体循环",
  knowledgeIds: ["thermodynamics-2-2", "thermodynamics-3-1"],
  difficulty: 3,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/山东/2024年高考物理试卷（山东）（教师版）.pdf",
  sourcePages: "P3–P4",
  diagramId: "prob-2024-shandong-06",
  stem: "一定质量理想气体经历如图所示的循环过程，$a\\to b$ 过程是等压过程，$b\\to c$ 过程中气体与外界无热量交换，$c\\to a$ 过程是等温过程。下列说法正确的是（  ）\n\nA. $a\\to b$ 过程，气体从外界吸收的热量全部用于对外做功\n\nB. $b\\to c$ 过程，气体对外做功，内能增加\n\nC. $a\\to b\\to c$ 过程，气体从外界吸收的热量全部用于对外做功\n\nD. $a\\to b$ 过程，气体从外界吸收的热量等于 $c\\to a$ 过程放出的热量",
  officialAnswer: "C",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 山东卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  targetAnimation: {
    animId: "anim-first-law",
    presetParams: {
      mode: 0,
      T: 300
    },
    presetDescription: "热力学第一定律中做功、传热与内能变化关系"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "热力学第一定律",
          textbookModule: "选择性必修三 · 热力学定律",
          coreIdea: "$\\Delta U=Q+W$（$W$ 为外界对气体做功），气体对外做功时 $W<0$。",
          knowledgeId: "thermodynamics-3-1",
          animId: "anim-first-law",
          animParams: {
            mode: 0,
            T: 300
          }
        },
        {
          name: "理想气体内能与状态方程",
          textbookModule: "选择性必修三 · 气体",
          coreIdea: "理想气体内能只由温度决定；等压膨胀升温、等温过程 $\\Delta U=0$。",
          knowledgeId: "thermodynamics-2-2"
        }
      ],
      stitchingPoints: ["由 $c\\to a$ 等温得 $T_c=T_a$，由 $a\\to b$ 等压膨胀得 $T_b>T_a$，从而 $T_b>T_c$，把三段内能变化串起来，再用循环 $\\Delta U=0$ 判断吸放热。"],
      disguises: ["把等压吸热的能量全部归给做功；把绝热膨胀的内能误判为增加。"]
    },
    conditionTable: [
      {
        signal: "$a\\to b$ 等压且体积增大",
        triggeredModel: "盖-吕萨克定律 $V/T=$ 常量，$T_b>T_a$，$\\Delta U_{ab}>0$",
        hiddenTrap: "认为等压吸热全部用于对外做功",
        firstAction: "由 $Q_{ab}=\\Delta U_{ab}-W_{ab}$ 知吸热分成增内能与对外做功两部分"
      },
      {
        signal: "$b\\to c$ 绝热且体积增大",
        triggeredModel: "$Q_{bc}=0$，$W_{bc}<0$，$\\Delta U_{bc}<0$",
        hiddenTrap: "把绝热膨胀说成内能增加",
        firstAction: "由 $\\Delta U=Q+W$ 判内能减少，得 $T_c<T_b$"
      },
      {
        signal: "$c\\to a$ 等温，循环回到初态",
        triggeredModel: "$T_c=T_a$，$\\Delta U_{ac}=0$，全程 $\\Delta U=0$",
        hiddenTrap: "把两段热量说成相等",
        firstAction: "全程气体对外净做功，故 $Q_{ab}-Q_{ca}=W_{\\text{净}}>0$"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "逐段判内能、做功与热量",
        isDecisiveMove: true,
        motivation: "循环过程先判各段温度变化与吸放热，抓住 b→c 绝热膨胀、c→a 等温回到初温，得到 a→b→c 内能变化为零这一关键关系，再判热量与做功。",
        derivation: "$a\\to b$ 等压膨胀：$T_b>T_a$，$\\Delta U_{ab}>0$，且气体对外做功，吸热 $Q_{ab}=\\Delta U_{ab}+W_{\\text{对外}}$ 一部分增内能、一部分做功，A 错。\n\n$b\\to c$ 绝热膨胀：$Q_{bc}=0$，气体对外做功，$\\Delta U_{bc}<0$，内能减少，B 错。\n\n$c\\to a$ 等温：$T_c=T_a$，$\\Delta U_{ca}=0$。因此 $a\\to b\\to c$ 过程 $\\Delta U_{abc}=\\Delta U_{ab}+\\Delta U_{bc}=0$（因 $T_c=T_a$），由热力学第一定律得该段从外界吸收的热量全部用于对外做功，C 正确。\n\n整个循环 $\\Delta U=0$ 且气体对外做净功，故 $Q_{ab}-Q_{ca}=W_{\\text{净}}>0$，即 $Q_{ab}\\ne Q_{ca}$，D 错。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "判温度",
        prompt: "由 $a\\to b$ 等压膨胀和 $c\\to a$ 等温，比较 $T_a$、$T_b$、$T_c$ 的高低。"
      },
      {
        level: 2,
        stage: "判内能",
        prompt: "理想气体内能只看温度，据此判断 $a\\to b\\to c$ 的内能总变化。"
      },
      {
        level: 3,
        stage: "用第一定律",
        prompt: "$\\Delta U=0$ 时吸热与对外做功是什么关系？再看整个循环净功是否为零。"
      }
    ],
    microVariant: {
      title: "微变式：若 $b\\to c$ 改为等容放热",
      statement: "使气体温度降到 $T_a$，则 $a\\to b\\to c$ 过程中吸热与做功关系如何？",
      oralRequirement: "口述等容过程做功为零的结论。",
      referenceApproach: "$b\\to c$ 等容 $W_{bc}=0$、放热使 $\\Delta U_{bc}<0$，回到 $T_a$ 时 $\\Delta U_{abc}=0$，故 $Q_{ab}+Q_{bc}=W_{ab}$（对外做功），净吸热量等于对外做功。"
    }
  },
  coachScript: {
    openingMessage: "气体循环题先沿等温、等压、绝热三个条件把温度高低排出来，再对目标过程套热力学第一定律。",
    checkpoints: [
      {
        id: "cp-1",
        title: "排温度高低与内能变化",
        prompt: "$T_a$、$T_b$、$T_c$ 谁大谁小？$a\\to b\\to c$ 内能变化是多少？",
        expectedKeywords: ["Tb", "Tc", "0"],
        successFeedback: "对！$T_b>T_a=T_c$，故 $a\\to b\\to c$ 初末温度相同、$\\Delta U=0$。",
        diagnostics: {
          missed_condition: "回看条件表：$a\\to b$ 等压且体积增大。",
          wrong_model: "本题应调用：盖-吕萨克定律 $V/T=$ 常量，$T_b>T_a$，$\\Delta U_{ab}>0$。",
          tool_conversion_stuck: "第一步先做条件转译：由 $Q_{ab}=\\Delta U_{ab}-W_{ab}$ 知吸热分成增内能与对外做功两部分。",
          calculation_slip: "对照条件表末行复核：全程气体对外净做功，故 $Q_{ab}-Q_{ca}=W_{\\text{净}}>0$。"
        }
      },
      {
        id: "cp-2",
        title: "由第一定律判吸放热并选答案",
        prompt: "$\\Delta U=0$ 时吸热全部做什么？A、B、D 为什么错？",
        expectedKeywords: ["做功", "C"],
        successFeedback: "正确！吸热全部用于对外做功，选 C；绝热膨胀内能减少，循环有净功故两段热量不等。",
        diagnostics: {
          missed_condition: "回看条件表：$a\\to b$ 等压且体积增大。",
          wrong_model: "本题应调用：盖-吕萨克定律 $V/T=$ 常量，$T_b>T_a$，$\\Delta U_{ab}>0$。",
          tool_conversion_stuck: "第一步先做条件转译：由 $Q_{ab}=\\Delta U_{ab}-W_{ab}$ 知吸热分成增内能与对外做功两部分。",
          calculation_slip: "对照条件表末行复核：全程气体对外净做功，故 $Q_{ab}-Q_{ca}=W_{\\text{净}}>0$。"
        }
      }
    ],
    closingSummary: ["第一，理想气体内能只由温度决定，等温过程内能变化为零。", "第二，$\\Delta U=Q+W$ 中气体对外做功取负，吸热要同时供应内能与做功。", "第三，判断循环中两段热量是否相等，要看全程净做功而不只看内能。"],
    variantQuestion: "若 $c\\to a$ 过程不是等温而是等压压缩，还能得出 $a\\to b\\to c$ 的内能变化为零吗？"
  }
}
