import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2024_16: GaokaoProblem = {
  id: "prob-2024-shandong-16",
  subject: "physics",
  year: 2024,
  province: "山东",
  paper: "山东卷",
  questionNumber: 16,
  totalScore: 8,
  category: "free-response",
  questionFormat: "free-response",
  title: "青铜汲酒器等温气体与压强平衡",
  topic: "thermodynamics-optics",
  topicLabel: "玻意耳定律与液柱压强平衡",
  knowledgeIds: ["thermodynamics-2-1", "thermodynamics-2-2"],
  difficulty: 5,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/山东/2024年高考物理试卷（山东）（教师版）.pdf",
  sourcePages: "P13",
  diagramId: "prob-2024-shandong-16",
  stem: "图甲为战国时期青铜汲酒器，根据其原理制作了由中空圆柱形长柄和储液罐组成的汲液器，如图乙所示。长柄顶部封闭，横截面积 $S_1=1.0\\,\\text{cm}^2$，长度 $H=100.0\\,\\text{cm}$，侧壁有一小孔 $A$。储液罐的横截面积 $S_2=90.0\\,\\text{cm}^2$，高度 $h=20.0\\,\\text{cm}$，罐底有一小孔 $B$。汲液时，将汲液器竖直浸入液体，液体从孔 $B$ 进入，空气由孔 $A$ 排出；当内外液面相平时，长柄浸入液面部分的长度为 $x$；堵住孔 $A$，缓慢地将汲液器竖直提出液面，储液罐内刚好储满液体。已知液体密度 $\\rho=1.0\\times10^3\\,\\text{kg/m}^3$，重力加速度大小 $g=10\\,\\text{m/s}^2$，大气压 $p_0=1.0\\times10^5\\,\\text{Pa}$。整个过程温度保持不变，空气可视为理想气体，忽略器壁厚度。\n\n(1) 求 $x$；\n\n(2) 松开孔 $A$，从外界进入压强为 $p_0$、体积为 $V$ 的空气，使满储液罐中液体缓缓流出，堵住孔 $A$，稳定后罐中恰好剩余一半的液体，求 $V$。",
  officialAnswer: "(1) $x=2\\,\\text{cm}$　(2) $V=8.92\\times10^{-4}\\,\\text{m}^3$",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 山东卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  targetAnimation: {
    animId: "anim-gas-laws",
    presetParams: {
      mode: 0,
      T: 300,
      V: 1
    },
    presetDescription: "等温过程压强与体积关系"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "玻意耳定律（等温变化）",
          textbookModule: "选择性必修三 · 气体实验定律",
          coreIdea: "温度不变时 $p_1V_1=p_2V_2$；封闭气体体积由长柄内气柱长度乘 $S_1$ 表示。",
          knowledgeId: "thermodynamics-2-1",
          animId: "anim-gas-laws",
          animParams: {
            mode: 0,
            T: 300,
            V: 1
          }
        },
        {
          name: "液体静力平衡与压强传递",
          textbookModule: "选择性必修三 · 封闭气体压强的确定（液柱平衡法）",
          coreIdea: "孔 $B$ 处内外压强相等给出 $p+\\rho g h_{\\text{液柱}}=p_0$，据此定封闭气体压强。",
          knowledgeId: "thermodynamics-2-2"
        }
      ],
      stitchingPoints: ["第 (1) 问用“内外液面相平”定初态压强为 $p_0$、初态气柱长 $H-x$，再用提出后罐满时 $p_2=p_0-\\rho gh$ 与气柱长 $H$ 列玻意耳定律；第 (2) 问把进入的外界气体与原有气体合并作等温状态方程。"],
      disguises: ["把提出后封闭气体压强写成 $p_0+\\rho gh$；把气柱长度误写成 $H+h$。"]
    },
    conditionTable: [
      {
        signal: "内外液面相平时堵住 $A$，气柱长 $H-x$、压强 $p_1=p_0$",
        triggeredModel: "$p_0(H-x)S_1=p_2HS_1$",
        hiddenTrap: "把孔 $A$ 堵住时气柱长度写成 $x$",
        firstAction: "明确初态气柱为长柄未浸入部分 $H-x$"
      },
      {
        signal: "提出后罐内刚好储满液体，液面到罐底高度 $h$",
        triggeredModel: "$p_2+\\rho gh=p_0$",
        hiddenTrap: "把封闭气体压强写成 $p_0+\\rho gh$",
        firstAction: "由孔 $B$ 处内外压强相等得 $p_2=p_0-\\rho gh=9.8\\times10^4\\,\\text{Pa}$"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "等温方程求浸入长度 x",
        derivation: "内外液面相平时堵住孔 $A$，封闭气体压强 $p_1=p_0$，体积 $V_1=(H-x)S_1$。\n\n提出液面后储液罐刚好储满，孔 $B$ 处压强平衡给出 $p_2+\\rho gh=p_0$，故 $p_2=p_0-\\rho gh=1.0\\times10^5-1.0\\times10^3\\times10\\times0.20=9.8\\times10^4\\,\\text{Pa}$，此时气柱充满长柄，$V_2=HS_1$。\n\n由玻意耳定律 $p_0(H-x)S_1=p_2HS_1$，得 $1.0\\times10^5(1.00-x)=9.8\\times10^4\\times1.00$，解得 $x=0.02\\,\\text{m}=2\\,\\text{cm}$。"
      },
      {
        id: "step-2",
        title: "合并气体等温方程求进入体积 V",
        isDecisiveMove: true,
        motivation: "放气过程以进入的气体与罐内原有气体整体为研究对象，等温下列出 pV 守恒，各部分压强由液面高度差确定，避免分段漏算气体。",
        derivation: "放气后罐中剩一半液体，封闭气体由长柄内 $HS_1$ 与罐内上半部分 $\\dfrac h2S_2$ 组成，压强 $p_3+\\rho g\\dfrac h2=p_0$，故 $p_3=1.0\\times10^5-1.0\\times10^3\\times10\\times0.10=9.9\\times10^4\\,\\text{Pa}$。\n\n以进入的气体与原有气体整体为研究对象，等温过程满足 $p_0V+p_2HS_1=p_3\\left(HS_1+\\dfrac h2S_2\\right)$。\n\n代入 $S_1=1.0\\times10^{-4}\\,\\text{m}^2$、$S_2=9.0\\times10^{-3}\\,\\text{m}^2$、$H=1.00\\,\\text{m}$、$h/2=0.10\\,\\text{m}$：\n$p_2HS_1=9.8\\times10^4\\times1.0\\times10^{-4}=9.8\\,\\text{J}$，\n$p_3\\left(HS_1+\\dfrac h2S_2\\right)=9.9\\times10^4\\times(1.0\\times10^{-4}+9.0\\times10^{-4})=99\\,\\text{J}$，\n故 $1.0\\times10^5V=99-9.8=89.2\\,\\text{J}$，得 $V=8.92\\times10^{-4}\\,\\text{m}^3$。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "定初态",
        prompt: "内外液面相平时堵住 $A$，封闭气体压强与体积各是多少？"
      },
      {
        level: 2,
        stage: "定末态压强",
        prompt: "罐内储满液体时，由孔 $B$ 处压强平衡求 $p_2$。"
      },
      {
        level: 3,
        stage: "合并气体",
        prompt: "第 (2) 问把进入的空气与原有气体一起作为研究对象，写出等温方程。"
      }
    ],
    microVariant: {
      title: "微变式：若大气压降为 $0.9p_0$",
      statement: "在同样几何条件下，提出的液体柱高度还能保持 $h=20\\,\\text{cm}$ 吗？",
      oralRequirement: "口述 $p_2=p_0-\\rho gh$ 必须大于零的约束。",
      referenceApproach: "需 $p_0>\\rho gh=2.0\\times10^3\\,\\text{Pa}$，而 $0.9p_0=9.0\\times10^4\\,\\text{Pa}$ 仍远大于 $\\rho gh$，故仍可保持。"
    }
  },
  coachScript: {
    openingMessage: "汲酒器本质是“等温封闭气体 + 孔口液体静力平衡”，每一步都先定气体压强再列玻意耳定律。",
    checkpoints: [
      {
        id: "cp-1",
        title: "求浸入长度 x",
        prompt: "初态气柱长度与压强是什么？提出后 $p_2$ 是多少？由等温方程求 $x$。",
        expectedKeywords: ["p0", "9.8×10⁴", "2 cm"],
        successFeedback: "对！$p_2=p_0-\\rho gh=9.8\\times10^4\\,\\text{Pa}$，$p_0(H-x)=p_2H$，得 $x=2\\,\\text{cm}$。",
        diagnostics: {
          missed_condition: "回看条件表：内外液面相平时堵住 $A$，气柱长 $H-x$、压强 $p_1=p_0$。",
          wrong_model: "本题应调用：$p_0(H-x)S_1=p_2HS_1$。",
          tool_conversion_stuck: "第一步先做条件转译：明确初态气柱为长柄未浸入部分 $H-x$。",
          calculation_slip: "对照条件表末行复核：由孔 $B$ 处内外压强相等得 $p_2=p_0-\\rho gh=9.8\\times10^4\\,\\text{Pa}$。"
        }
      },
      {
        id: "cp-2",
        title: "合并气体求 V",
        prompt: "剩余半罐液体时 $p_3$ 是多少？对全部气体列等温方程求 $V$。",
        expectedKeywords: ["9.9×10⁴", "8.92"],
        successFeedback: "正确！$p_3=9.9\\times10^4\\,\\text{Pa}$，得 $V=8.92\\times10^{-4}\\,\\text{m}^3$。",
        diagnostics: {
          missed_condition: "回看条件表：内外液面相平时堵住 $A$，气柱长 $H-x$、压强 $p_1=p_0$。",
          wrong_model: "本题应调用：$p_0(H-x)S_1=p_2HS_1$。",
          tool_conversion_stuck: "第一步先做条件转译：明确初态气柱为长柄未浸入部分 $H-x$。",
          calculation_slip: "对照条件表末行复核：由孔 $B$ 处内外压强相等得 $p_2=p_0-\\rho gh=9.8\\times10^4\\,\\text{Pa}$。"
        }
      }
    ],
    closingSummary: ["第一，孔 $B$ 处液体内外压强相等给出封闭气体压强 $p=p_0-\\rho gh_{\\text{液柱}}$。", "第二，缓慢过程温度不变，同一部分封闭气体满足 $p_1V_1=p_2V_2$。", "第三，有外界气体进入时，把进入气体与原有气体合并为一个等温系统列方程。"],
    variantQuestion: "若提出速度过快导致气体温度升高而不是等温，储液罐还能刚好储满吗？"
  }
}
