import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2024_09: GaokaoProblem = {
  id: "prob-2024-jiangsu-09",
  subject: "physics",
  year: 2024,
  province: "江苏",
  paper: "江苏卷",
  questionNumber: 9,
  totalScore: 4,
  category: "objective-finale",
  questionFormat: "single-choice",
  title: "U 形滑板与弹簧系统动量机械能",
  topic: "energy-momentum",
  topicLabel: "弹簧双物体系统",
  knowledgeIds: ["mechanics-8-6-2", "mechanics-7-5"],
  difficulty: 3,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/江苏/2024年高考物理试卷（江苏）（教师版）.pdf",
  sourcePages: "P4",
  diagramId: "prob-2024-jiangsu-09",
  stem: "在水平面上有一个 U 形滑板 $A$，$A$ 的上表面有一个静止的物体 $B$，左侧用轻弹簧连接在物体 $B$ 的左侧，右侧用一根细绳连接在物体 $B$ 的右侧，开始时弹簧处于拉伸状态，各表面均光滑，剪断细绳后，则（  ）\n\nA. 弹簧原长时 $B$ 动量最大　　B. 压缩最短时 $A$ 动能最大\n\nC. 系统动量变大　　D. 系统机械能变大",
  officialAnswer: "A",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 江苏卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  targetAnimation: {
    animId: "anim-spring-blocks",
    presetParams: {
      mA_spring: 1,
      mB_spring: 1,
      v0_spring: 0,
      k_spring: 10,
      connectionMode_spring: 0
    },
    presetDescription: "弹簧连接两物体系统的动量与机械能守恒"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "系统水平动量守恒",
          textbookModule: "选择性必修一 · 动量守恒定律",
          coreIdea: "各表面光滑，系统水平方向合外力为零，总动量始终为零：$m_Av_A=m_Bv_B$。",
          knowledgeId: "mechanics-8-4",
          animId: "anim-spring-blocks",
          animParams: {
            mA_spring: 1,
            mB_spring: 1,
            v0_spring: 0,
            k_spring: 10,
            connectionMode_spring: 0
          }
        },
        {
          name: "弹性势能与动能转化",
          textbookModule: "必修二 · 机械能守恒定律",
          coreIdea: "只有弹簧弹力做功，系统机械能守恒；弹簧原长时弹性势能为零，两物体动能同时最大。",
          knowledgeId: "mechanics-7-5"
        }
      ],
      stitchingPoints: ["把“剪断细绳后”识别为零初动量、机械能守恒的弹簧双物体系统；弹簧原长时 $E_p=0$ 对应动能最大，压缩最短时相对速度为零、两物体速度同时为零。"],
      disguises: ["认为压缩最短时某物体动能最大；认为系统动量或机械能因弹簧释放而变大。"]
    },
    conditionTable: [
      {
        signal: "各表面均光滑、系统初始静止",
        triggeredModel: "系统合外力为零，总动量恒为 0；只有弹力做功，机械能守恒",
        hiddenTrap: "把弹簧弹力当成系统外力",
        firstAction: "写出 $m_Av_A=m_Bv_B$ 与 $E_p+E_{kA}+E_{kB}=$ 常量"
      },
      {
        signal: "弹簧由拉伸回到原长",
        triggeredModel: "$E_p=0$，弹性势能全部转化为两物体动能",
        hiddenTrap: "认为原长时弹力为零故速度为零",
        firstAction: "由 $\\frac12m_Av_A^2+\\frac12m_Bv_B^2=E_{p0}$ 得两物体速度同时达到最大，故 $B$ 动量最大"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "由动量与机械能守恒判极值",
        isDecisiveMove: true,
        motivation: "系统初动量为零且只有弹力做功，抓住弹簧恢复原长时动能最大、压缩最短时共速为零这两个特殊状态，即可判断动量和动能极值。",
        derivation: "系统水平方向合外力为零，初动量为零，故总动量始终为零，C 错；只有弹簧弹力做功，系统机械能守恒，D 错。\n\n由 $m_Av_A=m_Bv_B$ 与 $E_p+\\frac12m_Av_A^2+\\frac12m_Bv_B^2=E_{p0}$，知弹簧恢复原长时 $E_p=0$，两物体动能与速度同时最大，故 $B$ 的动量最大，A 正确。\n\n弹簧压缩最短时两物体相对速度为零，即 $v_A=v_B$；又因总动量为零，得 $v_A=v_B=0$，此时 $A$ 的动能为零而非最大，B 错。选 A。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "判守恒",
        prompt: "系统水平方向合外力为零吗？除弹力外还有其他力做功吗？"
      },
      {
        level: 2,
        stage: "找动能最大时刻",
        prompt: "弹簧弹性势能何时为零？这时两物体动能如何？"
      },
      {
        level: 3,
        stage: "判压缩最短",
        prompt: "压缩最短时两物体相对速度为零，结合总动量为零能推出各自速度是多少？"
      }
    ],
    microVariant: {
      title: "微变式：若滑板 A 与地面间有摩擦",
      statement: "剪断细绳后系统动量与机械能还守恒吗？",
      oralRequirement: "口述外力做功对两条守恒律的影响。",
      referenceApproach: "地面对系统有水平外力且做功，动量与机械能均不守恒，须用动量定理与功能关系分析。"
    }
  },
  coachScript: {
    openingMessage: "光滑 U 形滑板加弹簧是典型的“零总动量 + 机械能守恒”系统，弹性势能最小时动能最大。",
    checkpoints: [
      {
        id: "cp-1",
        title: "判定两条守恒律",
        prompt: "系统动量与机械能分别守恒吗？为什么？",
        expectedKeywords: ["动量守恒", "机械能守恒", "光滑"],
        successFeedback: "对！合外力为零故动量守恒，只有弹力做功故机械能守恒。",
        diagnostics: {
          missed_condition: "回看条件表：各表面均光滑、系统初始静止。",
          wrong_model: "本题应调用：系统合外力为零，总动量恒为 0；只有弹力做功，机械能守恒。",
          tool_conversion_stuck: "第一步先做条件转译：写出 $m_Av_A=m_Bv_B$ 与 $E_p+E_{kA}+E_{kB}=$ 常量。",
          calculation_slip: "对照条件表末行复核：由 $\\frac12m_Av_A^2+\\frac12m_Bv_B^2=E_{p0}$ 得两物体速度同时达到最大，故 $B$ 动量最大。"
        }
      },
      {
        id: "cp-2",
        title: "找 B 动量最大时刻",
        prompt: "弹簧处于什么状态时 B 动量最大？压缩最短时 A 动能是多少？",
        expectedKeywords: ["原长", "0", "A"],
        successFeedback: "正确！原长时 B 动量最大，压缩最短时两物体速度均为零，选 A。",
        diagnostics: {
          missed_condition: "回看条件表：各表面均光滑、系统初始静止。",
          wrong_model: "本题应调用：系统合外力为零，总动量恒为 0；只有弹力做功，机械能守恒。",
          tool_conversion_stuck: "第一步先做条件转译：写出 $m_Av_A=m_Bv_B$ 与 $E_p+E_{kA}+E_{kB}=$ 常量。",
          calculation_slip: "对照条件表末行复核：由 $\\frac12m_Av_A^2+\\frac12m_Bv_B^2=E_{p0}$ 得两物体速度同时达到最大，故 $B$ 动量最大。"
        }
      }
    ],
    closingSummary: ["第一，系统合外力为零且初动量为零，则任意时刻两物体动量等大反向。", "第二，只有弹簧弹力做功时系统机械能守恒，弹性势能最小对应动能最大。", "第三，弹簧压缩或拉伸到极值时两物体相对速度为零，配合总动量为零可知两者同时静止。"],
    variantQuestion: "若在弹簧恢复原长瞬间把 $B$ 与 $A$ 粘在一起，系统此后还会振动吗？"
  }
}
