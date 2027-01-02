import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2024_04: GaokaoProblem = {
  id: "prob-2024-guangdong-04",
  subject: "physics",
  year: 2024,
  province: "广东",
  paper: "广东卷",
  questionNumber: 4,
  totalScore: 4,
  category: "objective-finale",
  questionFormat: "single-choice",
  title: "电磁俘能器磁通量与楞次定律",
  topic: "electromagnetic-induction",
  topicLabel: "电磁感应",
  knowledgeIds: ["electricity-4-1", "electricity-4-2"],
  masterModelId: "model-induction-single-rod",
  difficulty: 3,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/广东/2024年高考物理试卷（广东）（教师版）.pdf",
  sourcePages: "P2–P3",
  diagramId: "prob-2024-guangdong-04",
  stem: "电磁俘能器可在汽车发动机振动时利用电磁感应发电实现能量回收，结构如图甲所示。两对永磁铁可随发动机一起上下振动，每对永磁铁间有水平方向的匀强磁场，磁感应强度大小均为 $B$。磁场中，边长为 $L$ 的正方形线圈竖直固定在减震装置上。某时刻磁场分布与线圈位置如图乙所示，永磁铁振动时磁场分界线不会离开线圈。关于图乙中的线圈，下列说法正确的是（  ）\n\nA. 穿过线圈的磁通量为 $BL^2$\n\nB. 永磁铁相对线圈上升越高，线圈中感应电动势越大\n\nC. 永磁铁相对线圈上升越快，线圈中感应电动势越小\n\nD. 永磁铁相对线圈下降时，线圈中感应电流的方向为顺时针方向",
  officialAnswer: "D",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 广东卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  targetAnimation: {
    animId: "anim-lenzs-law",
    presetParams: {
      magnetSpeed: 2,
      magnetPole: 1,
      coilN: 1,
      motionMode: 0,
      currentStep: 3,
      showLines: 1
    },
    presetDescription: "磁铁相对线圈运动时的楞次定律与感应电流方向"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "磁通量的代数和",
          textbookModule: "选择性必修二 · 楞次定律",
          coreIdea: "方向相反的两部分磁场穿过同一线圈时磁通量按代数和计算。",
          knowledgeId: "electricity-4-1"
        },
        {
          name: "法拉第电磁感应定律与楞次定律",
          textbookModule: "选择性必修二 · 法拉第电磁感应定律",
          coreIdea: "$E=n\\frac{\\Delta\\Phi}{\\Delta t}$ 取决于磁通量变化快慢；感应电流方向总是阻碍磁通量变化。",
          knowledgeId: "electricity-4-2"
        }
      ],
      stitchingPoints: ["图乙中上下两半磁场反向且面积相等，净磁通量为零；磁铁下降使穿过线圈的净磁通量改变，用楞次定律判出顺时针电流。"],
      disguises: ["“上升越高”只改变位置不改变磁通量变化率，干扰项 B 混淆了位移与速度。"]
    },
    conditionTable: [
      {
        signal: "图乙中两对磁铁磁场方向相反、分界线过线圈中线",
        triggeredModel: "$\\Phi=BS-BS=0$",
        hiddenTrap: "把两部分磁通量绝对值相加得 $BL^2$",
        firstAction: "按磁场方向给两部分磁通量带正负号求和"
      },
      {
        signal: "永磁铁相对线圈下降",
        triggeredModel: "$E=n\\frac{\\Delta\\Phi}{\\Delta t}$ + 楞次定律",
        hiddenTrap: "把磁铁位移大小当成电动势大小",
        firstAction: "判断净磁通量增减，再用右手螺旋定则定出顺时针电流"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "净磁通量与变化率判别",
        isDecisiveMove: true,
        motivation: "线圈上下两部分磁场反向且面积相等，应先算净磁通为零；感应电动势只由磁通变化率（相对速度）决定，与一起上升的高度无关。",
        derivation: "图乙中上下两个区域磁场方向相反、穿过线圈的面积相等，故净磁通量 $\\Phi=0$，A 错误。\n\n感应电动势 $E=n\\frac{\\Delta\\Phi}{\\Delta t}$ 取决于磁通量变化的快慢（相对速度），与相对上升的高度无关，且上升越快 $E$ 越大，故 B、C 错误。\n\n永磁铁相对线圈下降时，按楞次定律感应电流的磁场阻碍原磁通量变化，结合图乙磁场方向可判出线圈中电流沿顺时针方向，D 正确。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "磁通量方向",
        prompt: "上下两对磁铁在线圈处产生的磁场方向相同还是相反？穿过的净磁通量是多少？"
      },
      {
        level: 2,
        stage: "变化率",
        prompt: "感应电动势由磁通量的变化率决定，它是与磁铁的高度有关还是与速度有关？"
      },
      {
        level: 3,
        stage: "楞次定律",
        prompt: "磁铁相对线圈下降时，用楞次定律判断感应电流是顺时针还是逆时针。"
      }
    ],
    microVariant: {
      title: "微变式：永磁铁相对线圈上升",
      statement: "其余条件不变，永磁铁相对线圈上升时，线圈中感应电流沿哪个方向？",
      oralRequirement: "说明与下降时的对称关系。",
      referenceApproach: "与下降时相反，为逆时针方向。"
    }
  },
  coachScript: {
    openingMessage: "两对反向磁场给出净磁通量为零，再由变化率与楞次定律逐个排除选项。",
    checkpoints: [
      {
        id: "cp-1",
        title: "净磁通量与电动势决定因素",
        prompt: "图乙中穿过线圈的净磁通量是多少？感应电动势与磁铁的高度还是速度有关？",
        expectedKeywords: ["0", "速度", "变化率"],
        successFeedback: "正确！净磁通量为 0，电动势由相对速度决定。",
        diagnostics: {
          missed_condition: "上下两半磁场反向，净磁通量取代数和。",
          wrong_model: "$E=n\\Delta\\Phi/\\Delta t$ 看变化快慢。",
          tool_conversion_stuck: "先确认两个区域的磁场方向。",
          calculation_slip: "相反方向磁通量相消而非相加。"
        }
      },
      {
        id: "cp-2",
        title: "楞次定律判电流方向",
        prompt: "磁铁相对线圈下降时，感应电流是顺时针还是逆时针？",
        expectedKeywords: ["顺时针", "楞次"],
        successFeedback: "满分！电流为顺时针方向，选 D。",
        diagnostics: {
          missed_condition: "先确定原磁通量如何变化。",
          wrong_model: "感应电流的磁场总是阻碍原磁通量变化。",
          tool_conversion_stuck: "用右手螺旋定则把感应磁场方向换成电流方向。",
          calculation_slip: "核对图乙中两区域磁场方向。"
        }
      }
    ],
    closingSummary: ["第一，方向相反的磁场穿过同一线圈时磁通量按代数和计算，图乙净磁通量为零。", "第二，感应电动势取决于磁通量变化的快慢，即磁铁相对线圈的速度而非高度。", "第三，用楞次定律先定感应磁场方向，再用右手螺旋定则定出顺时针电流。"],
    variantQuestion: "若磁场分界线偏离线圈中线，净磁通量还会是零吗？"
  }
}
