import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2024_17: GaokaoProblem = {
  id: "prob-2024-shandong-17",
  subject: "physics",
  year: 2024,
  province: "山东",
  paper: "山东卷",
  questionNumber: 17,
  totalScore: 14,
  category: "free-response",
  questionFormat: "free-response",
  title: "轨道滑块竖直圆周与摩擦综合",
  topic: "energy-momentum",
  topicLabel: "动量守恒与竖直圆周",
  knowledgeIds: ["mechanics-8-6-1", "mechanics-5-6", "mechanics-7-5"],
  difficulty: 5,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/山东/2024年高考物理试卷（山东）（教师版）.pdf",
  sourcePages: "P14–P15",
  diagramId: "prob-2024-shandong-17",
  stem: "如图甲所示，质量为 $M$ 的轨道静止在光滑水平面上，轨道水平部分的上表面粗糙，竖直半圆形部分的表面光滑，两部分在 $P$ 点平滑连接，$Q$ 为轨道的最高点。质量为 $m$ 的小物块静置在轨道水平部分上，与水平轨道间的动摩擦因数为 $\\mu$，最大静摩擦力等于滑动摩擦力。已知轨道半圆形部分的半径 $R=0.4\\,\\text{m}$，重力加速度大小 $g=10\\,\\text{m/s}^2$。\n\n(1) 若轨道固定，小物块以一定的初速度沿轨道运动到 $Q$ 点时，受到轨道的弹力大小等于 $3mg$，求小物块在 $Q$ 点的速度大小 $v$；\n\n(2) 若轨道不固定，给轨道施加水平向左的推力 $F$，小物块处在轨道水平部分时，轨道加速度 $a$ 与 $F$ 对应关系如图乙所示。（i）求 $\\mu$ 和 $m$；（ii）初始时，小物块静置在轨道最左端，给轨道施加水平向左的推力 $F=8\\,\\text{N}$，当小物块到 $P$ 点时撤去 $F$，小物块从 $Q$ 点离开轨道时相对地的速度大小为 $7\\,\\text{m/s}$。求轨道水平部分的长度 $L$。",
  officialAnswer: "(1) $v=4\\,\\text{m/s}$　(2)（i）$m=1\\,\\text{kg}$，$\\mu=0.2$；（ii）$L=4.5\\,\\text{m}$",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 山东卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  targetAnimation: {
    animId: "anim-curved-slot",
    presetParams: {
      m_block: 1,
      M_slot: 1,
      R_slot: 0.4,
      isFixed: 0,
      slotShape: 0
    },
    presetDescription: "滑块在可动弧形轨道上的动量与能量关系"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "竖直圆周最高点向心力",
          textbookModule: "必修二 · 圆周运动",
          coreIdea: "在最高点 $Q$，重力与轨道弹力同向指向圆心：$mg+N=\\dfrac{mv^2}{R}$。",
          knowledgeId: "mechanics-5-6",
          animId: "anim-curved-slot",
          animParams: {
            m_block: 1,
            M_slot: 1,
            R_slot: 0.4,
            isFixed: 0,
            slotShape: 0
          }
        },
        {
          name: "板块相对滑动与 $a-F$ 图像",
          textbookModule: "必修一 · 牛顿第二定律",
          coreIdea: "未相对滑动时 $F=(M+m)a$；滑动后对轨道 $F-\\mu mg=Ma$，斜率 $1/M$、截距 $-\\mu mg/M$。",
          knowledgeId: "mechanics-4-8"
        },
        {
          name: "水平动量守恒与机械能守恒",
          textbookModule: "选择性必修一 · 动量守恒定律",
          coreIdea: "撤去 $F$ 后系统水平方向动量守恒、半圆部分光滑，联立能量与动量求到达 $P$ 时刻的速度。",
          knowledgeId: "mechanics-8-6-1"
        }
      ],
      stitchingPoints: ["第 (2)(i) 问用 $a-F$ 图两段斜率分别定 $M+m$ 与 $M$、截距定 $\\mu$；(ii) 先用 $F=8\\,\\text{N}$ 时两物体加速度求到 $P$ 的时间 $t_0$，再对撤力后到 $Q$ 的过程列水平动量守恒与机械能守恒求 $t_0$，最后用相对位移求 $L$。"],
      disguises: ["把 $a-F$ 图滑动段斜率当成 $1/(M+m)$；在半圆轨道段误用系统机械能守恒时忘记水平动量守恒。"]
    },
    conditionTable: [
      {
        signal: "轨道固定，在 $Q$ 点弹力 $N=3mg$、$R=0.4\\,\\text{m}$",
        triggeredModel: "$mg+N=mv^2/R$",
        hiddenTrap: "把弹力方向写为背离圆心",
        firstAction: "代入 $4mg=mv^2/R$ 得 $v=\\sqrt{4gR}=4\\,\\text{m/s}$"
      },
      {
        signal: "$F\\le4\\,\\text{N}$ 时斜率 $1/(M+m)=0.5\\,\\text{kg}^{-1}$；$F>4\\,\\text{N}$ 时斜率 $1/M=1\\,\\text{kg}^{-1}$、截距 $-\\mu mg/M=-2\\,\\text{m/s}^2$",
        triggeredModel: "$F=(M+m)a$ 与 $a=(F-\\mu mg)/M$",
        hiddenTrap: "把两段斜率含义弄反",
        firstAction: "解得 $M=1\\,\\text{kg}$、$m=1\\,\\text{kg}$、$\\mu=0.2$"
      },
      {
        signal: "$F=8\\,\\text{N}$，$a_1=6\\,\\text{m/s}^2$、$a_2=\\mu g=2\\,\\text{m/s}^2$；到 $Q$ 离开时物块对地速度 $7\\,\\text{m/s}$",
        triggeredModel: "撤力后水平动量守恒＋机械能守恒，得 $t_0=1.5\\,\\text{s}$",
        hiddenTrap: "把物块到 $P$ 时速度当成零",
        firstAction: "由 $L=\\frac12(a_1-a_2)t_0^2$ 求水平部分长度"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "固定轨道最高点向心力",
        derivation: "在 $Q$ 点，重力与轨道对物块的弹力均向下指向圆心：$mg+3mg=\\dfrac{mv^2}{R}$。\n\n代入 $R=0.4\\,\\text{m}$、$g=10\\,\\text{m/s}^2$ 得 $v=\\sqrt{4gR}=\\sqrt{16}=4\\,\\text{m/s}$。"
      },
      {
        id: "step-2",
        title: "由 $a-F$ 图像求 $M$、$m$、$\\mu$",
        derivation: "当 $F\\le4\\,\\text{N}$ 时物块与轨道一起加速：$F=(M+m)a$，图线斜率 $\\dfrac1{M+m}=0.5\\,\\text{kg}^{-1}$，故 $M+m=2\\,\\text{kg}$。\n\n当 $F>4\\,\\text{N}$ 时发生相对滑动，对轨道有 $F-\\mu mg=Ma$，即 $a=\\dfrac{F}{M}-\\dfrac{\\mu mg}{M}$，图线斜率 $\\dfrac1M=1\\,\\text{kg}^{-1}$、截距 $-\\dfrac{\\mu mg}{M}=-2\\,\\text{m/s}^2$，故 $M=1\\,\\text{kg}$、$\\mu mg=2\\,\\text{N}$，得 $m=1\\,\\text{kg}$、$\\mu=0.2$。"
      },
      {
        id: "step-3",
        title: "撤力后守恒关系与水平段长度",
        isDecisiveMove: true,
        motivation: "撤去外力后系统水平方向动量守恒、机械能守恒，物块相对轨道的位移才是水平段长度 L，抓住相对位移与对地位移的区别是得分关键。",
        derivation: "施加 $F=8\\,\\text{N}$ 时轨道加速度 $a_1=\\dfrac{8-2}{1}=6\\,\\text{m/s}^2$，物块加速度 $a_2=\\mu g=2\\,\\text{m/s}^2$。设到 $P$ 点用时 $t_0$，则 $v_1=a_1t_0$（轨道）、$v_2=a_2t_0$（物块）。\n\n撤去 $F$ 后到物块从 $Q$ 离开，系统水平方向动量守恒 $Mv_1+mv_2=Mv_3+mv_4$，机械能守恒 $\\frac12Mv_1^2+\\frac12mv_2^2=\\frac12Mv_3^2+\\frac12mv_4^2+2mgR$，其中 $v_4=7\\,\\text{m/s}$；联立解得 $t_0=1.5\\,\\text{s}$。\n\n水平段上物块相对轨道的位移即为 $L$：$L=\\frac12(a_1-a_2)t_0^2=\\frac12\\times4\\times1.5^2=4.5\\,\\text{m}$。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "最高点",
        prompt: "在 $Q$ 点重力和弹力方向是否相同？向心力方程怎么写？"
      },
      {
        level: 2,
        stage: "读 $a-F$ 图",
        prompt: "两段直线的斜率分别对应 $1/(M+m)$ 还是 $1/M$？截距对应什么？"
      },
      {
        level: 3,
        stage: "撤力后守恒",
        prompt: "撤去 $F$ 后水平方向动量与机械能分别守恒吗？求出 $t_0$ 后怎样得到 $L$？"
      }
    ],
    microVariant: {
      title: "微变式：若轨道固定时 $Q$ 点弹力为 $2mg$",
      statement: "小物块在 $Q$ 点的速度变为多少？",
      oralRequirement: "口述最高点向心力方程。",
      referenceApproach: "$mg+2mg=\\dfrac{mv^2}{R}$，得 $v=\\sqrt{3gR}=\\sqrt{12}=2\\sqrt3\\,\\text{m/s}$。"
    }
  },
  coachScript: {
    openingMessage: "综合题按“最高点向心力 → $a-F$ 图像两段斜率截距 → 撤力后水平动量与机械能守恒”三段拆解，每段只用对应模型。",
    checkpoints: [
      {
        id: "cp-1",
        title: "最高点速度与图像参数",
        prompt: "固定时 $Q$ 点速度是多少？由图像求 $M$、$m$、$\\mu$。",
        expectedKeywords: ["4", "1 kg", "0.2"],
        successFeedback: "对！$v=4\\,\\text{m/s}$，$M=m=1\\,\\text{kg}$，$\\mu=0.2$。",
        diagnostics: {
          missed_condition: "回看条件表：轨道固定，在 $Q$ 点弹力 $N=3mg$、$R=0.4\\,\\text{m}$。",
          wrong_model: "本题应调用：$mg+N=mv^2/R$。",
          tool_conversion_stuck: "第一步先做条件转译：代入 $4mg=mv^2/R$ 得 $v=\\sqrt{4gR}=4\\,\\text{m/s}$。",
          calculation_slip: "对照条件表末行复核：由 $L=\\frac12(a_1-a_2)t_0^2$ 求水平部分长度。"
        }
      },
      {
        id: "cp-2",
        title: "撤力后守恒求 L",
        prompt: "$a_1$、$a_2$ 各是多少？由守恒求出 $t_0$ 后 $L$ 等于多少？",
        expectedKeywords: ["6", "2", "1.5", "4.5"],
        successFeedback: "正确！$t_0=1.5\\,\\text{s}$，$L=\\frac12(6-2)\\times1.5^2=4.5\\,\\text{m}$。",
        diagnostics: {
          missed_condition: "回看条件表：轨道固定，在 $Q$ 点弹力 $N=3mg$、$R=0.4\\,\\text{m}$。",
          wrong_model: "本题应调用：$mg+N=mv^2/R$。",
          tool_conversion_stuck: "第一步先做条件转译：代入 $4mg=mv^2/R$ 得 $v=\\sqrt{4gR}=4\\,\\text{m/s}$。",
          calculation_slip: "对照条件表末行复核：由 $L=\\frac12(a_1-a_2)t_0^2$ 求水平部分长度。"
        }
      }
    ],
    closingSummary: ["第一，竖直圆周最高点重力和弹力同向指向圆心，向心力是两者之和。", "第二，$a-F$ 图像未滑动段斜率是 $1/(M+m)$，滑动段斜率是 $1/M$、截距含 $\\mu mg$。", "第三，撤去外力后系统水平动量守恒，光滑半圆段再配合机械能守恒即可定关键时刻。"],
    variantQuestion: "若半圆轨道也粗糙，撤力后还能同时使用水平动量守恒与机械能守恒吗？"
  }
}
