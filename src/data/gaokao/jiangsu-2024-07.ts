import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2024_07: GaokaoProblem = {
  id: "prob-2024-jiangsu-07",
  subject: "physics",
  year: 2024,
  province: "江苏",
  paper: "江苏卷",
  questionNumber: 7,
  totalScore: 4,
  category: "objective-finale",
  questionFormat: "single-choice",
  title: "水波传播时间与距离比例",
  topic: "vibration-modern-experiment",
  topicLabel: "机械波的形成与传播",
  knowledgeIds: ["vibration-2-1"],
  difficulty: 2,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/江苏/2024年高考物理试卷（江苏）（教师版）.pdf",
  sourcePages: "P3",
  diagramId: "prob-2024-jiangsu-07",
  stem: "如图所示，水面上有 $O$、$A$、$B$ 三点共线，$OA=2AB$，$t=0$ 时刻在 $O$ 点的水面给一个扰动，$t_1$ 时刻 $A$ 开始振动，则 $B$ 振动的时刻为（  ）\n\nA. $t_1$\nB. $\\dfrac32t_1$\nC. $2t_1$\nD. $\\dfrac52t_1$",
  officialAnswer: "B",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 江苏卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  targetAnimation: {
    animId: "anim-mechanical-wave",
    presetParams: {
      A: 1,
      f: 1,
      v: 1,
      mode: 0
    },
    presetDescription: "机械波波前传播距离与时间成正比"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "波前匀速传播",
          textbookModule: "选择性必修一 · 机械波",
          coreIdea: "同一均匀介质中波速 $v$ 恒定，扰动传到某点的时刻 $t=\\dfrac{x}{v}$。",
          knowledgeId: "vibration-2-1",
          animId: "anim-mechanical-wave",
          animParams: {
            A: 1,
            f: 1,
            v: 1,
            mode: 0
          }
        }
      ],
      stitchingPoints: ["设 $OA=2AB=2L$，由 $t_1=2L/v$ 得 $AB$ 段传播时间为 $\\dfrac12t_1$，加到 $t_1$ 上即为 $B$ 起振时刻。"],
      disguises: ["把 $B$ 起振时刻当成从 $O$ 到 $B$ 的时间而漏加 $t_1$；把 $OA=2AB$ 读反。"]
    },
    conditionTable: [
      {
        signal: "$OA=2AB=2L$，$t=0$ 在 $O$ 扰动，$t_1$ 时 $A$ 起振",
        triggeredModel: "$t_1=\\dfrac{2L}{v}$",
        hiddenTrap: "把 $t_1$ 当成波纹振动周期",
        firstAction: "设 $AB=L$，写出 $t_1=2L/v$"
      },
      {
        signal: "求 $B$ 开始振动的时刻",
        triggeredModel: "$t_B=t_1+\\dfrac{L}{v}$",
        hiddenTrap: "直接写 $t_B=L/v$",
        firstAction: "由 $\\dfrac{L}{v}=\\dfrac12t_1$ 得 $t_B=\\dfrac32t_1$"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "用传播距离比例求起振时刻",
        isDecisiveMove: true,
        motivation: "波从 O 传到 A 再到 B，由 OA=2AB 得传播时间比例；先用 t1 与 L 表示波速，再按传播距离比求 B 的起振时刻。",
        derivation: "设 $AB=L$，则 $OA=2L$，波速为 $v$。\n\n由 $A$ 在 $t_1$ 起振得 $t_1=\\dfrac{2L}{v}$，故波从 $A$ 传到 $B$ 用时 $t_{AB}=\\dfrac{L}{v}=\\dfrac12t_1$。\n\n所以 $B$ 起振时刻为 $t=t_1+t_{AB}=\\dfrac32t_1$，选 B。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "设长度",
        prompt: "设 $AB=L$，则 $OA$ 与 $OB$ 分别是多少？"
      },
      {
        level: 2,
        stage: "求波速关系",
        prompt: "由 $t_1=2L/v$ 求波从 $A$ 传到 $B$ 需要的时间。"
      },
      {
        level: 3,
        stage: "定起振时刻",
        prompt: "别忘了 $B$ 起振时刻要从 $t=0$ 算起，即 $t_1+t_{AB}$。"
      }
    ],
    microVariant: {
      title: "微变式：若 $OA=3AB$",
      statement: "$B$ 起振时刻是多少？",
      oralRequirement: "口述距离比例与时刻相加。",
      referenceApproach: "设 $AB=L$，则 $t_1=3L/v$，$t_{AB}=L/v=t_1/3$，故 $t_B=\\dfrac43t_1$。"
    }
  },
  coachScript: {
    openingMessage: "波前在均匀介质中匀速传播，起振时刻就是波前走过的总距离除以波速，注意从 $t=0$ 计时。",
    checkpoints: [
      {
        id: "cp-1",
        title: "由 OA 段定波速关系",
        prompt: "设 $AB=L$，由 $t_1$ 如何表示 $L/v$？",
        expectedKeywords: ["2L", "1/2"],
        successFeedback: "对！$t_1=2L/v$，故 $L/v=t_1/2$。",
        diagnostics: {
          missed_condition: "回看条件表：$OA=2AB=2L$，$t=0$ 在 $O$ 扰动，$t_1$ 时 $A$ 起振。",
          wrong_model: "本题应调用：$t_1=\\dfrac{2L}{v}$。",
          tool_conversion_stuck: "第一步先做条件转译：设 $AB=L$，写出 $t_1=2L/v$。",
          calculation_slip: "对照条件表末行复核：由 $\\dfrac{L}{v}=\\dfrac12t_1$ 得 $t_B=\\dfrac32t_1$。"
        }
      },
      {
        id: "cp-2",
        title: "求 B 起振时刻",
        prompt: "$B$ 起振时刻是 $t_1$ 加哪一段时间？结果是多少？",
        expectedKeywords: ["t1/2", "3/2", "B"],
        successFeedback: "正确！$t_B=t_1+t_1/2=3t_1/2$，选 B。",
        diagnostics: {
          missed_condition: "回看条件表：$OA=2AB=2L$，$t=0$ 在 $O$ 扰动，$t_1$ 时 $A$ 起振。",
          wrong_model: "本题应调用：$t_1=\\dfrac{2L}{v}$。",
          tool_conversion_stuck: "第一步先做条件转译：设 $AB=L$，写出 $t_1=2L/v$。",
          calculation_slip: "对照条件表末行复核：由 $\\dfrac{L}{v}=\\dfrac12t_1$ 得 $t_B=\\dfrac32t_1$。"
        }
      }
    ],
    closingSummary: ["第一，机械波的波前在均匀介质中匀速传播，波速由介质决定。", "第二，扰动传到某点的时刻等于波前走过距离除以波速。", "第三，求后一周期的起振时刻要累加前一段传播时间。"],
    variantQuestion: "若 $O$ 点只振动一个周期后停止，水面 $B$ 点还会起振吗？"
  }
}
