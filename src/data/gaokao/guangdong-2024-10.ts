import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2024_10: GaokaoProblem = {
  id: "prob-2024-guangdong-10",
  subject: "physics",
  year: 2024,
  province: "广东",
  paper: "广东卷",
  questionNumber: 10,
  totalScore: 6,
  category: "objective-finale",
  questionFormat: "multi-choice",
  title: "光滑斜坡等质量滑块弹性碰撞与等效位移",
  topic: "energy-momentum",
  topicLabel: "动量守恒与能量",
  knowledgeIds: ["mechanics-5-4", "mechanics-5-5"],
  masterModelId: "model-momentum-collision",
  difficulty: 3,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/广东/2024年高考物理试卷（广东）（教师版）.pdf",
  sourcePages: "P7–P8",
  diagramId: "prob-2024-guangdong-10",
  stem: "如图所示，光滑斜坡上，可视为质点的甲、乙两个相同滑块，分别从 $H_{\\text{甲}}$、$H_{\\text{乙}}$ 高度同时由静止开始下滑。斜坡与水平面在 $O$ 处平滑相接，滑块与水平面间的动摩擦因数为 $\\mu$，乙在水平面上追上甲时发生弹性碰撞。忽略空气阻力。下列说法正确的有（  ）\n\nA. 甲在斜坡上运动时与乙相对静止\n\nB. 碰撞后瞬间甲的速度等于碰撞前瞬间乙的速度\n\nC. 乙的运动时间与 $H_{\\text{乙}}$ 无关\n\nD. 甲最终停止位置与 $O$ 处相距 $\\frac{H_{\\text{乙}}}{\\mu}$",
  officialAnswer: "ABD",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 广东卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  targetAnimation: {
    animId: "anim-collision",
    presetParams: {
      m1: 1,
      v1: 2,
      m2: 1,
      v2: 4,
      isElastic: 1
    },
    presetDescription: "等质量弹性碰撞速度交换演示"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "光滑斜面运动学",
          textbookModule: "必修一 · 匀变速直线运动",
          coreIdea: "同一光滑斜面上加速度 $a=g\\sin\\theta$ 相同，同时由静止释放则相对静止。",
          knowledgeId: "mechanics-1-4"
        },
        {
          name: "等质量弹性碰撞速度交换",
          textbookModule: "选择性必修一 · 动量守恒定律",
          coreIdea: "质量相等且弹性碰撞时两物体交换速度。",
          knowledgeId: "mechanics-5-5"
        },
        {
          name: "动能定理与摩擦做功",
          textbookModule: "必修二 · 动能定理",
          coreIdea: "$mgH=\\mu mgx$ 得无碰撞时停止距离 $x=H/\\mu$。",
          knowledgeId: "mechanics-4-8"
        }
      ],
      stitchingPoints: ["碰撞交换速度等价于两滑块“穿过彼此继续运动”，故甲的最终停止位置就是乙若不碰撞时的停止位置 $H_{\\text{乙}}/\\mu$。"],
      disguises: ["碰撞位置与时刻并不需要具体求解，等效替换思想可绕开繁琐计算。"]
    },
    conditionTable: [
      {
        signal: "两相同滑块同一光滑斜坡同时由静止下滑",
        triggeredModel: "$a=g\\sin\\theta$ 相同，相对速度为零",
        hiddenTrap: "以为高度不同就会导致加速度不同",
        firstAction: "判断甲在斜坡上与乙保持相对静止，A 正确"
      },
      {
        signal: "水平面上等质量弹性碰撞",
        triggeredModel: "交换速度，等效为互相穿过",
        hiddenTrap: "逐段求碰撞时刻与碰后速度，陷入繁算",
        firstAction: "把甲最终位置等效为乙不碰撞时的停止位置，由 $mgH_{\\text{乙}}=\\mu mgx$ 得 $x=H_{\\text{乙}}/\\mu$"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "斜坡相对静止与碰撞速度交换",
        derivation: "两滑块在光滑斜坡上的加速度均为 $g\\sin\\theta$，同时由静止释放，故任意时刻速度相同、相对静止，A 正确。\n\n进入水平面后均做匀减速运动；质量相同且发生弹性碰撞，碰后交换速度，即碰后甲的速度等于碰前乙的速度，B 正确。\n\n乙在斜面上的下滑距离 $s=H_{\\text{乙}}/\\sin\\theta$、加速度 $g\\sin\\theta$，下滑时间 $t_1=\\frac{1}{\\sin\\theta}\\sqrt{\\frac{2H_{\\text{乙}}}{g}}$，确实随 $H_{\\text{乙}}$ 变化。但乙的总运动时间并非由 $t_1$ 简单决定：若乙追上甲时甲仍在运动，等质量弹性碰撞交换速度后乙接替甲原来的运动状态继续减速，乙的总运动时间等于甲从释放到停止的总时间，由 $H_{\\text{甲}}$ 决定；只有当 $H_{\\text{乙}}$ 较大、甲已在水平面上停止后乙才追上时，碰后乙把速度交给静止的甲而自己停下，乙的总运动时间等于自身从释放到追及的时间，才随 $H_{\\text{乙}}$ 增大。因此“乙的运动时间与 $H_{\\text{乙}}$ 无关”并非普遍成立，C 错误。"
      },
      {
        id: "step-2",
        title: "等效穿越求甲最终停止位置",
        isDecisiveMove: true,
        motivation: "等质量弹性碰撞交换速度，与两个相同质点彼此穿过继续运动在效果上完全等价，可以省去求碰撞时刻与位置的繁琐过程。",
        derivation: "把碰撞等效为两滑块互相穿过：甲碰撞后沿乙原来的运动轨迹减速至停，其最终停止位置等于乙若不发生碰撞时在水平面上的停止位置。\n\n对乙从释放到停止用动能定理：\n$$mgH_{\\text{乙}}-\\mu mg x = 0 \\implies x = \\frac{H_{\\text{乙}}}{\\mu}$$\n故甲最终停止位置与 $O$ 处相距 $\\frac{H_{\\text{乙}}}{\\mu}$，D 正确。选 ABD。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "斜面加速度",
        prompt: "同一光滑斜面上，不同高度释放的两滑块加速度是否相同？"
      },
      {
        level: 2,
        stage: "碰撞等效",
        prompt: "等质量弹性碰撞后两滑块交换速度，可以等效看成什么？"
      },
      {
        level: 3,
        stage: "动能定理",
        prompt: "对乙从高度 $H_{\\text{乙}}$ 到水平面停止列动能定理，求停止距离。"
      }
    ],
    microVariant: {
      title: "微变式：若摩擦因数 $\\mu$ 加倍",
      statement: "其余条件不变，甲最终停止位置与 $O$ 的距离如何变化？",
      oralRequirement: "口述比例关系。",
      referenceApproach: "由 $x=H_{\\text{乙}}/\\mu$ 知距离减半。"
    }
  },
  coachScript: {
    openingMessage: "等质量弹性碰撞的速度交换，让甲最终停在哪儿这个问题可以直接用“等效穿越”一步解决。",
    checkpoints: [
      {
        id: "cp-1",
        title: "相对静止与速度交换",
        prompt: "两滑块在斜坡上相对状态如何？等质量弹性碰撞后速度如何变化？",
        expectedKeywords: ["相对静止", "交换速度"],
        successFeedback: "正确！斜坡上相对静止，弹性碰撞交换速度。",
        diagnostics: {
          missed_condition: "光滑斜面加速度只与倾角有关。",
          wrong_model: "等质量弹性碰撞交换速度。",
          tool_conversion_stuck: "由动量与动能守恒联立可证。",
          calculation_slip: "注意碰前两者速度不同才能追上。"
        }
      },
      {
        id: "cp-2",
        title: "等效穿越求最终距离",
        prompt: "交换速度等价于什么？用动能定理求甲最终距 $O$ 多远？",
        expectedKeywords: ["穿过", "H乙/μ", "ABD"],
        successFeedback: "满分！$x=H_{\\text{乙}}/\\mu$，选 ABD。",
        diagnostics: {
          missed_condition: "等效为两质点彼此穿过继续运动。",
          wrong_model: "$mgH_{\\text{乙}}=\\mu mgx$。",
          tool_conversion_stuck: "不必求碰撞点位置。",
          calculation_slip: "约去 $mg$ 后得 $x=H_{\\text{乙}}/\\mu$。"
        }
      }
    ],
    closingSummary: ["第一，同一光滑斜面上两滑块加速度相同，同时静止释放则相对静止。", "第二，等质量弹性碰撞交换速度，等价于两质点彼此穿过继续运动。", "第三，由 $mgH_{\\text{乙}}=\\mu mgx$ 直接得甲最终离 $O$ 的距离 $H_{\\text{乙}}/\\mu$。"],
    variantQuestion: "若碰撞为非弹性碰撞，等效穿越的方法还成立吗？"
  }
}
