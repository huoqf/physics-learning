import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2024_07: GaokaoProblem = {
  id: "prob-2024-shandong-07",
  subject: "physics",
  year: 2024,
  province: "山东",
  paper: "山东卷",
  questionNumber: 7,
  totalScore: 3,
  category: "objective-finale",
  questionFormat: "single-choice",
  title: "弹性绳缓慢拉动的功能关系",
  topic: "energy-momentum",
  topicLabel: "功能关系与弹性势能",
  knowledgeIds: ["mechanics-7-3", "mechanics-7-4", "mechanics-3-3"],
  difficulty: 4,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/山东/2024年高考物理试卷（山东）（教师版）.pdf",
  sourcePages: "P4",
  diagramId: "prob-2024-shandong-07",
  stem: "如图所示，质量均为 $m$ 的甲、乙两同学，分别坐在水平放置的轻木板上，木板通过一根原长为 $l$ 的轻质弹性绳连接，连接点等高且间距为 $d$（$d<l$）。两木板与地面间动摩擦因数均为 $\\mu$，弹性绳劲度系数为 $k$，被拉伸时弹性势能 $E=\\frac12kx^2$（$x$ 为绳的伸长量）。现用水平力 $F$ 缓慢拉动乙所坐木板，直至甲所坐木板刚要离开原位置，此过程中两人与所坐木板保持相对静止，$k$ 保持不变，最大静摩擦力等于滑动摩擦力，重力加速度大小为 $g$，则 $F$ 所做的功等于（  ）\n\nA. $\\dfrac{(\\mu mg)^2}{2k}+\\mu mg(l-d)$　　B. $\\dfrac{3(\\mu mg)^2}{2k}+\\mu mg(l-d)$\n\nC. $\\dfrac{3(\\mu mg)^2}{2k}+2\\mu mg(l-d)$　　D. $\\dfrac{(\\mu mg)^2}{2k}+2\\mu mg(l-d)$",
  officialAnswer: "B",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 山东卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  targetAnimation: {
    animId: "anim-work",
    presetParams: {
      F: 10,
      angleDeg: 0,
      s: 2,
      m: 1,
      mu: 0.2,
      mode: 0
    },
    presetDescription: "恒力做功与克服摩擦力做功的功能关系"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "静摩擦临界与弹性绳弹力",
          textbookModule: "必修一 · 相互作用",
          coreIdea: "甲板刚要动时弹性绳弹力 $kx_0=\\mu mg$，得临界伸长量 $x_0=\\mu mg/k$。",
          knowledgeId: "mechanics-3-3"
        },
        {
          name: "功能关系（外力功=机械能增量+摩擦生热）",
          textbookModule: "必修二 · 机械能守恒定律",
          coreIdea: "$W_F=E_{\\text{弹}}+\\mu mg\\,x_{\\text{乙}}$，甲板未动不生热。",
          knowledgeId: "mechanics-7-3",
          animId: "anim-work",
          animParams: {
            F: 10,
            angleDeg: 0,
            s: 2,
            m: 1,
            mu: 0.2,
            mode: 0
          }
        }
      ],
      stitchingPoints: ["先由甲的临界条件定绳伸长量 $x_0$，再由绳原长 $l$ 与初距 $d$ 求乙的总位移 $x_0+(l-d)$，最后把弹性势能与乙板克服摩擦做功相加。"],
      disguises: ["忽略绳从松弛到绷直所需的 $l-d$；把甲板也计入摩擦位移。"]
    },
    conditionTable: [
      {
        signal: "甲板刚要离开原位置，最大静摩擦力等于滑动摩擦力",
        triggeredModel: "$kx_0=\\mu mg$",
        hiddenTrap: "把甲板重力漏掉或用乙的摩擦力代替",
        firstAction: "解出临界伸长量 $x_0=\\dfrac{\\mu mg}{k}$ 与弹性势能 $E_0=\\dfrac{(\\mu mg)^2}{2k}$"
      },
      {
        signal: "绳原长 $l$、连接点初距 $d<l$，缓慢拉动乙板",
        triggeredModel: "乙板位移 $x_1=(l-d)+x_0$；甲板位移为零",
        hiddenTrap: "把乙板位移写成 $x_0$ 或把两板摩擦都计入",
        firstAction: "先拉直绳走 $l-d$，再伸长 $x_0$；摩擦功只算 $\\mu mg x_1$"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "由临界条件定伸长量与弹性势能",
        derivation: "甲板刚要离开原位置时，绳的拉力恰好等于甲板最大静摩擦力：$kx_0=\\mu mg$，故 $x_0=\\dfrac{\\mu mg}{k}$。\n\n此时绳的弹性势能 $E_0=\\frac12kx_0^2=\\dfrac{(\\mu mg)^2}{2k}$。"
      },
      {
        id: "step-2",
        title: "算乙板位移并用功能关系求 $W_F$",
        isDecisiveMove: true,
        motivation: "乙板位移要分绳松弛段的 l-d 与拉紧后到临界的 x0 两段；外力做功的去向是弹性势能加乙板摩擦生热，甲板一直未动不产生摩擦热。",
        derivation: "绳初始松弛量为 $l-d$，乙板先前进 $l-d$ 使绳绷直，再前进 $x_0$ 达到临界，故乙板总位移 $x_1=(l-d)+x_0$。甲板一直未动，不产生摩擦热。\n\n由功能关系，外力 $F$ 做的功转化为弹性势能与乙板克服摩擦产生的内能：\n$W_F=E_0+\\mu mg x_1=\\dfrac{(\\mu mg)^2}{2k}+\\mu mg\\left(l-d+\\dfrac{\\mu mg}{k}\\right)=\\dfrac{3(\\mu mg)^2}{2k}+\\mu mg(l-d)$。\n\n故选 B。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "找临界",
        prompt: "甲板“刚要离开原位置”时，绳拉力等于哪个力？由此求伸长量 $x_0$。"
      },
      {
        level: 2,
        stage: "算位移",
        prompt: "绳原来是松的，乙板要走哪两段距离才让甲板恰好要动？"
      },
      {
        level: 3,
        stage: "列功能关系",
        prompt: "$W_F$ 去了哪里？甲板没动，摩擦生热该算几块木板？"
      }
    ],
    microVariant: {
      title: "微变式：若甲板质量变为 $2m$",
      statement: "甲板刚要离开原位置时，$F$ 所做的功是多少？",
      oralRequirement: "口述临界伸长量与摩擦功如何随质量变化。",
      referenceApproach: "$x_0=\\dfrac{2\\mu mg}{k}$，$E_0=\\dfrac{2(\\mu mg)^2}{k}$；乙板位移为 $l-d+x_0$、摩擦力仍为 $\\mu mg$，其摩擦生热 $\\mu mg(l-d+x_0)=\\mu mg(l-d)+\\dfrac{2(\\mu mg)^2}{k}$，故 $W_F=\\dfrac{4(\\mu mg)^2}{k}+\\mu mg(l-d)$。"
    }
  },
  coachScript: {
    openingMessage: "先抓“甲刚要动”这一临界瞬间定绳伸长量，再用功能关系把外力功拆成弹性势能与摩擦生热。",
    checkpoints: [
      {
        id: "cp-1",
        title: "由临界条件求伸长量",
        prompt: "甲板刚要动时绳的伸长量 $x_0$ 与弹性势能 $E_0$ 各是多少？",
        expectedKeywords: ["μmg/k", "2k"],
        successFeedback: "对！$kx_0=\\mu mg$，$x_0=\\mu mg/k$，$E_0=(\\mu mg)^2/(2k)$。",
        diagnostics: {
          missed_condition: "回看条件表：甲板刚要离开原位置，最大静摩擦力等于滑动摩擦力。",
          wrong_model: "本题应调用：$kx_0=\\mu mg$。",
          tool_conversion_stuck: "第一步先做条件转译：解出临界伸长量 $x_0=\\dfrac{\\mu mg}{k}$ 与弹性势能 $E_0=\\dfrac{(\\mu mg)^2}{2k}$。",
          calculation_slip: "对照条件表末行复核：先拉直绳走 $l-d$，再伸长 $x_0$；摩擦功只算 $\\mu mg x_1$。"
        }
      },
      {
        id: "cp-2",
        title: "算乙板位移并求总功",
        prompt: "乙板总位移含哪两段？$W_F$ 等于什么，选哪个？",
        expectedKeywords: ["l-d", "摩擦", "B"],
        successFeedback: "正确！$x_1=l-d+x_0$，$W_F=E_0+\\mu mgx_1=\\frac{3(\\mu mg)^2}{2k}+\\mu mg(l-d)$，选 B。",
        diagnostics: {
          missed_condition: "回看条件表：甲板刚要离开原位置，最大静摩擦力等于滑动摩擦力。",
          wrong_model: "本题应调用：$kx_0=\\mu mg$。",
          tool_conversion_stuck: "第一步先做条件转译：解出临界伸长量 $x_0=\\dfrac{\\mu mg}{k}$ 与弹性势能 $E_0=\\dfrac{(\\mu mg)^2}{2k}$。",
          calculation_slip: "对照条件表末行复核：先拉直绳走 $l-d$，再伸长 $x_0$；摩擦功只算 $\\mu mg x_1$。"
        }
      }
    ],
    closingSummary: ["第一，“刚要离开原位置”给出静摩擦临界 $kx_0=\\mu mg$。", "第二，绳原长大于初距时，乙板位移要先加松弛量 $l-d$ 再加伸长量 $x_0$。", "第三，缓慢拉动用功能关系，外力功等于弹性势能增量加实际滑动摩擦生热。"],
    variantQuestion: "若拉动过程不缓慢而让乙板有明显动能，甲板刚要动时 $F$ 做的功会变大还是变小？"
  }
}
