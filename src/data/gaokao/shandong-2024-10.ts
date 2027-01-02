import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2024_10: GaokaoProblem = {
  id: "prob-2024-shandong-10",
  subject: "physics",
  year: 2024,
  province: "山东",
  paper: "山东卷",
  questionNumber: 10,
  totalScore: 4,
  category: "objective-finale",
  questionFormat: "multi-choice",
  title: "库仑力平衡与电场力做功、电势差",
  topic: "electrostatics-circuits",
  topicLabel: "库仑定律与电势差",
  knowledgeIds: ["electricity-1-1", "electricity-1-6", "mechanics-7-3"],
  difficulty: 4,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/山东/2024年高考物理试卷（山东）（教师版）.pdf",
  sourcePages: "P6–P7",
  diagramId: "prob-2024-shandong-10",
  stem: "如图所示，带电量为 $+q$ 的小球被绝缘棒固定在 $O$ 点，右侧有固定在水平面上、倾角为 $30^\\circ$ 的光滑绝缘斜面。质量为 $m$、带电量为 $+q$ 的小滑块从斜面上 $A$ 点由静止释放，滑到与小球等高的 $B$ 点时加速度为零，滑到 $C$ 点时速度为零。已知 $AC$ 间的距离为 $s$，重力加速度大小为 $g$，静电力常量为 $k$，下列说法正确的是（  ）\n\nA. $OB$ 的距离 $l=q\\sqrt{\\dfrac{\\sqrt3 k}{mg}}$\n\nB. $OB$ 的距离 $l=q\\sqrt{\\dfrac{\\sqrt3 k}{3mg}}$\n\nC. 从 $A$ 到 $C$，静电力对小滑块做功 $W=-mgs$\n\nD. $AC$ 之间的电势差 $U_{AC}=-\\dfrac{mgs}{2q}$",
  officialAnswer: "AD",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 山东卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。 本地文本层对 A、B 选项根式排版有失真，已按 $mg\\sin30^\\circ=(kq^2/l^2)\\cos30^\\circ$ 独立验算并还原根式。",
  targetAnimation: {
    animId: "anim-coulomb-law",
    presetParams: {
      q1: 1,
      q2: 1,
      r: 1,
      mode: 0
    },
    presetDescription: "点电荷库仑力随距离平方反比变化"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "库仑定律与沿斜面正交分解",
          textbookModule: "必修三 · 静电场",
          coreIdea: "在 $B$ 点库仑力水平沿斜面向上分量 $\\dfrac{kq^2}{l^2}\\cos30^\\circ$ 与重力沿斜面向下分量 $mg\\sin30^\\circ$ 平衡。",
          knowledgeId: "electricity-1-1",
          animId: "anim-coulomb-law",
          animParams: {
            q1: 1,
            q2: 1,
            r: 1,
            mode: 0
          }
        },
        {
          name: "动能定理与电势差定义",
          textbookModule: "必修三 · 静电场",
          coreIdea: "从 $A$ 到 $C$ 初末速度均为零，故 $W_{\\text{静}}+mgs\\sin30^\\circ=0$；$U_{AC}=W_{\\text{静}}/q$。",
          knowledgeId: "electricity-1-6"
        }
      ],
      stitchingPoints: ["$B$ 点“加速度为零”提供库仑力与重力的瞬时平衡，定出 $l$；$A$、$C$ 两点“速度为零”提供全程动能定理，定出静电力功与电势差。"],
      disguises: ["把 $\\cos30^\\circ$ 与 $\\sin30^\\circ$ 倒置；把重力沿斜面功写成 $mgs$ 而漏掉 $\\sin30^\\circ$。"]
    },
    conditionTable: [
      {
        signal: "滑到与 $O$ 等高的 $B$ 点时加速度为零",
        triggeredModel: "$\\dfrac{kq^2}{l^2}\\cos30^\\circ=mg\\sin30^\\circ$",
        hiddenTrap: "把库仑力方向直接当成沿斜面方向",
        firstAction: "画出水平库仑力，取其沿斜面分量 $\\dfrac{kq^2}{l^2}\\cos30^\\circ$ 与 $mg\\sin30^\\circ$ 平衡"
      },
      {
        signal: "从 $A$ 静止释放，到 $C$ 速度为零，$AC=s$",
        triggeredModel: "$W_{\\text{静}}+mgs\\sin30^\\circ=0$",
        hiddenTrap: "把重力功写成 $mgs$",
        firstAction: "得 $W_{\\text{静}}=-\\dfrac{mgs}{2}$，再用 $U_{AC}=W_{\\text{静}}/q$"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "由 B 点加速度为零求 OB 距离",
        isDecisiveMove: true,
        motivation: "B 点加速度为零是突破口：把库仑力沿斜面分解与重力下滑分量平衡解出距离，再由 A 到 C 动能定理求静电力做功与电势差。",
        derivation: "在 $B$ 点，库仑力水平、大小 $F=\\dfrac{kq^2}{l^2}$，沿斜面向上的分量为 $F\\cos30^\\circ$；重力沿斜面向下分量为 $mg\\sin30^\\circ$。由加速度为零：\n$\\dfrac{kq^2}{l^2}\\cos30^\\circ=mg\\sin30^\\circ\\Rightarrow l^2=\\dfrac{\\sqrt3 kq^2}{mg}$，故 $l=q\\sqrt{\\dfrac{\\sqrt3 k}{mg}}$，A 正确、B 错误。"
      },
      {
        id: "step-2",
        title: "动能定理求静电力功与电势差",
        derivation: "从 $A$ 到 $C$，重力下降高度为 $s\\sin30^\\circ=\\dfrac s2$，重力做功 $\\dfrac{mgs}{2}$，支持力不做功。由动能定理：\n$W_{\\text{静}}+\\dfrac{mgs}{2}=0-0$，得 $W_{\\text{静}}=-\\dfrac{mgs}{2}$，C 错误。\n\n由 $U_{AC}=\\dfrac{W_{\\text{静}}}{q}$ 得 $U_{AC}=-\\dfrac{mgs}{2q}$，D 正确。答案为 AD。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "受力分解",
        prompt: "在 $B$ 点库仑力是水平的，它沿斜面的分量含 $\\sin30^\\circ$ 还是 $\\cos30^\\circ$？"
      },
      {
        level: 2,
        stage: "动能定理",
        prompt: "从 $A$ 到 $C$ 初末速度都为零，重力沿斜面下降 $s$ 时做功是多少？"
      },
      {
        level: 3,
        stage: "电势差",
        prompt: "用 $U_{AC}=W_{AC}/q$ 把静电力功换成电势差，注意符号。"
      }
    ],
    microVariant: {
      title: "微变式：若斜面倾角为 $45^\\circ$",
      statement: "在 $B$ 点加速度仍为零，则 $OB$ 距离 $l$ 为多少？",
      oralRequirement: "口述平衡方程中三角函数的来源。",
      referenceApproach: "$\\dfrac{kq^2}{l^2}\\cos45^\\circ=mg\\sin45^\\circ\\Rightarrow l=q\\sqrt{\\dfrac{k}{mg}}$。"
    }
  },
  coachScript: {
    openingMessage: "两个条件分两件事用：$B$ 点加速度为零定距离，$A$ 到 $C$ 速度都为零定静电力功与电势差。",
    checkpoints: [
      {
        id: "cp-1",
        title: "由 B 点平衡求 l",
        prompt: "写出 $B$ 点沿斜面的平衡方程并解出 $l$。",
        expectedKeywords: ["cos30", "sin30", "A"],
        successFeedback: "对！$\\frac{kq^2}{l^2}\\cos30^\\circ=mg\\sin30^\\circ$，得 $l=q\\sqrt{\\sqrt3 k/(mg)}$，A 正确。",
        diagnostics: {
          missed_condition: "回看条件表：滑到与 $O$ 等高的 $B$ 点时加速度为零。",
          wrong_model: "本题应调用：$\\dfrac{kq^2}{l^2}\\cos30^\\circ=mg\\sin30^\\circ$。",
          tool_conversion_stuck: "第一步先做条件转译：画出水平库仑力，取其沿斜面分量 $\\dfrac{kq^2}{l^2}\\cos30^\\circ$ 与 $mg\\sin30^\\circ$ 平衡。",
          calculation_slip: "对照条件表末行复核：得 $W_{\\text{静}}=-\\dfrac{mgs}{2}$，再用 $U_{AC}=W_{\\text{静}}/q$。"
        }
      },
      {
        id: "cp-2",
        title: "动能定理求功与电势差",
        prompt: "从 $A$ 到 $C$ 重力做功多少？静电力功与 $U_{AC}$ 各是多少？",
        expectedKeywords: ["mgs/2", "AD"],
        successFeedback: "正确！$W_{\\text{静}}=-mgs/2$，$U_{AC}=-mgs/(2q)$，答案 AD。",
        diagnostics: {
          missed_condition: "回看条件表：滑到与 $O$ 等高的 $B$ 点时加速度为零。",
          wrong_model: "本题应调用：$\\dfrac{kq^2}{l^2}\\cos30^\\circ=mg\\sin30^\\circ$。",
          tool_conversion_stuck: "第一步先做条件转译：画出水平库仑力，取其沿斜面分量 $\\dfrac{kq^2}{l^2}\\cos30^\\circ$ 与 $mg\\sin30^\\circ$ 平衡。",
          calculation_slip: "对照条件表末行复核：得 $W_{\\text{静}}=-\\dfrac{mgs}{2}$，再用 $U_{AC}=W_{\\text{静}}/q$。"
        }
      }
    ],
    closingSummary: ["第一，库仑力沿两点连线，在斜面上必须先做正交分解再列平衡。", "第二，初末速度都为零时动能定理给出重力功与静电力功互为相反数。", "第三，电势差等于静电力做功除以电荷量，符号随做功正负一同保留。"],
    variantQuestion: "若小滑块带负电，还能在 $B$ 点出现加速度为零吗？请说明理由。"
  }
}
