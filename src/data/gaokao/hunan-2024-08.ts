import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2024_08: GaokaoProblem = {
  id: "prob-2024-hunan-08",
  subject: "physics",
  year: 2024,
  province: "湖南",
  paper: "湖南卷",
  questionNumber: 8,
  totalScore: 5,
  category: "objective-finale",
  questionFormat: "multi-choice",
  title: "电磁缓冲导轨安培力冲量与能量分配",
  topic: "electromagnetic-induction",
  topicLabel: "电磁感应与动量定理",
  knowledgeIds: ["electricity-4-4", "electricity-4-8"],
  masterModelId: "model-induction-single-rod",
  difficulty: 4,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/湖南/2024年高考物理试卷（湖南）（教师版）.pdf",
  sourcePages: "P5–P6",
  diagramId: "prob-2024-hunan-08",
  stem: "某电磁缓冲装置如图所示，两足够长的平行金属导轨置于同一水平面内，导轨左端与一阻值为 $R$ 的定值电阻相连，导轨 $BC$ 段与 $B_1C_1$ 段粗糙，其余部分光滑，$AA_1$ 右侧处于竖直向下的匀强磁场中，一质量为 $m$ 的金属杆垂直导轨放置。现让金属杆以初速度 $v_0$ 沿导轨向右经过 $AA_1$ 进入磁场，最终恰好停在 $CC_1$ 处。已知金属杆接入导轨之间的阻值为 $R$，与粗糙导轨间的摩擦因数为 $\\mu$，$AB=BC=d$。导轨电阻不计，重力加速度为 $g$，下列说法正确的是（  ）\n\nA. 金属杆经过 $BB_1$ 的速度为 $\\frac{v_0}{2}$\n\nB. 在整个过程中，定值电阻 $R$ 产生的热量为 $\\frac{1}{2}mv_0^2-\\frac{1}{2}\\mu mgd$\n\nC. 金属杆经过 $AA_1B_1B$ 与 $BB_1C_1C$ 区域，金属杆所受安培力的冲量相同\n\nD. 若将金属杆的初速度加倍，则金属杆在磁场中运动的距离大于原来的 2 倍",
  officialAnswer: "CD",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 湖南卷教师版 .pdf 文本层核阅（L1 解析）+ 教育考试院公开参考答案交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "单杆切割与安培力冲量",
          textbookModule: "选择性必修二 · 电磁感应",
          coreIdea: "$I=\\frac{BLv}{2R}$，安培力冲量 $I_A=\\sum F_A\\,\\Delta t=\\frac{B^2L^2}{2R}\\sum v\\,\\Delta t=\\frac{B^2L^2}{2R}x$，只与位移 $x$ 有关。",
          knowledgeId: "electricity-4-4"
        },
        {
          name: "能量守恒与焦耳热分配",
          textbookModule: "选择性必修二 · 电磁感应中的能量转化",
          coreIdea: "初动能转化为摩擦热与回路焦耳热，定值电阻与金属杆阻值相等故各分一半焦耳热。",
          knowledgeId: "electricity-4-8"
        }
      ],
      stitchingPoints: ["两段位移均为 $d$，故安培力冲量相同（C）；第二段还叠加摩擦冲量使 $v_B>v_0/2$（A 错）；总焦耳热要先扣摩擦热再平分（B 错）。"],
      disguises: ["$A$ 项忽视粗糙段的摩擦；$B$ 项忘记定值电阻只分得回路总焦耳热的一半。"]
    },
    conditionTable: [
      {
        signal: "$AB=BC=d$、两段均在磁场中",
        triggeredModel: "$I_A=\\frac{B^2L^2}{2R}x$，两段位移相同",
        hiddenTrap: "以为速度不同导致两段安培力冲量不同",
        firstAction: "冲量只与位移有关，两段相同，C 正确"
      },
      {
        signal: "回路总阻 $2R$、粗糙段摩擦生热 $\\mu mgd$",
        triggeredModel: "$Q_{\\text{总}}=\\frac12mv_0^2-\\mu mgd$，$Q_R=\\frac12Q_{\\text{总}}$",
        hiddenTrap: "把总焦耳热全归给定值电阻",
        firstAction: "$Q_R=\\frac14mv_0^2-\\frac12\\mu mgd$，B 错误"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "安培力冲量只由位移决定",
        isDecisiveMove: true,
        motivation: "把安培力写成 $F_A=\\frac{B^2L^2}{2R}v$，微元累加时每个 $v\\,\\Delta t$ 就是一小段位移，即可把复杂的变速过程化为位移的线性函数。",
        derivation: "设导轨间距为 $L$，回路总电阻 $2R$，则 $F_A=\\frac{B^2L^2}{2R}v$。把运动分成许多小段，每段用时 $\\Delta t$、位移 $v\\,\\Delta t$：\n$$I_A=\\sum F_A\\,\\Delta t=\\frac{B^2L^2}{2R}\\sum v\\,\\Delta t=\\frac{B^2L^2}{2R}x$$\n$AB=BC=d$，故两段安培力冲量相同，C 正确。\n\n第一段：$\\frac{B^2L^2}{2R}d=m(v_0-v_B)$；第二段再加摩擦冲量 $\\mu mgt_0$：$\\frac{B^2L^2}{2R}d+\\mu mgt_0=mv_B$，得 $v_B=\\frac{v_0}{2}+\\frac{\\mu gt_0}{2}>\\frac{v_0}{2}$，A 错误。"
      },
      {
        id: "step-2",
        title: "能量分配与初速度加倍",
        derivation: "全程能量守恒：$\\frac12mv_0^2=\\mu mgd+Q_{\\text{总}}$，定值电阻与杆电阻相等，各分一半：\n$$Q_R=\\frac{1}{2}Q_{\\text{总}}=\\frac{1}{4}mv_0^2-\\frac{1}{2}\\mu mgd$$\nB 错误。\n\n初速度加倍时，粗糙段摩擦作用时间相对更短，速度衰减更慢，所需制动距离超过原来的 2 倍，D 正确。选 CD。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "安培力表达式",
        prompt: "写出 $F_A$ 与 $v$ 的关系，再思考微元累加 $\\sum F_A\\,\\Delta t$ 中 $v\\,\\Delta t$ 是什么。"
      },
      {
        level: 2,
        stage: "能量分配",
        prompt: "初动能扣除摩擦热后得到回路总焦耳热，定值电阻与杆各分多少？"
      },
      {
        level: 3,
        stage: "粗糙段影响",
        prompt: "第二段有摩擦，使经过 $BB_1$ 的速度比无摩擦时偏大还是偏小？"
      }
    ],
    microVariant: {
      title: "微变式：若定值电阻减半",
      statement: "其余条件不变，左端定值电阻改为 $R/2$，安培力冲量与位移的关系如何改变？",
      oralRequirement: "说明总电阻变化。",
      referenceApproach: "总电阻变为 $3R/2$，安培力系数变为 $\\frac{2B^2L^2}{3R}$，同样位移下冲量增大；但要恰好停在 $CC_1$，初速度需相应减小。"
    }
  },
  coachScript: {
    openingMessage: "安培力冲量微元累加后只剩位移，这一步把整道多选题的计算量压到最低。",
    checkpoints: [
      {
        id: "cp-1",
        title: "冲量只与位移有关",
        prompt: "写出安培力冲量与位移的关系，比较两段冲量并判断经过 $BB_1$ 的速度。",
        expectedKeywords: ["B²L²x/(2R)", "相同", "大于v0/2"],
        successFeedback: "正确！两段冲量相同，$v_B>v_0/2$，C 对 A 错。",
        diagnostics: {
          missed_condition: "回路总电阻为 $R+R=2R$。",
          wrong_model: "$F_A=B^2L^2v/(2R)$，冲量需对每小段的 $F_A\\,\\Delta t$ 累加而非用瞬时力。",
          tool_conversion_stuck: "用 $v\\,\\Delta t=\\Delta x$ 逐段累加换元。",
          calculation_slip: "第二段还有摩擦冲量 $\\mu mgt_0$。"
        }
      },
      {
        id: "cp-2",
        title: "焦耳热分配与 D 项",
        prompt: "定值电阻分得多少热量？初速度加倍后制动距离与 2 倍相比如何？",
        expectedKeywords: ["一半", "大于", "CD"],
        successFeedback: "满分！$Q_R=\\frac14mv_0^2-\\frac12\\mu mgd$，D 对，选 CD。",
        diagnostics: {
          missed_condition: "摩擦生热要先扣除。",
          wrong_model: "两电阻相等，焦耳热平分。",
          tool_conversion_stuck: "$Q_R=Q_{\\text{总}}/2$。",
          calculation_slip: "注意系数为 $1/4$ 与 $1/2$。"
        }
      }
    ],
    closingSummary: ["第一，安培力冲量 $I_A=\\frac{B^2L^2}{2R}x$ 只与位移有关，两段位移相等故冲量相同。", "第二，粗糙段叠加摩擦冲量，使 $v_B>v_0/2$，A 错。", "第三，扣除摩擦热后回路焦耳热由两等阻值元件平分，$Q_R=\\frac14mv_0^2-\\frac12\\mu mgd$，D 正确，选 CD。"],
    variantQuestion: "若两段导轨都光滑且初速度加倍，制动距离会变为原来的几倍？"
  }
}
