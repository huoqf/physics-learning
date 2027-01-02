import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2024_02: GaokaoProblem = {
  id: "prob-2024-shandong-02",
  subject: "physics",
  year: 2024,
  province: "山东",
  paper: "山东卷",
  questionNumber: 2,
  totalScore: 3,
  category: "objective-finale",
  questionFormat: "single-choice",
  title: "斜面静止临界与动摩擦因数下限",
  topic: "kinematics-dynamics",
  topicLabel: "摩擦力与共点力平衡",
  knowledgeIds: ["mechanics-3-3", "mechanics-3-5"],
  difficulty: 2,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/山东/2024年高考物理试卷（山东）（教师版）.pdf",
  sourcePages: "P1–P2",
  diagramId: "prob-2024-shandong-02",
  stem: "如图所示，国产人形机器人“天工”能平稳通过斜坡。若它可以在倾角不大于 $30^\\circ$ 的斜坡上稳定地站立和行走，且最大静摩擦力等于滑动摩擦力，则它的脚和斜面间的动摩擦因数不能小于（  ）\n\nA. $\\dfrac12$\nB. $\\dfrac{\\sqrt3}{3}$\nC. $\\dfrac{\\sqrt2}{2}$\nD. $\\dfrac{\\sqrt3}{2}$",
  officialAnswer: "B",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 山东卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  targetAnimation: {
    animId: "anim-friction",
    presetParams: {
      mu: 0.577,
      angle: 30
    },
    presetDescription: "斜面静摩擦临界角与摩擦因数关系"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "斜面共点力平衡",
          textbookModule: "必修一 · 相互作用",
          coreIdea: "沿斜面 $mg\\sin\\theta \\le f_{\\max}$，垂直斜面 $N=mg\\cos\\theta$。",
          knowledgeId: "mechanics-3-5"
        },
        {
          name: "最大静摩擦力临界",
          textbookModule: "必修一 · 相互作用",
          coreIdea: "题设 $f_{\\max}=\\mu mg\\cos\\theta$，恰好不滑时 $\\mu=\\tan\\theta$。",
          knowledgeId: "mechanics-3-3",
          animId: "anim-friction",
          animParams: {
            mu: 0.577,
            angle: 30
          }
        }
      ],
      stitchingPoints: ["“倾角不大于 $30^\\circ$ 均稳定”意味着最陡的 $30^\\circ$ 是临界情形，取最大倾角代入求 $\\mu$ 下限。"],
      disguises: ["把 $\\mu\\ge\\tan30^\\circ$ 误写成 $\\mu\\ge\\sin30^\\circ$ 或 $\\mu\\ge\\cos30^\\circ$。"]
    },
    conditionTable: [
      {
        signal: "倾角不大于 $30^\\circ$ 都能稳定站立",
        triggeredModel: "最不利情形 $\\theta=30^\\circ$ 恰好不滑",
        hiddenTrap: "取较小倾角代入，得出偏小的 $\\mu$",
        firstAction: "锁定最大倾角 $30^\\circ$ 作为临界条件"
      },
      {
        signal: "最大静摩擦力等于滑动摩擦力",
        triggeredModel: "$f_{\\max}=\\mu N=\\mu mg\\cos\\theta$",
        hiddenTrap: "把支持力写成 $mg$ 而非 $mg\\cos\\theta$",
        firstAction: "正交分解得 $N=mg\\cos30^\\circ$ 与 $f_{\\max}=\\mu mg\\cos30^\\circ$"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "对最陡斜面列临界不等式",
        isDecisiveMove: true,
        motivation: "斜面不下滑的临界条件是最陡处静摩擦力达到最大值，列出 mgsinθ≤μmgcosθ 后约去 mgcosθ，化成 μ≥tanθ 再比较。",
        derivation: "沿斜面方向不下滑的条件为 $mg\\sin30^\\circ\\le f_{\\max}=\\mu mg\\cos30^\\circ$。\n\n约去 $mg\\cos30^\\circ$ 得 $\\mu\\ge\\tan30^\\circ=\\dfrac{\\sqrt3}{3}$，故动摩擦因数不能小于 $\\dfrac{\\sqrt3}{3}$，选 B。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "选临界角",
        prompt: "要在所有不超过 $30^\\circ$ 的斜坡上都稳定，哪个倾角对摩擦因数要求最高？"
      },
      {
        level: 2,
        stage: "正交分解",
        prompt: "重力沿斜面和垂直斜面的分力各是多少？支持力等于哪个分力？"
      },
      {
        level: 3,
        stage: "列不等式",
        prompt: "由 $mg\\sin30^\\circ\\le\\mu mg\\cos30^\\circ$ 解出 $\\mu$ 的下限。"
      }
    ],
    microVariant: {
      title: "微变式：若最大静摩擦力为滑动摩擦力的 1.2 倍",
      statement: "其余条件不变，动摩擦因数 $\\mu$ 的下限变为多少？",
      oralRequirement: "口述临界不等式的改写。",
      referenceApproach: "$mg\\sin30^\\circ\\le1.2\\mu mg\\cos30^\\circ$，故 $\\mu\\ge\\dfrac{\\tan30^\\circ}{1.2}=\\dfrac{5\\sqrt3}{18}$。"
    }
  },
  coachScript: {
    openingMessage: "临界摩擦力题先找“最不利”的倾角，再把重力沿斜面、垂直斜面分解后列不等式。",
    checkpoints: [
      {
        id: "cp-1",
        title: "确定临界情形与受力分解",
        prompt: "哪个倾角是临界情形？支持力和下滑分力分别怎么表示？",
        expectedKeywords: ["30", "mgcos", "mgsin"],
        successFeedback: "对！取 $\\theta=30^\\circ$，下滑分力 $mg\\sin30^\\circ$，支持力 $mg\\cos30^\\circ$。",
        diagnostics: {
          missed_condition: "回看条件表：倾角不大于 $30^\\circ$ 都能稳定站立。",
          wrong_model: "本题应调用：最不利情形 $\\theta=30^\\circ$ 恰好不滑。",
          tool_conversion_stuck: "第一步先做条件转译：锁定最大倾角 $30^\\circ$ 作为临界条件。",
          calculation_slip: "对照条件表末行复核：正交分解得 $N=mg\\cos30^\\circ$ 与 $f_{\\max}=\\mu mg\\cos30^\\circ$。"
        }
      },
      {
        id: "cp-2",
        title: "求摩擦因数下限",
        prompt: "由 $f_{\\max}=\\mu N$ 列出不等式并解出 $\\mu$ 的下限与选项。",
        expectedKeywords: ["tan", "√3/3", "B"],
        successFeedback: "正确！$\\mu\\ge\\tan30^\\circ=\\sqrt3/3$，选 B。",
        diagnostics: {
          missed_condition: "回看条件表：倾角不大于 $30^\\circ$ 都能稳定站立。",
          wrong_model: "本题应调用：最不利情形 $\\theta=30^\\circ$ 恰好不滑。",
          tool_conversion_stuck: "第一步先做条件转译：锁定最大倾角 $30^\\circ$ 作为临界条件。",
          calculation_slip: "对照条件表末行复核：正交分解得 $N=mg\\cos30^\\circ$ 与 $f_{\\max}=\\mu mg\\cos30^\\circ$。"
        }
      }
    ],
    closingSummary: ["第一，“不大于某角都能静止”要把最大倾角作为临界情形。", "第二，斜面上的支持力是 $mg\\cos\\theta$，不是 $mg$。", "第三，恰好不滑的临界条件是 $\\mu=\\tan\\theta$，与物体质量无关。"],
    variantQuestion: "若机器人脚与斜面间涂了油使摩擦因数减半，它最多能在多大倾角上稳定站立？"
  }
}
