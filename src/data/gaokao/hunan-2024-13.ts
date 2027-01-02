import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2024_13: GaokaoProblem = {
  id: "prob-2024-hunan-13",
  subject: "physics",
  year: 2024,
  province: "湖南",
  paper: "湖南卷",
  questionNumber: 13,
  totalScore: 8,
  category: "free-response",
  questionFormat: "free-response",
  title: "薄壁气球等温膨胀与浮力天平测体积",
  topic: "thermodynamics-optics",
  topicLabel: "理想气体与浮力平衡",
  knowledgeIds: ["thermodynamics-1-1", "thermodynamics-1-2"],
  masterModelId: "model-gas-thermodynamics",
  difficulty: 3,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/湖南/2024年高考物理试卷（湖南）（教师版）.pdf",
  sourcePages: "P11–P12",
  stem: "一个充有空气的薄壁气球，气球内气体压强为 $p$、体积为 $V$。气球内空气可视为理想气体。\n\n（1）若将气球内气体等温膨胀至大气压强 $p_0$，求此时气体的体积 $V_0$（用 $p_0$、$p$ 和 $V$ 表示）；\n\n（2）小赞同学想测量该气球内气体体积 $V$ 的大小，但身边仅有一个电子天平。将气球置于电子天平上，示数为 $m=8.66\\times10^{-3}\\,\\text{kg}$（此时须考虑空气浮力对该示数的影响）。小赞同学查阅资料发现，此时气球内气体压强 $p$ 和体积 $V$ 还满足：$(p-p_0)(V-V_{B0})=C$，其中 $p_0=1.0\\times10^5\\,\\text{Pa}$ 为大气压强，$V_{B0}=0.5\\times10^{-3}\\,\\text{m}^3$ 为气球无张力时的最大容积，$C=18\\,\\text{J}$ 为常数。已知该气球自身质量为 $m_0=8.40\\times10^{-3}\\,\\text{kg}$，外界空气密度为 $\\rho_0=1.3\\,\\text{kg/m}^3$，求气球内气体体积 $V$ 的大小。",
  officialAnswer: "（1）$V_0=\\frac{pV}{p_0}$；（2）$V=5\\times10^{-3}\\,\\text{m}^3$",
  answerAnchorStatus: "official_with_pdf_typo_fixed",
  answerAnchorNote: "基于本地 2024 湖南卷教师版 .pdf 文本层核阅（L1 解析）+ 教育考试院公开参考答案交叉核对 + 独立物理验算；本题原卷无题干配图。本地 PDF 第(2)问答案体积单位误印为 m²，已按官方答案修正为 m³。",
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "玻意耳定律",
          textbookModule: "选择性必修三 · 气体实验定律",
          coreIdea: "等温过程 $pV=p_0V_0$。",
          knowledgeId: "thermodynamics-1-2"
        },
        {
          name: "阿基米德原理与受力平衡",
          textbookModule: "必修一 · 相互作用",
          coreIdea: "天平示数对应支持力 $mg=(m_0+m_{\\text{气}})g-\\rho_0 gV$，其中气球内空气质量 $m_{\\text{气}}=\\rho_0V_0$。",
          knowledgeId: "mechanics-2-2"
        },
        {
          name: "气球张力经验关系",
          textbookModule: "选择性必修三 · 气体实验定律",
          coreIdea: "由题给 $(p-p_0)(V-V_{B0})=C$ 将 $p$ 用 $V$ 表示后联立求解。",
          knowledgeId: "thermodynamics-1-1"
        }
      ],
      stitchingPoints: ["把气球与内部气体看作整体：天平示数少了浮力对应的质量，借助 $V_0=pV/p_0$ 把内部气体质量写成 $\\rho_0V_0$，再与题给关系联立。"],
      disguises: ["电子天平示数不是气球真实质量，必须计入排开外界空气的浮力。"]
    },
    conditionTable: [
      {
        signal: "等温膨胀至大气压 $p_0$",
        triggeredModel: "$V_0=\\frac{pV}{p_0}$，内部气体质量 $m_{\\text{气}}=\\rho_0V_0$",
        hiddenTrap: "直接把球内气体密度当作外界密度 $\\rho_0$",
        firstAction: "先等温折算到 $p_0$ 再用外界密度求球内气体质量"
      },
      {
        signal: "天平示数 $m$ 已受空气浮力影响",
        triggeredModel: "$mg+\\rho_0 gV=(m_0+m_{\\text{气}})g$",
        hiddenTrap: "漏掉排开体积 $V$ 对应的浮力",
        firstAction: "代入 $m_{\\text{气}}=\\rho_0pV/p_0$ 与 $(p-p_0)(V-V_{B0})=C$ 联立"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "等温折算与浮力平衡方程",
        derivation: "（1）等温过程由玻意耳定律 $pV=p_0V_0$，得\n$$V_0=\\frac{pV}{p_0}$$\n\n（2）气球内气体在压强 $p_0$ 时体积为 $V_0$，质量为 $m_{\\text{气}}=\\rho_0V_0=\\rho_0\\frac{pV}{p_0}$。对气球及内部气体整体受力平衡（天平支持力为 $mg$）：\n$$mg+\\rho_0 gV = m_0g + m_{\\text{气}}g$$\n即 $m+\\rho_0V=m_0+\\rho_0\\frac{pV}{p_0}$。"
      },
      {
        id: "step-2",
        title: "联立题给关系求 V",
        isDecisiveMove: true,
        motivation: "平衡方程中含未知压强 $p$，需用题给经验关系 $(p-p_0)(V-V_{B0})=C$ 消去 $p$ 才能解出 $V$。",
        derivation: "由上式得 $p-p_0=\\frac{p_0(m-m_0)}{\\rho_0V}$。\n又由 $(p-p_0)(V-V_{B0})=C$ 消去 $p-p_0$，代入 $p_0=1.0\\times10^5\\,\\text{Pa}$、$m-m_0=0.26\\times10^{-3}\\,\\text{kg}$、$\\rho_0=1.3\\,\\text{kg/m}^3$、$V_{B0}=0.5\\times10^{-3}\\,\\text{m}^3$、$C=18\\,\\text{J}$：\n$$\\frac{p_0(m-m_0)}{\\rho_0V}(V-V_{B0})=C$$\n左边系数 $\\frac{1.0\\times10^5\\times0.26\\times10^{-3}}{1.3}=20$，故 $20\\frac{V-V_{B0}}{V}=18$，解得 $V=10V_{B0}=5\\times10^{-3}\\,\\text{m}^3$。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "等温折算",
        prompt: "用玻意耳定律把球内气体折算到压强 $p_0$ 时的体积 $V_0$，球内气体质量如何表示？"
      },
      {
        level: 2,
        stage: "浮力平衡",
        prompt: "天平示数对应的支持力加上浮力，等于气球自身重力加内部气体重力，写出方程。"
      },
      {
        level: 3,
        stage: "消元",
        prompt: "平衡方程里还有 $p$，如何借助 $(p-p_0)(V-V_{B0})=C$ 消去它？"
      }
    ],
    microVariant: {
      title: "微变式：忽略空气浮力",
      statement: "若错误地忽略空气浮力，算出的气球内气体体积会偏大还是偏小？",
      oralRequirement: "说明天平示数偏小的后果。",
      referenceApproach: "忽略浮力会把天平示数当成真实总重，从而低估球内气体质量与体积，结果偏小。"
    }
  },
  coachScript: {
    openingMessage: "天平称气球必须计入浮力，借助等温折算把球内气体质量写成体积的函数，再联立题给经验式。",
    checkpoints: [
      {
        id: "cp-1",
        title: "等温折算与受力平衡",
        prompt: "$V_0$ 是多少？写出含浮力的天平示数平衡方程。",
        expectedKeywords: ["pV/p0", "ρ0V", "浮力"],
        successFeedback: "正确！$V_0=pV/p_0$，$mg+\\rho_0gV=(m_0+m_{\\text{气}})g$。",
        diagnostics: {
          missed_condition: "气球排开外界空气体积为 $V$。",
          wrong_model: "玻意耳定律 $pV=p_0V_0$。",
          tool_conversion_stuck: "球内气体质量 $m_{\\text{气}}=\\rho_0V_0$。",
          calculation_slip: "注意 $m$ 是天平示数而非真实质量。"
        }
      },
      {
        id: "cp-2",
        title: "消元求体积",
        prompt: "联立 $(p-p_0)(V-V_{B0})=C$ 求 $V$，结果是多少？",
        expectedKeywords: ["5×10^-3", "20"],
        successFeedback: "满分！$V=5\\times10^{-3}\\,\\text{m}^3$。",
        diagnostics: {
          missed_condition: "平衡方程含 $p$，须用经验关系消去。",
          wrong_model: "由平衡式解得 $p-p_0=p_0(m-m_0)/(\\rho_0V)$。",
          tool_conversion_stuck: "先算系数 $p_0(m-m_0)/\\rho_0=20$。",
          calculation_slip: "$20(V-V_{B0})/V=18$ 得 $V=10V_{B0}$。"
        }
      }
    ],
    closingSummary: ["第一，等温折算由玻意耳定律得 $V_0=pV/p_0$，球内气体质量为 $\\rho_0V_0$。", "第二，天平示数须计入空气浮力：$mg+\\rho_0gV=(m_0+m_{\\text{气}})g$。", "第三，联立题给 $(p-p_0)(V-V_{B0})=C$ 消去 $p$，解得 $V=5\\times10^{-3}\\,\\text{m}^3$。"],
    variantQuestion: "若外界空气密度 $\\rho_0$ 增大，同一气球的电子天平示数会变大还是变小？"
  }
}
