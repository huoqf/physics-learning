import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2024_15: GaokaoProblem = {
  id: "prob-2024-hunan-15",
  subject: "physics",
  year: 2024,
  province: "湖南",
  paper: "湖南卷",
  questionNumber: 15,
  totalScore: 16,
  category: "free-response",
  questionFormat: "free-response",
  title: "圆环内两小球多次碰撞的动量守恒与恢复系数压轴题",
  topic: "energy-momentum",
  topicLabel: "多次碰撞与追及",
  knowledgeIds: ["mechanics-5-4", "mechanics-5-5", "mechanics-4-2"],
  masterModelId: "model-momentum-collision",
  difficulty: 5,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/湖南/2024年高考物理试卷（湖南）（教师版）.pdf",
  sourcePages: "P13–P15",
  diagramId: "prob-2024-hunan-15",
  stem: "如图，半径为 $R$ 的圆环水平放置并固定，圆环内有质量为 $m_A$ 和 $m_B$ 的小球 $A$ 和 $B$（$m_A>m_B$）。初始时小球 $A$ 以初速度 $v_0$ 沿圆环切线方向运动，与静止的小球 $B$ 发生碰撞。不计小球与圆环之间的摩擦，两小球始终在圆环内运动。\n\n（1）若小球 $A$ 与 $B$ 碰撞后结合在一起，求碰撞后小球组合体的速度大小及做圆周运动所需向心力的大小；\n\n（2）若小球 $A$ 与 $B$ 之间为弹性碰撞，且所有的碰撞位置刚好位于等边三角形的三个顶点，求小球的质量比 $\\frac{m_A}{m_B}$；\n\n（3）若小球 $A$ 与 $B$ 之间为非弹性碰撞，每次碰撞后的相对速度大小为碰撞前的相对速度大小的 $e$ 倍（$0<e<1$），求第 1 次碰撞到第 $2n+1$ 次碰撞之间小球 $B$ 通过的路程。",
  officialAnswer: "（1）$v=\\frac{m_A}{m_A+m_B}v_0$，$F=\\frac{m_A^2v_0^2}{(m_A+m_B)R}$；（2）$\\frac{m_A}{m_B}=2$ 或 $5$；（3）$s=\\frac{2\\pi R m_A}{m_A+m_B}\\cdot\\frac{e^{2n}-1}{e^{2n}(e-1)}$",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 湖南卷教师版 .pdf 文本层核阅（L1 解析）+ 教育考试院公开参考答案与《物理通报》专文交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。本地教师版 PDF 第(3)问末式经高清页核阅无排版失真，$\\frac{e^{2n}-1}{e^{2n}(e-1)}$ 与官方答案一致。",
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "一维碰撞动量守恒与恢复系数",
          textbookModule: "选择性必修一 · 动量守恒定律",
          coreIdea: "沿圆环切向动量守恒；每次碰撞后相对速度大小变为碰前的 $e$ 倍（弹性碰撞 $e=1$）。",
          knowledgeId: "mechanics-5-4"
        },
        {
          name: "弹性碰撞速度公式",
          textbookModule: "选择性必修一 · 弹性碰撞",
          coreIdea: "$v_A'=\\frac{m_A-m_B}{m_A+m_B}v_0$，$v_B'=\\frac{2m_A}{m_A+m_B}v_0$。",
          knowledgeId: "mechanics-5-5"
        },
        {
          name: "圆周追及与路程累加",
          textbookModule: "必修二 · 圆周运动",
          coreIdea: "相邻两次碰撞之间快球比慢球多跑一圈 $2\\pi R$；奇数次与偶数次交替由 $B$ 或 $A$ 追及。",
          knowledgeId: "mechanics-4-2"
        }
      ],
      stitchingPoints: ["第（2）问把“碰撞点位于等边三角形三顶点”转化为两球路程比为 $(1+3k)/4+3k$ 或 $(2+3k)/(5+3k)$，结合速度比求质量比；第（3）问按相对速度等比衰减写出各段路程并求等比级数。"],
      disguises: ["圆环的向心力约束只改变速度方向，切向无外力，故碰撞过程切向动量守恒；“等边三角形三顶点”允许多圈绕行，须带整数 $k$。"]
    },
    conditionTable: [
      {
        signal: "碰撞后两球结合",
        triggeredModel: "$m_Av_0=(m_A+m_B)v$，$F=(m_A+m_B)v^2/R$",
        hiddenTrap: "把向心力分母误写为 $2R$",
        firstAction: "代入 $v$ 化简得 $F=m_A^2v_0^2/[(m_A+m_B)R]$"
      },
      {
        signal: "所有碰撞点恰为等边三角形三顶点",
        triggeredModel: "两球路程比满足 $(1+3k)/(4+3k)$ 或 $(2+3k)/(5+3k)$",
        hiddenTrap: "只考虑最短弧而漏掉绕整圈的情形",
        firstAction: "令 $v_A/v_B$ 等于路程比，结合弹性碰撞速度式与正质量条件得 $m_A/m_B=2$ 或 $5$"
      },
      {
        signal: "每次碰后相对速度为碰前的 $e$ 倍",
        triggeredModel: "$v_{k,\\text{相}}=e^kv_0$，相邻碰撞间隔 $t_k=2\\pi R/v_{k,\\text{相}}$",
        hiddenTrap: "把 $B$ 的速率当成恒定的质心速率直接乘总时间",
        firstAction: "分奇偶段求 $s_k$，再对 $s_1+\\cdots+s_{2n}$ 求等比和"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "完全非弹性碰撞的结合体速度与向心力",
        derivation: "沿切向动量守恒：\n$$m_Av_0=(m_A+m_B)v \\implies v=\\frac{m_A}{m_A+m_B}v_0$$\n向心力：\n$$F=(m_A+m_B)\\frac{v^2}{R}=\\frac{m_A^2v_0^2}{(m_A+m_B)R}$$"
      },
      {
        id: "step-2",
        title: "弹性碰撞与等边三角形三顶点条件",
        isDecisiveMove: true,
        motivation: "“所有碰撞点恰在等边三角形三个顶点”不是只指相邻两次碰撞的最短弧，两球可以各自多绕整圈，因此须用含整数 $k$ 的路程比与速度比相等来限定质量比。",
        derivation: "弹性碰撞后 $v_A=\\frac{m_A-m_B}{m_A+m_B}v_0$，$v_B=\\frac{2m_A}{m_A+m_B}v_0$。\n\n①若第二次碰撞发生在顶点 $b$，则 $s_A:s_B=(1+3k):(4+3k)$，令 $\\frac{v_A}{v_B}$ 与之相等得 $\\frac{m_A}{m_B}=\\frac{4+3k}{2-3k}$；由质量为正取 $k=0$，得 $\\frac{m_A}{m_B}=2$。\n\n②若第二次碰撞发生在顶点 $c$，同理 $s_A:s_B=(2+3k):(5+3k)$，得 $\\frac{m_A}{m_B}=\\frac{5+3k}{1-3k}$；取 $k=0$，得 $\\frac{m_A}{m_B}=5$。\n\n两种情形均可验证后续碰撞仍落于三顶点，故 $\\frac{m_A}{m_B}=2$ 或 $5$。"
      },
      {
        id: "step-3",
        title: "非弹性碰撞相对速度衰减与等比路程和",
        isDecisiveMove: true,
        motivation: "每次碰撞系统切向总动量 $m_Av_0$ 守恒，而相对速度按 $e$ 倍衰减；写出第 $k$ 段 $B$ 的路程 $s_k$，即可把复杂的多次追及化为一个等比级数。",
        derivation: "第 1 次碰后相对速度 $v_{1\\text{相}}=ev_0$，由动量守恒与 $v_{B1}-v_{A1}=ev_0$ 得 $v_{B1}=\\frac{m_A}{m_A+m_B}(1+e)v_0$。$B$ 比 $A$ 多跑一圈所需时间 $t_1=\\frac{2\\pi R}{ev_0}$，故\n$$s_1=v_{B1}t_1=\\frac{2\\pi Rm_A}{m_A+m_B}\\left(\\frac{1}{e}+1\\right)$$\n\n第 2 次碰后相对速度 $v_{2\\text{相}}=e^2v_0$（方向反转），同理\n$$s_2=\\frac{2\\pi Rm_A}{m_A+m_B}\\left(\\frac{1}{e^2}-1\\right)$$\n\n依此到第 $2n$ 段，累加：\n$$s=\\sum_{k=1}^{2n}s_k=\\frac{2\\pi Rm_A}{m_A+m_B}\\left(\\frac{1}{e}+\\frac{1}{e^2}+\\cdots+\\frac{1}{e^{2n}}\\right)=\\frac{2\\pi Rm_A}{m_A+m_B}\\cdot\\frac{e^{2n}-1}{e^{2n}(e-1)}$$"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "动量与向心力",
        prompt: "结合后系统动量守恒如何求共同速度？向心力半径取 $R$ 还是 $2R$？"
      },
      {
        level: 2,
        stage: "等边三角形条件",
        prompt: "碰撞点为三顶点意味着两球路程之比有哪两种可能？别忘了可以多绕整圈（整数 $k$）。"
      },
      {
        level: 3,
        stage: "等比数列",
        prompt: "第 $k$ 次碰后相对速度为 $e^kv_0$，相邻碰撞时间为多少？$s_k$ 的通项与求和结果是什么？"
      }
    ],
    microVariant: {
      title: "微变式：若恢复系数 $e\\to1$",
      statement: "当 $e$ 趋近于 1 时，上式分母趋于 0 而分子也趋于 0，应如何取极限理解？",
      oralRequirement: "说明弹性极限下总路程仍有限。",
      referenceApproach: "由等比和直接取 $e=1$：$s=\\frac{2\\pi Rm_A}{m_A+m_B}\\cdot 2n$，随碰撞次数线性增加。"
    }
  },
  coachScript: {
    openingMessage: "2024 湖南压轴题：圆环切向动量守恒，把“多次碰撞”拆成相对速度按 $e$ 倍衰减的追及序列。",
    checkpoints: [
      {
        id: "cp-1",
        title: "结合体速度与向心力",
        prompt: "完全非弹性碰撞后的速度与向心力各是多少？",
        expectedKeywords: ["mA/(mA+mB)v0", "m_A²v_0²/((m_A+m_B)R)"],
        successFeedback: "正确！$v=m_Av_0/(m_A+m_B)$，$F=m_A^2v_0^2/[(m_A+m_B)R]$。",
        diagnostics: {
          missed_condition: "圆环切向无外力，碰撞过程动量守恒。",
          wrong_model: "$F=(m_A+m_B)v^2/R$。",
          tool_conversion_stuck: "先解共同速度再代入向心力。",
          calculation_slip: "化简后分子为 $m_A^2v_0^2$。"
        }
      },
      {
        id: "cp-2",
        title: "弹性碰撞质量比",
        prompt: "由三顶点条件与弹性碰撞速度式求 $m_A/m_B$ 的所有可能值。",
        expectedKeywords: ["2", "5"],
        successFeedback: "满分！$m_A/m_B=2$ 或 $5$。",
        diagnostics: {
          missed_condition: "碰撞点可在三顶点间绕行整圈。",
          wrong_model: "弹性碰撞速度公式与路程比等于速度比。",
          tool_conversion_stuck: "分第二次碰于 $b$ 点、$c$ 点两种情况。",
          calculation_slip: "由质量为正舍去 $k\\ge1$。"
        }
      },
      {
        id: "cp-3",
        title: "非弹性碰撞路程求和",
        prompt: "写出 $s_1$、$s_2$ 并求 $s_1+\\cdots+s_{2n}$ 的等比和。",
        expectedKeywords: ["1/e+1", "1/e²-1", "e^{2n}-1"],
        successFeedback: "满分！$s=\\frac{2\\pi Rm_A}{m_A+m_B}\\cdot\\frac{e^{2n}-1}{e^{2n}(e-1)}$。",
        diagnostics: {
          missed_condition: "相邻两次碰撞相对多跑一圈 $2\\pi R$。",
          wrong_model: "动量守恒 + 相对速度按 $e$ 倍衰减。",
          tool_conversion_stuck: "$t_k=2\\pi R/(e^kv_0)$。",
          calculation_slip: "等比和 $\\sum_{k=1}^{2n}e^{-k}=(e^{2n}-1)/[e^{2n}(e-1)]$。"
        }
      }
    ],
    closingSummary: ["第一，圆环切向动量守恒，结合后 $v=m_Av_0/(m_A+m_B)$，向心力 $F=m_A^2v_0^2/[(m_A+m_B)R]$。", "第二，三顶点碰撞要求路程比考虑多圈绕行，与弹性碰撞速度式联立得 $m_A/m_B=2$ 或 $5$。", "第三，相对速度按 $e^k$ 衰减使相邻追及时间成等比数列，$B$ 的总路程为 $\\frac{2\\pi Rm_A}{m_A+m_B}\\cdot\\frac{e^{2n}-1}{e^{2n}(e-1)}$。"],
    variantQuestion: "若 $m_A=m_B$，弹性碰撞后两球速度如何交换？碰撞点还可能只落在三个顶点吗？"
  }
}
