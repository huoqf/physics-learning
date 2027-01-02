import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2024_01: GaokaoProblem = {
  id: "prob-2024-jiangsu-01",
  subject: "physics",
  year: 2024,
  province: "江苏",
  paper: "江苏卷",
  questionNumber: 1,
  totalScore: 4,
  category: "objective-finale",
  questionFormat: "single-choice",
  title: "F-q 图像斜率求电场强度之比",
  topic: "electrostatics-circuits",
  topicLabel: "电场强度定义式",
  knowledgeIds: ["electricity-1-2"],
  difficulty: 2,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/江苏/2024年高考物理试卷（江苏）（教师版）.pdf",
  sourcePages: "P1",
  diagramId: "prob-2024-jiangsu-01",
  stem: "在静电场中有 $a$、$b$ 两点，试探电荷在两点的静电力 $F$ 与电荷量 $q$ 满足如图所示的关系，请问 $a$、$b$ 两点的场强大小之比 $E_a:E_b$ 为（  ）\n\nA. $1:1$　　B. $2:1$　　C. $3:1$　　D. $4:1$",
  officialAnswer: "D",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 江苏卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  targetAnimation: {
    animId: "anim-electric-field",
    presetParams: {
      q: 1,
      chargeConfig: 0
    },
    presetDescription: "电场强度与试探电荷受力关系"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "电场强度定义式",
          textbookModule: "必修三 · 静电场",
          coreIdea: "$E=\\dfrac{F}{q}$，在 $F-q$ 图像中图线斜率即电场强度大小。",
          knowledgeId: "electricity-1-2",
          animId: "anim-electric-field",
          animParams: {
            q: 1,
            chargeConfig: 0
          }
        }
      ],
      stitchingPoints: ["场强由电场本身决定，与试探电荷无关；把 $F-q$ 图像的斜率直接读成 $E$，比较两斜率即可。"],
      disguises: ["把图线上某一点的 $F/q$ 误读成截距；把斜率之比倒置。"]
    },
    conditionTable: [
      {
        signal: "同一坐标下 $a$、$b$ 两条 $F-q$ 直线",
        triggeredModel: "$E=\\dfrac Fq=k_{\\text{图线}}$",
        hiddenTrap: "用纵轴截距或横轴截距代表场强",
        firstAction: "分别取两直线上点算 $F_a/q_a$ 与 $F_b/q_b$，得斜率比 $4:1$"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "由斜率读场强之比",
        isDecisiveMove: true,
        motivation: "由 E=F/q 的定义先确认 F-q 图像的斜率就是电场强度，再比较两条图线斜率倍数，避免把坐标比值当斜率直接使用。",
        derivation: "由 $E=\\dfrac{F}{q}$ 知 $F-q$ 图像斜率表示电场强度。图中 $a$ 图线斜率为 $b$ 图线的 4 倍，故 $E_a:E_b=4:1$，选 D。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "明物理意义",
        prompt: "由 $E=F/q$ 可知 $F-q$ 图像的斜率代表什么？"
      },
      {
        level: 2,
        stage: "读斜率",
        prompt: "分别取 $a$、$b$ 图线上一点，比较 $F/q$ 的大小。"
      },
      {
        level: 3,
        stage: "得比值",
        prompt: "两图线斜率之比是多少？对应哪个选项？"
      }
    ],
    microVariant: {
      title: "微变式：若纵轴改为 $q-F$",
      statement: "此时图线斜率的物理意义是什么？",
      oralRequirement: "口述斜率倒数与场强的关系。",
      referenceApproach: "由 $q=\\dfrac{1}{E}F$ 得斜率 $k=\\dfrac1E$，故场强等于斜率的倒数。"
    }
  },
  coachScript: {
    openingMessage: "$F-q$ 图像只是定义式 $E=F/q$ 的图像化，斜率就是场强，先认准坐标轴再比斜率。",
    checkpoints: [
      {
        id: "cp-1",
        title: "斜率对应场强",
        prompt: "在 $F-q$ 图中，场强对应图线的什么几何量？",
        expectedKeywords: ["斜率", "F/q"],
        successFeedback: "对！$E=F/q$ 就是图线斜率。",
        diagnostics: {
          missed_condition: "回看条件表：同一坐标下 $a$、$b$ 两条 $F-q$ 直线。",
          wrong_model: "本题应调用：$E=\\dfrac Fq=k_{\\text{图线}}$。",
          tool_conversion_stuck: "第一步先做条件转译：分别取两直线上点算 $F_a/q_a$ 与 $F_b/q_b$，得斜率比 $4:1$。",
          calculation_slip: "对照条件表末行复核：分别取两直线上点算 $F_a/q_a$ 与 $F_b/q_b$，得斜率比 $4:1$。"
        }
      },
      {
        id: "cp-2",
        title: "比两斜率选答案",
        prompt: "$a$、$b$ 两条图线斜率之比是多少？选哪个？",
        expectedKeywords: ["4", "D"],
        successFeedback: "正确！$E_a:E_b=4:1$，选 D。",
        diagnostics: {
          missed_condition: "回看条件表：同一坐标下 $a$、$b$ 两条 $F-q$ 直线。",
          wrong_model: "本题应调用：$E=\\dfrac Fq=k_{\\text{图线}}$。",
          tool_conversion_stuck: "第一步先做条件转译：分别取两直线上点算 $F_a/q_a$ 与 $F_b/q_b$，得斜率比 $4:1$。",
          calculation_slip: "对照条件表末行复核：分别取两直线上点算 $F_a/q_a$ 与 $F_b/q_b$，得斜率比 $4:1$。"
        }
      }
    ],
    closingSummary: ["第一，电场强度由电场本身决定，与试探电荷的电荷量无关。", "第二，$F-q$ 图像的斜率就是 $E=F/q$。", "第三，读图先确认纵轴与横轴，避免把斜率与其倒数混淆。"],
    variantQuestion: "若 $a$、$b$ 两点图线过原点且斜率不同，哪一点放同一试探电荷受力更大？"
  }
}
