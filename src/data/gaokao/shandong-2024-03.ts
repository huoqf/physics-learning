import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2024_03: GaokaoProblem = {
  id: "prob-2024-shandong-03",
  subject: "physics",
  year: 2024,
  province: "山东",
  paper: "山东卷",
  questionNumber: 3,
  totalScore: 3,
  category: "objective-finale",
  questionFormat: "single-choice",
  title: "木板通过定点的时间间隔比",
  topic: "kinematics-dynamics",
  topicLabel: "匀变速直线运动",
  knowledgeIds: ["mechanics-2-1"],
  difficulty: 3,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/山东/2024年高考物理试卷（山东）（教师版）.pdf",
  sourcePages: "P2",
  diagramId: "prob-2024-shandong-03",
  stem: "如图所示，固定的光滑斜面上有一木板，其下端与斜面上 $A$ 点距离为 $L$。木板由静止释放，若木板长度 $L$，通过 $A$ 点的时间间隔为 $\\Delta t_1$；若木板长度为 $2L$，通过 $A$ 点的时间间隔为 $\\Delta t_2$。$\\Delta t_2:\\Delta t_1$ 为（  ）\n\nA. $(\\sqrt3-1):(\\sqrt2-1)$　　B. $(\\sqrt3-\\sqrt2):(\\sqrt2-1)$\n\nC. $(\\sqrt3+1):(\\sqrt2+1)$　　D. $(\\sqrt3+\\sqrt2):(\\sqrt2+1)$",
  officialAnswer: "A",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 山东卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  targetAnimation: {
    animId: "anim-uniform-acceleration",
    presetParams: {
      v0: 0,
      a: 2,
      t: 3
    },
    presetDescription: "从静止匀加速运动位移与时间平方关系"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "静止起步匀加速位移式",
          textbookModule: "必修一 · 匀变速直线运动",
          coreIdea: "$x=\\frac12at^2$，故 $t=\\sqrt{2x/a}$。",
          knowledgeId: "mechanics-2-1",
          animId: "anim-uniform-acceleration",
          animParams: {
            v0: 0,
            a: 2,
            t: 3
          }
        },
        {
          name: "刚体过定点时间差",
          textbookModule: "必修一 · 运动学综合",
          coreIdea: "木板“通过 $A$ 点”指下端到 $A$ 至上端到 $A$，用两时刻相减求时间间隔。",
          knowledgeId: "mechanics-2-1"
        }
      ],
      stitchingPoints: ["光滑斜面加速度 $a=g\\sin\\theta$ 恒定，与木板长度无关；把下端到 $A$ 与上端到 $A$ 的位移分别写成 $L$ 与 $L+l_{\\text{板}}$。"],
      disguises: ["把时间间隔误当作上端到达 $A$ 的总时间；把木板长度增加误认为加速度改变。"]
    },
    conditionTable: [
      {
        signal: "下端与 $A$ 点距离为 $L$，由静止释放",
        triggeredModel: "$L=\\frac12at_0^2$",
        hiddenTrap: "把 $t_0$ 当成通过 $A$ 点的时间",
        firstAction: "先求下端到 $A$ 的时刻 $t_0=\\sqrt{2L/a}$"
      },
      {
        signal: "板长 $L$ 或 $2L$，上端到 $A$ 时下端总位移为 $2L$ 或 $3L$",
        triggeredModel: "$2L=\\frac12at_1^2$，$3L=\\frac12at_2^2$",
        hiddenTrap: "误把上端位移写成 $L$ 或 $2L$",
        firstAction: "分别求 $t_1=\\sqrt{4L/a}$、$t_2=\\sqrt{6L/a}$，再作差"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "统一求下端与上端到达 A 的时刻",
        isDecisiveMove: true,
        motivation: "木板穿过 A 点要分清下端与上端到达的时刻：上端到达相当于下端多走一个板长的位移，用同一加速度和位移比求两段时间差之比的化简。",
        derivation: "设加速度为 $a$，下端到达 $A$ 的时刻为 $t_0$，则 $L=\\frac12at_0^2$，得 $t_0=\\sqrt{\\dfrac{2L}{a}}$。\n\n板长为 $L$ 时，上端到达 $A$ 需下端再前进 $L$，总位移 $2L=\\frac12at_1^2$，得 $t_1=\\sqrt{\\dfrac{4L}{a}}=\\sqrt2\\,t_0$。\n\n板长为 $2L$ 时，上端到达 $A$ 需下端再前进 $2L$，总位移 $3L=\\frac12at_2^2$，得 $t_2=\\sqrt{\\dfrac{6L}{a}}=\\sqrt3\\,t_0$。\n\n故 $\\Delta t_1=t_1-t_0=(\\sqrt2-1)t_0$，$\\Delta t_2=t_2-t_0=(\\sqrt3-1)t_0$，比值 $\\Delta t_2:\\Delta t_1=(\\sqrt3-1):(\\sqrt2-1)$，选 A。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "定时刻",
        prompt: "木板下端到达 $A$ 点时，木板整体下滑了多少距离？"
      },
      {
        level: 2,
        stage: "定上端位移",
        prompt: "板长为 $L$ 和 $2L$ 时，上端到达 $A$ 点对应下端分别下滑了多少距离？"
      },
      {
        level: 3,
        stage: "作差取比",
        prompt: "时间间隔是“上端到达时刻”减去“下端到达时刻”，再求比值。"
      }
    ],
    microVariant: {
      title: "微变式：若下端距 A 为 2L、板长为 L",
      statement: "木板通过 $A$ 点的时间间隔与原来 $\\Delta t_1$ 之比是多少？",
      oralRequirement: "口述两个时刻的位移表达式。",
      referenceApproach: "$t_0'=\\sqrt{4L/a}=\\sqrt2t_0$，$t_1'=\\sqrt{6L/a}=\\sqrt3t_0$，故 $\\Delta t'=(\\sqrt3-\\sqrt2)t_0$，与 $\\Delta t_1$ 之比为 $(\\sqrt3-\\sqrt2):(\\sqrt2-1)$。"
    }
  },
  coachScript: {
    openingMessage: "这是“刚性木板过定点”题，关键是分清下端到点与上端到点两个时刻，而不是把板长当成加速度变化。",
    checkpoints: [
      {
        id: "cp-1",
        title: "写出下端到达 A 的时刻",
        prompt: "由静止下滑距离 $L$，下端到达 $A$ 的时间 $t_0$ 是多少？",
        expectedKeywords: ["1/2", "t0", "L"],
        successFeedback: "对！$L=\\frac12at_0^2$，所以 $t_0=\\sqrt{2L/a}$。",
        diagnostics: {
          missed_condition: "回看条件表：下端与 $A$ 点距离为 $L$，由静止释放。",
          wrong_model: "本题应调用：$L=\\frac12at_0^2$。",
          tool_conversion_stuck: "第一步先做条件转译：先求下端到 $A$ 的时刻 $t_0=\\sqrt{2L/a}$。",
          calculation_slip: "对照条件表末行复核：分别求 $t_1=\\sqrt{4L/a}$、$t_2=\\sqrt{6L/a}$，再作差。"
        }
      },
      {
        id: "cp-2",
        title: "求上端时刻并作差",
        prompt: "板长 $L$ 与 $2L$ 时上端到达 $A$ 的下端总位移各是多少？比值选哪个？",
        expectedKeywords: ["2L", "3L", "A"],
        successFeedback: "正确！对应 $t_1=\\sqrt2t_0$、$t_2=\\sqrt3t_0$，得 $(\\sqrt3-1):(\\sqrt2-1)$，选 A。",
        diagnostics: {
          missed_condition: "回看条件表：下端与 $A$ 点距离为 $L$，由静止释放。",
          wrong_model: "本题应调用：$L=\\frac12at_0^2$。",
          tool_conversion_stuck: "第一步先做条件转译：先求下端到 $A$ 的时刻 $t_0=\\sqrt{2L/a}$。",
          calculation_slip: "对照条件表末行复核：分别求 $t_1=\\sqrt{4L/a}$、$t_2=\\sqrt{6L/a}$，再作差。"
        }
      }
    ],
    closingSummary: ["第一，光滑斜面上木板加速度恒定，与木板长度无关。", "第二，木板通过定点的时间间隔等于上端到达时刻减下端到达时刻。", "第三，上端到达时下端总位移等于初始间距加板长，先算总位移再开方作差。"],
    variantQuestion: "若斜面粗糙且两种木板的动摩擦因数相同，再用同样方法求比值还成立吗？"
  }
}
