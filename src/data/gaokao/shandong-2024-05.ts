import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2024_05: GaokaoProblem = {
  id: "prob-2024-shandong-05",
  subject: "physics",
  year: 2024,
  province: "山东",
  paper: "山东卷",
  questionNumber: 5,
  totalScore: 3,
  category: "objective-finale",
  questionFormat: "single-choice",
  title: "开普勒第三定律比较月球与地球质量",
  topic: "circular-gravitation",
  topicLabel: "开普勒定律与天体质量",
  knowledgeIds: ["mechanics-6-1", "mechanics-6-2"],
  difficulty: 3,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/山东/2024年高考物理试卷（山东）（教师版）.pdf",
  sourcePages: "P3",
  stem: "“鹊桥二号”中继星环绕月球运行，其 24 小时椭圆轨道的半长轴为 $a$。已知地球同步卫星的轨道半径为 $r$，则月球与地球质量之比可表示为（  ）\n\nA. $\\sqrt{\\dfrac{r^3}{a^3}}$\nB. $\\sqrt{\\dfrac{a^3}{r^3}}$\nC. $\\dfrac{r^3}{a^3}$\nD. $\\dfrac{a^3}{r^3}$",
  officialAnswer: "D",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 山东卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；本题原卷无题干配图。 本地文本层把选项 A、B 的根号误识为 $q$，已按公开原卷交叉核对修正为根式。",
  targetAnimation: {
    animId: "anim-kepler",
    presetParams: {
      a: 1,
      e: 0.2
    },
    presetDescription: "椭圆轨道半长轴与周期关系"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "开普勒第三定律",
          textbookModule: "必修二 · 万有引力与宇宙航行",
          coreIdea: "同一中心天体下 $\\dfrac{a^3}{T^2}=k$，且 $k=\\dfrac{GM}{4\\pi^2}$ 与中心天体质量成正比。",
          knowledgeId: "mechanics-6-1",
          animId: "anim-kepler",
          animParams: {
            a: 1,
            e: 0.2
          }
        },
        {
          name: "同步周期相同",
          textbookModule: "必修二 · 万有引力与宇宙航行",
          coreIdea: "“鹊桥二号”周期 24 h 与地球同步卫星周期相同，故 $\\dfrac{a^3}{r^3}=\\dfrac{M_{\\text{月}}}{M_{\\text{地}}}$。",
          knowledgeId: "mechanics-6-2"
        }
      ],
      stitchingPoints: ["两个环绕系统的周期相同，先各自写出 $\\frac{a^3}{T^2}=\\frac{GM}{4\\pi^2}$ 再相除，中心天体质量之比直接等于轨道尺度三次方之比。"],
      disguises: ["把 $a^3/r^3$ 倒置；混淆根式与比值式、漏开根号。"]
    },
    conditionTable: [
      {
        signal: "“鹊桥二号”24 小时椭圆轨道，半长轴 $a$",
        triggeredModel: "$\\dfrac{a^3}{T^2}=\\dfrac{GM_{\\text{月}}}{4\\pi^2}$",
        hiddenTrap: "把椭圆半长轴当作半径后直接套圆轨道公式而漏掉周期",
        firstAction: "写出 $T=24\\,\\text{h}$ 与月球质量的方程"
      },
      {
        signal: "地球同步卫星轨道半径 $r$",
        triggeredModel: "$\\dfrac{r^3}{T^2}=\\dfrac{GM_{\\text{地}}}{4\\pi^2}$",
        hiddenTrap: "忘记同步卫星周期同样是 24 h",
        firstAction: "写出同周期方程，与前式相除约去 $T$ 与 $4\\pi^2/G$"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "同周期两式相除求质量比",
        isDecisiveMove: true,
        motivation: "鹊桥二号与同步卫星周期相同，分别写出万有引力提供向心力的式子再相除，常数全部消去，把中心天体质量比化为轨道半径三次方之比。",
        derivation: "对“鹊桥二号”绕月：$\\dfrac{a^3}{T^2}=\\dfrac{GM_{\\text{月}}}{4\\pi^2}$。\n\n对地球同步卫星绕地：$\\dfrac{r^3}{T^2}=\\dfrac{GM_{\\text{地}}}{4\\pi^2}$。\n\n两者周期均为 $T=24\\,\\text{h}$，两式相除得 $\\dfrac{M_{\\text{月}}}{M_{\\text{地}}}=\\dfrac{a^3}{r^3}$，选 D。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "找共同量",
        prompt: "两个绕行天体的周期有什么共同点？"
      },
      {
        level: 2,
        stage: "写定律",
        prompt: "把开普勒第三定律写成含中心天体质量 $M$ 的形式。"
      },
      {
        level: 3,
        stage: "相除",
        prompt: "两式相除后 $G$、$T$、$4\\pi^2$ 会怎样？得到哪个选项？"
      }
    ],
    microVariant: {
      title: "微变式：若“鹊桥二号”周期改为 12 小时",
      statement: "月球与地球质量之比用 $a$、$r$ 如何表示？",
      oralRequirement: "口述周期不同时如何消去 $G$。",
      referenceApproach: "由 $\\dfrac{a^3}{(12\\text{h})^2}\\big/\\dfrac{r^3}{(24\\text{h})^2}=\\dfrac{M_{\\text{月}}}{M_{\\text{地}}}$，得 $\\dfrac{M_{\\text{月}}}{M_{\\text{地}}}=\\dfrac{4a^3}{r^3}$。"
    }
  },
  coachScript: {
    openingMessage: "这题的核心是“周期相同”：两个中心天体各自套开普勒第三定律，相除就能约掉周期。",
    checkpoints: [
      {
        id: "cp-1",
        title: "识别相同周期与定律形式",
        prompt: "两者周期分别是多少？$\\frac{a^3}{T^2}$ 与中心天体质量的关系是什么？",
        expectedKeywords: ["24", "M", "4π"],
        successFeedback: "对！两者周期都是 24 h，且 $\\frac{a^3}{T^2}=\\frac{GM}{4\\pi^2}$。",
        diagnostics: {
          missed_condition: "回看条件表：“鹊桥二号”24 小时椭圆轨道，半长轴 $a$。",
          wrong_model: "本题应调用：$\\dfrac{a^3}{T^2}=\\dfrac{GM_{\\text{月}}}{4\\pi^2}$。",
          tool_conversion_stuck: "第一步先做条件转译：写出 $T=24\\,\\text{h}$ 与月球质量的方程。",
          calculation_slip: "对照条件表末行复核：写出同周期方程，与前式相除约去 $T$ 与 $4\\pi^2/G$。"
        }
      },
      {
        id: "cp-2",
        title: "相除得质量比",
        prompt: "把两式相除，月球与地球质量之比是多少，选哪个？",
        expectedKeywords: ["a3", "r3", "D"],
        successFeedback: "正确！$\\frac{M_{\\text{月}}}{M_{\\text{地}}}=\\frac{a^3}{r^3}$，选 D。",
        diagnostics: {
          missed_condition: "回看条件表：“鹊桥二号”24 小时椭圆轨道，半长轴 $a$。",
          wrong_model: "本题应调用：$\\dfrac{a^3}{T^2}=\\dfrac{GM_{\\text{月}}}{4\\pi^2}$。",
          tool_conversion_stuck: "第一步先做条件转译：写出 $T=24\\,\\text{h}$ 与月球质量的方程。",
          calculation_slip: "对照条件表末行复核：写出同周期方程，与前式相除约去 $T$ 与 $4\\pi^2/G$。"
        }
      }
    ],
    closingSummary: ["第一，同步卫星与 24 小时轨道的“鹊桥二号”周期相同，都是 24 h。", "第二，开普勒常量 $k=GM/(4\\pi^2)$ 只由中心天体质量决定。", "第三，周期相同时中心天体质量之比等于轨道半长轴（半径）三次方之比。"],
    variantQuestion: "若不知道中心天体质量，仅凭某卫星的椭圆半长轴与周期能求出什么物理量？"
  }
}
