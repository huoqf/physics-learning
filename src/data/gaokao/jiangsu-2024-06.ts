import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2024_06: GaokaoProblem = {
  id: "prob-2024-jiangsu-06",
  subject: "physics",
  year: 2024,
  province: "江苏",
  paper: "江苏卷",
  questionNumber: 6,
  totalScore: 4,
  category: "objective-finale",
  questionFormat: "single-choice",
  title: "折射定律比较溶液浓度",
  topic: "thermodynamics-optics",
  topicLabel: "光的折射定律",
  knowledgeIds: ["optics-1-2"],
  difficulty: 2,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/江苏/2024年高考物理试卷（江苏）（教师版）.pdf",
  sourcePages: "P2–P3",
  diagramId: "prob-2024-jiangsu-06",
  stem: "现有一光线以相同的入射角 $\\theta$，打在不同浓度 $\\mathrm{NaCl}$ 的两杯溶液中，折射光线如图甲和图乙所示（$\\beta_1<\\beta_2$），已知折射率随浓度增大而变大。则（  ）\n\nA. 甲折射率大\nB. 甲浓度小\nC. 甲速度大\nD. 甲临界角大",
  officialAnswer: "A",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 江苏卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  targetAnimation: {
    animId: "anim-refraction",
    presetParams: {
      theta1: 45,
      n: 1.5
    },
    presetDescription: "折射定律中折射角与折射率关系"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "折射定律与折射率",
          textbookModule: "选择性必修一 · 光",
          coreIdea: "$n=\\dfrac{\\sin\\theta}{\\sin\\beta}$，入射角相同时折射角越小折射率越大。",
          knowledgeId: "optics-1-2",
          animId: "anim-refraction",
          animParams: {
            theta1: 45,
            n: 1.5
          }
        },
        {
          name: "光速与全反射临界角",
          textbookModule: "选择性必修一 · 光",
          coreIdea: "$v=\\dfrac cn$，$\\sin C=\\dfrac1n$：折射率越大，光速越小、临界角越小。",
          knowledgeId: "optics-1-3"
        }
      ],
      stitchingPoints: ["入射角相同，由 $\\beta_1<\\beta_2$ 先定甲折射率大，再沿“浓度大 → 速度小 → 临界角小”串起其余三个选项。"],
      disguises: ["把 $\\beta_1<\\beta_2$ 误判为甲折射率小；把折射率大与临界角大绑在一起。"]
    },
    conditionTable: [
      {
        signal: "入射角 $\\theta$ 相同，$\\beta_1<\\beta_2$",
        triggeredModel: "$n=\\dfrac{\\sin\\theta}{\\sin\\beta}$",
        hiddenTrap: "把折射角当成与法线的夹角之外的角",
        firstAction: "折射角小者折射率大，故 $n_{\\text{甲}}>n_{\\text{乙}}$"
      },
      {
        signal: "折射率随浓度增大而变大",
        triggeredModel: "$v=\\dfrac cn$，$\\sin C=\\dfrac1n$",
        hiddenTrap: "认为折射率大则临界角大",
        firstAction: "甲浓度大、光速小、临界角小，故 B、C、D 均错"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "由折射角定折射率并逐项判断",
        isDecisiveMove: true,
        motivation: "同一入射角下折射角越小折射率越大，由此先定出两束光折射率大小，再用折射率与浓度、光速、临界角的关系逐项判断。",
        derivation: "入射角相同且 $\\beta_1<\\beta_2$，由 $n=\\dfrac{\\sin\\theta}{\\sin\\beta}$ 得 $n_{\\text{甲}}>n_{\\text{乙}}$，故甲折射率大，A 正确。\n\n折射率随浓度增大而变大，故甲浓度大，B 错；由 $v=\\dfrac cn$ 得甲中光速小，C 错；由 $\\sin C=\\dfrac1n$ 得甲临界角小，D 错。选 A。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "读折射角",
        prompt: "入射角相同时，折射角越小折射率越大还是越小？"
      },
      {
        level: 2,
        stage: "联浓度",
        prompt: "由题给“折射率随浓度增大而变大”，甲浓度大还是小？"
      },
      {
        level: 3,
        stage: "判速度与临界角",
        prompt: "用 $v=c/n$ 与 $\\sin C=1/n$ 分别判断甲的速度和临界角。"
      }
    ],
    microVariant: {
      title: "微变式：若入射角从空气射入改为从溶液射入空气",
      statement: "甲、乙两杯的全反射临界角谁大？",
      oralRequirement: "口述 $\\sin C=1/n$ 的比较。",
      referenceApproach: "仍由 $n_{\\text{甲}}>n_{\\text{乙}}$ 得 $C_{\\text{甲}}<C_{\\text{乙}}$，甲临界角更小。"
    }
  },
  coachScript: {
    openingMessage: "折射率是把折射角、浓度、光速、临界角串起来的枢纽，先由折射角定 $n$，其余一路推下去。",
    checkpoints: [
      {
        id: "cp-1",
        title: "由折射角定折射率",
        prompt: "$\\beta_1<\\beta_2$ 说明甲、乙谁的折射率大？浓度呢？",
        expectedKeywords: ["甲", "大", "n"],
        successFeedback: "对！$n=\\sin\\theta/\\sin\\beta$，甲折射率大、浓度大。",
        diagnostics: {
          missed_condition: "回看条件表：入射角 $\\theta$ 相同，$\\beta_1<\\beta_2$。",
          wrong_model: "本题应调用：$n=\\dfrac{\\sin\\theta}{\\sin\\beta}$。",
          tool_conversion_stuck: "第一步先做条件转译：折射角小者折射率大，故 $n_{\\text{甲}}>n_{\\text{乙}}$。",
          calculation_slip: "对照条件表末行复核：甲浓度大、光速小、临界角小，故 B、C、D 均错。"
        }
      },
      {
        id: "cp-2",
        title: "判光速与临界角",
        prompt: "甲中光速与临界角相对乙是大还是小？选哪个？",
        expectedKeywords: ["小", "A"],
        successFeedback: "正确！$v=c/n$ 与 $\\sin C=1/n$，甲速度小、临界角小，选 A。",
        diagnostics: {
          missed_condition: "回看条件表：入射角 $\\theta$ 相同，$\\beta_1<\\beta_2$。",
          wrong_model: "本题应调用：$n=\\dfrac{\\sin\\theta}{\\sin\\beta}$。",
          tool_conversion_stuck: "第一步先做条件转译：折射角小者折射率大，故 $n_{\\text{甲}}>n_{\\text{乙}}$。",
          calculation_slip: "对照条件表末行复核：甲浓度大、光速小、临界角小，故 B、C、D 均错。"
        }
      }
    ],
    closingSummary: ["第一，入射角相同时折射角越小，介质折射率越大。", "第二，介质中光速 $v=c/n$，折射率越大光速越小。", "第三，全反射临界角满足 $\\sin C=1/n$，折射率越大临界角越小。"],
    variantQuestion: "若两杯溶液深度不同但入射角相同，折射角大小还只由折射率决定吗？"
  }
}
