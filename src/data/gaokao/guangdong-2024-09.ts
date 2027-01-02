import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2024_09: GaokaoProblem = {
  id: "prob-2024-guangdong-09",
  subject: "physics",
  year: 2024,
  province: "广东",
  paper: "广东卷",
  questionNumber: 9,
  totalScore: 6,
  category: "objective-finale",
  questionFormat: "multi-choice",
  title: "行星探测背罩分离的重力加速度与瞬时功率",
  topic: "circular-gravitation",
  topicLabel: "万有引力与航天",
  knowledgeIds: ["mechanics-6-2", "mechanics-6-4"],
  masterModelId: "model-gravitational-orbit",
  difficulty: 3,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/广东/2024年高考物理试卷（广东）（教师版）.pdf",
  sourcePages: "P6–P7",
  diagramId: "prob-2024-guangdong-09",
  stem: "如图所示，探测器及其保护背罩通过弹性轻绳连接降落伞。在接近某行星表面时以 $60\\,\\text{m/s}$ 的速度竖直匀速下落。此时启动“背罩分离”，探测器与背罩断开连接，背罩与降落伞保持连接。已知探测器质量为 $1000\\,\\text{kg}$，背罩质量为 $50\\,\\text{kg}$，该行星的质量和半径分别为地球的 $\\frac{1}{10}$ 和 $\\frac{1}{2}$。地球表面重力加速度大小取 $g=10\\,\\text{m/s}^2$。忽略大气对探测器和背罩的阻力。下列说法正确的有（  ）\n\nA. 该行星表面的重力加速度大小为 $4\\,\\text{m/s}^2$\n\nB. 该行星的第一宇宙速度为 $7.9\\,\\text{km/s}$\n\nC. “背罩分离”后瞬间，背罩的加速度大小为 $80\\,\\text{m/s}^2$\n\nD. “背罩分离”后瞬间，探测器所受重力对其做功的功率为 $30\\,\\text{kW}$",
  officialAnswer: "AC",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 广东卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  targetAnimation: {
    animId: "anim-gravity",
    presetParams: {
      m1: 1,
      m2: 1,
      r: 1,
      mode: 0
    },
    presetDescription: "比较不同星球表面重力加速度与第一宇宙速度"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "星球表面重力加速度",
          textbookModule: "必修二 · 万有引力定律",
          coreIdea: "$g=\\frac{GM}{R^2}$，按质量与半径比例缩放。",
          knowledgeId: "mechanics-6-2"
        },
        {
          name: "牛顿第二定律瞬时性与功率",
          textbookModule: "必修二 · 功率",
          coreIdea: "弹性绳弹力瞬间不变；$P=Fv$ 中 $F$ 取探测器重力 $m_{\\text{探}}g'$。",
          knowledgeId: "mechanics-6-4"
        }
      ],
      stitchingPoints: ["先算 $g'=4\\,\\text{m/s}^2$，再由分离前整体匀速得降落伞弹性绳拉力 $T=(m_{\\text{探}}+m_{\\text{背}})g'=4200\\,\\text{N}$，分离瞬间该弹力不变，背罩合力 $T-m_{\\text{背}}g'=4000\\,\\text{N}$，产生 $80\\,\\text{m/s}^2$ 的加速度。"],
      disguises: ["探测器与背罩分离瞬间弹性轻绳长度来不及变化，弹力保持原值是解题关键。"]
    },
    conditionTable: [
      {
        signal: "行星质量、半径分别为地球的 $1/10$、$1/2$",
        triggeredModel: "$g'=\\frac{GM'}{R'^2}=\\frac{1/10}{(1/2)^2}g=0.4g$",
        hiddenTrap: "把半径比例漏平方",
        firstAction: "算 $g'=4\\,\\text{m/s}^2$；$v_1'=\\sqrt{g'R'}$ 得 $\\frac{\\sqrt{5}}{5}v_1$"
      },
      {
        signal: "分离前整体匀速、分离瞬间弹性轻绳弹力不变",
        triggeredModel: "探测器平衡 $F=m_{\\text{探}}g'$，背罩平衡 $T=F+m_{\\text{背}}g'$，分离后背罩合力 $T-m_{\\text{背}}g'=F$",
        hiddenTrap: "误以为分离后绳弹力立即消失，或漏掉背罩自身重力",
        firstAction: "$F=4000\\,\\text{N}$、$T=4200\\,\\text{N}$，分离后合力 $4000\\,\\text{N}$，得 $a=80\\,\\text{m/s}^2$"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "求行星表面重力加速度与第一宇宙速度",
        derivation: "在星球表面 $g=\\frac{GM}{R^2}$，故\n$$g'=g\\cdot\\frac{1/10}{(1/2)^2}=4\\,\\text{m/s}^2$$\nA 正确。\n\n第一宇宙速度 $v=\\sqrt{\\frac{GM}{R}}=\\sqrt{gR}$，故\n$$v'=\\sqrt{g'R'}=\\sqrt{0.4g\\cdot\\frac{1}{2}R_{\\text{地}}}=\\sqrt{0.2gR_{\\text{地}}}=\\frac{\\sqrt{5}}{5}v_{\\text{地}}$$\n不为 $7.9\\,\\text{km/s}$，B 错误。"
      },
      {
        id: "step-2",
        title: "分离瞬间绳弹力不变与功率",
        isDecisiveMove: true,
        motivation: "弹性轻绳的长度在分离瞬间来不及变化，因此绳中拉力保持分离前的数值，这是求背罩瞬时加速度的关键。",
        derivation: "分离前探测器匀速下落，背罩对探测器向上的作用力 $F=m_{\\text{探}}g'=1000\\times 4=4000\\,\\text{N}$。\n\n对背罩受力分析：降落伞绳拉力 $T$ 向上，自身重力 $m_{\\text{背}}g'=200\\,\\text{N}$ 与探测器对它的反作用力 $F=4000\\,\\text{N}$ 向下，故 $T=4200\\,\\text{N}$。分离瞬间弹性轻绳长度不变，绳拉力仍为 $4200\\,\\text{N}$，而探测器给背罩的 $4000\\,\\text{N}$ 向下作用力消失，故背罩合力为 $4200-200=4000\\,\\text{N}$，由牛顿第二定律\n$$a=\\frac{4000}{50}\\,\\text{m/s}^2=80\\,\\text{m/s}^2$$\nC 正确。\n\n分离瞬间探测器重力功率 $P=m_{\\text{探}}g'v=1000\\times 4\\times 60\\,\\text{W}=240\\,\\text{kW}$，D 错误。\n\n故选 AC。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "比例缩放",
        prompt: "由 $g=GM/R^2$ 算该行星表面 $g'$，再由 $v=\\sqrt{gR}$ 判断第一宇宙速度。"
      },
      {
        level: 2,
        stage: "瞬时弹力",
        prompt: "分离前整体匀速下落，降落伞弹性绳对背罩的拉力多大？分离瞬间这个力变不变？"
      },
      {
        level: 3,
        stage: "功率",
        prompt: "用 $P=m g' v$ 算探测器重力的瞬时功率，注意质量取谁。"
      }
    ],
    microVariant: {
      title: "微变式：探测器质量加倍",
      statement: "其余条件不变，仅把探测器质量加倍，分离瞬间背罩的加速度如何变化？",
      oralRequirement: "说明绳弹力的变化。",
      referenceApproach: "分离前弹性绳拉力变为 $T=(2m_{\\text{探}}+m_{\\text{背}})g'=8200\\,\\text{N}$（并非加倍），分离瞬间绳拉力不变，背罩所受合力 $F_{\\text{合}}=T-m_{\\text{背}}g'=2m_{\\text{探}}g'=8000\\,\\text{N}$ 随之加倍，故背罩瞬时加速度加倍为 $160\\,\\text{m/s}^2$。"
    }
  },
  coachScript: {
    openingMessage: "先做星球参数的比例缩放，再抓住“弹性轻绳瞬间弹力不变”这一瞬时条件。",
    checkpoints: [
      {
        id: "cp-1",
        title: "求 g' 与行星第一宇宙速度",
        prompt: "用 $g=GM/R^2$ 和 $v=\\sqrt{gR}$ 分别求该行星的 $g'$ 与第一宇宙速度。",
        expectedKeywords: ["4", "√5/5"],
        successFeedback: "正确！$g'=4\\,\\text{m/s}^2$，$v'=\\frac{\\sqrt{5}}{5}v_{\\text{地}}$。",
        diagnostics: {
          missed_condition: "半径是地球的 $1/2$，其平方为 $1/4$。",
          wrong_model: "$g=GM/R^2$、$v=\\sqrt{GM/R}$。",
          tool_conversion_stuck: "写成比例式再代入。",
          calculation_slip: "$(1/10)/(1/4)=0.4$。"
        }
      },
      {
        id: "cp-2",
        title: "分离瞬间背罩加速度与重力功率",
        prompt: "分离瞬间弹性绳弹力是多少？背罩加速度与探测器重力功率各是多少？",
        expectedKeywords: ["4200", "80", "240"],
        successFeedback: "满分！$a=80\\,\\text{m/s}^2$、$P=240\\,\\text{kW}$，选 AC。",
        diagnostics: {
          missed_condition: "弹性轻绳瞬间形变量不变，弹力不变。",
          wrong_model: "分离前整体匀速，降落伞绳拉力等于整体重力 $4200\\,\\text{N}$，而非仅探测器重力。",
          tool_conversion_stuck: "对背罩用 $F=m_{\\text{背}}a$。",
          calculation_slip: "$4000/50=80$，$1000\\times 4\\times 60=240000\\,\\text{W}$。"
        }
      }
    ],
    closingSummary: ["第一，星球表面 $g=GM/R^2$，第一宇宙速度 $v=\\sqrt{gR}$，按质量与半径比例缩放。", "第二，弹性轻绳分离瞬间长度不变，绳中弹力保持分离前的 $4200\\,\\text{N}$。", "第三，该弹力与背罩 $200\\,\\text{N}$ 重力的合力为 $4000\\,\\text{N}$，使 $50\\,\\text{kg}$ 背罩产生 $80\\,\\text{m/s}^2$ 加速度，探测器重力功率为 $240\\,\\text{kW}$。"],
    variantQuestion: "若分离后探测器只受重力，它的加速度是多少？"
  }
}
