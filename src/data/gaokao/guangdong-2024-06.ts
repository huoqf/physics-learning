import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2024_06: GaokaoProblem = {
  id: "prob-2024-guangdong-06",
  subject: "physics",
  year: 2024,
  province: "广东",
  paper: "广东卷",
  questionNumber: 6,
  totalScore: 4,
  category: "objective-finale",
  questionFormat: "single-choice",
  title: "长方体介质中色散与全反射临界角",
  topic: "thermodynamics-optics",
  topicLabel: "光的折射与全反射",
  knowledgeIds: ["optics-2-1", "optics-1-3"],
  masterModelId: "model-optics-refraction",
  difficulty: 4,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/广东/2024年高考物理试卷（广东）（教师版）.pdf",
  sourcePages: "P3–P4",
  diagramId: "prob-2024-guangdong-06",
  stem: "如图所示，红绿两束单色光，同时从空气中沿同一路径以 $\\theta$ 角从 $MN$ 面射入某长方体透明均匀介质。折射光束在 $NP$ 面发生全反射，反射光射向 $PQ$ 面。若 $\\theta$ 逐渐增大，两束光在 $NP$ 面上的全反射现象会先后消失。已知在该介质中红光的折射率小于绿光的折射率。下列说法正确的是（  ）\n\nA. 在 $PQ$ 面上，红光比绿光更靠近 $P$ 点\n\nB. $\\theta$ 逐渐增大时，红光的全反射现象先消失\n\nC. $\\theta$ 逐渐增大时，入射光可能在 $MN$ 面发生全反射\n\nD. $\\theta$ 逐渐减小时，两束光在 $MN$ 面折射的折射角逐渐增大",
  officialAnswer: "B",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 广东卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  targetAnimation: {
    animId: "anim-total-reflection",
    presetParams: {
      mode: 0,
      theta1: 45,
      depth: 1,
      n: 1.5
    },
    presetDescription: "改变入射角观察全反射临界角与光路变化"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "折射定律与色散",
          textbookModule: "选择性必修一 · 光的折射",
          coreIdea: "$n=\\frac{\\sin\\theta}{\\sin\\alpha}$，同一入射角下折射率大的绿光折射角 $\\alpha$ 更小。",
          knowledgeId: "optics-1-3"
        },
        {
          name: "全反射临界角",
          textbookModule: "选择性必修一 · 全反射",
          coreIdea: "由光密到光疏时 $\\sin C=\\frac{1}{n}$，折射率小的红光临界角更大。",
          knowledgeId: "optics-2-1"
        }
      ],
      stitchingPoints: ["$\\theta$ 增大使 $MN$ 面折射角增大、$NP$ 面入射角减小；红光临界角较大，故红光先不满足全反射条件。"],
      disguises: ["光从空气射入介质（光疏到光密），在 $MN$ 面绝不可能发生全反射。"]
    },
    conditionTable: [
      {
        signal: "$n_{\\text{红}}<n_{\\text{绿}}$，光从 $MN$ 面射入",
        triggeredModel: "$\\sin\\alpha=\\frac{\\sin\\theta}{n}$，绿光更靠近法线",
        hiddenTrap: "误以为折射率小的红光偏折小、在 $PQ$ 面更靠近 $P$（误选 A）",
        firstAction: "由几何关系判断绿光在 $PQ$ 面更靠近 $P$"
      },
      {
        signal: "$\\theta$ 逐渐增大，$NP$ 面全反射先后消失",
        triggeredModel: "$\\sin C=\\frac{1}{n}$，$C_{\\text{红}}>C_{\\text{绿}}$",
        hiddenTrap: "误以为折射率大的绿光先失去全反射",
        firstAction: "红光临界角较大，入射角减小时先小于 $C_{\\text{红}}$，故红光先消失"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "比较折射角、临界角与全反射消失次序",
        isDecisiveMove: true,
        motivation: "两束光在 $NP$ 面的入射角由 $MN$ 面的折射角经长方体几何决定，须先把 $n$ 的差异同时映射到折射角与临界角两处再比较。",
        derivation: "在 $MN$ 面由空气进入介质，$\\sin\\alpha=\\frac{\\sin\\theta}{n}$；因 $n_{\\text{红}}<n_{\\text{绿}}$，故 $\\alpha_{\\text{红}}>\\alpha_{\\text{绿}}$，绿光更靠近法线，结合长方体几何可知绿光在 $PQ$ 面更靠近 $P$ 点，A 错误。\n\n全反射临界角满足 $\\sin C=\\frac{1}{n}$，故 $C_{\\text{红}}>C_{\\text{绿}}$。$\\theta$ 增大时 $\\alpha$ 增大，光线在 $NP$ 面的入射角减小；因红光临界角较大，其入射角先降到 $C_{\\text{红}}$ 以下，红光的全反射先消失，B 正确。\n\n$MN$ 面为光疏到光密，不可能全反射，C 错误；$\\theta$ 减小时折射角 $\\alpha$ 也减小，D 错误。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "折射定律",
        prompt: "在 $MN$ 面由空气射入介质，$n$ 较大的绿光折射角更大还是更小？"
      },
      {
        level: 2,
        stage: "临界角",
        prompt: "由 $\\sin C=1/n$ 比较红光与绿光的临界角大小。"
      },
      {
        level: 3,
        stage: "动态变化",
        prompt: "$\\theta$ 增大时 $NP$ 面入射角是增大还是减小？哪一束光先跌破自己的临界角？"
      }
    ],
    microVariant: {
      title: "微变式：介质换为折射率更小的材料",
      statement: "若红光与绿光的折射率都减小但大小关系不变，$NP$ 面两束光的临界角如何变化？",
      oralRequirement: "口述 $\\sin C=1/n$ 的变化趋势。",
      referenceApproach: "两束光的临界角都增大。"
    }
  },
  coachScript: {
    openingMessage: "色散与全反射叠加：同一入射角下 $n$ 同时决定折射角和临界角，两条线索要一起用。",
    checkpoints: [
      {
        id: "cp-1",
        title: "比较折射角与临界角",
        prompt: "$n_{\\text{红}}<n_{\\text{绿}}$，分别比较两束光在 $MN$ 面的折射角和全反射临界角。",
        expectedKeywords: ["红光折射角大", "红光临界角大"],
        successFeedback: "正确！红光折射角大、临界角也大。",
        diagnostics: {
          missed_condition: "红光折射率小，在光密介质中的临界角反而大。",
          wrong_model: "$\\sin\\alpha=\\sin\\theta/n$，$\\sin C=1/n$。",
          tool_conversion_stuck: "分别对红光、绿光写出两式再比较。",
          calculation_slip: "注意一个是除以 $n$，一个是取倒数。"
        }
      },
      {
        id: "cp-2",
        title: "判断全反射先消失的光",
        prompt: "$\\theta$ 增大使 $NP$ 面入射角减小，哪一束光先不满足全反射条件？",
        expectedKeywords: ["红光", "B"],
        successFeedback: "满分！红光临界角大，先消失，选 B。",
        diagnostics: {
          missed_condition: "$NP$ 面入射角随 $\\theta$ 增大而减小。",
          wrong_model: "入射角小于临界角时全反射消失。",
          tool_conversion_stuck: "比较入射角与 $C_{\\text{红}}$、$C_{\\text{绿}}$。",
          calculation_slip: "红光临界角较大，故先失配。"
        }
      }
    ],
    closingSummary: ["第一，空气射入介质时折射率大的绿光折射角小，在 $PQ$ 面更靠近 $P$。", "第二，全反射临界角 $\\sin C=1/n$，红光折射率小故临界角大。", "第三，$\\theta$ 增大使 $NP$ 面入射角减小，临界角较大的红光先退出全反射。"],
    variantQuestion: "若 $\\theta$ 逐渐减小，两束光在 $NP$ 面的全反射会更稳固还是消失？"
  }
}
