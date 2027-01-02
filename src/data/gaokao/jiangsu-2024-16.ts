import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2024_16: GaokaoProblem = {
  id: "prob-2024-jiangsu-16",
  subject: "physics",
  year: 2024,
  province: "江苏",
  paper: "江苏卷",
  questionNumber: 16,
  totalScore: 15,
  category: "free-response",
  questionFormat: "free-response",
  title: "双半圆磁场加速插入体循环",
  topic: "magnetism-fields",
  topicLabel: "组合场与稳定速度",
  knowledgeIds: ["electricity-3-4", "electricity-3-3-geom", "electricity-1-3"],
  difficulty: 5,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/江苏/2024年高考物理试卷（江苏）（教师版）.pdf",
  sourcePages: "P9–P10",
  diagramId: "prob-2024-jiangsu-16",
  stem: "如图所示，两个半圆区域 $abcd$、$a'b'c'd'$ 中有垂直纸面向里的匀强磁场，半径分别为 $R_1$、$R_2$。$ab$ 与 $a'b'$ 间有一个匀强电场，电势差为 $U$，$cd$ 与 $c'd'$ 间有一个插入体，电子每次经过插入体速度减为原来的 $k$ 倍。现有一个质量为 $m$、电量为 $e$ 的电子，从 $cd$ 面射入插入体，经过磁场、电场后再次到达 $cd$ 面，速度增加，多次循环运动后，电子的速度大小达到一个稳定值，忽略相对论效应，忽略经过插入体的时间。求：\n\n(1) 电子进入插入体前后在磁场中的半径 $r_1$、$r_2$ 之比；\n\n(2) 电子多次循环后到达 $cd$ 的稳定速度 $v$；\n\n(3) 若电子到达 $cd$ 中点 $P$ 时速度稳定，并最终到达边界 $d$，求电子从 $P$ 到 $d$ 的时间 $t$。",
  officialAnswer: "(1) $\\dfrac{r_1}{r_2}=\\dfrac1k$　(2) $v=\\sqrt{\\dfrac{2eU}{(1-k^2)m}}$　(3) $t=\\dfrac{\\pi(R_2-R_1)}{2}\\sqrt{\\dfrac{(1+k)m}{2(1-k)eU}}$",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 江苏卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  targetAnimation: {
    animId: "anim-combined-fields",
    presetParams: {
      electricE: 1,
      magneticB1: 1,
      vParticle: 2
    },
    presetDescription: "电场加速与磁场圆周组合运动"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "洛伦兹力提供向心力",
          textbookModule: "选择性必修二 · 带电粒子在磁场中运动",
          coreIdea: "$evB=\\dfrac{mv^2}{r}$，故 $r=\\dfrac{mv}{eB}\\propto v$。",
          knowledgeId: "electricity-3-3-geom",
          animId: "anim-combined-fields",
          animParams: {
            electricE: 1,
            magneticB1: 1,
            vParticle: 2
          }
        },
        {
          name: "动能定理与稳定速度条件",
          textbookModule: "选择性必修二 · 带电粒子在组合场中运动",
          coreIdea: "一个循环内电场做功 $eU$ 与插入体损失动能相等时速度稳定：$\\frac12mv^2-\\frac12m(kv)^2=eU$。",
          knowledgeId: "electricity-1-3"
        },
        {
          name: "圆周周期与径向位移累积",
          textbookModule: "选择性必修二 · 带电粒子在磁场中运动",
          coreIdea: "磁场中周期 $T=\\dfrac{2\\pi m}{eB}$ 与速率无关；每循环沿 $cd$ 方向净位移 $2(r_{\\text{右}}-r_{\\text{左}})$。",
          knowledgeId: "electricity-3-4"
        }
      ],
      stitchingPoints: ["先由 $r\\propto v$ 得半径比，再用“一循环动能增量＝零”求稳定速度，最后用每循环净径向位移与周期求从 $P$ 到 $d$ 的时间。"],
      disguises: ["把插入体减速前后的半径比倒置；把稳定条件误写成 $eU=\\frac12mv^2$ 而漏掉插入体损失。"]
    },
    conditionTable: [
      {
        signal: "电子经过插入体速度减为原来的 $k$ 倍",
        triggeredModel: "$r=\\dfrac{mv}{eB}\\propto v$，故 $\\dfrac{r_1}{r_2}=\\dfrac{v_1}{v_2}=\\dfrac1k$",
        hiddenTrap: "把半径比写成 $k$",
        firstAction: "用 $r\\propto v$ 直接得 $r_1:r_2=1:k$"
      },
      {
        signal: "每循环经电场加速 $eU$、经插入体损失动能，速度达稳定值 $v$",
        triggeredModel: "$\\frac12mv^2-\\frac12m(kv)^2=eU$",
        hiddenTrap: "把损失写成 $\\frac12mv^2$",
        firstAction: "解得 $v=\\sqrt{\\dfrac{2eU}{(1-k^2)m}}$"
      },
      {
        signal: "到达 $cd$ 中点 $P$ 时速度稳定，最终到边界 $d$，两侧半径 $r_{\\text{右}}=\\dfrac{mv}{eB}$、$r_{\\text{左}}=kr_{\\text{右}}$",
        triggeredModel: "$n\\cdot2(r_{\\text{右}}-r_{\\text{左}})=\\dfrac{R_2-R_1}{2}$，$T=\\dfrac{2\\pi m}{eB}$",
        hiddenTrap: "把 $P$ 到 $d$ 的距离误当成 $R_2-R_1$",
        firstAction: "求 $n=\\dfrac{R_2-R_1}{4(r_{\\text{右}}-r_{\\text{左}})}$，$t=nT=\\dfrac{\\pi(R_2-R_1)}{2v(1-k)}$，代入 $v$ 得结果"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "半径比与稳定速度",
        isDecisiveMove: true,
        motivation: "周期性加速装置的核心是把一次循环内的能量得失接起来：电场加速做的功恰好补偿插入体造成的动能损失，稳定时两者相等定出速度。",
        derivation: "(1) 磁场中 $evB=\\dfrac{mv^2}{r}$，得 $r=\\dfrac{mv}{eB}\\propto v$。设进入插入体前速度 $v_1$、穿出后 $v_2=kv_1$，故 $\\dfrac{r_1}{r_2}=\\dfrac{v_1}{v_2}=\\dfrac1k$。\n\n(2) 速度稳定时一个循环内电场做功恰好补偿插入体造成的动能损失：$\\dfrac12mv^2-\\dfrac12m(kv)^2=eU$，解得 $v=\\sqrt{\\dfrac{2eU}{(1-k^2)m}}$。"
      },
      {
        id: "step-2",
        title: "由净位移与周期求时间",
        derivation: "(3) 稳定后右侧半圆运动速度为 $v$、半径 $r_{\\text{右}}=\\dfrac{mv}{eB}$，左侧半圆速度为 $kv$、半径 $r_{\\text{左}}=kr_{\\text{右}}$。每完成一个循环沿 $cd$ 向边界推进 $2(r_{\\text{右}}-r_{\\text{左}})$。\n\n设从 $P$ 到 $d$ 共 $n$ 个循环，$P$ 为 $cd$ 中点，故 $2n(r_{\\text{右}}-r_{\\text{左}})=\\dfrac{R_2-R_1}{2}$，得 $n=\\dfrac{R_2-R_1}{4(r_{\\text{右}}-r_{\\text{左}})}$。\n\n每循环周期 $T=\\dfrac{2\\pi m}{eB}$（与速率无关），故 $t=nT=\\dfrac{\\pi(R_2-R_1)}{2v(1-k)}$。代入 $v=\\sqrt{\\dfrac{2eU}{(1-k^2)m}}$ 得\n$t=\\dfrac{\\pi(R_2-R_1)}{2}\\sqrt{\\dfrac{1+k}{2(1-k)eU/m}}=\\dfrac{\\pi(R_2-R_1)}{2}\\sqrt{\\dfrac{(1+k)m}{2(1-k)eU}}$。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "半径关系",
        prompt: "由 $r=mv/(eB)$ 看半径与速度成什么比例？经过插入体后速度变为多少？"
      },
      {
        level: 2,
        stage: "稳定条件",
        prompt: "一个循环内电场做功 $eU$ 与插入体损失的动能满足什么关系时速度不再增加？"
      },
      {
        level: 3,
        stage: "累积位移",
        prompt: "一个循环沿 $cd$ 方向推进多少？$P$ 到 $d$ 的距离是多少？周期 $T$ 与速度有关吗？"
      }
    ],
    microVariant: {
      title: "微变式：若插入体每次使速度减为 $\\dfrac{k}{2}$ 倍",
      statement: "稳定速度表达式如何修改？",
      oralRequirement: "口述稳定条件中动能损失项的改写。",
      referenceApproach: "$\\frac12mv^2-\\frac12m\\left(\\dfrac{k}{2}v\\right)^2=eU$，得 $v=\\sqrt{\\dfrac{8eU}{(4-k^2)m}}$。"
    }
  },
  coachScript: {
    openingMessage: "循环加速题抓三条：半径正比于速度、稳定时一循环净动能增量为零、每循环净位移乘周期数等于总路程。",
    checkpoints: [
      {
        id: "cp-1",
        title: "半径比与稳定速度",
        prompt: "$r_1:r_2$ 是多少？由一循环动能平衡求稳定速度 $v$。",
        expectedKeywords: ["1:k", "1-k²", "v"],
        successFeedback: "对！$r_1/r_2=1/k$，$v=\\sqrt{2eU/[(1-k^2)m]}$。",
        diagnostics: {
          missed_condition: "回看条件表：电子经过插入体速度减为原来的 $k$ 倍。",
          wrong_model: "本题应调用：$r=\\dfrac{mv}{eB}\\propto v$，故 $\\dfrac{r_1}{r_2}=\\dfrac{v_1}{v_2}=\\dfrac1k$。",
          tool_conversion_stuck: "第一步先做条件转译：用 $r\\propto v$ 直接得 $r_1:r_2=1:k$。",
          calculation_slip: "对照条件表末行复核：求 $n=\\dfrac{R_2-R_1}{4(r_{\\text{右}}-r_{\\text{左}})}$，$t=nT=\\dfrac{\\pi(R_2-R_1)}{2v(1-k)}$，代入 $v$ 得结果。"
        }
      },
      {
        id: "cp-2",
        title: "净位移与周期求时间",
        prompt: "每循环净位移是多少？$P$ 到 $d$ 共几循环？时间 $t$ 等于多少？",
        expectedKeywords: ["2(r右-r左)", "T", "π(R2-R1)/2"],
        successFeedback: "正确！$t=nT=\\frac{\\pi(R_2-R_1)}{2}\\sqrt{\\frac{(1+k)m}{2(1-k)eU}}$。",
        diagnostics: {
          missed_condition: "回看条件表：电子经过插入体速度减为原来的 $k$ 倍。",
          wrong_model: "本题应调用：$r=\\dfrac{mv}{eB}\\propto v$，故 $\\dfrac{r_1}{r_2}=\\dfrac{v_1}{v_2}=\\dfrac1k$。",
          tool_conversion_stuck: "第一步先做条件转译：用 $r\\propto v$ 直接得 $r_1:r_2=1:k$。",
          calculation_slip: "对照条件表末行复核：求 $n=\\dfrac{R_2-R_1}{4(r_{\\text{右}}-r_{\\text{左}})}$，$t=nT=\\dfrac{\\pi(R_2-R_1)}{2v(1-k)}$，代入 $v$ 得结果。"
        }
      }
    ],
    closingSummary: ["第一，同一磁场中圆周运动半径与速率成正比，周期与速率无关。", "第二，循环达到稳定速度的条件是一个循环内电场做功等于插入体造成的动能损失。", "第三，把总位移分解为每循环的净位移，再乘以与速率无关的周期即得总时间。"],
    variantQuestion: "若插入体使粒子速度反向而不是仅减小为 $k$ 倍，循环还能维持吗？"
  }
}
