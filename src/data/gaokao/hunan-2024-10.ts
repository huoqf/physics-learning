import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2024_10: GaokaoProblem = {
  id: "prob-2024-hunan-10",
  subject: "physics",
  year: 2024,
  province: "湖南",
  paper: "湖南卷",
  questionNumber: 10,
  totalScore: 5,
  category: "objective-finale",
  questionFormat: "multi-choice",
  title: "光滑水平面两球经挡板反射后相遇",
  topic: "energy-momentum",
  topicLabel: "运动的合成与几何极值",
  knowledgeIds: ["mechanics-1-1", "mechanics-5-1"],
  difficulty: 5,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/湖南/2024年高考物理试卷（湖南）（教师版）.pdf",
  sourcePages: "P8",
  diagramId: "prob-2024-hunan-10",
  stem: "如图，光滑水平面内建立直角坐标系 $xOy$。$A$、$B$ 两小球同时从 $O$ 点出发，$A$ 球速度大小为 $v_1$，方向沿 $x$ 轴正方向，$B$ 球速度大小为 $v_2=2\\,\\text{m/s}$、方向与 $x$ 轴正方向夹角为 $\\theta$。坐标系第一象限中有一个挡板 $L$，与 $x$ 轴夹角为 $\\alpha$。$B$ 球与挡板 $L$ 发生碰撞，碰后 $B$ 球速度大小变为 $1\\,\\text{m/s}$，碰撞前后 $B$ 球的速度方向与挡板 $L$ 法线的夹角相同，且分别位于法线两侧。不计碰撞时间和空气阻力，若 $A$、$B$ 两小球能相遇，下列说法正确的是（  ）\n\nA. 若 $\\theta=15^\\circ$，则 $v_1$ 的最大值为 $\\sqrt2\\,\\text{m/s}$，且 $\\alpha=15^\\circ$\n\nB. 若 $\\theta=15^\\circ$，则 $v_1$ 的最大值为 $\\frac{2\\sqrt3}{3}\\,\\text{m/s}$，且 $\\alpha=0^\\circ$\n\nC. 若 $\\theta=30^\\circ$，则 $v_1$ 的最大值为 $\\frac{2\\sqrt3}{3}\\,\\text{m/s}$，且 $\\alpha=0^\\circ$\n\nD. 若 $\\theta=30^\\circ$，则 $v_1$ 的最大值为 $\\sqrt2\\,\\text{m/s}$，且 $\\alpha=15^\\circ$",
  officialAnswer: "AC",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 湖南卷教师版 .pdf 文本层核阅（L1 解析）+ 教育考试院公开参考答案交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "匀速直线运动与相遇几何",
          textbookModule: "必修一 · 运动的描述",
          coreIdea: "两球相遇要求位移矢量满足时间关系，将三段路径构成闭合三角形后用正弦定理。",
          knowledgeId: "mechanics-1-1"
        },
        {
          name: "挡板反射角关系",
          textbookModule: "选择性必修一 · 动量守恒定律",
          coreIdea: "碰撞前后速度与法线夹角相等，反射角由挡板倾角 $\\alpha$ 与入射角 $\\theta$ 决定。",
          knowledgeId: "mechanics-5-1"
        }
      ],
      stitchingPoints: ["由反射角等于入射角定出反射后 $B$ 球速度方向角为 $2\\alpha+\\theta$，再用三角形正弦定理写出 $v_1(\\alpha)$ 并求极值。"],
      disguises: ["$B$ 球碰板前后速度大小不同（2 与 1），不是镜面反射的简单对称轨迹。"]
    },
    conditionTable: [
      {
        signal: "碰前方向角 $\\theta$、挡板与 $x$ 轴夹角 $\\alpha$",
        triggeredModel: "碰后 $B$ 速度方向角为 $2\\alpha+\\theta$（位于法线另一侧）",
        hiddenTrap: "把反射后的方向角误写为 $2\\alpha-\\theta$",
        firstAction: "按法线对称画图定出反射方向"
      },
      {
        signal: "两球在 $t_1+t_2$ 时刻于同一点相遇",
        triggeredModel: "正弦定理联系 $v_2t_1$、$v_2't_2$、$v_1(t_1+t_2)$",
        hiddenTrap: "直接对速度矢量作三角形合成忽略时间分段",
        firstAction: "代入 $v_2=2$、$v_2'=1$，求 $v_1$ 关于 $\\alpha$ 的最大值"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "由反射几何写正弦定理关系",
        isDecisiveMove: true,
        motivation: "$A$ 一直沿 $x$ 轴匀速，$B$ 分碰前、碰后两段匀速，三段位移首尾相接构成闭合三角形，角度全部由 $\\theta$ 与 $\\alpha$ 决定。",
        derivation: "设 $B$ 碰板前后运动时间分别为 $t_1$、$t_2$。由反射定律，碰后 $B$ 的速度方向与 $x$ 轴夹角为 $2\\alpha+\\theta$。三段位移组成三角形，由正弦定理：\n$$\\frac{v_2t_1}{\\sin(2\\alpha+\\theta)}=\\frac{v_2't_2}{\\sin\\theta}=\\frac{v_1(t_1+t_2)}{\\sin[180^\\circ-(2\\alpha+2\\theta)]}$$\n代入 $v_2=2\\,\\text{m/s}$、$v_2'=1\\,\\text{m/s}$。"
      },
      {
        id: "step-2",
        title: "代入两种 $\\theta$ 求最大值",
        derivation: "由前式消去 $t_1$、$t_2$ 可得\n$$v_1=\\frac{2\\sin(2\\alpha+2\\theta)}{\\sin(2\\alpha+\\theta)+2\\sin\\theta}$$\n令 $\\varphi=2\\alpha+2\\theta$，则分母 $\\sin(2\\alpha+\\theta)+2\\sin\\theta=\\sin\\varphi\\cos\\theta-\\cos\\varphi\\sin\\theta+2\\sin\\theta$，于是\n$$v_1=\\frac{2}{\\cos\\theta+\\sin\\theta\\cdot\\frac{2-\\cos\\varphi}{\\sin\\varphi}}$$\n由 $\\frac{2-\\cos\\varphi}{\\sin\\varphi}\\ge\\sqrt3$（等价于 $2\\ge\\cos\\varphi+\\sqrt3\\sin\\varphi=2\\sin(\\varphi+30^\\circ)$，恒成立，$\\varphi=60^\\circ$ 时取等号），故\n$$v_1\\le\\frac{2}{\\cos\\theta+\\sqrt3\\sin\\theta}=\\frac{1}{\\sin(\\theta+30^\\circ)}$$\n即 $2\\alpha+2\\theta=60^\\circ$（$\\alpha=30^\\circ-\\theta$）时 $v_1$ 最大。\n\n$\\theta=15^\\circ$：$\\alpha=15^\\circ$，$v_{1\\max}=\\frac{1}{\\sin45^\\circ}=\\sqrt2\\,\\text{m/s}$，A 正确、B 错误。\n\n$\\theta=30^\\circ$：$\\alpha=0^\\circ$，$v_{1\\max}=\\frac{1}{\\sin60^\\circ}=\\frac{2\\sqrt3}{3}\\,\\text{m/s}$，C 正确、D 错误。\n\n故选 AC。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "反射方向",
        prompt: "由“与法线夹角相同、位于法线两侧”，碰后 $B$ 速度与 $x$ 轴夹角是多少？"
      },
      {
        level: 2,
        stage: "闭合三角形",
        prompt: "把 $B$ 碰前位移、碰后位移与 $A$ 的位移首尾相接，构成什么图形？"
      },
      {
        level: 3,
        stage: "正弦定理",
        prompt: "对三段位移列正弦定理，代入 $v_2=2$、$v_2'=1$，分别检验 $\\theta=15^\\circ$ 和 $30^\\circ$。"
      }
    ],
    microVariant: {
      title: "微变式：碰后速度大小仍为 2 m/s",
      statement: "若碰撞前后 $B$ 球速度大小相同，$t_1$ 与 $t_2$ 一定相等吗？$v_1$ 的最大值变为多少？",
      oralRequirement: "口述 $t_1=t_2$ 成立的条件与 $v_{1\\max}$。",
      referenceApproach: "由正弦定理得 $\\frac{t_1}{t_2}=\\frac{\\sin(2\\alpha+\\theta)}{\\sin\\theta}$，一般 $t_1\\ne t_2$；消去时间可得 $v_1=v_2(\\cos\\theta-\\tan\\alpha\\,\\sin\\theta)$，$\\alpha=0^\\circ$ 时 $v_1$ 最大（$v_{1\\max}=2\\cos\\theta$）。仅 $\\alpha=0^\\circ$ 时 $t_1=t_2$、$B$ 的折线路径关于挡板法线对称，可用镜像法处理。"
    }
  },
  coachScript: {
    openingMessage: "两球相遇问题把三段位移画成闭合三角形，用正弦定理联系速度与时间，再对挡板倾角求极值。",
    checkpoints: [
      {
        id: "cp-1",
        title: "反射方向与三段位移",
        prompt: "碰后 $B$ 速度方向角是多少？三段位移如何组成三角形？",
        expectedKeywords: ["2α+θ", "正弦定理"],
        successFeedback: "正确！方向角 $2\\alpha+\\theta$，三段位移闭合。",
        diagnostics: {
          missed_condition: "碰前后速度与挡板法线的夹角相等。",
          wrong_model: "反射角为 $2\\alpha+\\theta$ 相对 $x$ 轴。",
          tool_conversion_stuck: "画位移三角形找内角。",
          calculation_slip: "注意分母中的内角为 $2\\alpha+2\\theta$ 的补角。"
        }
      },
      {
        id: "cp-2",
        title: "代入求最大值",
        prompt: "$\\theta=15^\\circ$ 和 $\\theta=30^\\circ$ 时分别对应哪一组 $(v_{1\\max},\\alpha)$？",
        expectedKeywords: ["√2", "15°", "2√3/3", "0°", "AC"],
        successFeedback: "满分！分别是 $(\\sqrt2,15^\\circ)$ 与 $(2\\sqrt3/3,0^\\circ)$，选 AC。",
        diagnostics: {
          missed_condition: "两组选项交叉配对，需分别代入验证。",
          wrong_model: "由正弦定理表达式求极值。",
          tool_conversion_stuck: "先固定 $\\theta$ 再对 $\\alpha$ 取最大。",
          calculation_slip: "核对 $\\sqrt2$ 与 $2\\sqrt3/3$ 的归属。"
        }
      }
    ],
    closingSummary: ["第一，由反射定律确定碰后 $B$ 球速度方向角为 $2\\alpha+\\theta$。", "第二，两球相遇时 $B$ 的两段位移与 $A$ 的位移首尾相接构成闭合三角形。", "第三，由正弦定理代入 $v_2=2$、$v_2'=1$，得 $\\theta=15^\\circ$ 对应 $\\sqrt2$、$\\alpha=15^\\circ$，$\\theta=30^\\circ$ 对应 $2\\sqrt3/3$、$\\alpha=0^\\circ$，选 AC。"],
    variantQuestion: "若挡板沿 $x$ 轴放置（$\\alpha=0$），碰后 $B$ 球速度方向如何？"
  }
}
