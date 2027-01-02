import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2024_11: GaokaoProblem = {
  id: "prob-2024-jiangsu-11",
  subject: "physics",
  year: 2024,
  province: "江苏",
  paper: "江苏卷",
  questionNumber: 11,
  totalScore: 4,
  category: "objective-finale",
  questionFormat: "single-choice",
  title: "竖直管拉绳圆锥摆参量比较",
  topic: "circular-gravitation",
  topicLabel: "圆锥摆模型",
  knowledgeIds: ["mechanics-5-7", "mechanics-5-5"],
  difficulty: 4,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/江苏/2024年高考物理试卷（江苏）（教师版）.pdf",
  sourcePages: "P5",
  diagramId: "prob-2024-jiangsu-11",
  stem: "如图所示，细绳穿过竖直的管子拴住一个小球，让小球在 $A$ 高度处作水平面内的匀速圆周运动，现用力将细绳缓慢下拉，使小球在 $B$ 高度处作水平面内的匀速圆周运动，$A$、$B$ 在同一竖直线上，不计一切摩擦，则（  ）\n\nA. 线速度 $v_A>v_B$　　B. 角速度 $\\omega_A>\\omega_B$\n\nC. 向心加速度 $a_A<a_B$　　D. 向心力 $F_A>F_B$",
  officialAnswer: "C",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 江苏卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  targetAnimation: {
    animId: "anim-circular-models",
    presetParams: {
      modelMode: 0,
      omega: 2,
      r: 0.5
    },
    presetDescription: "圆锥摆向心力与高度关系"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "圆锥摆动力学方程",
          textbookModule: "必修二 · 圆周运动",
          coreIdea: "设绳与竖直方向夹角 $\\theta$、圆周半径 $r$、球到管顶高度差 $h$，则 $mg\\tan\\theta=m\\dfrac{v^2}{r}=m\\omega^2r$。",
          knowledgeId: "mechanics-5-7",
          animId: "anim-circular-models",
          animParams: {
            modelMode: 0,
            omega: 2,
            r: 0.5
          }
        },
        {
          name: "几何约束",
          textbookModule: "必修二 · 圆周运动",
          coreIdea: "$r=h\\tan\\theta$，$A$、$B$ 在同一竖直线上说明 $r$ 相同；由 $\\tan\\theta=r/h$ 得 $a=g\\tan\\theta=\\dfrac{gr}{h}$。",
          knowledgeId: "mechanics-5-5"
        }
      ],
      stitchingPoints: ["$A$、$B$ 在同一竖直线上给出 $r_A=r_B$；缓慢下拉使 $h$ 变小，于是 $\\tan\\theta=r/h$ 增大，把 $v$、$\\omega$、$a$、$F$ 全部写成 $h$ 的函数再比较。"],
      disguises: ["误认为下拉细绳时圆周半径变小；把 $v=\\sqrt{gr\\tan\\theta}$ 记成 $v=\\sqrt{gh}$。"]
    },
    conditionTable: [
      {
        signal: "$A$、$B$ 在同一竖直线上，不计摩擦",
        triggeredModel: "$r_A=r_B=r$，$\\tan\\theta=\\dfrac rh$",
        hiddenTrap: "认为下拉绳后圆周半径减小",
        firstAction: "锁定半径 $r$ 不变，把高度差 $h$ 作为唯一变量"
      },
      {
        signal: "缓慢下拉使小球由 $A$ 到 $B$，$h$ 减小",
        triggeredModel: "$v=\\sqrt{\\dfrac{gr^2}{h}}$，$\\omega=\\sqrt{\\dfrac gh}$，$a=\\dfrac{gr}{h}$，$F=ma$",
        hiddenTrap: "把 $v$、$\\omega$ 随 $h$ 减小判为减小",
        firstAction: "四个量均随 $h$ 减小而增大，故 $a_A<a_B$、$F_A<F_B$，选 C"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "统一用高度差 h 表示各运动参量",
        isDecisiveMove: true,
        motivation: "几何约束是破题点：由 A、B 在同一竖直线上得两球圆周半径相等，用高度差 h 与夹角表示半径和受力，再判断下拉时各量变化趋势。",
        derivation: "设小球到管顶的高度差为 $h$、绳与竖直方向夹角为 $\\theta$、圆周半径 $r=h\\tan\\theta$。由 $A$、$B$ 在同一竖直线上知 $r_A=r_B=r$，下拉过程 $h$ 变小。\n\n由 $mg\\tan\\theta=m\\dfrac{v^2}{r}=m\\omega^2r$ 与 $\\tan\\theta=\\dfrac rh$ 得：\n$v=\\sqrt{gr\\tan\\theta}=\\sqrt{\\dfrac{gr^2}{h}}$，$\\omega=\\sqrt{\\dfrac gh}$，$a=g\\tan\\theta=\\dfrac{gr}{h}$，$F=ma$。\n\n$h$ 减小时 $v$、$\\omega$、$a$、$F$ 均增大，故 $v_A<v_B$、$\\omega_A<\\omega_B$、$a_A<a_B$、$F_A<F_B$，选 C。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "找不变量",
        prompt: "$A$、$B$ 在同一竖直线上说明圆周半径 $r$ 变不变？"
      },
      {
        level: 2,
        stage: "列动力学式",
        prompt: "由 $mg\\tan\\theta=m\\omega^2r=mv^2/r$ 与 $r=h\\tan\\theta$ 消去 $\\theta$。"
      },
      {
        level: 3,
        stage: "比较参量",
        prompt: "下拉后 $h$ 变小，$\\omega=\\sqrt{g/h}$、$a=gr/h$ 是变大还是变小？"
      }
    ],
    microVariant: {
      title: "微变式：若 $A$、$B$ 不在同一竖直线上（$r$ 也变小）",
      statement: "还能直接用 $a=gr/h$ 比较向心加速度吗？",
      oralRequirement: "口述 $r$ 与 $h$ 同时变化时为何需要知道绳长关系。",
      referenceApproach: "仍可用 $a=gr/h$，但 $r$ 与 $h$ 同时变化，须结合绳长约束 $L^2=h^2+r^2$ 才能判断 $r/h$ 的增减。"
    }
  },
  coachScript: {
    openingMessage: "圆锥摆比较题先找几何不变量（本题是半径 $r$），再把四个参量都写成高度差 $h$ 的函数。",
    checkpoints: [
      {
        id: "cp-1",
        title: "锁定半径并列方程",
        prompt: "$A$、$B$ 共竖直线给出什么不变量？由 $mg\\tan\\theta=mv^2/r$ 如何消去 $\\theta$？",
        expectedKeywords: ["r", "h", "tan"],
        successFeedback: "对！$r$ 不变且 $\\tan\\theta=r/h$。",
        diagnostics: {
          missed_condition: "回看条件表：$A$、$B$ 在同一竖直线上，不计摩擦。",
          wrong_model: "本题应调用：$r_A=r_B=r$，$\\tan\\theta=\\dfrac rh$。",
          tool_conversion_stuck: "第一步先做条件转译：锁定半径 $r$ 不变，把高度差 $h$ 作为唯一变量。",
          calculation_slip: "对照条件表末行复核：四个量均随 $h$ 减小而增大，故 $a_A<a_B$、$F_A<F_B$，选 C。"
        }
      },
      {
        id: "cp-2",
        title: "比较四个参量",
        prompt: "下拉后 $h$ 变小，$v$、$\\omega$、$a$、$F$ 变大还是变小？选哪个？",
        expectedKeywords: ["增大", "aA<aB", "C"],
        successFeedback: "正确！四个量均增大，只有 $a_A<a_B$ 成立，选 C。",
        diagnostics: {
          missed_condition: "回看条件表：$A$、$B$ 在同一竖直线上，不计摩擦。",
          wrong_model: "本题应调用：$r_A=r_B=r$，$\\tan\\theta=\\dfrac rh$。",
          tool_conversion_stuck: "第一步先做条件转译：锁定半径 $r$ 不变，把高度差 $h$ 作为唯一变量。",
          calculation_slip: "对照条件表末行复核：四个量均随 $h$ 减小而增大，故 $a_A<a_B$、$F_A<F_B$，选 C。"
        }
      }
    ],
    closingSummary: ["第一，“在同一竖直线上”给出圆周半径不变这一关键几何约束。", "第二，圆锥摆的向心力由重力与绳拉力合力提供，$mg\\tan\\theta=m\\omega^2r$。", "第三，把 $v$、$\\omega$、$a$、$F$ 统一表示成 $h$ 的函数，比较单调性即可。"],
    variantQuestion: "若下拉细绳的过程不缓慢而带有明显径向速度，还能把每一瞬间看作圆锥摆平衡吗？"
  }
}
