import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2024_04: GaokaoProblem = {
  id: "prob-2024-jiangsu-04",
  subject: "physics",
  year: 2024,
  province: "江苏",
  paper: "江苏卷",
  questionNumber: 4,
  totalScore: 4,
  category: "objective-finale",
  questionFormat: "single-choice",
  title: "喷泉斜抛运动的共性",
  topic: "kinematics-dynamics",
  topicLabel: "斜抛运动",
  knowledgeIds: ["mechanics-5-2"],
  difficulty: 2,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/江苏/2024年高考物理试卷（江苏）（教师版）.pdf",
  sourcePages: "P1–P2",
  diagramId: "prob-2024-jiangsu-04",
  stem: "喷泉 $a$、$b$ 形成如图所示的形状，不计空气阻力，则喷泉 $a$、$b$ 的（  ）\n\nA. 加速度相同　　B. 初速度相同\n\nC. 最高点的速度相同　　D. 在空中的时间相同",
  officialAnswer: "A",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 江苏卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  targetAnimation: {
    animId: "anim-oblique-throw",
    presetParams: {
      v0: 10,
      angle: 60,
      g: 10
    },
    presetDescription: "斜抛水柱只受重力时的加速度与运动时间"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "斜抛运动基本规律",
          textbookModule: "必修二 · 抛体运动",
          coreIdea: "不计空气阻力时只受重力，加速度恒为 $g$；空中时间 $t=\\dfrac{2v_y}{g}$，最高点速度等于水平分速度 $v_x$。",
          knowledgeId: "mechanics-5-2",
          animId: "anim-oblique-throw",
          animParams: {
            v0: 10,
            angle: 60,
            g: 10
          }
        }
      ],
      stitchingPoints: ["两股水柱都只受重力，加速度必然相同；高度不同使竖直初分量不同，初速度（矢量）必不相同；水平射程未知则 $v_x$ 是否相同无法断定。"],
      disguises: ["把“形状不同”误认为加速度不同；误以为初速度大小也一定不同（水平分速度关系未知，大小可能相同）。"]
    },
    conditionTable: [
      {
        signal: "不计空气阻力",
        triggeredModel: "空中只受重力，$a=g$ 竖直向下",
        hiddenTrap: "认为抛得越高加速度越小",
        firstAction: "确认两股水加速度均为重力加速度 $g$"
      },
      {
        signal: "图中 $b$ 的最大高度大于 $a$",
        triggeredModel: "$t=\\dfrac{2v_y}{g}=\\sqrt{\\dfrac{8h}{g}}$，故 $t_b>t_a$",
        hiddenTrap: "认为两股水在空中时间相同",
        firstAction: "由高度不同判 $v_{yb}>v_{ya}$、$t_b>t_a$；初速度是矢量，竖直分量不同则必不相同；$v_x$ 关系未知、是否相同不能断定"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "判加速度与其余物理量",
        isDecisiveMove: true,
        motivation: "空中各水滴只受重力，加速度均为 g；再抓住竖直方向运动的对称性求时间，水平位移关系未知时不能臆断水平分速度的大小。",
        derivation: "不计空气阻力，喷出的水在空中只受重力，加速度均为重力加速度 $g$，故 A 正确。\n\n由竖直方向对称性 $t=\\sqrt{\\dfrac{8h}{g}}$，图中 $h_b>h_a$，故 $t_b>t_a$，D 错误。\n\n速度是矢量，初速度相同要求大小、方向都相同；竖直初分量 $v_{y0}=\\sqrt{2gh}$，$h_b>h_a$ 得 $v_{yb}>v_{ya}$，竖直分量已不同，故初速度必不相同，B 错误。最高点速度等于水平分速度 $v_x=\\dfrac{x}{t}$，水平位移关系未知，不能断定两者相同，C 错误。选 A。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "受力",
        prompt: "不计空气阻力，水柱在空中受几个力？加速度由什么决定？"
      },
      {
        level: 2,
        stage: "时间",
        prompt: "由最大高度 $h$ 如何表示空中时间？两喷泉高度相同吗？"
      },
      {
        level: 3,
        stage: "水平速度",
        prompt: "最高点速度等于哪个分速度？已知水平射程吗？"
      }
    ],
    microVariant: {
      title: "微变式：若已知两喷泉射程相同",
      statement: "此时能比较两喷泉最高点速度的大小吗？",
      oralRequirement: "口述 $v_x=x/t$ 与 $t_b>t_a$ 的结合。",
      referenceApproach: "射程相同而 $t_b>t_a$，故 $v_{xb}=x/t_b<v_{xa}=x/t_a$，即 $a$ 的最高点速度更大。"
    }
  },
  coachScript: {
    openingMessage: "斜抛题先从“只受重力”锁定加速度，再由高度判时间，水平速度必须依赖射程才能比较。",
    checkpoints: [
      {
        id: "cp-1",
        title: "加速度与时间",
        prompt: "两喷泉加速度是否相同？由高度能比较空中时间吗？",
        expectedKeywords: ["g", "相同", "tb>ta"],
        successFeedback: "对！加速度都为 $g$，$h_b>h_a$ 故 $t_b>t_a$。",
        diagnostics: {
          missed_condition: "回看条件表：不计空气阻力。",
          wrong_model: "本题应调用：空中只受重力，$a=g$ 竖直向下。",
          tool_conversion_stuck: "第一步先做条件转译：确认两股水加速度均为重力加速度 $g$。",
          calculation_slip: "对照条件表末行复核：由高度不同判 $v_{yb}>v_{ya}$、$t_b>t_a$；初速度是矢量、竖直分量不同则必不相同，$v_x$ 是否相同不能断定。"
        }
      },
      {
        id: "cp-2",
        title: "最高点速度与初速度",
        prompt: "最高点速度等于什么？为什么 B（初速度相同）与 C（最高点速度相同）均不能选？",
        expectedKeywords: ["水平", "射程", "A"],
        successFeedback: "正确！初速度是矢量，竖直分量不同则必不同（排 B）；水平位移未知，最高点速度 $v_x$ 无法断定相同（排 C），选 A。",
        diagnostics: {
          missed_condition: "回看条件表：不计空气阻力。",
          wrong_model: "本题应调用：空中只受重力，$a=g$ 竖直向下。",
          tool_conversion_stuck: "第一步先做条件转译：确认两股水加速度均为重力加速度 $g$。",
          calculation_slip: "对照条件表末行复核：由高度不同判 $v_{yb}>v_{ya}$、$t_b>t_a$；初速度是矢量、竖直分量不同则必不相同，$v_x$ 是否相同不能断定。"
        }
      }
    ],
    closingSummary: ["第一，忽略空气阻力的抛体运动加速度恒为重力加速度 $g$。", "第二，空中时间由竖直分速度或最大高度决定，高度越大时间越长。", "第三，最高点速度就是水平分速度，需要射程与时间才能比较。"],
    variantQuestion: "若考虑空气阻力，两喷泉的加速度还相同吗？"
  }
}
