import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2024_08: GaokaoProblem = {
  id: "prob-2024-jiangsu-08",
  subject: "physics",
  year: 2024,
  province: "江苏",
  paper: "江苏卷",
  questionNumber: 8,
  totalScore: 4,
  category: "objective-finale",
  questionFormat: "single-choice",
  title: "转盘陶屑相对静止的最大半径",
  topic: "circular-gravitation",
  topicLabel: "圆周运动与静摩擦",
  knowledgeIds: ["mechanics-5-7", "mechanics-3-3"],
  difficulty: 3,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/江苏/2024年高考物理试卷（江苏）（教师版）.pdf",
  sourcePages: "P3–P4",
  diagramId: "prob-2024-jiangsu-08",
  stem: "陶瓷是以粘土为主要原料以及各种天然矿物经过粉碎混炼、成型和煅烧制得的材料以及各种制品。如图所示是生产陶瓷的简化工作台，当陶瓷匀速转动时，台面上掉有陶屑，陶屑与桌面间的动摩擦因数处处相同（台面足够大），则（  ）\n\nA. 离轴 $OO'$ 越远的陶屑质量越大　　B. 离轴 $OO'$ 越近的陶屑质量越小\n\nC. 只有平台边缘有陶屑　　D. 离轴最远的陶屑距离不会超过某一值",
  officialAnswer: "D",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 江苏卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  targetAnimation: {
    animId: "anim-centripetal",
    presetParams: {
      r: 1,
      v: 2,
      m: 1
    },
    presetDescription: "静摩擦力提供向心力的临界半径"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "水平圆盘静摩擦提供向心力",
          textbookModule: "必修二 · 圆周运动",
          coreIdea: "与台面相对静止的陶屑满足 $f=m\\omega^2r$，且 $f\\le\\mu mg$。",
          knowledgeId: "mechanics-5-7",
          animId: "anim-centripetal",
          animParams: {
            r: 1,
            v: 2,
            m: 1
          }
        },
        {
          name: "临界半径与质量无关",
          textbookModule: "必修二 · 圆周运动",
          coreIdea: "由 $\\mu mg=m\\omega^2r$ 得 $r_{\\max}=\\dfrac{\\mu g}{\\omega^2}$，质量被约去。",
          knowledgeId: "mechanics-3-3"
        }
      ],
      stitchingPoints: ["把“陶屑能被带着一起转”的静摩擦上限与向心力需求联立，质量同时出现在两边而约去，得到与质量无关的临界半径。"],
      disguises: ["认为离轴越远陶屑质量越大；认为陶屑被甩出后只堆积在边缘。"]
    },
    conditionTable: [
      {
        signal: "陶屑与台面相对静止、随台面以角速度 $\\omega$ 匀速转动",
        triggeredModel: "$f=m\\omega^2r\\le f_{\\max}=\\mu mg$",
        hiddenTrap: "把向心力写成 $m\\omega r$ 或 $\\dfrac{m\\omega^2}{r}$",
        firstAction: "约去 $m$ 得 $r\\le\\dfrac{\\mu g}{\\omega^2}$"
      },
      {
        signal: "$\\mu$ 与 $\\omega$ 处处相同、台面足够大",
        triggeredModel: "$R_{\\max}=\\dfrac{\\mu g}{\\omega^2}$ 为定值",
        hiddenTrap: "认为陶屑都会滑到平台边缘",
        firstAction: "能在台面上相对静止的陶屑分布在 $r\\le R_{\\max}$ 范围内，且与陶屑质量无关"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "由临界静摩擦求最大静止半径",
        isDecisiveMove: true,
        motivation: "静摩擦力提供向心力且达到最大值时给出离轴最远距离 R=μg/ω²，结论与陶屑质量无关，抓住这一点即可排除干扰选项。",
        derivation: "设陶屑质量为 $m$、离轴距离为 $r$，与台面相对静止时静摩擦力提供向心力：$f=m\\omega^2r$。\n\n静摩擦力最大为 $f_{\\max}=\\mu mg$，故 $m\\omega^2r\\le\\mu mg$，得 $r\\le R=\\dfrac{\\mu g}{\\omega^2}$。\n\n$R$ 与陶屑质量无关，凡 $r\\le R$ 处均可能有陶屑相对静止，故 A、B、C 错误；离轴最远的陶屑距离不超过 $R$，D 正确。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "找向心力来源",
        prompt: "陶屑随台面匀速转动时，什么力提供向心力？"
      },
      {
        level: 2,
        stage: "列临界式",
        prompt: "由 $m\\omega^2r\\le\\mu mg$ 解出 $r$ 的上限，质量 $m$ 会怎样？"
      },
      {
        level: 3,
        stage: "判选项",
        prompt: "临界半径与质量有关吗？陶屑是否只会留在边缘？"
      }
    ],
    microVariant: {
      title: "微变式：若转盘角速度加倍",
      statement: "陶屑能相对静止的最大半径变为原来的多少？",
      oralRequirement: "口述 $R=\\mu g/\\omega^2$ 的平方反比关系。",
      referenceApproach: "$R'=\\dfrac{\\mu g}{(2\\omega)^2}=\\dfrac14R$，即变为原来的四分之一。"
    }
  },
  coachScript: {
    openingMessage: "转盘上“不被甩出”的临界条件是静摩擦力恰好达到最大，质量会在不等式两边约去。",
    checkpoints: [
      {
        id: "cp-1",
        title: "列向心力与静摩擦不等式",
        prompt: "向心力由什么力提供？写出 $m\\omega^2r\\le\\mu mg$ 并解出 $r$。",
        expectedKeywords: ["静摩擦", "μg/ω²", "m"],
        successFeedback: "对！$r\\le\\mu g/\\omega^2$，与质量 $m$ 无关。",
        diagnostics: {
          missed_condition: "回看条件表：陶屑与台面相对静止、随台面以角速度 $\\omega$ 匀速转动。",
          wrong_model: "本题应调用：$f=m\\omega^2r\\le f_{\\max}=\\mu mg$。",
          tool_conversion_stuck: "第一步先做条件转译：约去 $m$ 得 $r\\le\\dfrac{\\mu g}{\\omega^2}$。",
          calculation_slip: "对照条件表末行复核：能在台面上相对静止的陶屑分布在 $r\\le R_{\\max}$ 范围内，且与陶屑质量无关。"
        }
      },
      {
        id: "cp-2",
        title: "判陶屑分布",
        prompt: "陶屑质量与半径有关吗？是否只在边缘？选哪个？",
        expectedKeywords: ["无关", "D"],
        successFeedback: "正确！$r\\le R$ 处都可能有陶屑，离轴最远距离不超过 $R$，选 D。",
        diagnostics: {
          missed_condition: "回看条件表：陶屑与台面相对静止、随台面以角速度 $\\omega$ 匀速转动。",
          wrong_model: "本题应调用：$f=m\\omega^2r\\le f_{\\max}=\\mu mg$。",
          tool_conversion_stuck: "第一步先做条件转译：约去 $m$ 得 $r\\le\\dfrac{\\mu g}{\\omega^2}$。",
          calculation_slip: "对照条件表末行复核：能在台面上相对静止的陶屑分布在 $r\\le R_{\\max}$ 范围内，且与陶屑质量无关。"
        }
      }
    ],
    closingSummary: ["第一，水平转盘上静摩擦力提供向心力，最大值为 $\\mu mg$。", "第二，临界半径 $R=\\mu g/\\omega^2$ 与陶屑质量无关。", "第三，超过 $R$ 的陶屑相对台面滑动，不会停留在离轴过远的位置。"],
    variantQuestion: "若转盘由静止开始加速转动，陶屑开始滑动的位置与匀速转动时相同吗？"
  }
}
