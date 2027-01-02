import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2024_14: GaokaoProblem = {
  id: "prob-2024-shandong-14",
  subject: "physics",
  year: 2024,
  province: "山东",
  paper: "山东卷",
  questionNumber: 14,
  totalScore: 8,
  category: "experiment",
  questionFormat: "experiment",
  title: "铅笔芯电阻率测量与内外接选择",
  topic: "vibration-modern-experiment",
  topicLabel: "测量金属丝的电阻率",
  knowledgeIds: ["experiment-3-1", "experiment-3-5"],
  difficulty: 4,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/山东/2024年高考物理试卷（山东）（教师版）.pdf",
  sourcePages: "P10–P11",
  diagramId: "prob-2024-shandong-14",
  stem: "某学习小组对两种型号铅笔芯的电阻率进行测量。实验器材如下：\n\n学生电源（输出电压 $0\\sim16\\,\\text{V}$）；滑动变阻器（最大阻值 $10\\,\\Omega$，额定电流 $2\\,\\text{A}$）；电压表 $V$（量程 $3\\,\\text{V}$，内阻未知）；电流表 $A$（量程 $3\\,\\text{A}$，内阻未知）；待测铅笔芯 $R$（$X$ 型号、$Y$ 型号）；游标卡尺，螺旋测微器，开关 $S$，单刀双掷开关 $K$，导线若干。\n\n回答以下问题：\n\n(1) 使用螺旋测微器测量铅笔芯直径，某次测量结果如图甲所示，该读数为 $\\underline{\\quad}\\,\\text{mm}$；\n\n(2) 把待测铅笔芯接入图乙所示电路，闭合开关 $S$ 后，将滑动变阻器滑片由最右端向左调节到合适位置，将单刀双掷开关 $K$ 分别掷到 $1$、$2$ 端，观察到电压表示数变化比电流表示数变化更明显，则测量铅笔芯电阻时应将 $K$ 掷到 $\\underline{\\quad}$（填“$1$”或“$2$”）端；\n\n(3) 正确连接电路，得到 $Y$ 型号铅笔芯 $I-U$ 图像如图丙所示，求得电阻 $R_Y=\\underline{\\quad}\\,\\Omega$（保留 3 位有效数字）；采用同样方法得到 $X$ 型号铅笔芯的电阻为 $1.70\\,\\Omega$；\n\n(4) 使用游标卡尺测得 $X$、$Y$ 型号铅笔芯的长度分别为 $40.68\\,\\text{mm}$、$60.78\\,\\text{mm}$，使用螺旋测微器测得 $X$、$Y$ 型号铅笔芯直径近似相等，则 $X$ 型号铅笔芯的电阻率 $\\underline{\\quad}$（填“大于”或“小于”）$Y$ 型号铅笔芯的电阻率。",
  officialAnswer: "(1) 2.450　(2) 1　(3) 1.91　(4) 大于",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 山东卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  targetAnimation: {
    animId: "anim-experiment-resistivity",
    presetParams: {
      L: 60.78,
      d_mm: 2.45,
      wiring: 0,
      R_slider: 10
    },
    presetDescription: "伏安法测电阻率与电流表内外接误差"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "螺旋测微器读数与电阻定律",
          textbookModule: "必修三 · 电阻定律",
          coreIdea: "螺旋测微器读数＝固定刻度＋可动刻度×0.01 mm（估读一位）；$\\rho=\\dfrac{RS}{l}=\\dfrac{R\\pi d^2}{4l}$。",
          knowledgeId: "experiment-3-1",
          animId: "anim-experiment-resistivity",
          animParams: {
            L: 60.78,
            d_mm: 2.45,
            wiring: 0,
            R_slider: 10
          }
        },
        {
          name: "电表试触法选内外接",
          textbookModule: "必修三 · 测量电阻",
          coreIdea: "开关切换时电压表示数变化更明显，说明电流表分压影响大，应改用电流表外接法以避开电流表分压。",
          knowledgeId: "experiment-1-2"
        }
      ],
      stitchingPoints: ["用“示数变化更明显”判断哪种接法引入的误差大，再选外接法；最后把两型号 $R/l$ 的大小关系转化为电阻率大小关系。"],
      disguises: ["把电压变化明显误判为“应采用内接法”；螺旋测微器漏写估读位 $0$。"]
    },
    conditionTable: [
      {
        signal: "切换 $K$ 时电压表示数变化比电流表示数变化更明显",
        triggeredModel: "电流表分压显著，应采用电流表外接法（$K$ 掷 1）",
        hiddenTrap: "把“电压变化明显”理解为电压表分流显著",
        firstAction: "判断电流表内阻不可忽略，故避开电流表分压，选外接法"
      },
      {
        signal: "$R_Y=1.91\\,\\Omega$、$R_X=1.70\\,\\Omega$，$l_X=40.68\\,\\text{mm}$、$l_Y=60.78\\,\\text{mm}$，$d_X\\approx d_Y$",
        triggeredModel: "$\\rho=RS/l$，横截面积近似相等时比较 $R/l$",
        hiddenTrap: "只比较电阻 $R$ 就下结论",
        firstAction: "算 $R_X/l_X\\approx0.0418\\,\\Omega/\\text{mm}>R_Y/l_Y\\approx0.0314\\,\\Omega/\\text{mm}$"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "读数与内外接判断",
        isDecisiveMove: true,
        motivation: "试触法要比较两表示数变化幅度：电压表示数变化明显说明电流表分压影响大，应让电流表外接以避开分压误差，据此判断开关接哪一端。",
        derivation: "螺旋测微器固定刻度 $2\\,\\text{mm}$，可动刻度 $45.0\\times0.01\\,\\text{mm}=0.450\\,\\text{mm}$，读数为 $d=2.450\\,\\text{mm}$。\n\n切换 $K$ 时电压表示数变化更明显，说明电流表分压影响较大，应让电流表外接以避开其分压，故 $K$ 掷到 $1$ 端。"
      },
      {
        id: "step-2",
        title: "由 $I-U$ 图像求 $R_Y$ 并比较电阻率",
        derivation: "取图丙直线上较远两点得 $R_Y=\\dfrac{U}{I}=\\dfrac{2.50\\,\\text{V}}{1.31\\,\\text{A}}\\approx1.91\\,\\Omega$（3 位有效数字）。\n\n由 $\\rho=\\dfrac{RS}{l}$ 且 $S=\\dfrac{\\pi d^2}{4}$、两型号直径近似相等，比较 $\\dfrac{R}{l}$：\n$\\dfrac{R_X}{l_X}=\\dfrac{1.70}{40.68}\\approx0.0418\\,\\Omega/\\text{mm}$，$\\dfrac{R_Y}{l_Y}=\\dfrac{1.91}{60.78}\\approx0.0314\\,\\Omega/\\text{mm}$，故 $\\rho_X>\\rho_Y$，填“大于”。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "读数",
        prompt: "螺旋测微器固定刻度与可动刻度各是多少？别忘估读一位。"
      },
      {
        level: 2,
        stage: "选接法",
        prompt: "电压表示数变化更明显，说明电流表分压还是电压表分流影响大？该选外接还是内接？"
      },
      {
        level: 3,
        stage: "比电阻率",
        prompt: "直径近似相等时，$\\rho$ 与 $R/l$ 是什么关系？分别算 $R_X/l_X$ 与 $R_Y/l_Y$。"
      }
    ],
    microVariant: {
      title: "微变式：若 $X$ 型号长度改为 $60.78\\,\\text{mm}$",
      statement: "两型号直径仍近似相等，$X$ 与 $Y$ 的电阻率大小关系如何？",
      oralRequirement: "口述 $\\rho\\propto R/l$ 的比较方法。",
      referenceApproach: "$R_X/l_X=1.70/60.78<R_Y/l_Y=1.91/60.78$，故 $\\rho_X<\\rho_Y$。"
    }
  },
  coachScript: {
    openingMessage: "这道实验题依次考螺旋测微器读数、试触法选内外接、$I-U$ 图像求电阻与电阻定律比电阻率，四步各自独立。",
    checkpoints: [
      {
        id: "cp-1",
        title: "读数与内外接选择",
        prompt: "螺旋测微器读数是多少？电压变化更明显时 $K$ 掷哪端？",
        expectedKeywords: ["2.450", "1", "外接"],
        successFeedback: "对！读数 $2.450\\,\\text{mm}$，电流表分压显著故外接、掷 1 端。",
        diagnostics: {
          missed_condition: "回看条件表：切换 $K$ 时电压表示数变化比电流表示数变化更明显。",
          wrong_model: "本题应调用：电流表分压显著，应采用电流表外接法（$K$ 掷 1）。",
          tool_conversion_stuck: "第一步先做条件转译：判断电流表内阻不可忽略，故避开电流表分压，选外接法。",
          calculation_slip: "对照条件表末行复核：算 $R_X/l_X\\approx0.0418\\,\\Omega/\\text{mm}>R_Y/l_Y\\approx0.0314\\,\\Omega/\\text{mm}$。"
        }
      },
      {
        id: "cp-2",
        title: "求 $R_Y$ 并比电阻率",
        prompt: "由图丙求得 $R_Y$ 是多少？$\\rho_X$ 与 $\\rho_Y$ 谁大？",
        expectedKeywords: ["1.91", "大于"],
        successFeedback: "正确！$R_Y=1.91\\,\\Omega$，且 $R_X/l_X>R_Y/l_Y$，$\\rho_X$ 大于 $\\rho_Y$。",
        diagnostics: {
          missed_condition: "回看条件表：切换 $K$ 时电压表示数变化比电流表示数变化更明显。",
          wrong_model: "本题应调用：电流表分压显著，应采用电流表外接法（$K$ 掷 1）。",
          tool_conversion_stuck: "第一步先做条件转译：判断电流表内阻不可忽略，故避开电流表分压，选外接法。",
          calculation_slip: "对照条件表末行复核：算 $R_X/l_X\\approx0.0418\\,\\Omega/\\text{mm}>R_Y/l_Y\\approx0.0314\\,\\Omega/\\text{mm}$。"
        }
      }
    ],
    closingSummary: ["第一，螺旋测微器读数要估读到 $0.001\\,\\text{mm}$，末位零不能省略。", "第二，试触时哪只表变化更明显，说明对应电表的分压或分流影响更大，应避开该接法。", "第三，直径相同时 $\\rho\\propto R/l$，必须同时比较电阻与长度。"],
    variantQuestion: "若电流表内阻已知，内外接的选择策略还会一样吗？"
  }
}
