import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2024_13: GaokaoProblem = {
  id: "prob-2024-shandong-13",
  subject: "physics",
  year: 2024,
  province: "山东",
  paper: "山东卷",
  questionNumber: 13,
  totalScore: 6,
  category: "experiment",
  questionFormat: "experiment",
  title: "气垫导轨碰撞验证动量守恒",
  topic: "energy-momentum",
  topicLabel: "验证动量守恒定律",
  knowledgeIds: ["experiment-2-3", "mechanics-8-4"],
  difficulty: 3,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/山东/2024年高考物理试卷（山东）（教师版）.pdf",
  sourcePages: "P9–P10",
  diagramId: "prob-2024-shandong-13",
  stem: "在第四次“天宫课堂”中，航天员演示了动量守恒实验。受此启发，某同学使用如图甲所示的装置进行了碰撞实验，气垫导轨两端分别安装 $a$、$b$ 两个位移传感器，$a$ 测量滑块 $A$ 与它的距离 $x_A$，$b$ 测量滑块 $B$ 与它的距离 $x_B$。部分实验步骤如下：\n\n①测量两个滑块的质量，分别为 $200.0\\,\\text{g}$ 和 $400.0\\,\\text{g}$；\n\n②接通气源，调整气垫导轨水平；\n\n③拨动两滑块，使 $A$、$B$ 均向右运动；\n\n④导出传感器记录的数据，绘制 $x_A$、$x_B$ 随时间变化的图像，分别如图乙、图丙所示。\n\n回答以下问题：\n\n(1) 从图像可知两滑块在 $t=\\underline{\\quad}\\,\\text{s}$ 时发生碰撞；\n\n(2) 滑块 $B$ 碰撞前的速度大小 $v=\\underline{\\quad}\\,\\text{m/s}$（保留 2 位有效数字）；\n\n(3) 通过分析，得出质量为 $200.0\\,\\text{g}$ 的滑块是 $\\underline{\\quad}$（填“$A$”或“$B$”）。",
  officialAnswer: "(1) 1.0　(2) 0.20　(3) B",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 山东卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  targetAnimation: {
    animId: "anim-experiment-momentum",
    presetParams: {
      m1_exp: 0.4,
      m2_exp: 0.2,
      v1_exp: 0.5
    },
    presetDescription: "气垫导轨滑块碰撞与动量守恒"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "$x-t$ 图像斜率与碰撞时刻",
          textbookModule: "必修一 · 运动学图像",
          coreIdea: "$x-t$ 图线斜率表示速度，斜率突变处即碰撞时刻；斜率绝对值表示速度大小。",
          knowledgeId: "experiment-1-1"
        },
        {
          name: "一维碰撞动量守恒",
          textbookModule: "选择性必修一 · 动量守恒定律",
          coreIdea: "碰撞瞬间 $m_Av_A+m_Bv=m_Av_A'+m_Bv_B'$，由此反推两滑块质量对应关系。",
          knowledgeId: "mechanics-8-4",
          animId: "anim-experiment-momentum",
          animParams: {
            m1_exp: 0.4,
            m2_exp: 0.2,
            v1_exp: 0.5
          }
        }
      ],
      stitchingPoints: ["先从两条 $x-t$ 图线斜率突变读出碰撞时刻与碰前碰后速度，再把速度代入动量守恒方程判断哪个滑块是 $200.0\\,\\text{g}$。"],
      disguises: ["把传感器测的是“到端点距离”误当成“向右位移”，导致速度符号反了；只比速度大小而不列动量守恒。"]
    },
    conditionTable: [
      {
        signal: "两滑块均向右运动，$x_A$、$x_B$ 为到各自端传感器的距离",
        triggeredModel: "$x-t$ 斜率突变＝碰撞时刻；两传感器在导轨两端，距离变化方向相反",
        hiddenTrap: "把两图线斜率符号直接当成同一坐标系速度",
        firstAction: "取斜率绝对值算速度大小，找斜率突变时刻 $1.0\\,\\text{s}$"
      },
      {
        signal: "碰撞前 $v_A=0.50\\,\\text{m/s}$、$v=0.20\\,\\text{m/s}$；碰后 $v_A'\\approx0.36\\,\\text{m/s}$、$v_B'=0.50\\,\\text{m/s}$",
        triggeredModel: "$m_Av_A+m_Bv=m_Av_A'+m_Bv_B'$",
        hiddenTrap: "不列方程就凭速度大小猜质量",
        firstAction: "代入得 $m_A/m_B\\approx2$，故 $400.0\\,\\text{g}$ 是 A、$200.0\\,\\text{g}$ 是 B"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "读碰撞时刻与碰前速度",
        derivation: "两条 $x-t$ 图线的斜率在 $t=1.0\\,\\text{s}$ 时同时发生突变，故碰撞发生在 $t=1.0\\,\\text{s}$。\n\n由 $x_B$ 图线斜率绝对值，$v=\\left|\\dfrac{90-110}{1.0}\\right|\\text{cm/s}=20\\,\\text{cm/s}=0.20\\,\\text{m/s}$，保留两位有效数字为 $0.20\\,\\text{m/s}$。"
      },
      {
        id: "step-2",
        title: "由动量守恒判定质量归属",
        isDecisiveMove: true,
        motivation: "x-t 图线斜率突变的时刻即碰撞时刻，用斜率读出碰前碰后速度后由动量守恒解出质量比，再与 400 g、200 g 对应，不能凭速度大小直觉配对。",
        derivation: "由两图线斜率得碰前 $v_A=0.50\\,\\text{m/s}$，碰后 $v_A'\\approx0.36\\,\\text{m/s}$、$v_B'=0.50\\,\\text{m/s}$。取向右为正，碰撞过程动量守恒：\n$m_Av_A+m_Bv=m_Av_A'+m_Bv_B'$，代入解得 $\\dfrac{m_A}{m_B}\\approx2$。\n\n因此 $400.0\\,\\text{g}$ 对应滑块 $A$，$200.0\\,\\text{g}$ 对应滑块 $B$。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "读时刻",
        prompt: "两条 $x-t$ 图线在什么时候同时出现折点？"
      },
      {
        level: 2,
        stage: "算速度",
        prompt: "用斜率绝对值算 $B$ 碰前速度，注意横轴单位与厘米换算。"
      },
      {
        level: 3,
        stage: "判质量",
        prompt: "把碰前碰后速度代入动量守恒方程，求 $m_A/m_B$ 再对应 $200.0\\,\\text{g}$。"
      }
    ],
    microVariant: {
      title: "微变式：若两滑块碰后粘在一起",
      statement: "碰后共同速度与碰前相比如何定性判断？",
      oralRequirement: "口述完全非弹性碰撞的动量守恒式。",
      referenceApproach: "$m_Av_A+m_Bv=(m_A+m_B)v_{\\text{共}}$，因两者碰前都向右，$v_{\\text{共}}$ 介于两者碰前速度之间。"
    }
  },
  coachScript: {
    openingMessage: "位移传感器题先读 $x-t$ 图斜率的突变定碰撞时刻，再列一维动量守恒反推质量对应的滑块。",
    checkpoints: [
      {
        id: "cp-1",
        title: "读碰撞时刻与碰前速度",
        prompt: "碰撞发生在哪一时刻？由 $x_B$ 图线算碰前速度大小。",
        expectedKeywords: ["1.0", "0.20"],
        successFeedback: "对！斜率在 $1.0\\,\\text{s}$ 突变，$v=20\\,\\text{cm/s}=0.20\\,\\text{m/s}$。",
        diagnostics: {
          missed_condition: "回看条件表：两滑块均向右运动，$x_A$、$x_B$ 为到各自端传感器的距离。",
          wrong_model: "本题应调用：$x-t$ 斜率突变＝碰撞时刻；两传感器在导轨两端，距离变化方向相反。",
          tool_conversion_stuck: "第一步先做条件转译：取斜率绝对值算速度大小，找斜率突变时刻 $1.0\\,\\text{s}$。",
          calculation_slip: "对照条件表末行复核：代入得 $m_A/m_B\\approx2$，故 $400.0\\,\\text{g}$ 是 A、$200.0\\,\\text{g}$ 是 B。"
        }
      },
      {
        id: "cp-2",
        title: "动量守恒判质量",
        prompt: "用动量守恒求 $m_A/m_B$，判断 $200.0\\,\\text{g}$ 是谁？",
        expectedKeywords: ["2", "B"],
        successFeedback: "正确！$m_A/m_B\\approx2$，所以 $200.0\\,\\text{g}$ 是 B。",
        diagnostics: {
          missed_condition: "回看条件表：两滑块均向右运动，$x_A$、$x_B$ 为到各自端传感器的距离。",
          wrong_model: "本题应调用：$x-t$ 斜率突变＝碰撞时刻；两传感器在导轨两端，距离变化方向相反。",
          tool_conversion_stuck: "第一步先做条件转译：取斜率绝对值算速度大小，找斜率突变时刻 $1.0\\,\\text{s}$。",
          calculation_slip: "对照条件表末行复核：代入得 $m_A/m_B\\approx2$，故 $400.0\\,\\text{g}$ 是 A、$200.0\\,\\text{g}$ 是 B。"
        }
      }
    ],
    closingSummary: ["第一，$x-t$ 图线斜率突变点就是碰撞时刻，斜率绝对值给出速度大小。", "第二，两端传感器测的是到各自端点的距离，符号方向需结合装置判断。", "第三，碰撞瞬间动量守恒可直接反推两滑块质量的对应关系。"],
    variantQuestion: "若气垫导轨未调水平，碰撞前后动量还守恒吗？对实验结论有什么影响？"
  }
}
