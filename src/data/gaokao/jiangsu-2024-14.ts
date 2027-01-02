import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2024_14: GaokaoProblem = {
  id: "prob-2024-jiangsu-14",
  subject: "physics",
  year: 2024,
  province: "江苏",
  paper: "江苏卷",
  questionNumber: 14,
  totalScore: 8,
  category: "free-response",
  questionFormat: "free-response",
  title: "嫦娥六号组合体分离动量守恒",
  topic: "energy-momentum",
  topicLabel: "动量守恒与动量定理",
  knowledgeIds: ["mechanics-8-4", "mechanics-8-3"],
  difficulty: 3,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/江苏/2024年高考物理试卷（江苏）（教师版）.pdf",
  sourcePages: "P7–P8",
  stem: "嫦娥六号在轨速度为 $v_0$，着陆器对应的组合体 $A$ 与轨道器对应的组合体 $B$ 分离时间为 $\\Delta t$，分离后 $B$ 的速度为 $v$，且与 $v_0$ 同向，$A$、$B$ 的质量分别为 $m$、$M$。求：\n\n(1) 分离后 $A$ 的速度 $v_1$ 大小；\n\n(2) 分离时 $A$ 对 $B$ 的推力大小。",
  officialAnswer: "(1) $v_1=\\dfrac{(m+M)v_0-Mv}{m}$（方向与 $v_0$ 相同）　(2) $F=\\dfrac{M(v-v_0)}{\\Delta t}$",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 江苏卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；本题原卷无题干配图。",
  targetAnimation: {
    animId: "anim-impulse-concept",
    presetParams: {
      F: 10,
      t_duration: 1,
      FMax: 10,
      t_total: 1,
      forceType: 0
    },
    presetDescription: "动量定理中冲量与动量变化关系"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "分离过程动量守恒",
          textbookModule: "选择性必修一 · 动量守恒定律",
          coreIdea: "在轨道切线方向合外力可忽略，$(m+M)v_0=Mv+mv_1$。",
          knowledgeId: "mechanics-8-4"
        },
        {
          name: "动量定理",
          textbookModule: "选择性必修一 · 动量定理",
          coreIdea: "对 $B$ 用 $F\\Delta t=Mv-Mv_0$，平均推力 $F=\\dfrac{M(v-v_0)}{\\Delta t}$。",
          knowledgeId: "mechanics-8-3",
          animId: "anim-impulse-concept",
          animParams: {
            F: 10,
            t_duration: 1,
            FMax: 10,
            t_total: 1,
            forceType: 0
          }
        }
      ],
      stitchingPoints: ["第 (1) 问对整个组合体列动量守恒，第 (2) 问隔离 $B$ 列动量定理，取 $v_0$ 方向为正方向统一符号。"],
      disguises: ["把分离推力写成对整体列动量定理；忽略 $v$ 与 $v_0$ 同向这一符号约定。"]
    },
    conditionTable: [
      {
        signal: "分离前后总质量 $m+M$，初速度 $v_0$，$B$ 分离后速度 $v$ 同向",
        triggeredModel: "$(m+M)v_0=Mv+mv_1$",
        hiddenTrap: "把 $A$ 的速度方向预设为与 $v_0$ 相反",
        firstAction: "取 $v_0$ 为正方向解出 $v_1=\\dfrac{(m+M)v_0-Mv}{m}$"
      },
      {
        signal: "分离时间 $\\Delta t$，$B$ 的速度由 $v_0$ 变为 $v$",
        triggeredModel: "$F\\Delta t=Mv-Mv_0$",
        hiddenTrap: "把 $A$ 对 $B$ 的推力与 $B$ 对 $A$ 的推力混用质量",
        firstAction: "隔离 $B$ 得 $F=\\dfrac{M(v-v_0)}{\\Delta t}$"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "动量守恒求 A 的速度",
        derivation: "取 $v_0$ 方向为正方向，分离过程沿轨道方向动量守恒：\n$(m+M)v_0=Mv+mv_1$，解得 $v_1=\\dfrac{(m+M)v_0-Mv}{m}$，方向与 $v_0$ 相同。"
      },
      {
        id: "step-2",
        title: "动量定理求推力",
        isDecisiveMove: true,
        motivation: "求推力时不能继续对系统列式（系统所受合外力未知），必须转换研究对象对 B 用动量定理，把 A 对 B 的冲量单独定出来。",
        derivation: "以 $B$ 为研究对象，分离期间 $A$ 对 $B$ 的推力冲量等于 $B$ 的动量变化：\n$F\\Delta t=Mv-Mv_0$，故 $F=\\dfrac{M(v-v_0)}{\\Delta t}$。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "定正方向",
        prompt: "取哪个方向为正？分离前后总动量如何表示？"
      },
      {
        level: 2,
        stage: "列守恒",
        prompt: "对整体列动量守恒方程解出 $v_1$。"
      },
      {
        level: 3,
        stage: "隔离 B",
        prompt: "对 $B$ 用动量定理求平均推力，注意用的是 $B$ 的质量 $M$。"
      }
    ],
    microVariant: {
      title: "微变式：若分离后 B 速度反向",
      statement: "上面两式应如何修改？",
      oralRequirement: "口述正方向约定与符号处理。",
      referenceApproach: "仍取 $v_0$ 为正，则 $B$ 末速度为 $-v$，有 $(m+M)v_0=-Mv+mv_1$，$F=\\dfrac{M(v_0+v)}{\\Delta t}$（大小）。"
    }
  },
  coachScript: {
    openingMessage: "组合体分离是“整体动量守恒 + 单体动量定理”的标准组合，先定正方向再写方程。",
    checkpoints: [
      {
        id: "cp-1",
        title: "动量守恒求 v1",
        prompt: "写出分离前后动量守恒式并解出 $v_1$。",
        expectedKeywords: ["(m+M)v0", "Mv", "mv1"],
        successFeedback: "对！$(m+M)v_0=Mv+mv_1$，得 $v_1=[(m+M)v_0-Mv]/m$。",
        diagnostics: {
          missed_condition: "回看条件表：分离前后总质量 $m+M$，初速度 $v_0$，$B$ 分离后速度 $v$ 同向。",
          wrong_model: "本题应调用：$(m+M)v_0=Mv+mv_1$。",
          tool_conversion_stuck: "第一步先做条件转译：取 $v_0$ 为正方向解出 $v_1=\\dfrac{(m+M)v_0-Mv}{m}$。",
          calculation_slip: "对照条件表末行复核：隔离 $B$ 得 $F=\\dfrac{M(v-v_0)}{\\Delta t}$。"
        }
      },
      {
        id: "cp-2",
        title: "动量定理求推力",
        prompt: "隔离哪个物体列动量定理？推力大小是多少？",
        expectedKeywords: ["B", "M(v-v0)/Δt"],
        successFeedback: "正确！$F\\Delta t=Mv-Mv_0$，得 $F=M(v-v_0)/\\Delta t$。",
        diagnostics: {
          missed_condition: "回看条件表：分离前后总质量 $m+M$，初速度 $v_0$，$B$ 分离后速度 $v$ 同向。",
          wrong_model: "本题应调用：$(m+M)v_0=Mv+mv_1$。",
          tool_conversion_stuck: "第一步先做条件转译：取 $v_0$ 为正方向解出 $v_1=\\dfrac{(m+M)v_0-Mv}{m}$。",
          calculation_slip: "对照条件表末行复核：隔离 $B$ 得 $F=\\dfrac{M(v-v_0)}{\\Delta t}$。"
        }
      }
    ],
    closingSummary: ["第一，分离瞬间沿轨道方向合外力可忽略，总动量守恒。", "第二，求相互作用推力须隔离单个物体，用动量定理联系冲量与动量变化。", "第三，先规定正方向，再把所有速度带符号代入。"],
    variantQuestion: "若分离过程 $A$ 对 $B$ 的推力随时间变化，上式求得的 $F$ 表示什么？"
  }
}
