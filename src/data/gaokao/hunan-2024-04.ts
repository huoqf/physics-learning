import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2024_04: GaokaoProblem = {
  id: "prob-2024-hunan-04",
  subject: "physics",
  year: 2024,
  province: "湖南",
  paper: "湖南卷",
  questionNumber: 4,
  totalScore: 4,
  category: "objective-finale",
  questionFormat: "single-choice",
  title: "转动导线各点电势高低比较",
  topic: "magnetism-fields",
  topicLabel: "转动切割磁感线",
  knowledgeIds: ["electricity-4-4"],
  difficulty: 3,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/湖南/2024年高考物理试卷（湖南）（教师版）.pdf",
  sourcePages: "P2–P3",
  diagramId: "prob-2024-hunan-04",
  stem: "如图，有一硬质导线 $Oabc$，其中 $abc$ 是半径为 $R$ 的半圆弧，$b$ 为圆弧的中点，直线段 $Oa$ 长为 $R$ 且垂直于直径 $ac$。该导线在纸面内绕 $O$ 点逆时针转动，导线始终在垂直纸面向里的匀强磁场中。则 $O$、$a$、$b$、$c$ 各点电势关系为（  ）\n\nA. $\\varphi_O>\\varphi_a>\\varphi_b>\\varphi_c$\n\nB. $\\varphi_O<\\varphi_a<\\varphi_b<\\varphi_c$\n\nC. $\\varphi_O>\\varphi_a>\\varphi_b=\\varphi_c$\n\nD. $\\varphi_O<\\varphi_a<\\varphi_b=\\varphi_c$",
  officialAnswer: "C",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 湖南卷教师版 .pdf 文本层核阅（L1 解析）+ 教育考试院公开参考答案交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "转动导体棒动生电动势",
          textbookModule: "选择性必修二 · 法拉第电磁感应定律",
          coreIdea: "长为 $l$ 的棒绕一端以 $\\omega$ 转动，端点电势差 $U=\\frac{1}{2}B\\omega l^2$，方向由左手定则判定。",
          knowledgeId: "electricity-4-4"
        }
      ],
      stitchingPoints: ["把弯曲导线等效为从 $O$ 到各点的直棒，比较各点到 $O$ 的距离：$l_{Oa}=R$，$l_{Ob}=l_{Oc}=\\sqrt{5}R$。"],
      disguises: ["弧线形状并不影响电动势，只取决于两端点到转轴 $O$ 的距离。"]
    },
    conditionTable: [
      {
        signal: "导线绕 $O$ 逆时针转、磁场垂直纸面向里",
        triggeredModel: "左手定则判 $O$ 点电势最高",
        hiddenTrap: "把转动方向判反导致高低颠倒",
        firstAction: "用左手定则确认正电荷受力指向 $O$"
      },
      {
        signal: "$l_{Oa}=R$，$l_{Ob}=l_{Oc}=\\sqrt5R$",
        triggeredModel: "$U=\\frac{1}{2}B\\omega l^2$",
        hiddenTrap: "按弧长而非直线距离比较电动势",
        firstAction: "得 $0<U_{Oa}<U_{Ob}=U_{Oc}$，故 $\\varphi_O>\\varphi_a>\\varphi_b=\\varphi_c$"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "等效直棒长度与电势比较",
        isDecisiveMove: true,
        motivation: "转动切割的动生电动势只由端点到转轴的距离决定，因此把弯曲导线的每一段等效成从 $O$ 出发的转动直棒即可。",
        derivation: "由左手定则，正电荷受洛伦兹力指向 $O$ 点，故 $O$ 点电势最高。\n\n对任一等效转动直棒，$U=\\frac{1}{2}B\\omega l^2$。由几何关系：$l_{Oa}=R$，$l_{Ob}=l_{Oc}=\\sqrt{R^2+(2R)^2}=\\sqrt5R$。\n\n故 $0<U_{Oa}<U_{Ob}=U_{Oc}$，即 $\\varphi_O>\\varphi_a>\\varphi_b=\\varphi_c$，选 C。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "方向",
        prompt: "用左手定则判断正电荷被推向 $O$ 还是远离 $O$？"
      },
      {
        level: 2,
        stage: "等效长度",
        prompt: "转动切割电动势与导线的弧长有关还是与端点到 $O$ 的直线距离有关？"
      },
      {
        level: 3,
        stage: "几何计算",
        prompt: "算出 $Oa$、$Ob$、$Oc$ 三条直线段的长度并比较 $l^2$。"
      }
    ],
    microVariant: {
      title: "微变式：磁场方向改为垂直纸面向外",
      statement: "转动方向不变，磁场反向，四点电势关系如何变化？",
      oralRequirement: "说明电势高低反转。",
      referenceApproach: "$\\varphi_O<\\varphi_a<\\varphi_b=\\varphi_c$，选 D。"
    }
  },
  coachScript: {
    openingMessage: "弯曲导线绕点转动，电动势只看端点到转轴的距离，先判方向再比 $l^2$。",
    checkpoints: [
      {
        id: "cp-1",
        title: "方向判断与等效长度",
        prompt: "$O$ 点电势最高还是最低？$Ob$、$Oc$ 的长度各是多少？",
        expectedKeywords: ["O最高", "√5R"],
        successFeedback: "正确！$O$ 最高，$l_{Ob}=l_{Oc}=\\sqrt5R$。",
        diagnostics: {
          missed_condition: "左手定则判正电荷受力方向。",
          wrong_model: "$U=\\frac12B\\omega l^2$ 中 $l$ 是端点到转轴的距离。",
          tool_conversion_stuck: "由 $Oa=R$、$ac=2R$ 用勾股定理求 $Ob$、$Oc$。",
          calculation_slip: "$R^2+(2R)^2=5R^2$。"
        }
      },
      {
        id: "cp-2",
        title: "电势排序",
        prompt: "比较 $U_{Oa}$ 与 $U_{Ob}$ 后选出正确排序。",
        expectedKeywords: ["φb=φc", "C"],
        successFeedback: "满分！$\\varphi_O>\\varphi_a>\\varphi_b=\\varphi_c$，选 C。",
        diagnostics: {
          missed_condition: "$b$、$c$ 到 $O$ 等距。",
          wrong_model: "电动势与 $l^2$ 成正比。",
          tool_conversion_stuck: "由 $U_{Oa}<U_{Ob}=U_{Oc}$ 推电势。",
          calculation_slip: "$b$ 与 $c$ 电势相等。"
        }
      }
    ],
    closingSummary: ["第一，用左手定则判断 $O$ 点电势最高。", "第二，转动切割电动势 $U=\\frac12B\\omega l^2$，只取决于端点到转轴的距离。", "第三，$l_{Oa}=R<l_{Ob}=l_{Oc}=\\sqrt5R$，故 $\\varphi_O>\\varphi_a>\\varphi_b=\\varphi_c$。"],
    variantQuestion: "若导线绕 $a$ 点转动而非 $O$ 点，各点电势关系会怎样？"
  }
}
