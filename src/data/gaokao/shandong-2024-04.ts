import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2024_04: GaokaoProblem = {
  id: "prob-2024-shandong-04",
  subject: "physics",
  year: 2024,
  province: "山东",
  paper: "山东卷",
  questionNumber: 4,
  totalScore: 3,
  category: "objective-finale",
  questionFormat: "single-choice",
  title: "等厚干涉检测滚珠直径",
  topic: "vibration-modern-experiment",
  topicLabel: "薄膜干涉",
  knowledgeIds: ["wave-optics-1-1", "wave-optics-1-5"],
  difficulty: 3,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/山东/2024年高考物理试卷（山东）（教师版）.pdf",
  sourcePages: "P2–P3",
  diagramId: "prob-2024-shandong-04",
  stem: "检测球形滚珠直径是否合格的装置如图甲所示，将标准滚珠 $a$ 与待测滚珠 $b$、$c$ 放置在两块平板玻璃之间，用单色平行光垂直照射平板玻璃，形成如图乙所示的干涉条纹。若待测滚珠与标准滚珠的直径相等为合格，下列说法正确的是（  ）\n\nA. 滚珠 $b$、$c$ 均合格　　B. 滚珠 $b$、$c$ 均不合格\n\nC. 滚珠 $b$ 合格，滚珠 $c$ 不合格　　D. 滚珠 $b$ 不合格，滚珠 $c$ 合格",
  officialAnswer: "C",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 山东卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  targetAnimation: {
    animId: "anim-thin-film-interference",
    presetParams: {
      wavelength: 600,
      n_film: 1.5
    },
    presetDescription: "空气劈尖等厚干涉条纹与厚度关系"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "等厚干涉条纹条件",
          textbookModule: "选择性必修一 · 光",
          coreIdea: "空气膜上下表面反射光的光程差为 $2d$（垂直入射），同一级条纹对应相同空气膜厚度 $d$。",
          knowledgeId: "wave-optics-1-5",
          animId: "anim-thin-film-interference",
          animParams: {
            wavelength: 600,
            n_film: 1.5
          }
        },
        {
          name: "空气劈尖厚度与滚珠高度",
          textbookModule: "选择性必修一 · 光",
          coreIdea: "两平板玻璃夹滚珠形成空气劈尖；同一条直条纹上空气层厚度相同，对应滚珠直径相同。",
          knowledgeId: "wave-optics-1-1"
        }
      ],
      stitchingPoints: ["把“条纹连续穿过某滚珠位置”翻译成“该处空气膜厚度与标准滚珠处相同”，即滚珠直径相等。"],
      disguises: ["把“是否与标准滚珠同处一条等厚线”误判为看条纹是否弯曲（图乙中条纹均为平行直线）；误以为条纹间距变化就等于直径变化。"]
    },
    conditionTable: [
      {
        signal: "单色平行光垂直照射两平板玻璃",
        triggeredModel: "光程差 $\\Delta=2d$，等厚线即等 $d$ 线",
        hiddenTrap: "把空气膜反射的光程差写成 $d$",
        firstAction: "明确同一条纹对应同一空气层厚度 $d$"
      },
      {
        signal: "滚珠 $a$ 为标准，观察 $b$、$c$ 处条纹",
        triggeredModel: "条纹是否平直穿过滚珠位置",
        hiddenTrap: "把“不在与 $a$ 同一条纹上”误判成“条纹弯曲”——图乙条纹均为平行直线，判据是等厚线归属",
        firstAction: "看 $b$ 处条纹与 $a$ 处同属一条连续等厚线，$c$ 处不在同一等厚线"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "由等厚线判定滚珠是否同直径",
        isDecisiveMove: true,
        motivation: "等厚干涉同一条亮纹上各点空气膜厚度相同，把滚珠的支撑高度转化为该处膜厚，再与标准滚珠所在条纹位置比较即可判断直径是否合格。",
        derivation: "垂直入射时，空气膜上下表面反射光的光程差为 $2d$，同一条干涉条纹上各点空气膜厚度 $d$ 相等。\n\n图乙中滚珠 $b$ 所在位置与标准滚珠 $a$ 所在位置落在同一条干涉条纹上，说明支撑高度相同，故 $d_b=d_a$，$b$ 合格。\n\n滚珠 $c$ 所在位置的条纹与 $a$ 不在同一条等厚线上，支撑高度不同，故 $d_c\\ne d_a$，$c$ 不合格。因此选 C。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "明原理",
        prompt: "两玻璃板间空气膜厚度 $d$ 与反射光光程差是什么关系？"
      },
      {
        level: 2,
        stage: "读条纹",
        prompt: "同一条干涉条纹代表空气膜厚度相同还是不同？"
      },
      {
        level: 3,
        stage: "判滚珠",
        prompt: "看 $b$、$c$ 与标准滚珠 $a$ 是否处在同一条等厚线上，各作判断。"
      }
    ],
    microVariant: {
      title: "微变式：若改用波长更长的单色光",
      statement: "相邻亮条纹对应的空气膜厚度差如何变化？",
      oralRequirement: "口述相邻条纹光程差相差一个波长的推导。",
      referenceApproach: "相邻亮纹满足 $2\\Delta d=\\lambda$，故 $\\Delta d=\\lambda/2$；波长变长时相邻条纹对应的厚度差变大，条纹变疏。"
    }
  },
  coachScript: {
    openingMessage: "等厚干涉测直径只看一件事：同一条条纹对应同一空气膜厚度，也就是同一滚珠支撑高度。",
    checkpoints: [
      {
        id: "cp-1",
        title: "说清等厚线含义",
        prompt: "垂直入射时同一条干涉条纹上空气膜厚度有什么特点？",
        expectedKeywords: ["厚度", "相等", "2d"],
        successFeedback: "对！光程差为 $2d$，同一条纹上 $d$ 相等，是等厚线。",
        diagnostics: {
          missed_condition: "回看条件表：单色平行光垂直照射两平板玻璃。",
          wrong_model: "本题应调用：光程差 $\\Delta=2d$，等厚线即等 $d$ 线。",
          tool_conversion_stuck: "第一步先做条件转译：明确同一条纹对应同一空气层厚度 $d$。",
          calculation_slip: "对照条件表末行复核：看 $b$ 处条纹与 $a$ 处同属一条连续等厚线，$c$ 处不在同一等厚线。"
        }
      },
      {
        id: "cp-2",
        title: "对照图乙判合格性",
        prompt: "$b$、$c$ 与标准滚珠 $a$ 是否共线？最终选哪个？",
        expectedKeywords: ["同一", "不同", "C"],
        successFeedback: "正确！$b$ 与 $a$ 同属一条等厚线、$c$ 不在，故选 C。",
        diagnostics: {
          missed_condition: "回看条件表：单色平行光垂直照射两平板玻璃。",
          wrong_model: "本题应调用：光程差 $\\Delta=2d$，等厚线即等 $d$ 线。",
          tool_conversion_stuck: "第一步先做条件转译：明确同一条纹对应同一空气层厚度 $d$。",
          calculation_slip: "对照条件表末行复核：看 $b$ 处条纹与 $a$ 处同属一条连续等厚线，$c$ 处不在同一等厚线。"
        }
      }
    ],
    closingSummary: ["第一，两平板玻璃夹滚珠形成空气劈尖，垂直入射时反射光程差为 $2d$。", "第二，同一条干涉条纹就是一条等厚线，对应同一支撑高度。", "第三，与标准滚珠共处一条条纹的待测滚珠直径相等，否则不合格。"],
    variantQuestion: "若某滚珠直径比标准滚珠略大，它所在位置的空气膜厚度与对应的等厚线位置如何变化？"
  }
}
