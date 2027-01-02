import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2024_01: GaokaoProblem = {
  id: "prob-2024-hunan-01",
  subject: "physics",
  year: 2024,
  province: "湖南",
  paper: "湖南卷",
  questionNumber: 1,
  totalScore: 4,
  category: "objective-finale",
  questionFormat: "single-choice",
  title: "量子论与光电效应、康普顿散射辨析",
  topic: "vibration-modern-experiment",
  topicLabel: "量子论初步",
  knowledgeIds: ["modern-1-2", "modern-1-3", "modern-1-4"],
  difficulty: 2,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/湖南/2024年高考物理试卷（湖南）（教师版）.pdf",
  sourcePages: "P1",
  stem: "量子技术是当前物理学应用研究的热点，下列关于量子论的说法正确的是（  ）\n\nA. 普朗克认为黑体辐射的能量是连续的\n\nB. 光电效应实验中，红光照射可以让电子从某金属表面逸出，若改用紫光照射也可以让电子从该金属表面逸出\n\nC. 康普顿研究石墨对 X 射线散射时，发现散射后仅有波长小于原波长的射线成分\n\nD. 德布罗意认为质子具有波动性，而电子不具有波动性",
  officialAnswer: "B",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 湖南卷教师版 .pdf 文本层核阅（L1 解析）+ 教育考试院公开参考答案交叉核对 + 独立物理验算；本题原卷无题干配图。",
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "能量量子化与光电效应极限频率",
          textbookModule: "选择性必修三 · 光电效应",
          coreIdea: "普朗克提出能量量子化；紫光频率高于红光，红光能发生光电效应时紫光一定能。",
          knowledgeId: "modern-1-2"
        },
        {
          name: "康普顿散射与物质波",
          textbookModule: "选择性必修三 · 波粒二象性",
          coreIdea: "光子与电子碰撞后动量减小、波长变长；一切实物粒子都具有波动性。",
          knowledgeId: "modern-1-4"
        }
      ],
      stitchingPoints: ["把四个选项分别对应到量子化、极限频率、康普顿波长变长与物质波四条基本结论。"],
      disguises: ["C 项把波长变长反写为变短，D 项把物质波限定为质子。"]
    },
    conditionTable: [
      {
        signal: "红光可使金属发生光电效应，改用紫光",
        triggeredModel: "$\\nu_{\\text{紫}}>\\nu_{\\text{红}}>\\nu_0$",
        hiddenTrap: "误以为光强才是光电效应发生的条件",
        firstAction: "由频率高于极限频率直接判定紫光也能发生"
      },
      {
        signal: "X 射线被石墨散射、实物粒子波动性",
        triggeredModel: "$\\lambda=h/p$ 与 $\\lambda=h/p$ 的物质波关系",
        hiddenTrap: "混淆康普顿散射中光子波长变化方向",
        firstAction: "光子碰撞后动量减小故波长变长；质子与电子均有物质波"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "逐项核对量子论基本结论",
        isDecisiveMove: true,
        motivation: "物理学史与基本概念题要把每条表述还原到对应规律的前提条件，如光电效应只看入射光频率、康普顿散射看光子动量变化，逐条对照即可。",
        derivation: "普朗克认为黑体辐射能量是一份一份量子化的，A 错。\n\n光电效应条件为入射光频率大于极限频率，紫光频率大于红光，故紫光也能使该金属逸出电子，B 对。\n\n康普顿散射中光子与电子碰撞后动量变小，由 $\\lambda=\\frac{h}{p}$ 知散射光中既有原波长也有更长的波长成分，C 错。\n\n德布罗意认为一切运动实物粒子（含质子与电子）都具有波动性，D 错。故选 B。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "量子化",
        prompt: "普朗克对黑体辐射能量的观点是连续还是一份一份的？"
      },
      {
        level: 2,
        stage: "极限频率",
        prompt: "红光与紫光谁的频率高？发生光电效应的判据是什么？"
      },
      {
        level: 3,
        stage: "散射与物质波",
        prompt: "康普顿散射后光子动量如何变化、波长如何变化？电子有物质波吗？"
      }
    ],
    microVariant: {
      title: "微变式：改用频率更低的红外线",
      statement: "若改用红外线照射同一金属，是否一定能发生光电效应？",
      oralRequirement: "说明与极限频率的比较。",
      referenceApproach: "不一定；红外线频率低于红光，可能低于极限频率。"
    }
  },
  coachScript: {
    openingMessage: "四个选项对应量子论四条核心结论，逐条核对概念即可，无需计算。",
    checkpoints: [
      {
        id: "cp-1",
        title: "光电效应与极限频率",
        prompt: "红光能逸出电子时，频率更高的紫光能否逸出？判据是什么？",
        expectedKeywords: ["极限频率", "能", "B"],
        successFeedback: "正确！判据是频率大于极限频率，紫光频率更高，故选 B。",
        diagnostics: {
          missed_condition: "光电效应由频率而非光强决定是否发生。",
          wrong_model: "$\\nu>\\nu_0$。",
          tool_conversion_stuck: "比较红光与紫光的频率大小。",
          calculation_slip: "紫光频率大于红光。"
        }
      }
    ],
    closingSummary: ["第一，普朗克提出黑体辐射能量量子化，并非连续。", "第二，光电效应看频率，紫光频率高于红光，故红光能发生时紫光必能。", "第三，康普顿散射后光子波长变长，一切实物粒子均具有物质波。"],
    variantQuestion: "若增大红光的光强但仍照射同一金属，逸出光电子的最大初动能会改变吗？"
  }
}
