import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2024_09: GaokaoProblem = {
  id: "prob-2024-shandong-09",
  subject: "physics",
  year: 2024,
  province: "山东",
  paper: "山东卷",
  questionNumber: 9,
  totalScore: 4,
  category: "objective-finale",
  questionFormat: "multi-choice",
  title: "相向传播简谐横波的叠加",
  topic: "vibration-modern-experiment",
  topicLabel: "波的叠加",
  knowledgeIds: ["vibration-2-1", "vibration-2-2"],
  difficulty: 3,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/山东/2024年高考物理试卷（山东）（教师版）.pdf",
  sourcePages: "P5–P6",
  diagramId: "prob-2024-shandong-09",
  stem: "甲、乙两列简谐横波在同一均匀介质中沿 $x$ 轴相向传播，波速均为 $2\\,\\text{m/s}$。$t=0$ 时刻二者在 $x=2\\,\\text{m}$ 处相遇，波形图如图所示。关于平衡位置在 $x=2\\,\\text{m}$ 处的质点 $P$，下列说法正确的是（  ）\n\nA. $t=0.5\\,\\text{s}$ 时，$P$ 偏离平衡位置的位移为 $0$\n\nB. $t=0.5\\,\\text{s}$ 时，$P$ 偏离平衡位置的位移为 $-2\\,\\text{cm}$\n\nC. $t=1.0\\,\\text{s}$ 时，$P$ 向 $y$ 轴正方向运动\n\nD. $t=1.0\\,\\text{s}$ 时，$P$ 向 $y$ 轴负方向运动",
  officialAnswer: "BC",
  answerAnchorStatus: "official_with_pdf_typo_fixed",
  answerAnchorNote: "基于本地 2024 山东卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。原卷 PDF 图中横轴误印为 $x/\\text{cm}$，经与题干数据（$x=2\\,\\text{m}$、$v=2\\,\\text{m/s}$）核对，横轴单位实为 $\\text{m}$，已在提取 SVG 中修正为 $x/\\text{m}$。",
  targetAnimation: {
    animId: "anim-wave-interference",
    presetParams: {
      lambda: 2
    },
    presetDescription: "两列相向传播波的叠加与质点位移"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "波形平移法",
          textbookModule: "选择性必修一 · 机械波",
          coreIdea: "经 $\\Delta t$ 后波形沿传播方向平移 $\\Delta x=v\\Delta t$，某质点的振动状态由上游波形平移而来。",
          knowledgeId: "vibration-2-1",
          animId: "anim-wave-interference",
          animParams: {
            lambda: 2
          }
        },
        {
          name: "波的叠加原理",
          textbookModule: "选择性必修一 · 机械波",
          coreIdea: "相遇处质点位移等于两列波各自引起位移的代数和，速度方向同理叠加判断。",
          knowledgeId: "vibration-2-2"
        }
      ],
      stitchingPoints: ["分别算出两列波在 $0.5\\,\\text{s}$ 和 $1.0\\,\\text{s}$ 内平移的距离，从图上找到平移到 $P$ 点的波形特征，再把两列波的位移或振动方向叠加。"],
      disguises: ["把波传播距离与质点移动距离混淆；只考虑一列波而漏掉叠加。"]
    },
    conditionTable: [
      {
        signal: "$v=2\\,\\text{m/s}$，$\\Delta t=0.5\\,\\text{s}$",
        triggeredModel: "两波各平移 $\\Delta x=1\\,\\text{m}$",
        hiddenTrap: "认为质点随波迁移 $1\\,\\text{m}$",
        firstAction: "找出 $t=0$ 时 $x=1\\,\\text{m}$ 处甲波波谷与 $x=3\\,\\text{m}$ 处乙波平衡位置平移到 $P$"
      },
      {
        signal: "$\\Delta t=1.0\\,\\text{s}$，两列波各平移 $2\\,\\text{m}$",
        triggeredModel: "$x=0$ 处甲波与 $x=4\\,\\text{m}$ 处乙波的振动状态传到 $P$",
        hiddenTrap: "把位移为零误判为质点不运动",
        firstAction: "由波形平移方向判断两列波在 $P$ 处引起的振动方向均沿 $+y$"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "算 0.5 s 时两波在 P 处的位移叠加",
        isDecisiveMove: true,
        motivation: "两列波独立传播互不干扰，先由波速与时间算各自平移距离，再用波形平移法找出传到 P 点的振动状态，最后按位移矢量叠加求合位移。",
        derivation: "在 $0.5\\,\\text{s}$ 内两列波各传播 $\\Delta x=v\\Delta t=2\\times0.5=1\\,\\text{m}$。\n\n由波形平移法，$t=0$ 时 $x=1\\,\\text{m}$ 处甲波的波谷（位移 $-2\\,\\text{cm}$）传到 $P$，$x=3\\,\\text{m}$ 处乙波的平衡位置振动（位移 $0$）传到 $P$。\n\n由叠加原理，$P$ 的合位移为 $-2\\,\\text{cm}+0=-2\\,\\text{cm}$，故 A 错、B 正确。"
      },
      {
        id: "step-2",
        title: "算 1.0 s 时 P 的振动方向",
        derivation: "在 $1.0\\,\\text{s}$ 内两波各传播 $\\Delta x'=2\\times1.0=2\\,\\text{m}$，$t=0$ 时 $x=0$ 处甲波与 $x=4\\,\\text{m}$ 处乙波的振动状态传到 $P$。\n\n按各自传播方向用“上下坡法”判断，两列波在 $P$ 处引起的质点振动均沿 $y$ 轴正方向，叠加后 $P$ 向 $y$ 轴正方向运动，故 C 正确、D 错误。答案为 BC。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "算平移",
        prompt: "$0.5\\,\\text{s}$ 内波传播多远？分别找 $t=0$ 时哪两个位置的状态会传到 $P$？"
      },
      {
        level: 2,
        stage: "叠加位移",
        prompt: "甲波波谷位移 $-2\\,\\text{cm}$ 与乙波平衡位置位移相加是多少？"
      },
      {
        level: 3,
        stage: "判振动方向",
        prompt: "$t=1.0\\,\\text{s}$ 时两列波各自使 $P$ 向哪个方向运动？合方向是什么？"
      }
    ],
    microVariant: {
      title: "微变式：若两波振幅均为 3 cm",
      statement: "$t=0.5\\,\\text{s}$ 时 $P$ 的位移是多少？",
      oralRequirement: "口述平移与叠加两步。",
      referenceApproach: "甲波波谷 $-3\\,\\text{cm}$ 与乙波平衡位置 $0$ 叠加，得 $-3\\,\\text{cm}$。"
    }
  },
  coachScript: {
    openingMessage: "两列相向传播的波叠加，用波形平移法逐列找“传到 P 点的状态”，再按叠加原理相加位移、叠加振动方向。",
    checkpoints: [
      {
        id: "cp-1",
        title: "平移 0.5 s 判位移",
        prompt: "0.5 s 内两波各平移多少？甲波波谷与乙波平衡位置叠加得多少位移？",
        expectedKeywords: ["1", "-2", "B"],
        successFeedback: "对！各平移 $1\\,\\text{m}$，$-2+0=-2\\,\\text{cm}$，B 正确。",
        diagnostics: {
          missed_condition: "回看条件表：$v=2\\,\\text{m/s}$，$\\Delta t=0.5\\,\\text{s}$。",
          wrong_model: "本题应调用：两波各平移 $\\Delta x=1\\,\\text{m}$。",
          tool_conversion_stuck: "第一步先做条件转译：找出 $t=0$ 时 $x=1\\,\\text{m}$ 处甲波波谷与 $x=3\\,\\text{m}$ 处乙波平衡位置平移到 $P$。",
          calculation_slip: "对照条件表末行复核：由波形平移方向判断两列波在 $P$ 处引起的振动方向均沿 $+y$。"
        }
      },
      {
        id: "cp-2",
        title: "平移 1.0 s 判方向",
        prompt: "1.0 s 时两列波分别使 P 向哪个方向运动？最终选哪两项？",
        expectedKeywords: ["正方向", "BC"],
        successFeedback: "正确！两列波在 P 处均引起沿 $+y$ 的运动，答案为 BC。",
        diagnostics: {
          missed_condition: "回看条件表：$v=2\\,\\text{m/s}$，$\\Delta t=0.5\\,\\text{s}$。",
          wrong_model: "本题应调用：两波各平移 $\\Delta x=1\\,\\text{m}$。",
          tool_conversion_stuck: "第一步先做条件转译：找出 $t=0$ 时 $x=1\\,\\text{m}$ 处甲波波谷与 $x=3\\,\\text{m}$ 处乙波平衡位置平移到 $P$。",
          calculation_slip: "对照条件表末行复核：由波形平移方向判断两列波在 $P$ 处引起的振动方向均沿 $+y$。"
        }
      }
    ],
    closingSummary: ["第一，波形平移法只移动波形，质点并不随波迁移。", "第二，相遇处合位移等于两列波各自位移的代数和。", "第三，判断振动方向要按各波自身传播方向分别判，再合成。"],
    variantQuestion: "若两列波振幅不同，相遇处 $P$ 的振动方向一定由振幅较大的那列波决定吗？"
  }
}
