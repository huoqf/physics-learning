import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2024_10: GaokaoProblem = {
  id: "prob-2024-jiangsu-10",
  subject: "physics",
  year: 2024,
  province: "江苏",
  paper: "江苏卷",
  questionNumber: 10,
  totalScore: 4,
  category: "objective-finale",
  questionFormat: "single-choice",
  title: "两闭合线圈的楞次定律判断",
  topic: "electromagnetic-induction",
  topicLabel: "楞次定律",
  knowledgeIds: ["electricity-4-2", "electricity-4-1"],
  difficulty: 3,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/江苏/2024年高考物理试卷（江苏）（教师版）.pdf",
  sourcePages: "P4–P5",
  diagramId: "prob-2024-jiangsu-10",
  stem: "如图所示，在绝缘的水平面上，有闭合的两个线圈 $a$、$b$，线圈 $a$ 处在匀强磁场中，现将线圈 $a$ 从磁场中匀速拉出，线圈 $a$、$b$ 中产生的感应电流方向分别是（  ）\n\nA. 顺时针，顺时针\nB. 顺时针，逆时针\n\nC. 逆时针，顺时针\nD. 逆时针，逆时针",
  officialAnswer: "A",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 江苏卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  targetAnimation: {
    animId: "anim-lenzs-law",
    presetParams: {
      magnetSpeed: 1,
      magnetPole: 0,
      coilN: 1,
      motionMode: 0
    },
    presetDescription: "楞次定律判断感应电流方向"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "楞次定律（增反减同）",
          textbookModule: "选择性必修二 · 电磁感应",
          coreIdea: "感应电流的磁场总要阻碍引起感应电流的磁通量变化：磁通减小则试图“补”，磁通增大则试图“抵”。",
          knowledgeId: "electricity-4-2",
          animId: "anim-lenzs-law",
          animParams: {
            magnetSpeed: 1,
            magnetPole: 0,
            coilN: 1,
            motionMode: 0
          }
        },
        {
          name: "电流磁场的右手螺旋定则",
          textbookModule: "选择性必修二 · 磁场",
          coreIdea: "顺时针电流产生垂直纸面向里的磁场，逆时针电流产生垂直纸面向外的磁场。",
          knowledgeId: "electricity-4-1"
        }
      ],
      stitchingPoints: ["分两级用楞次定律：先由 $a$ 内磁通减小定 $a$ 的顺时针电流，再由 $a$ 中恒定电流在 $b$ 处产生向外且增大的磁场定 $b$ 的顺时针电流。"],
      disguises: ["把 $a$ 靠近 $b$ 时 $b$ 处磁场方向判反；误认为相邻两线圈电流方向必然相反。"]
    },
    conditionTable: [
      {
        signal: "线圈 $a$ 从垂直纸面向里的匀强磁场中匀速拉出",
        triggeredModel: "穿过 $a$ 的向里磁通减小，感应电流产生向里磁场",
        hiddenTrap: "把“磁通减小”误判为感应磁场向外",
        firstAction: "由右手螺旋定则得 $a$ 中电流为顺时针"
      },
      {
        signal: "线圈 $a$ 中电流恒定且靠近线圈 $b$",
        triggeredModel: "$a$ 在 $b$ 处产生的向外磁场增强，$b$ 中感应电流产生向里磁场",
        hiddenTrap: "把 $a$ 右侧邻近导线电流方向判错",
        firstAction: "由右手螺旋定则得 $b$ 中电流为顺时针"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "先判线圈 a 的感应电流",
        derivation: "线圈 $a$ 从向里的匀强磁场中匀速拉出，穿过 $a$ 的向里磁通量减小。由楞次定律，感应电流产生的磁场应向里以阻碍减小，故 $a$ 中电流为顺时针且大小恒定。"
      },
      {
        id: "step-2",
        title: "再判线圈 b 的感应电流",
        isDecisiveMove: true,
        motivation: "层层嵌套的两次电磁感应是本题关键：先由 a 中电流方向与位置关系判出 b 处磁场方向及强弱变化，再用楞次定律定 b 中电流，一步判错则全错。",
        derivation: "线圈 $a$ 靠近 $b$ 时，由右手螺旋定则可知 $a$ 中顺时针电流在 $b$ 处产生垂直纸面向外的磁场，且随 $a$ 靠近而增强。\n\n由楞次定律，$b$ 中感应电流应产生向里的磁场以阻碍向外磁通增大，故 $b$ 中电流也为顺时针。选 A。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "判 a",
        prompt: "$a$ 拉出磁场时穿过它的磁通是增大还是减小？感应磁场方向如何？"
      },
      {
        level: 2,
        stage: "判 a 在 b 处的磁场",
        prompt: "$a$ 中顺时针电流在右侧 $b$ 线圈处产生向里还是向外的磁场？"
      },
      {
        level: 3,
        stage: "判 b",
        prompt: "$b$ 处向外磁通增大时，$b$ 的感应电流是顺时针还是逆时针？"
      }
    ],
    microVariant: {
      title: "微变式：若把线圈 a 匀速推入磁场",
      statement: "线圈 $a$ 与 $b$ 中感应电流方向如何变化？",
      oralRequirement: "口述“增反减同”的两次应用。",
      referenceApproach: "$a$ 中向里磁通增大，电流为逆时针；逆时针电流在右侧 $b$ 处产生向里的磁场，且 $a$ 远离 $b$ 使该向里磁通减小，由“增反减同”得 $b$ 中电流为顺时针。"
    }
  },
  coachScript: {
    openingMessage: "两级楞次定律要分两步走：先定 $a$ 的电流方向，再定 $a$ 在 $b$ 处的磁场方向及变化。",
    checkpoints: [
      {
        id: "cp-1",
        title: "判 a 中电流",
        prompt: "$a$ 拉出磁场时感应电流是顺时针还是逆时针？",
        expectedKeywords: ["减小", "顺时针"],
        successFeedback: "对！向里磁通减小，感应磁场向里，电流顺时针。",
        diagnostics: {
          missed_condition: "回看条件表：线圈 $a$ 从垂直纸面向里的匀强磁场中匀速拉出。",
          wrong_model: "本题应调用：穿过 $a$ 的向里磁通减小，感应电流产生向里磁场。",
          tool_conversion_stuck: "第一步先做条件转译：由右手螺旋定则得 $a$ 中电流为顺时针。",
          calculation_slip: "对照条件表末行复核：由右手螺旋定则得 $b$ 中电流为顺时针。"
        }
      },
      {
        id: "cp-2",
        title: "判 b 中电流",
        prompt: "$a$ 靠近 $b$ 使 $b$ 处磁通如何变化？$b$ 中电流方向是什么？选哪个？",
        expectedKeywords: ["向外", "增大", "顺时针", "A"],
        successFeedback: "正确！$b$ 处向外磁通增大，感应电流顺时针，选 A。",
        diagnostics: {
          missed_condition: "回看条件表：线圈 $a$ 从垂直纸面向里的匀强磁场中匀速拉出。",
          wrong_model: "本题应调用：穿过 $a$ 的向里磁通减小，感应电流产生向里磁场。",
          tool_conversion_stuck: "第一步先做条件转译：由右手螺旋定则得 $a$ 中电流为顺时针。",
          calculation_slip: "对照条件表末行复核：由右手螺旋定则得 $b$ 中电流为顺时针。"
        }
      }
    ],
    closingSummary: ["第一，楞次定律的核心是感应电流磁场阻碍原磁通量的变化。", "第二，判断相邻线圈时必须先判清原线圈在副线圈处产生的磁场方向。", "第三，右手螺旋定则负责在“磁场方向”与“电流绕向”之间来回转换。"],
    variantQuestion: "若 $a$ 不是匀速而是加速拉出，$b$ 中感应电流的方向与大小会怎样？"
  }
}
