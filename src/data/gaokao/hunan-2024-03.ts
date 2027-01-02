import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2024_03: GaokaoProblem = {
  id: "prob-2024-hunan-03",
  subject: "physics",
  year: 2024,
  province: "湖南",
  paper: "湖南卷",
  questionNumber: 3,
  totalScore: 4,
  category: "objective-finale",
  questionFormat: "single-choice",
  title: "剪断细线瞬间弹簧与细线弹力突变问题",
  topic: "kinematics-dynamics",
  topicLabel: "牛顿第二定律瞬时性",
  knowledgeIds: ["mechanics-2-1", "mechanics-2-3"],
  difficulty: 3,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/湖南/2024年高考物理试卷（湖南）（教师版）.pdf",
  sourcePages: "P2",
  diagramId: "prob-2024-hunan-03",
  stem: "如图，质量分别为 $4m$、$3m$、$2m$、$m$ 的四个小球 $A$、$B$、$C$、$D$，通过细线或轻弹簧互相连接，悬挂于 $O$ 点，处于静止状态，重力加速度为 $g$。若将 $B$、$C$ 间的细线剪断，则剪断瞬间 $B$ 和 $C$ 的加速度大小分别为（  ）\n\nA. $g$，$1.5g$\n\nB. $2g$，$1.5g$\n\nC. $2g$，$0.5g$\n\nD. $g$，$0.5g$",
  officialAnswer: "A",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 湖南卷教师版 .pdf 文本层核阅（L1 解析）+ 教育考试院公开参考答案交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "轻弹簧弹力不能突变",
          textbookModule: "必修一 · 牛顿运动定律",
          coreIdea: "剪断瞬间弹簧形变量来不及改变，弹力保持原值；细线拉力可突变为零。",
          knowledgeId: "mechanics-2-3"
        },
        {
          name: "隔离法列瞬时牛顿第二定律",
          textbookModule: "必修一 · 牛顿运动定律",
          coreIdea: "分别对 $B$、$C$ 受力分析，用剪断前的弹簧力求剪断瞬间的加速度。",
          knowledgeId: "mechanics-2-1"
        }
      ],
      stitchingPoints: ["剪断前由整体平衡求出 $AB$ 弹簧拉力 $6mg$ 与 $CD$ 弹簧拉力 $mg$；剪断瞬间这两个力不变，分别代入 $B$、$C$ 的牛顿第二定律。"],
      disguises: ["剪断的是 $BC$ 间细线而非弹簧，故 $AB$、$CD$ 的弹力都被“冻结”在剪断前的数值。"]
    },
    conditionTable: [
      {
        signal: "剪断前四球静止",
        triggeredModel: "$F_{AB}=(3m+2m+m)g=6mg$，$F_{CD}=mg$",
        hiddenTrap: "把 $A$ 的质量 $4m$ 计入 $AB$ 弹簧下方受力",
        firstAction: "隔离 $BCD$ 整体与 $D$ 球分别求两弹力"
      },
      {
        signal: "$BC$ 细线剪断瞬间",
        triggeredModel: "$B$：$6mg-3mg=3ma_B$；$C$：$mg+2mg=2ma_C$",
        hiddenTrap: "误认为 $AB$ 弹簧力立即改变",
        firstAction: "弹簧力不变，得 $a_B=g$ 向上、$a_C=1.5g$ 向下"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "剪断前求两连接处弹力",
        derivation: "剪断前系统静止，隔离 $B、C、D$ 整体：$AB$ 弹簧向上的拉力\n$$F_{AB}=(3m+2m+m)g=6mg$$\n隔离 $D$：$CD$ 弹簧拉力 $F_{CD}=mg$。"
      },
      {
        id: "step-2",
        title: "剪断瞬间弹簧力不变，求瞬时加速度",
        isDecisiveMove: true,
        motivation: "弹簧形变量在剪断瞬间来不及改变，故 $AB$、$CD$ 两处弹簧弹力均保持剪断前的数值；被剪断的 $BC$ 细线拉力立即变为零。",
        derivation: "剪断 $BC$ 细线瞬间，$AB$ 弹簧拉力仍为 $6mg$，$CD$ 弹簧拉力仍为 $mg$。\n\n对 $B$（质量 $3m$）：向上合力 $6mg-3mg=3mg$，故 $a_B=g$，方向竖直向上。\n\n对 $C$（质量 $2m$）：向下重力 $2mg$ 与 $CD$ 弹簧向下的拉力 $mg$ 同向，合力 $3mg$，故 $a_C=\\frac{3mg}{2m}=1.5g$，方向竖直向下。\n\n故选 A。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "连接关系",
        prompt: "仔细看图：$A$—$B$、$B$—$C$、$C$—$D$ 各是细线还是轻弹簧？"
      },
      {
        level: 2,
        stage: "剪断前弹力",
        prompt: "剪断前 $AB$ 弹簧承担下方哪几个球的重力？$CD$ 弹簧承担谁？"
      },
      {
        level: 3,
        stage: "瞬时不变",
        prompt: "剪断 $BC$ 细线瞬间，哪些力保持不变？对 $B$、$C$ 分别列牛顿第二定律。"
      }
    ],
    microVariant: {
      title: "微变式：若剪断的是 $AB$ 弹簧",
      statement: "剪断 $AB$ 弹簧瞬间，$B$ 的加速度大小是多少？",
      oralRequirement: "说明 $BC$ 细线拉力是否突变。",
      referenceApproach: "剪断 $AB$ 弹簧瞬间，$AB$ 拉力消失；$CD$ 弹簧形变量来不及改变，弹力仍为 $mg$，故 $D$ 球受力仍平衡、$a_D=0$。$BC$ 细线仍绷紧，对 $B、C$ 整体：$(3m+2m)g+mg=5ma$，得 $a_B=a_C=1.2g$（向下）。"
    }
  },
  coachScript: {
    openingMessage: "瞬时性问题的核心只有一句：弹簧弹力不能突变，细线拉力可以突变。",
    checkpoints: [
      {
        id: "cp-1",
        title: "求剪断前弹力",
        prompt: "剪断前 $AB$ 弹簧与 $CD$ 弹簧的弹力各是多少？",
        expectedKeywords: ["6mg", "mg"],
        successFeedback: "正确！$F_{AB}=6mg$，$F_{CD}=mg$。",
        diagnostics: {
          missed_condition: "$AB$ 弹簧下方挂着 $B、C、D$ 三个球。",
          wrong_model: "静止时上方弹力等于下方总重力。",
          tool_conversion_stuck: "隔离 $BCD$ 与 $D$ 分别列平衡。",
          calculation_slip: "$3+2+1=6$。"
        }
      },
      {
        id: "cp-2",
        title: "瞬时加速度",
        prompt: "剪断 $BC$ 细线瞬间，$B$ 与 $C$ 的加速度各是多少？",
        expectedKeywords: ["g", "1.5g", "A"],
        successFeedback: "满分！$a_B=g$ 向上，$a_C=1.5g$ 向下，选 A。",
        diagnostics: {
          missed_condition: "弹簧形变量瞬间不变，弹力不变。",
          wrong_model: "对 $B$、$C$ 分别列牛顿第二定律。",
          tool_conversion_stuck: "$C$ 受向下重力 $2mg$ 与 $CD$ 弹簧拉力 $mg$。",
          calculation_slip: "$3mg/(2m)=1.5g$。"
        }
      }
    ],
    closingSummary: ["第一，剪断前由整体平衡得 $AB$ 弹簧拉力 $6mg$、$CD$ 弹簧拉力 $mg$。", "第二，剪断 $BC$ 细线瞬间弹簧弹力来不及改变，细线拉力消失。", "第三，对 $B$ 得 $a_B=g$ 向上，对 $C$ 得 $a_C=1.5g$ 向下，故选 A。"],
    variantQuestion: "若把 $AB$ 也改为细线，剪断 $BC$ 后 $B$ 的瞬时加速度会是多少？"
  }
}
