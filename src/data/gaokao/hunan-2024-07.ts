import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2024_07: GaokaoProblem = {
  id: "prob-2024-hunan-07",
  subject: "physics",
  year: 2024,
  province: "湖南",
  paper: "湖南卷",
  questionNumber: 7,
  totalScore: 5,
  category: "objective-finale",
  questionFormat: "multi-choice",
  title: "嫦娥六号返回舱绕月速度与周期估算",
  topic: "circular-gravitation",
  topicLabel: "天体运动",
  knowledgeIds: ["mechanics-6-3", "mechanics-6-4"],
  masterModelId: "model-gravitational-orbit",
  difficulty: 3,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/湖南/2024年高考物理试卷（湖南）（教师版）.pdf",
  sourcePages: "P4–P5",
  stem: "2024 年 5 月 3 日，“嫦娥六号”探测器顺利进入地月转移轨道，正式开启月球之旅。设返回舱绕月运行的轨道为圆轨道，半径近似为月球半径。已知月球表面重力加速度约为地球表面的 $\\frac{1}{6}$，月球半径约为地球半径的 $\\frac{1}{4}$。关于返回舱在该绕月轨道上的运动，下列说法正确的是（  ）\n\nA. 其相对于月球的速度大于地球第一宇宙速度\n\nB. 其相对于月球的速度小于地球第一宇宙速度\n\nC. 其绕月飞行周期约为地球上近地圆轨道卫星周期的 $\\sqrt{\\frac{2}{3}}$ 倍\n\nD. 其绕月飞行周期约为地球上近地圆轨道卫星周期的 $\\sqrt{\\frac{3}{2}}$ 倍",
  officialAnswer: "BD",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 湖南卷教师版 .pdf 文本层核阅（L1 解析）+ 教育考试院公开参考答案交叉核对 + 独立物理验算；本题原卷无题干配图。",
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "近地（月）环绕速度",
          textbookModule: "必修二 · 万有引力定律",
          coreIdea: "$v=\\sqrt{gR}$，按 $g$ 与 $R$ 比例缩放。",
          knowledgeId: "mechanics-6-4"
        },
        {
          name: "环绕周期",
          textbookModule: "必修二 · 万有引力定律",
          coreIdea: "$T=\\frac{2\\pi R}{v}=2\\pi\\sqrt{\\frac{R}{g}}$。",
          knowledgeId: "mechanics-6-3"
        }
      ],
      stitchingPoints: ["先由 $v=\\sqrt{gR}$ 得 $v_{\\text{月}}/v_{\\text{地}}=\\sqrt{1/24}$，再由 $T=2\\pi R/v$ 得 $T_{\\text{月}}/T_{\\text{地}}=\\sqrt{3/2}$。"],
      disguises: ["周期比较同时含 $R$ 与 $g$ 两个比例，不可只看半径。"]
    },
    conditionTable: [
      {
        signal: "$g_{\\text{月}}=g_{\\text{地}}/6$，$R_{\\text{月}}=R_{\\text{地}}/4$",
        triggeredModel: "$v=\\sqrt{gR}$，$T=2\\pi\\sqrt{R/g}$",
        hiddenTrap: "把周期比算成半径比的平方根而漏掉 $g$",
        firstAction: "$v_{\\text{月}}/v_{\\text{地}}=\\sqrt{1/24}<1$；$T_{\\text{月}}/T_{\\text{地}}=\\sqrt{(1/4)/(1/6)}=\\sqrt{3/2}$"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "比例法求环绕速度与周期",
        isDecisiveMove: true,
        motivation: "忽略自转时星球表面重力等于向心力，先写出 v=√(gR) 与 T=2π√(R/g) 的比例式，直接代入半径与重力加速度的比值，不必求天体质量。",
        derivation: "贴近星球表面做圆周运动：$mg=m\\frac{v^2}{R}$，得 $v=\\sqrt{gR}$。\n$$\\frac{v_{\\text{月}}}{v_{\\text{地}}}=\\sqrt{\\frac{g_{\\text{月}}R_{\\text{月}}}{g_{\\text{地}}R_{\\text{地}}}}=\\sqrt{\\frac{1}{6}\\times\\frac{1}{4}}=\\sqrt{\\frac{1}{24}}<1$$\n故 B 正确、A 错误。\n\n由 $T=\\frac{2\\pi R}{v}=2\\pi\\sqrt{\\frac{R}{g}}$：\n$$\\frac{T_{\\text{月}}}{T_{\\text{地}}}=\\sqrt{\\frac{R_{\\text{月}}/g_{\\text{月}}}{R_{\\text{地}}/g_{\\text{地}}}}=\\sqrt{\\frac{1/4}{1/6}}=\\sqrt{\\frac{3}{2}}$$\n故 D 正确、C 错误。选 BD。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "环绕速度",
        prompt: "由 $mg=mv^2/R$ 写出 $v$ 的表达式，代入 $g_{\\text{月}}/g_{\\text{地}}$ 与 $R_{\\text{月}}/R_{\\text{地}}$。"
      },
      {
        level: 2,
        stage: "环绕周期",
        prompt: "由 $T=2\\pi R/v$ 写出 $T$ 关于 $R$、$g$ 的表达式并取比值。"
      },
      {
        level: 3,
        stage: "比值化简",
        prompt: "$(1/4)\\div(1/6)$ 等于多少？开方后是多少？"
      }
    ],
    microVariant: {
      title: "微变式：若月球半径是地球的 $1/3$",
      statement: "其余条件不变，$T_{\\text{月}}/T_{\\text{地}}$ 变为多少？",
      oralRequirement: "口述比例式。",
      referenceApproach: "$T_{\\text{月}}/T_{\\text{地}}=\\sqrt{(1/3)/(1/6)}=\\sqrt2$。"
    }
  },
  coachScript: {
    openingMessage: "近地近月圆轨道只需两条比例式：$v=\\sqrt{gR}$ 与 $T=2\\pi\\sqrt{R/g}$。",
    checkpoints: [
      {
        id: "cp-1",
        title: "速度比与周期比",
        prompt: "求 $v_{\\text{月}}/v_{\\text{地}}$ 与 $T_{\\text{月}}/T_{\\text{地}}$，判断选项。",
        expectedKeywords: ["√(1/24)", "√(3/2)", "BD"],
        successFeedback: "满分！速度小于地球第一宇宙速度，周期为 $\\sqrt{3/2}$ 倍，选 BD。",
        diagnostics: {
          missed_condition: "绕月轨道半径近似为月球半径。",
          wrong_model: "$v=\\sqrt{gR}$、$T=2\\pi\\sqrt{R/g}$。",
          tool_conversion_stuck: "写成比例式再代入 $1/6$ 与 $1/4$。",
          calculation_slip: "$(1/4)/(1/6)=3/2$。"
        }
      }
    ],
    closingSummary: ["第一，贴近星球表面的圆轨道满足 $v=\\sqrt{gR}$、$T=2\\pi\\sqrt{R/g}$。", "第二，代入 $g$ 与 $R$ 的比例得 $v_{\\text{月}}/v_{\\text{地}}=\\sqrt{1/24}<1$。", "第三，$T_{\\text{月}}/T_{\\text{地}}=\\sqrt{3/2}$，故选 BD。"],
    variantQuestion: "若返回舱变轨到更高的绕月圆轨道，其周期会变大还是变小？"
  }
}
