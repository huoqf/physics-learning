import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2024_18: GaokaoProblem = {
  id: "prob-2024-shandong-18",
  subject: "physics",
  year: 2024,
  province: "山东",
  paper: "山东卷",
  questionNumber: 18,
  totalScore: 16,
  category: "free-response",
  questionFormat: "free-response",
  title: "挡板小孔复合场粒子运动",
  topic: "magnetism-fields",
  topicLabel: "带电粒子在组合场中的运动",
  knowledgeIds: ["electricity-3-3-geom", "electricity-3-4", "electricity-1-3"],
  difficulty: 5,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/山东/2024年高考物理试卷（山东）（教师版）.pdf",
  sourcePages: "P15–P18",
  diagramId: "prob-2024-shandong-18",
  stem: "如图所示，在 $Oxy$ 坐标系 $x>0$，$y>0$ 区域内充满垂直纸面向里、磁感应强度大小为 $B$ 的匀强磁场。磁场中放置一长度为 $L$ 的挡板，其两端分别位于 $x$、$y$ 轴上 $M$、$N$ 两点，$\\angle OMN=60^\\circ$，挡板上有一小孔 $K$ 位于 $MN$ 中点。$\\triangle OMN$ 之外的第一象限区域存在恒定匀强电场。位于 $y$ 轴左侧的粒子发生器在 $0<y<\\dfrac{\\sqrt3}{2}L$ 的范围内可以产生质量为 $m$、电荷量为 $+q$ 的无初速度的粒子。粒子发生器与 $y$ 轴之间存在水平向右的匀强加速电场，加速电压大小可调，粒子经此电场加速后进入磁场，挡板厚度不计，粒子可沿任意角度穿过小孔，碰撞挡板的粒子不予考虑，不计粒子重力及粒子间相互作用力。\n\n(1) 求使粒子垂直挡板射入小孔 $K$ 的加速电压 $U_0$；\n\n(2) 调整加速电压，当粒子以最小的速度从小孔 $K$ 射出后恰好做匀速直线运动，求第一象限中电场强度的大小和方向；\n\n(3) 当加速电压为 $\\dfrac{qB^2L^2}{24m}$ 时，求粒子从小孔 $K$ 射出后，运动过程中距离 $y$ 轴最近位置的坐标。",
  officialAnswer: "(1) $U_0=\\dfrac{qB^2L^2}{8m}$　(2) $E=\\dfrac{qB^2L}{4m}$，方向沿 $x$ 轴正方向　(3) $\\left(\\dfrac{(3-\\sqrt3)L}{12},\\ \\dfrac{(9\\pi+12\\pi n+8\\sqrt3)L}{24}\\right)$（$n=0,1,2,\\cdots$）",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 山东卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。 第 (3) 问用高中“运动的合成与分解”表述，未引入超纲大学工具。",
  targetAnimation: {
    animId: "anim-combined-fields",
    presetParams: {
      electricE: 1,
      magneticB1: 1,
      vParticle: 2
    },
    presetDescription: "正交电磁场中带电粒子运动分解"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "加速电场动能定理与磁场圆周半径",
          textbookModule: "选择性必修二 · 带电粒子在磁场中运动",
          coreIdea: "$qU=\\frac12mv^2$，$qvB=\\dfrac{mv^2}{r}$，故 $r=\\dfrac{mv}{qB}$。",
          knowledgeId: "electricity-3-3-geom",
          animId: "anim-combined-fields",
          animParams: {
            electricE: 1,
            magneticB1: 1,
            vParticle: 2
          }
        },
        {
          name: "复合场中运动分解",
          textbookModule: "选择性必修二 · 带电粒子在组合场中运动",
          coreIdea: "在相互垂直的匀强电、磁场中，把运动分解为沿某方向的匀速直线运动与匀速圆周运动，两个分运动独立叠加。",
          knowledgeId: "electricity-3-4"
        },
        {
          name: "匀速直线运动的电场力平衡",
          textbookModule: "选择性必修二 · 洛伦兹力",
          coreIdea: "粒子做匀速直线运动时 $qE=qvB$，电场力与洛伦兹力等大反向。",
          knowledgeId: "electricity-1-3"
        }
      ],
      stitchingPoints: ["三问都由“加速电压 → 速度 → 磁场半径”起步；第 (1)(2) 问靠 $\\triangle OMN$ 几何定 $r$，第 (3) 问中磁场区内轨迹圆的圆心必在 $y$ 轴上，过 $K$ 且半径为 $r''$ 的圆只有一个可行圆心，出射方向随之唯一确定，再分解复合场运动。"],
      disguises: ["把 $K$ 为 $MN$ 中点与 $\\angle OMN=60^\\circ$ 的几何关系用错；把第 (3) 问的“离 $y$ 轴最近”误认为速度最小。"]
    },
    conditionTable: [
      {
        signal: "垂直挡板射入 $K$，$K$ 为 $MN$ 中点，$MN=L$",
        triggeredModel: "$r=NK=\\dfrac L2$，$U_0=\\dfrac{qB^2L^2}{8m}$",
        hiddenTrap: "把轨道半径当成 $L$",
        firstAction: "画垂直挡板的圆弧，由几何关系定 $r=L/2$"
      },
      {
        signal: "以最小速度从 $K$ 射出且出孔后匀速直线",
        triggeredModel: "最小半径 $r'=x_{NK}\\cos60^\\circ=\\dfrac L4$，$qE=qv'B$",
        hiddenTrap: "把电场方向判为沿 $x$ 轴负方向",
        firstAction: "由左手定则判洛伦兹力沿 $-x$，故电场力沿 $+x$，$E=\\dfrac{qB^2L}{4m}$"
      },
      {
        signal: "$U=\\dfrac{qB^2L^2}{24m}$，求离 $y$ 轴最近位置",
        triggeredModel: "$r''=\\dfrac{\\sqrt3}{6}L$，$\\sin\\theta=\\dfrac{L/4}{r''}=\\dfrac{\\sqrt3}{2}$，分解运动",
        hiddenTrap: "漏掉转过 $3/4+n$ 个周期的周期性",
        firstAction: "由唯一圆轨迹（圆心 $C(0,\\frac{\\sqrt3}{3}L)$）得 $\\theta=60^\\circ$，分解出 $v_y''=\\dfrac{qBL}{4m}$、$v_x''=\\dfrac{qBL}{4\\sqrt3m}$，圆周分运动半径 $r_c=\\dfrac{\\sqrt3}{12}L$"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "垂直挡板入射的加速电压",
        derivation: "粒子垂直挡板射入小孔 $K$ 时，由几何关系可知在 $\\triangle OMN$ 内圆周运动半径 $r=NK=\\dfrac L2$。\n\n由 $qvB=\\dfrac{mv^2}{r}$ 与 $qU_0=\\frac12mv^2$ 联立得 $U_0=\\dfrac{qB^2r^2}{2m}=\\dfrac{qB^2L^2}{8m}$。"
      },
      {
        id: "step-2",
        title: "最小速度出孔与电场强度",
        derivation: "粒子以最小速度从 $K$ 射出时轨迹半径最小，由几何关系 $r'=x_{NK}\\cos60^\\circ=\\dfrac L4$，故 $v'=\\dfrac{qBr'}{m}=\\dfrac{qBL}{4m}$。\n\n出孔后恰做匀速直线运动，洛伦兹力与电场力等大反向。由左手定则洛伦兹力沿 $x$ 轴负方向，故电场力沿 $x$ 轴正方向，正电荷受力与场强同向，所以电场方向沿 $x$ 轴正方向，大小 $E=v'B=\\dfrac{qB^2L}{4m}$。"
      },
      {
        id: "step-3",
        title: "第 (3) 问分解复合场运动求最近位置",
        isDecisiveMove: true,
        motivation: "复合场中粒子的运动可分解为沿 y 轴方向的匀速直线运动与垂直磁场方向的匀速圆周运动，用运动独立性把复杂轨迹拆成两种熟悉运动再求最近位置。",
        derivation: "由 $qU=\\frac12mv''^2$ 得 $v''=\\dfrac{\\sqrt{3}qBL}{6m}$，磁场中半径 $r''=\\dfrac{\\sqrt3}{6}L$。粒子入射速度水平向右、洛伦兹力向上，磁场区内轨迹圆的圆心必在 $y$ 轴上；过 $K$ 且半径为 $r''$ 的圆，其圆心方程 $\\left(\\frac{\\sqrt3}{4}L-y_0-r''\\right)^2=r''^2-\\left(\\frac{L}{4}\\right)^2$ 只有两个解 $y_0=0$（落在粒子发生器范围边界上，不可取）与 $y_0=\\frac{\\sqrt3}{6}L$，故轨迹唯一，出射方向随之唯一确定：$K$ 相对圆心 $C\\left(0,\\frac{\\sqrt3}{3}L\\right)$ 的连线与 $x$ 轴成 $-30^\\circ$，出射速度与 $x$ 轴正方向成 $\\theta=60^\\circ$ 角。\n\n利用运动的独立性，把出孔后的运动分解为沿 $y$ 轴方向的匀速直线运动（速度 $v_y''=\\dfrac{qBL}{4m}=\\frac EB$）与在 $Oxy$ 平面内的匀速圆周运动（分运动速率为 $v_x''=\\dfrac{qBL}{4\\sqrt3m}$，圆周半径 $r_c=\\dfrac{mv_x''}{qB}=\\dfrac{\\sqrt3}{12}L$），周期 $T=\\dfrac{2\\pi m}{qB}$。\n\n当圆周分运动转过 $\\dfrac34+n$ 个周期时粒子位于圆心正左方、离 $y$ 轴最近，$t=\\left(\\dfrac34+n\\right)T=\\dfrac{3\\pi m}{2qB}+\\dfrac{2\\pi m}{qB}n$。\n\n此时横坐标 $x=\\dfrac L4-r_c=\\dfrac{(3-\\sqrt3)L}{12}$，纵坐标等于漂移圆心的纵坐标 $y=\\dfrac{\\sqrt3}{3}L+v_y''t=\\dfrac{(9\\pi+12\\pi n+8\\sqrt3)L}{24}$（$n=0,1,2,\\cdots$）。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "定半径",
        prompt: "由加速电压求速度，再由 $r=mv/(qB)$ 求第 (3) 问轨迹半径 $r''$。"
      },
      {
        level: 2,
        stage: "定出射方向",
        prompt: "由唯一圆轨迹的几何关系 $\\sin\\theta=(L/4)/r''$ 定出出射角 $\\theta$。"
      },
      {
        level: 3,
        stage: "分解运动",
        prompt: "把运动分解为沿 $y$ 轴的匀速直线与 $Oxy$ 平面内的匀速圆周，何时离 $y$ 轴最近？写出 $(x,y)$ 坐标。"
      }
    ],
    microVariant: {
      title: "微变式：若把第 (2) 问电场方向反向",
      statement: "粒子从 $K$ 射出后还能做匀速直线运动吗？",
      oralRequirement: "口述洛伦兹力与电场力必须反向的条件。",
      referenceApproach: "不能。两力同向时合力不为零，粒子将偏转，不再做匀速直线运动。"
    }
  },
  coachScript: {
    openingMessage: "压轴复合场题每问都从“加速电压定速度、速度定磁场半径”起步，第 (3) 问把复合场运动分解成两个独立分运动即可。",
    checkpoints: [
      {
        id: "cp-1",
        title: "求 $U_0$ 与电场强度",
        prompt: "垂直挡板入射时 $r$ 是多少？最小速度出孔时 $E$ 的大小与方向呢？",
        expectedKeywords: ["L/2", "qB²L²/8m", "x轴正方向"],
        successFeedback: "对！$r=L/2$ 得 $U_0=qB^2L^2/(8m)$；$E=qB^2L/(4m)$ 沿 $x$ 轴正方向。",
        diagnostics: {
          missed_condition: "回看条件表：垂直挡板射入 $K$，$K$ 为 $MN$ 中点，$MN=L$。",
          wrong_model: "本题应调用：$r=NK=\\dfrac L2$，$U_0=\\dfrac{qB^2L^2}{8m}$。",
          tool_conversion_stuck: "第一步先做条件转译：画垂直挡板的圆弧，由几何关系定 $r=L/2$。",
          calculation_slip: "对照条件表末行复核：由唯一圆轨迹得 $\\theta=60^\\circ$，分解出 $v_y''=\\dfrac{qBL}{4m}$、$v_x''=\\dfrac{qBL}{4\\sqrt3m}$，圆周分运动半径 $r_c=\\dfrac{\\sqrt3}{12}L$。"
        }
      },
      {
        id: "cp-2",
        title: "分解运动求最近位置",
        prompt: "第 (3) 问轨迹半径与出射角是多少？离 $y$ 轴最近时的坐标是什么？",
        expectedKeywords: ["√3/6", "60", "3/4"],
        successFeedback: "正确！$r''=\\sqrt3L/6$、$\\theta=60^\\circ$，转过 $3/4+n$ 周时最近，坐标见标准答案。",
        diagnostics: {
          missed_condition: "回看条件表：垂直挡板射入 $K$，$K$ 为 $MN$ 中点，$MN=L$。",
          wrong_model: "本题应调用：$r=NK=\\dfrac L2$，$U_0=\\dfrac{qB^2L^2}{8m}$。",
          tool_conversion_stuck: "第一步先做条件转译：画垂直挡板的圆弧，由几何关系定 $r=L/2$。",
          calculation_slip: "对照条件表末行复核：由唯一圆轨迹得 $\\theta=60^\\circ$，分解出 $v_y''=\\dfrac{qBL}{4m}$、$v_x''=\\dfrac{qBL}{4\\sqrt3m}$，圆周分运动半径 $r_c=\\dfrac{\\sqrt3}{12}L$。"
        }
      }
    ],
    closingSummary: ["第一，加速电场用动能定理、磁场用洛伦兹力提供向心力，二者联立把电压与半径直接挂钩。", "第二，出孔后匀速直线运动要求电场力与洛伦兹力等大反向，据此定电场大小和方向。", "第三，正交复合场中可把运动分解为沿一个方向的匀速直线运动与匀速圆周运动，周期性要写出通项。"],
    variantQuestion: "若粒子带负电，第 (2) 问所需电场方向应如何改变？"
  }
}
