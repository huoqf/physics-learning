import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2024_12: GaokaoProblem = {
  id: "prob-2024-hunan-12",
  subject: "physics",
  year: 2024,
  province: "湖南",
  paper: "湖南卷",
  questionNumber: 12,
  totalScore: 9,
  category: "experiment",
  questionFormat: "experiment",
  title: "失重环境下弹簧振子动力学测质量",
  topic: "vibration-modern-experiment",
  topicLabel: "弹簧振子与实验数据处理",
  knowledgeIds: ["experiment-1-2", "vibration-1-2"],
  difficulty: 3,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/湖南/2024年高考物理试卷（湖南）（教师版）.pdf",
  sourcePages: "P9–P11",
  diagramId: "prob-2024-hunan-12",
  stem: "在太空，物体完全失重，用天平无法测量质量。如图 a，某同学设计了一个动力学方法测量物体质量的实验方案，主要实验仪器包括：气垫导轨、滑块、轻弹簧、标准砝码、光电计时器和待测物体，主要步骤如下：\n\n（1）调平气垫导轨，将弹簧左端连接气垫导轨左端，右端连接滑块；\n\n（2）将滑块拉至离平衡位置 $20\\,\\text{cm}$ 处由静止释放，滑块第 1 次经过平衡位置处开始计时，第 21 次经过平衡位置时停止计时，由此测得弹簧振子的振动周期 $T$；\n\n（3）将质量为 $m$ 的砝码固定在滑块上，重复步骤（2）；\n\n（4）依次增加砝码质量 $m$，测出对应的周期 $T$，实验数据如下表所示，在图中绘制 $T^2-m$ 关系图线：\n\n| $m/\\text{kg}$ | $T/\\text{s}$ | $T^2/\\text{s}^2$ |\n| --- | --- | --- |\n| 0.000 | 0.632 | 0.399 |\n| 0.050 | 0.775 | 0.601 |\n| 0.100 | 0.893 | 0.797 |\n| 0.150 | 1.001 | 1.002 |\n| 0.200 | 1.105 | 1.221 |\n| 0.250 | 1.175 | 1.381 |\n\n（5）由 $T^2-m$ 图像可知，弹簧振子振动周期的平方与砝码质量的关系是____（填“线性的”或“非线性的”）；\n\n（6）取下砝码后，将待测物体固定在滑块上，测量周期并得到 $T^2=0.880\\,\\text{s}^2$，则待测物体质量是____$\\,\\text{kg}$（保留 3 位有效数字）；\n\n（7）若换一个质量较小的滑块重做上述实验，所得 $T^2-m$ 图线与原图线相比将沿纵轴____移动（填“正方向”“负方向”或“不”）。",
  officialAnswer: "（4）描点连线见解析；（5）线性的；（6）$0.120\\,\\text{kg}$；（7）负方向",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 湖南卷教师版 .pdf 文本层核阅（L1 解析）+ 教育考试院公开参考答案交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "弹簧振子周期公式",
          textbookModule: "选择性必修一 · 简谐运动",
          coreIdea: "$T=2\\pi\\sqrt{\\frac{M}{k}}$，故 $T^2=\\frac{4\\pi^2}{k}(M_{\\text{滑块}}+m)$。",
          knowledgeId: "vibration-1-2"
        },
        {
          name: "线性图像斜率与截距",
          textbookModule: "必修一 · 实验数据处理",
          coreIdea: "$T^2-m$ 为直线，横轴截距对应 $-M_{\\text{滑块}}$，由 $T^2=0.880\\,\\text{s}^2$ 读横坐标得待测质量。",
          knowledgeId: "experiment-1-2"
        }
      ],
      stitchingPoints: ["周期平方与总质量成正比，减去滑块质量后与砝码质量成线性关系；换更轻滑块时截距减小，图线整体下移。"],
      disguises: ["太空中完全失重看似“没有重力”，但弹簧振子周期由惯性与劲度系数决定，与重力无关，实验仍成立。"]
    },
    conditionTable: [
      {
        signal: "$T^2=\\frac{4\\pi^2}{k}(M_{\\text{滑块}}+m)$",
        triggeredModel: "$T^2$ 与 $m$ 成线性关系",
        hiddenTrap: "误以为失重使弹簧振子无法振动",
        firstAction: "由表格数据描点得直线，判断为线性的"
      },
      {
        signal: "$T^2=0.880\\,\\text{s}^2$，滑块换轻",
        triggeredModel: "在直线上读 $m$；新直线截距 $\\frac{4\\pi^2M'}{k}$ 变小",
        hiddenTrap: "把 $T^2$ 直接当成待测物体质量对应的增量",
        firstAction: "读图得 $m=0.120\\,\\text{kg}$；滑块变轻则图线沿纵轴负方向移动"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "建立线性模型并读待测质量",
        derivation: "由 $T=2\\pi\\sqrt{\\frac{M_{\\text{滑块}}+m}{k}}$ 得\n$$T^2=\\frac{4\\pi^2}{k}m+\\frac{4\\pi^2M_{\\text{滑块}}}{k}$$\n故 $T^2$ 与 $m$ 为线性关系。由表中数据描点连线，在直线上找到 $T^2=0.880\\,\\text{s}^2$ 对应横坐标 $m=0.120\\,\\text{kg}$，即待测物体质量为 $0.120\\,\\text{kg}$。"
      },
      {
        id: "step-2",
        title: "换轻滑块的图线平移",
        isDecisiveMove: true,
        motivation: "斜率由弹簧劲度系数 $k$ 决定、与滑块质量无关，滑块质量只改变纵轴截距，因此图线是整体平移而非转动。",
        derivation: "斜率 $\\frac{4\\pi^2}{k}$ 不变，纵截距 $\\frac{4\\pi^2M_{\\text{滑块}}}{k}$ 正比于滑块质量。换用质量较小的滑块时截距减小，图线沿纵轴负方向移动。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "周期公式",
        prompt: "写出弹簧振子周期 $T$ 与总质量 $M$、劲度系数 $k$ 的关系，并平方。"
      },
      {
        level: 2,
        stage: "斜率与截距",
        prompt: "$T^2-m$ 图线的斜率和纵截距分别由哪些量决定？"
      },
      {
        level: 3,
        stage: "读图与平移",
        prompt: "$T^2=0.880\\,\\text{s}^2$ 对应横坐标是多少？滑块变轻时斜率变不变、截距怎么变？"
      }
    ],
    microVariant: {
      title: "微变式：弹簧劲度系数加倍",
      statement: "若换用劲度系数加倍的弹簧，$T^2-m$ 图线斜率如何变化？",
      oralRequirement: "口述斜率表达式。",
      referenceApproach: "斜率 $4\\pi^2/k$ 减半。"
    }
  },
  coachScript: {
    openingMessage: "失重环境下弹簧振子仍能振动，把周期平方写成砝码质量的一次函数，斜率与截距各司其职。",
    checkpoints: [
      {
        id: "cp-1",
        title: "线性关系与待测质量",
        prompt: "由 $T=2\\pi\\sqrt{M/k}$ 写出 $T^2-m$ 关系式，并由 $T^2=0.880$ 读出待测质量。",
        expectedKeywords: ["线性的", "0.120"],
        successFeedback: "正确！线性关系，$m=0.120\\,\\text{kg}$。",
        diagnostics: {
          missed_condition: "总质量为滑块质量加砝码质量。",
          wrong_model: "$T^2=4\\pi^2(M+m)/k$。",
          tool_conversion_stuck: "在拟合直线上找 $T^2=0.880$ 对应的横坐标。",
          calculation_slip: "保留 3 位有效数字为 0.120。"
        }
      },
      {
        id: "cp-2",
        title: "换轻滑块的平移",
        prompt: "换较轻滑块后，斜率变不变？图线沿纵轴哪个方向移动？",
        expectedKeywords: ["斜率不变", "负方向"],
        successFeedback: "满分！斜率不变、截距减小，沿纵轴负方向移动。",
        diagnostics: {
          missed_condition: "斜率只由弹簧劲度系数决定。",
          wrong_model: "截距正比于滑块质量。",
          tool_conversion_stuck: "比较 $M_{\\text{滑块}}$ 变小对截距的影响。",
          calculation_slip: "截距变小即图线下移。"
        }
      }
    ],
    closingSummary: ["第一，失重不影响弹簧振子周期，$T^2=4\\pi^2(M_{\\text{滑块}}+m)/k$ 与砝码质量成线性关系。", "第二，在 $T^2-m$ 直线上由 $T^2=0.880\\,\\text{s}^2$ 读得待测物体质量 $0.120\\,\\text{kg}$。", "第三，换轻滑块只减小纵截距、不改变斜率，故图线沿纵轴负方向平移。"],
    variantQuestion: "若采用第 1 次与第 11 次经过平衡位置之间计时，时间间隔对应几个周期？"
  }
}
