import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2024_14: GaokaoProblem = {
  id: "prob-2024-guangdong-14",
  subject: "physics",
  year: 2024,
  province: "广东",
  paper: "广东卷",
  questionNumber: 14,
  totalScore: 13,
  category: "free-response",
  questionFormat: "free-response",
  title: "安全带敏感球斜面临界与安全气囊动量定理",
  topic: "kinematics-dynamics",
  topicLabel: "牛顿定律与动量定理",
  knowledgeIds: ["mechanics-2-4", "mechanics-5-2"],
  masterModelId: "model-block-board",
  difficulty: 3,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/广东/2024年高考物理试卷（广东）（教师版）.pdf",
  sourcePages: "P12–P14",
  diagramId: "prob-2024-guangdong-14",
  stem: "汽车的安全带和安全气囊是有效保护乘客的装置。\n\n（1）安全带能通过感应车的加速度自动锁定，其原理的简化模型如图甲所示。在水平路面上刹车的过程中，敏感球由于惯性沿底座斜面上滑直到与车达到共同的加速度 $a$，同时顶起敏感臂，使之处于水平状态，并卡住卷轴外齿轮，锁定安全带。此时敏感臂对敏感球的压力大小为 $F_N$，敏感球的质量为 $m$，重力加速度为 $g$。忽略敏感球受到的摩擦力。求斜面倾角的正切值 $\\tan\\theta$。\n\n（2）如图乙所示，在安全气囊的性能测试中，可视为质点的头锤从离气囊表面高度为 $H$ 处做自由落体运动，与正下方的气囊发生碰撞。以头锤到气囊表面为计时起点，气囊对头锤竖直方向作用力 $F$ 随时间 $t$ 的变化规律，可近似用图丙所示的图像描述。已知头锤质量 $M=30\\,\\text{kg}$，$H=3.2\\,\\text{m}$，重力加速度大小取 $g=10\\,\\text{m/s}^2$。求：\n①碰撞过程中 $F$ 的冲量大小和方向；\n②碰撞结束后头锤上升的最大高度。",
  officialAnswer: "（1）$\\tan\\theta=\\frac{ma}{mg+F_N}$；（2）① $330\\,\\text{N}\\cdot\\text{s}$，方向竖直向上；② $0.2\\,\\text{m}$",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 广东卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  targetAnimation: {
    animId: "anim-impulse-concept",
    presetParams: {
      F: 6600,
      t_duration: 0.1,
      FMax: 6600,
      t_total: 0.1,
      forceType: 1
    },
    presetDescription: "三角形 F-t 图像的面积即冲量"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "斜面支持力分解与牛顿第二定律",
          textbookModule: "必修一 · 牛顿运动定律",
          coreIdea: "敏感球受重力、敏感臂向下压力 $F_N$ 与斜面支持力 $N$：水平 $N\\sin\\theta=ma$，竖直 $N\\cos\\theta=mg+F_N$。",
          knowledgeId: "mechanics-2-4"
        },
        {
          name: "$F-t$ 图像面积求冲量与动量定理",
          textbookModule: "选择性必修一 · 动量定理",
          coreIdea: "$I_F$ 等于 $F-t$ 图线与时间轴围成的面积；合冲量等于动量变化量。",
          knowledgeId: "mechanics-5-2"
        }
      ],
      stitchingPoints: ["第（1）问两方向方程相除消去 $N$；第（2）问先用三角形面积求气囊冲量，再叠加重力冲量用动量定理求反弹速度。"],
      disguises: ["气囊冲量 $I_F$ 不是合冲量，动量定理中必须计入碰撞期间的重力冲量 $Mg\\Delta t$。"]
    },
    conditionTable: [
      {
        signal: "敏感球与车共同加速度 $a$，敏感臂水平压球向下 $F_N$",
        triggeredModel: "$N\\sin\\theta=ma$，$N\\cos\\theta=mg+F_N$",
        hiddenTrap: "漏掉敏感臂对球的向下压力",
        firstAction: "两式相除得 $\\tan\\theta=\\frac{ma}{mg+F_N}$"
      },
      {
        signal: "图丙三角形 $F-t$ 图，底 $0.1\\,\\text{s}$、高 $6600\\,\\text{N}$",
        triggeredModel: "$I_F=\\frac{1}{2}\\times0.1\\times6600=330\\,\\text{N}\\cdot\\text{s}$",
        hiddenTrap: "把 $I_F$ 直接当成合冲量求反弹速度",
        firstAction: "列动量定理 $I_F-Mg\\Delta t=Mv-(-Mv_0)$"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "敏感球斜面受力分解",
        derivation: "设底座斜面对敏感球的支持力为 $N$。以水平方向（指向刹车减速方向）与竖直方向列牛顿第二定律：\n$$N\\sin\\theta = ma,\\qquad N\\cos\\theta = mg+F_N$$\n两式相除消去 $N$：\n$$\\tan\\theta = \\frac{ma}{mg+F_N}$$"
      },
      {
        id: "step-2",
        title: "气囊冲量与反弹最大高度",
        isDecisiveMove: true,
        motivation: "图线面积只给出气囊作用力的冲量，头锤在碰撞过程中还受重力；必须用合冲量（$I_F-Mg\\Delta t$）列动量定理才能得到正确的反弹速度。",
        derivation: "①由 $F-t$ 图像面积：\n$$I_F=\\frac{1}{2}\\times0.1\\times6600\\,\\text{N}\\cdot\\text{s}=330\\,\\text{N}\\cdot\\text{s}$$\n方向竖直向上。\n\n②头锤落到气囊前的速度大小：\n$$v_0=\\sqrt{2gH}=\\sqrt{2\\times10\\times3.2}=8\\,\\text{m/s}$$\n取竖直向上为正，碰撞过程应用动量定理：\n$$I_F-Mg\\Delta t = Mv - (-Mv_0)$$\n代入 $330-30\\times10\\times0.1=30v+30\\times8$，得 $v=2\\,\\text{m/s}$。\n\n反弹后做竖直上抛，最大高度：\n$$h=\\frac{v^2}{2g}=\\frac{2^2}{2\\times10}=0.2\\,\\text{m}$$"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "受力分析",
        prompt: "敏感球受哪三个力？沿水平与竖直方向分别列什么方程？"
      },
      {
        level: 2,
        stage: "冲量面积",
        prompt: "$F-t$ 图线与时间轴围成的三角形面积是多少？它代表谁的冲量？"
      },
      {
        level: 3,
        stage: "动量定理符号",
        prompt: "碰撞期间重力冲量要不要算？取向上为正写出 $I_F-Mg\\Delta t=Mv+Mv_0$。"
      }
    ],
    microVariant: {
      title: "微变式：若气囊作用时间加倍而冲量不变",
      statement: "气囊缓冲时间变为 $0.2\\,\\text{s}$、图线面积仍为 $330\\,\\text{N}\\cdot\\text{s}$，反弹最大高度如何变化？",
      oralRequirement: "分析重力冲量的影响。",
      referenceApproach: "重力冲量增大为 $60\\,\\text{N}\\cdot\\text{s}$，合冲量减小，反弹速度与最大高度都减小。"
    }
  },
  coachScript: {
    openingMessage: "安全带考斜面受力分解，安全气囊考 $F-t$ 面积与动量定理，关键是碰撞时别忘了重力冲量。",
    checkpoints: [
      {
        id: "cp-1",
        title: "敏感球受力与 tan θ",
        prompt: "敏感球受哪三个力？沿水平、竖直列方程并求 $\\tan\\theta$。",
        expectedKeywords: ["Nsinθ=ma", "mg+FN", "ma/(mg+FN)"],
        successFeedback: "正确！$\\tan\\theta=\\frac{ma}{mg+F_N}$。",
        diagnostics: {
          missed_condition: "敏感臂对敏感球有向下压力 $F_N$。",
          wrong_model: "斜面支持力 $N$ 的水平分量提供加速度。",
          tool_conversion_stuck: "两方向方程相除消去 $N$。",
          calculation_slip: "竖直分量平衡 $mg+F_N$。"
        }
      },
      {
        id: "cp-2",
        title: "F-t 面积与反弹高度",
        prompt: "气囊冲量是多少？用动量定理（含重力冲量）求反弹速度与最大高度。",
        expectedKeywords: ["330", "2", "0.2"],
        successFeedback: "满分！$I_F=330\\,\\text{N}\\cdot\\text{s}$，$v=2\\,\\text{m/s}$，$h=0.2\\,\\text{m}$。",
        diagnostics: {
          missed_condition: "碰撞时头锤仍受重力。",
          wrong_model: "合冲量等于动量变化量。",
          tool_conversion_stuck: "先由 $v_0=\\sqrt{2gH}=8\\,\\text{m/s}$ 定碰前速度。",
          calculation_slip: "$330-30=30(v+8)$ 得 $v=2$。"
        }
      }
    ],
    closingSummary: ["第一，敏感球受重力、敏感臂压力与斜面支持力，两方向方程相除得 $\\tan\\theta=ma/(mg+F_N)$。", "第二，$F-t$ 图像面积给出气囊冲量 $330\\,\\text{N}\\cdot\\text{s}$，方向竖直向上。", "第三，动量定理须叠加重力冲量，解得反弹速度 $2\\,\\text{m/s}$、最大高度 $0.2\\,\\text{m}$。"],
    variantQuestion: "若头锤下落高度 $H$ 增大一倍，气囊冲量不变，反弹高度会如何变化？"
  }
}
