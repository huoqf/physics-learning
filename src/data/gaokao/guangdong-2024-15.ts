import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2024_15: GaokaoProblem = {
  id: "prob-2024-guangdong-15",
  subject: "physics",
  year: 2024,
  province: "广东",
  paper: "广东卷",
  questionNumber: 15,
  totalScore: 16,
  category: "free-response",
  questionFormat: "free-response",
  title: "交变电场与匀强磁场组合场中带电粒子周期运动压轴题",
  topic: "electromagnetic-induction",
  topicLabel: "带电粒子在组合场中的运动",
  knowledgeIds: ["electricity-3-4", "electricity-1-3", "electricity-5-1"],
  masterModelId: "model-combined-fields",
  difficulty: 5,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/广东/2024年高考物理试卷（广东）（教师版）.pdf",
  sourcePages: "P14–P15",
  diagramId: "prob-2024-guangdong-15",
  stem: "如图甲所示，两块平行正对的金属板水平放置，板间加上如图乙所示幅值为 $U_0$、周期为 $t_0$ 的交变电压。金属板左侧存在一水平向右的恒定匀强电场，右侧分布着垂直纸面向外的匀强磁场。磁感应强度大小为 $B$。一带电粒子在 $t=0$ 时刻从左侧电场某处由静止释放，在 $t=t_0$ 时刻从下板左端边缘位置水平向右进入金属板间的电场内，在 $t=2t_0$ 时刻第一次离开金属板间的电场、水平向右进入磁场，并在 $t=3t_0$ 时刻从下板右端边缘位置再次水平进入金属板间的电场。已知金属板的板长是板间距离的 $\\frac{\\pi}{3}$ 倍，粒子质量为 $m$。忽略粒子所受的重力和场的边缘效应。\n\n（1）判断带电粒子的电性并求其所带的电荷量 $q$；\n\n（2）求金属板的板间距离 $D$ 和带电粒子在 $t=t_0$ 时刻的速度大小 $v$；\n\n（3）求从 $t=0$ 时刻开始到带电粒子最终碰到上金属板的过程中，电场力对粒子做的功 $W$。",
  officialAnswer: "（1）正电，$q=\\frac{\\pi m}{Bt_0}$；（2）$D=\\sqrt{\\frac{3\\pi t_0 U_0}{8B}}$，$v=\\pi\\sqrt{\\frac{\\pi U_0}{24Bt_0}}$；（3）$W=\\frac{\\pi m U_0(\\pi^2+16)}{48Bt_0}$",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 广东卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  targetAnimation: {
    animId: "anim-charge-in-bfield",
    presetParams: {
      mode: 2,
      boundaryType: 0,
      q: 1,
      m: 1,
      v: 2,
      B: 1,
      bDirection: -1,
      showGeometry: 1,
      showArc: 1
    },
    presetDescription: "观察带电粒子在匀强磁场中的半圆轨道与周期"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "带电粒子在匀强磁场中的圆周运动",
          textbookModule: "选择性必修二 · 带电粒子在匀强磁场中的运动",
          coreIdea: "$qvB=m\\frac{v^2}{r}$，$T=\\frac{2\\pi m}{qB}$；在磁场中运动半周用时 $T/2$。",
          knowledgeId: "electricity-3-4"
        },
        {
          name: "交变电场中的分段匀变速",
          textbookModule: "必修三 · 带电粒子在电场中的运动",
          coreIdea: "板间竖直方向前半周期匀加速、后半周期反向匀减速，末竖直速度为零；水平方向始终匀速。",
          knowledgeId: "electricity-1-3"
        },
        {
          name: "动能定理与分段电场力做功",
          textbookModule: "必修二 · 动能定理",
          coreIdea: "交变电场中一个完整周期内电场力总功为零；左侧匀强电场往返一次总功为零，可用始末动能加末段电场力功求总功。",
          knowledgeId: "electricity-5-1"
        }
      ],
      stitchingPoints: ["磁场半周用时 $t_0$ 锁定 $q$；板间竖直位移 $y=2r$ 与板长 $vt_0=\\pi D/3$ 联立锁定 $D$、$v$；总功只需算起始加速获得的 $\\frac12mv^2$ 与最后 $0.5t_0$ 电场力做功 $U_0q/3$。"],
      disguises: ["看似无限往复的复杂轨迹，实际上大部分周期电场力做功为零，只有首段与末段贡献净功。"]
    },
    conditionTable: [
      {
        signal: "$t=2t_0$ 入磁场、$t=3t_0$ 从下板右端回到板间",
        triggeredModel: "磁场中运动半周，$T=2t_0=\\frac{2\\pi m}{qB}$",
        hiddenTrap: "误把 $t_0$ 当成完整圆周周期",
        firstAction: "由左手定则判正电，得 $q=\\frac{\\pi m}{Bt_0}$"
      },
      {
        signal: "板长 $\\frac{\\pi}{3}D$，板间 $t_0$ 内竖直先加速后减速至零",
        triggeredModel: "$\\frac{\\pi}{3}D=vt_0$，$y=2\\times\\frac{1}{2}\\frac{U_0q}{Dm}(\\frac{t_0}{2})^2=2r=\\frac{2mv}{qB}$",
        hiddenTrap: "漏掉“后半周期反向减速”使竖直位移算错一半",
        firstAction: "联立解得 $D=\\sqrt{\\frac{3\\pi t_0U_0}{8B}}$、$v=\\pi\\sqrt{\\frac{\\pi U_0}{24Bt_0}}$，且 $D=3r$"
      },
      {
        signal: "$t=3t_0$ 至 $6t_0$ 的周期性运动与 $6.5t_0$ 碰上板",
        triggeredModel: "板间整周期电场力做功为零、左侧电场往返做功为零",
        hiddenTrap: "逐段累加每一周期位移与做功导致繁算",
        firstAction: "总功 $W=\\frac{1}{2}mv^2+\\frac{U_0q}{D}\\cdot\\frac{D}{3}$"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "磁场半周定粒子电性与电荷量",
        derivation: "由粒子在右侧垂直纸面向外的磁场中向下偏转形成半圆轨迹，结合左手定则可知粒子带正电。\n\n粒子 $2t_0$ 进入磁场、$3t_0$ 离开磁场，用时 $t_0$ 恰为半周期，故 $T=2t_0$。由\n$$T=\\frac{2\\pi m}{qB}$$\n得\n$$q=\\frac{\\pi m}{Bt_0}$$"
      },
      {
        id: "step-2",
        title: "板间竖直位移与磁场直径联立求 $D$、$v$",
        isDecisiveMove: true,
        motivation: "粒子在板间的竖直偏移与它在磁场中做半圆的直径是同一段距离 $y=2r$，把两条运动学线索接起来即可消去未知量。",
        derivation: "设板间距为 $D$，板长 $L=\\frac{\\pi}{3}D$。水平方向匀速：\n$$\\frac{\\pi}{3}D = v t_0$$\n\n板间竖直加速度大小 $a=\\frac{U_0q}{Dm}$，前半周期加速、后半周期反向减速至竖直速度为零，故竖直位移\n$$y=2\\times\\frac{1}{2}a\\left(\\frac{t_0}{2}\\right)^2=\\frac{U_0q t_0^2}{4Dm}$$\n\n磁场中 $qvB=m\\frac{v^2}{r}$，且 $y=2r=\\frac{2mv}{qB}$。联立得\n$$Dv=\\frac{\\pi^2U_0}{8B}$$\n再与 $v=\\frac{\\pi D}{3t_0}$ 联立解得\n$$D=\\sqrt{\\frac{3\\pi t_0 U_0}{8B}},\\qquad v=\\pi\\sqrt{\\frac{\\pi U_0}{24Bt_0}},\\qquad D=3r$$"
      },
      {
        id: "step-3",
        title: "分段做功归零与末段碰板求总功",
        isDecisiveMove: true,
        motivation: "交变电场在一个完整周期内先加速后减速、竖直速度复原，电场力总功为零；左侧恒定电场往返一次净功也为零，因此只需算起始加速与最后 $0.5t_0$ 碰上板两段。",
        derivation: "$t=3t_0$ 粒子从下板右端水平进入板间，经一个周期 $t_0$ 后竖直净上移 $2r=\\frac{2D}{3}$ 且竖直速度复原，水平走过板长进入左侧电场；$4t_0\\sim6t_0$ 在左侧电场先减速至零再反向加速回到板间，往返电场力总功为零。\n\n$6t_0$ 粒子距上板 $\\frac{D}{3}$，在随后 $0.5t_0$ 内受竖直向上电场力 $\\frac{U_0q}{D}$ 前进 $\\frac{D}{3}$ 碰到上板，做功 $\\frac{U_0q}{3}=\\frac{\\pi mU_0}{3Bt_0}$。\n\n起始在左侧电场由静止加速到 $v$，电场力做功 $\\frac{1}{2}mv^2=\\frac{\\pi^3mU_0}{48Bt_0}$。故\n$$W=\\frac{1}{2}mv^2+\\frac{U_0q}{3}=\\frac{\\pi mU_0(\\pi^2+16)}{48Bt_0}$$"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "磁场周期",
        prompt: "粒子在磁场中从 $2t_0$ 到 $3t_0$ 走了半周还是整周？由此求 $T$ 与 $q$。"
      },
      {
        level: 2,
        stage: "几何与运动学联系",
        prompt: "板间竖直位移 $y$ 与磁场中半圆直径 $2r$ 有什么关系？板长 $\\frac{\\pi}{3}D$ 与 $vt_0$ 呢？"
      },
      {
        level: 3,
        stage: "做功归零",
        prompt: "一个完整周期内交变电场力做功为何为零？左侧电场往返一次做功为何为零？只剩哪两段？"
      }
    ],
    microVariant: {
      title: "微变式：板长改为板间距的 $\\frac{\\pi}{2}$ 倍",
      statement: "其余条件不变，板长为 $\\frac{\\pi}{2}D$，则 $D$ 与 $r$ 的比值会如何变化？",
      oralRequirement: "口述联立方程的变化。",
      referenceApproach: "由 $\\frac{\\pi}{2}D=vt_0$ 与 $Dv=\\frac{\\pi^2U_0}{8B}$ 联立得 $D^2=\\frac{\\pi U_0t_0}{4B}$，而 $r$ 随之变化，需重新由 $D=2r$ 类关系求比值。"
    }
  },
  coachScript: {
    openingMessage: "2024 广东压轴题：磁场半周锁定电荷量，板间偏移对接半圆直径锁定几何，最后用“整周期做功归零”把长轨迹缩短成两段。",
    checkpoints: [
      {
        id: "cp-1",
        title: "电性与电荷量",
        prompt: "由左手定则判断粒子电性，并由磁场中运动时间求 $q$。",
        expectedKeywords: ["正电", "πm/(Bt0)"],
        successFeedback: "正确！粒子带正电，$q=\\frac{\\pi m}{Bt_0}$。",
        diagnostics: {
          missed_condition: "粒子在磁场中只运动了半周（$t_0$）。",
          wrong_model: "$T=2\\pi m/(qB)$，半周用时 $T/2=t_0$。",
          tool_conversion_stuck: "先由轨迹弯曲方向配合左手定则定电性。",
          calculation_slip: "$q=2\\pi m/(B\\cdot 2t_0)$。"
        }
      },
      {
        id: "cp-2",
        title: "联立求 D 与 v",
        prompt: "写出板长关系和 $y=2r$ 的联立方程，求 $D$ 与 $v$。",
        expectedKeywords: ["πD/3=vt0", "2r", "3πt0U0/(8B)"],
        successFeedback: "精准！$D=\\sqrt{3\\pi t_0U_0/(8B)}$，$v=\\pi\\sqrt{\\pi U_0/(24Bt_0)}$。",
        diagnostics: {
          missed_condition: "板间竖直位移等于磁场半圆直径 $2r$。",
          wrong_model: "竖直方向先加速 $0.5t_0$ 再反向减速 $0.5t_0$。",
          tool_conversion_stuck: "由 $qvB=mv^2/r$ 得 $r=mv/(qB)$。",
          calculation_slip: "核对 $Dv=\\pi^2U_0/(8B)$。"
        }
      },
      {
        id: "cp-3",
        title: "分段做功与总功",
        prompt: "哪些周期电场力做功为零？最后碰上板前竖直位移是多少？总功 $W$ 是多少？",
        expectedKeywords: ["零", "D/3", "π²+16"],
        successFeedback: "满分！$W=\\frac{\\pi mU_0(\\pi^2+16)}{48Bt_0}$。",
        diagnostics: {
          missed_condition: "板间整周期末竖直速度复原，电场力做功为零。",
          wrong_model: "左侧恒定电场往返一次电场力做功为零。",
          tool_conversion_stuck: "$W=\\frac12mv^2+\\frac{U_0q}{D}\\cdot\\frac{D}{3}$。",
          calculation_slip: "$\\frac12mv^2=\\frac{\\pi^3mU_0}{48Bt_0}$，$\\frac{U_0q}{3}=\\frac{16\\pi mU_0}{48Bt_0}$。"
        }
      }
    ],
    closingSummary: ["第一，磁场中运动半周用时 $t_0$，由 $T=2\\pi m/(qB)=2t_0$ 得正电、$q=\\pi m/(Bt_0)$。", "第二，板间竖直位移等于磁场半圆直径 $y=2r$，与 $\\pi D/3=vt_0$ 联立得 $D=\\sqrt{3\\pi t_0U_0/(8B)}$、$v=\\pi\\sqrt{\\pi U_0/(24Bt_0)}$。", "第三，整周期与左侧往返电场力做功均为零，总功只剩 $\\frac12mv^2+U_0q/3=\\pi mU_0(\\pi^2+16)/(48Bt_0)$。"],
    variantQuestion: "若粒子在 $6t_0$ 进入板间时电压相位反转，它还能否碰到上极板？"
  }
}
