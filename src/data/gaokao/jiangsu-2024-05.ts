import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2024_05: GaokaoProblem = {
  id: "prob-2024-jiangsu-05",
  subject: "physics",
  year: 2024,
  province: "江苏",
  paper: "江苏卷",
  questionNumber: 5,
  totalScore: 4,
  category: "objective-finale",
  questionFormat: "single-choice",
  title: "能级跃迁光子与光电效应",
  topic: "vibration-modern-experiment",
  topicLabel: "玻尔能级跃迁与光电效应",
  knowledgeIds: ["modern-1-4", "modern-1-2"],
  difficulty: 3,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/江苏/2024年高考物理试卷（江苏）（教师版）.pdf",
  sourcePages: "P2",
  diagramId: "prob-2024-jiangsu-05",
  stem: "在原子跃迁中，辐射如图所示的 4 种光子，其中只有一种光子可使某金属发生光电效应，是哪一种（  ）\n\nA. $\\lambda_1$　　B. $\\lambda_2$　　C. $\\lambda_3$　　D. $\\lambda_4$",
  officialAnswer: "C",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 江苏卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  targetAnimation: {
    animId: "anim-bohr-theory",
    presetParams: {
      mode: 0,
      targetLevel: 3,
      realScale: 0
    },
    presetDescription: "能级跃迁辐射光子能量与能级差"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "玻尔能级跃迁",
          textbookModule: "选择性必修三 · 原子结构",
          coreIdea: "辐射光子能量 $h\\nu=E_m-E_n$，能级差越大光子频率越高、波长越短。",
          knowledgeId: "modern-1-4",
          animId: "anim-bohr-theory",
          animParams: {
            mode: 0,
            targetLevel: 3,
            realScale: 0
          }
        },
        {
          name: "光电效应发生条件",
          textbookModule: "选择性必修三 · 光电效应",
          coreIdea: "只有 $h\\nu\\ge W_0$ 才能发生光电效应；若仅一种光子能发生，必是能量最大（波长最短）者。",
          knowledgeId: "modern-1-2"
        }
      ],
      stitchingPoints: ["把“只有一种能发生光电效应”翻译成“只有能量最大的光子超过逸出功”，再由能级图找能级差最大对应的波长 $\\lambda_3$。"],
      disguises: ["把波长最长误认为光子能量最大；把能级差大小与能级高低混淆。"]
    },
    conditionTable: [
      {
        signal: "只有一种光子可使某金属发生光电效应",
        triggeredModel: "$h\\nu\\ge W_0$，唯一能满足的是能量最大者",
        hiddenTrap: "认为波长最长的光子能量最大",
        firstAction: "找出能级差最大的跃迁"
      },
      {
        signal: "能级图中 $\\lambda_3$ 对应最大能级差",
        triggeredModel: "$E=h\\nu=\\dfrac{hc}{\\lambda}$，能量最大即波长最短",
        hiddenTrap: "按 $\\lambda$ 下标顺序臆断大小",
        firstAction: "由能级图比较能级差得 $\\lambda_3$ 光子能量最大，选 C"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "由能级差与光电效应条件判断",
        isDecisiveMove: true,
        motivation: "只有一种光子能发生光电效应意味着它能量最大；抓住跃迁能级差越大光子能量越大，即可锁定最大能级差对应的波长。",
        derivation: "发生光电效应的条件为光子能量 $h\\nu\\ge W_0$。四种光子中只有一种能使该金属发生光电效应，说明只有能量最大的光子超过逸出功。\n\n由能级图可知，产生 $\\lambda_3$ 的跃迁能级差最大，故其光子能量 $E=\\dfrac{hc}{\\lambda_3}$ 最大，选 C。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "光电条件",
        prompt: "仅一种光子能发生光电效应，它应是能量最大还是最小的？"
      },
      {
        level: 2,
        stage: "能级差",
        prompt: "由能级图看哪种跃迁的能级差最大？"
      },
      {
        level: 3,
        stage: "对应波长",
        prompt: "能量最大对应波长最长还是最短？图中哪个波长与之对应？"
      }
    ],
    microVariant: {
      title: "微变式：若四种光子中有两种能发生光电效应",
      statement: "能量第二大的光子对应哪个波长？",
      oralRequirement: "口述能级差排序的方法。",
      referenceApproach: "把 4 种跃迁的能级差从大到小排序，取第二大的跃迁对应的波长即可。"
    }
  },
  coachScript: {
    openingMessage: "光电效应阈值题先锁定“能量最大者”，再回能级图用能级差大小匹配对应波长。",
    checkpoints: [
      {
        id: "cp-1",
        title: "判唯一光子的能量特征",
        prompt: "只有一种光子能发生光电效应，它应满足什么条件？",
        expectedKeywords: ["能量最大", "逸出功"],
        successFeedback: "对！只有能量最大的光子能超过逸出功 $W_0$。",
        diagnostics: {
          missed_condition: "回看条件表：只有一种光子可使某金属发生光电效应。",
          wrong_model: "本题应调用：$h\\nu\\ge W_0$，唯一能满足的是能量最大者。",
          tool_conversion_stuck: "第一步先做条件转译：找出能级差最大的跃迁。",
          calculation_slip: "对照条件表末行复核：由能级图比较能级差得 $\\lambda_3$ 光子能量最大，选 C。"
        }
      },
      {
        id: "cp-2",
        title: "匹配能级图选波长",
        prompt: "能级差最大的跃迁对应哪个波长？选哪个？",
        expectedKeywords: ["λ3", "C"],
        successFeedback: "正确！$\\lambda_3$ 光子能量最大，选 C。",
        diagnostics: {
          missed_condition: "回看条件表：只有一种光子可使某金属发生光电效应。",
          wrong_model: "本题应调用：$h\\nu\\ge W_0$，唯一能满足的是能量最大者。",
          tool_conversion_stuck: "第一步先做条件转译：找出能级差最大的跃迁。",
          calculation_slip: "对照条件表末行复核：由能级图比较能级差得 $\\lambda_3$ 光子能量最大，选 C。"
        }
      }
    ],
    closingSummary: ["第一，光电效应条件是 $h\\nu\\ge W_0$，与光强无关。", "第二，原子跃迁辐射光子能量等于两能级之差。", "第三，能量越大频率越高、波长越短，按能级差排序即可定位波长。"],
    variantQuestion: "若增大照射光强而光子能量不变，原来不能发生光电效应的金属会发生变化吗？"
  }
}
