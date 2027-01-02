import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2024_08: GaokaoProblem = {
  id: "prob-2024-guangdong-08",
  subject: "physics",
  year: 2024,
  province: "广东",
  paper: "广东卷",
  questionNumber: 8,
  totalScore: 6,
  category: "objective-finale",
  questionFormat: "multi-choice",
  title: "电泳装置电场线与等势面分析",
  topic: "electrostatics-circuits",
  topicLabel: "静电场",
  knowledgeIds: ["electricity-1-4", "electricity-1-5", "electricity-1-6"],
  difficulty: 3,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/广东/2024年高考物理试卷（广东）（教师版）.pdf",
  sourcePages: "P5–P6",
  diagramId: "prob-2024-guangdong-08",
  stem: "污水中的污泥絮体经处理后带负电，可利用电泳技术对其进行沉淀去污，基本原理如图所示。涂有绝缘层的金属圆盘和金属棒分别接电源正、负极，金属圆盘置于底部、金属棒插入污水中，形成如图所示的电场分布，其中实线为电场线，虚线为等势面。$M$ 点和 $N$ 点在同一电场线上，$M$ 点和 $P$ 点在同一等势面上。下列说法正确的有（  ）\n\nA. $M$ 点的电势比 $N$ 点的低\n\nB. $N$ 点的电场强度比 $P$ 点的大\n\nC. 污泥絮体从 $M$ 点移到 $N$ 点，电场力对其做正功\n\nD. 污泥絮体在 $N$ 点的电势能比其在 $P$ 点的大",
  officialAnswer: "AC",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 广东卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  targetAnimation: {
    animId: "anim-electric-field",
    presetParams: {
      mode: 1,
      q: 1,
      chargeConfig: 0,
      qTest: -1,
      rTest: 1,
      showFieldLines: 1
    },
    presetDescription: "观察电场线疏密、电势高低与负电荷电势能"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "电场线与等势面性质",
          textbookModule: "必修三 · 静电场",
          coreIdea: "沿电场线方向电势降低；电场线越密处场强越大；电场线与等势面垂直。",
          knowledgeId: "electricity-1-5"
        },
        {
          name: "电势能与电场力做功",
          textbookModule: "必修三 · 电势能和电势",
          coreIdea: "$E_p=q\\varphi$，$W_{MN}=q(\\varphi_M-\\varphi_N)$，注意絮体带负电。",
          knowledgeId: "electricity-1-6"
        }
      ],
      stitchingPoints: ["先由电场线方向（圆盘正极指向金属棒负极）定 $\\varphi_M<\\varphi_N$，再由 $q<0$ 把电势高低翻转为电势能高低。"],
      disguises: ["负电荷使“电势高”与“电势能高”顺序相反，是本题最主要的陷阱。"]
    },
    conditionTable: [
      {
        signal: "$M$、$N$ 在同一电场线上，圆盘接正极、金属棒接负极",
        triggeredModel: "沿电场线方向电势降低",
        hiddenTrap: "把圆盘与金属棒的极性看反",
        firstAction: "依图沿电场线判断 $\\varphi_M<\\varphi_N$"
      },
      {
        signal: "污泥絮体带负电，$M$、$P$ 同等势面",
        triggeredModel: "$E_p=q\\varphi$，$W=q(\\varphi_M-\\varphi_N)$",
        hiddenTrap: "忘记 $q<0$ 导致电势能高低判反",
        firstAction: "由 $\\varphi_M=\\varphi_P<\\varphi_N$ 得 $E_{pM}=E_{pP}>E_{pN}$"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "电势与场强比较",
        derivation: "电场线由正极指向负极，沿电场线方向电势降低，故 $\\varphi_M<\\varphi_N$，A 正确。\n\n电场线疏密反映场强大小，由图可见 $N$ 处电场线比 $P$ 处稀疏，故 $E_N<E_P$，B 错误。"
      },
      {
        id: "step-2",
        title: "负电荷的电势能与电场力做功",
        isDecisiveMove: true,
        motivation: "絮体带负电，电势能 $E_p=q\\varphi$ 与电势高低顺序相反，必须把符号带入再判做功正负。",
        derivation: "絮体带负电（$q<0$），从 $M$ 到 $N$ 电势升高（$\\varphi_N>\\varphi_M$），故电势能减小，$W_{MN}=-\\Delta E_p>0$，电场力做正功，C 正确。\n\n$M$、$P$ 同处一等势面，$\\varphi_M=\\varphi_P$，故 $E_{pM}=E_{pP}$；又 $E_{pM}>E_{pN}$，所以 $E_{pP}>E_{pN}$，D 错误。\n\n故选 AC。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "电势高低",
        prompt: "沿电场线方向电势是升高还是降低？据此比较 $M$ 与 $N$。"
      },
      {
        level: 2,
        stage: "场强大小",
        prompt: "比较 $N$ 与 $P$ 附近电场线的疏密，谁的场强更大？"
      },
      {
        level: 3,
        stage: "负电荷符号",
        prompt: "絮体带负电，$E_p=q\\varphi$。$M$ 与 $P$ 等势时，$N$ 点电势能比 $P$ 点大还是小？"
      }
    ],
    microVariant: {
      title: "微变式：若絮体带正电",
      statement: "其余条件不变，絮体改为带正电，从 $M$ 移到 $N$ 电场力做正功还是负功？",
      oralRequirement: "口述电势能变化。",
      referenceApproach: "$q>0$、$\\varphi_N>\\varphi_M$，电势能增大，电场力做负功。"
    }
  },
  coachScript: {
    openingMessage: "电场线定电势、疏密定场强，最后别忘絮体带负电，把 $q$ 的符号代进 $E_p=q\\varphi$。",
    checkpoints: [
      {
        id: "cp-1",
        title: "比较电势与场强",
        prompt: "沿电场线方向比较 $\\varphi_M$、$\\varphi_N$，再由疏密比较 $E_N$、$E_P$。",
        expectedKeywords: ["φM<φN", "疏"],
        successFeedback: "正确！$\\varphi_M<\\varphi_N$，$N$ 处电场线较疏故 $E_N<E_P$。",
        diagnostics: {
          missed_condition: "电场线由正极圆盘指向负极金属棒。",
          wrong_model: "沿电场线方向电势降低，疏密反映场强。",
          tool_conversion_stuck: "先找 $M\\to N$ 与电场线方向的关系。",
          calculation_slip: "不要把电场线疏密与电势高低混为一谈。"
        }
      },
      {
        id: "cp-2",
        title: "负电荷做功与电势能",
        prompt: "带负电絮体从 $M$ 到 $N$ 电场力做正功还是负功？$N$ 与 $P$ 谁的电势能大？",
        expectedKeywords: ["正功", "P", "AC"],
        successFeedback: "满分！$W_{MN}>0$，$E_{pP}>E_{pN}$，选 AC。",
        diagnostics: {
          missed_condition: "絮体带负电是符号关键。",
          wrong_model: "$E_p=q\\varphi$ 且 $W=-\\Delta E_p$。",
          tool_conversion_stuck: "由 $\\varphi_M=\\varphi_P$ 得 $E_{pM}=E_{pP}$。",
          calculation_slip: "负电荷在高电势处电势能较低。"
        }
      }
    ],
    closingSummary: ["第一，沿电场线方向电势降低，电场线疏密反映场强大小。", "第二，负电荷的电势能 $E_p=q\\varphi$ 与电势高低顺序相反。", "第三，$M$ 与 $P$ 等势故电势能相等，结合 $M\\to N$ 电势能减小得 AC 正确。"],
    variantQuestion: "若把金属圆盘与金属棒的电源极性对调，M、N 两点的电势高低会如何改变？"
  }
}
