import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2024_15: GaokaoProblem = {
  id: "prob-2024-shandong-15",
  subject: "physics",
  year: 2024,
  province: "山东",
  paper: "山东卷",
  questionNumber: 15,
  totalScore: 8,
  category: "free-response",
  questionFormat: "free-response",
  title: "玻璃砖与三棱镜折射及全反射范围",
  topic: "thermodynamics-optics",
  topicLabel: "折射定律与全反射",
  knowledgeIds: ["optics-1-2", "optics-1-3"],
  difficulty: 5,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/山东/2024年高考物理试卷（山东）（教师版）.pdf",
  sourcePages: "P12–P13",
  diagramId: "prob-2024-shandong-15",
  stem: "某光学组件横截面如图所示，半圆形玻璃砖圆心为 $O$ 点，半径为 $R$；直角三棱镜 $FG$ 边的延长线过 $O$ 点，$EG$ 边平行于 $AB$ 边且长度等于 $R$，$\\angle FEG=30^\\circ$。横截面所在平面内，单色光线以 $\\theta$ 角入射到 $EF$ 边发生折射，折射光线垂直 $EG$ 边射出。已知玻璃砖和三棱镜对该单色光的折射率均为 $1.5$。\n\n(1) 求 $\\sin\\theta$；\n\n(2) 以 $\\theta$ 角入射的单色光线，若第一次到达半圆弧 $AMB$ 可以发生全反射，求光线在 $EF$ 上入射点 $D$（图中未标出）到 $E$ 点距离的范围。",
  officialAnswer: "(1) $\\sin\\theta=0.75$　(2) $0<x\\le\\dfrac{2\\sqrt3}{9}R$",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 山东卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  targetAnimation: {
    animId: "anim-total-reflection",
    presetParams: {
      mode: 0,
      theta1: 30,
      depth: 0.5,
      n: 1.5
    },
    presetDescription: "全反射临界角与折射定律"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "折射定律与几何角关系",
          textbookModule: "选择性必修一 · 光",
          coreIdea: "$n=\\dfrac{\\sin\\theta}{\\sin\\alpha}$；折射光线垂直 $EG$ 射出时，由 $\\angle FEG=30^\\circ$ 得棱镜内折射角 $\\alpha=30^\\circ$。",
          knowledgeId: "optics-1-2",
          animId: "anim-total-reflection",
          animParams: {
            mode: 0,
            theta1: 30,
            depth: 0.5,
            n: 1.5
          }
        },
        {
          name: "全反射临界角与入射点范围",
          textbookModule: "选择性必修一 · 光",
          coreIdea: "$\\sin C=\\dfrac1n=\\dfrac23$，由临界光线到 $FG$ 的距离 $l=R\\sin C$ 结合 $30^\\circ$ 几何关系求 $x_{PE}$。",
          knowledgeId: "optics-1-3"
        }
      ],
      stitchingPoints: ["第 (1) 问用“垂直 $EG$ 射出”定棱镜内折射角；第 (2) 问把“恰好全反射”对应到临界角光线，用几何投影把临界位置折算成 $EF$ 上入射点到 $E$ 的距离。"],
      disguises: ["把临界角条件写成 $\\cos C=1/n$；把 $x_{PE}$ 的 $30^\\circ$ 投影关系写反。"]
    },
    conditionTable: [
      {
        signal: "折射光线垂直 $EG$ 射出，$\\angle FEG=30^\\circ$",
        triggeredModel: "棱镜内折射角 $\\alpha=30^\\circ$，$n=\\sin\\theta/\\sin\\alpha$",
        hiddenTrap: "把入射角与折射角相对法线的关系弄反",
        firstAction: "由几何关系得 $\\alpha=30^\\circ$，$\\sin\\theta=1.5\\times0.5=0.75$"
      },
      {
        signal: "第一次到达半圆弧 $AMB$ 恰好发生全反射",
        triggeredModel: "$\\sin C=1/n=2/3$，临界光线到 $FG$ 距离 $l=R\\sin C$",
        hiddenTrap: "把全反射条件写成 $\\sin C=n$",
        firstAction: "由 $x_{PE}=\\dfrac{R-l}{\\cos30^\\circ}$ 求入射点范围上限"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "由折射定律求 sin θ",
        derivation: "设光在三棱镜中的折射角为 $\\alpha$。折射光线垂直 $EG$ 边射出，结合 $\\angle FEG=30^\\circ$ 的直角三角形几何关系得 $\\alpha=30^\\circ$。\n\n由折射定律 $n=\\dfrac{\\sin\\theta}{\\sin\\alpha}$，得 $\\sin\\theta=1.5\\times\\sin30^\\circ=0.75$。"
      },
      {
        id: "step-2",
        title: "由临界角求 EF 上入射点距离范围",
        isDecisiveMove: true,
        motivation: "全反射边界要有临界光线作图意识：光线恰好以临界角射到圆弧面，由几何关系把入射点到 E 的距离与临界角正弦联系起来求范围。",
        derivation: "全反射临界角满足 $\\sin C=\\dfrac1n=\\dfrac23$。作出第一次到达半圆弧 $AMB$ 恰好发生全反射的临界光线，设其与 $FG$ 平行线的垂直距离为 $l$，由几何关系 $l=R\\sin C=\\dfrac{2R}{3}$。\n\n点到 $E$ 的距离满足 $x_{PE}=\\dfrac{R-l}{\\cos30^\\circ}=\\dfrac{R-\\frac{2R}{3}}{\\frac{\\sqrt3}{2}}=\\dfrac{2\\sqrt3}{9}R$。\n\n入射点 $D$ 位于 $P$ 与 $E$ 之间时可发生全反射，故 $0<x\\le\\dfrac{2\\sqrt3}{9}R$。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "定折射角",
        prompt: "折射光线垂直 $EG$ 射出，结合 $\\angle FEG=30^\\circ$ 定出棱镜内折射角 $\\alpha$。"
      },
      {
        level: 2,
        stage: "定临界角",
        prompt: "全反射临界角满足什么方程？$\\sin C$ 是多少？"
      },
      {
        level: 3,
        stage: "几何投影",
        prompt: "临界光线到 $FG$ 的距离 $l=R\\sin C$，再用 $30^\\circ$ 投影求 $x_{PE}$。"
      }
    ],
    microVariant: {
      title: "微变式：若折射率改为 $\\sqrt2$",
      statement: "全反射临界角 $C$ 变为多少？第 (1) 问的 $\\sin\\theta$ 变为多少？",
      oralRequirement: "口述临界角与折射定律两式的代入。",
      referenceApproach: "$\\sin C=1/\\sqrt2$ 得 $C=45^\\circ$；$\\sin\\theta=\\sqrt2\\sin30^\\circ=\\dfrac{\\sqrt2}{2}$。"
    }
  },
  coachScript: {
    openingMessage: "几何光学计算题先由“垂直射出”定棱镜内折射角，再把“恰好全反射”画成临界角光线做几何投影。",
    checkpoints: [
      {
        id: "cp-1",
        title: "求棱镜内折射角与 sin θ",
        prompt: "棱镜内折射角 $\\alpha$ 是多少？由折射定律求 $\\sin\\theta$。",
        expectedKeywords: ["30", "0.75"],
        successFeedback: "对！$\\alpha=30^\\circ$，$\\sin\\theta=1.5\\times\\sin30^\\circ=0.75$。",
        diagnostics: {
          missed_condition: "回看条件表：折射光线垂直 $EG$ 射出，$\\angle FEG=30^\\circ$。",
          wrong_model: "本题应调用：棱镜内折射角 $\\alpha=30^\\circ$，$n=\\sin\\theta/\\sin\\alpha$。",
          tool_conversion_stuck: "第一步先做条件转译：由几何关系得 $\\alpha=30^\\circ$，$\\sin\\theta=1.5\\times0.5=0.75$。",
          calculation_slip: "对照条件表末行复核：由 $x_{PE}=\\dfrac{R-l}{\\cos30^\\circ}$ 求入射点范围上限。"
        }
      },
      {
        id: "cp-2",
        title: "由临界角求入射点范围",
        prompt: "$\\sin C$ 是多少？$x_{PE}$ 的上限是多少？",
        expectedKeywords: ["2/3", "2√3/9"],
        successFeedback: "正确！$\\sin C=2/3$，$0<x\\le\\frac{2\\sqrt3}{9}R$。",
        diagnostics: {
          missed_condition: "回看条件表：折射光线垂直 $EG$ 射出，$\\angle FEG=30^\\circ$。",
          wrong_model: "本题应调用：棱镜内折射角 $\\alpha=30^\\circ$，$n=\\sin\\theta/\\sin\\alpha$。",
          tool_conversion_stuck: "第一步先做条件转译：由几何关系得 $\\alpha=30^\\circ$，$\\sin\\theta=1.5\\times0.5=0.75$。",
          calculation_slip: "对照条件表末行复核：由 $x_{PE}=\\dfrac{R-l}{\\cos30^\\circ}$ 求入射点范围上限。"
        }
      }
    ],
    closingSummary: ["第一，“垂直某边射出”直接给出光线与该边法线重合，可反推棱镜内折射角。", "第二，全反射的临界条件是入射角等于临界角，$\\sin C=1/n$。", "第三，把临界光线画进几何图形，再用直角三角形投影求入射点位置范围。"],
    variantQuestion: "若入射光线从 $EF$ 的 $E$ 点射入，第一次到达半圆弧时能否发生全反射？"
  }
}
