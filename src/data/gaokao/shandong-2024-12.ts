import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2024_12: GaokaoProblem = {
  id: "prob-2024-shandong-12",
  subject: "physics",
  year: 2024,
  province: "山东",
  paper: "山东卷",
  questionNumber: 12,
  totalScore: 4,
  category: "objective-finale",
  questionFormat: "multi-choice",
  title: "斜抛落在斜坡上的运动分解",
  topic: "kinematics-dynamics",
  topicLabel: "斜抛运动",
  knowledgeIds: ["mechanics-5-3", "mechanics-5-1"],
  difficulty: 4,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/山东/2024年高考物理试卷（山东）（教师版）.pdf",
  sourcePages: "P8–P9",
  diagramId: "prob-2024-shandong-12",
  stem: "如图所示，工程队向峡谷对岸平台抛射重物，初速度 $v_0$ 大小为 $20\\,\\text{m/s}$，与水平方向的夹角为 $30^\\circ$，抛出点 $P$ 和落点 $Q$ 的连线与水平方向夹角为 $30^\\circ$，重力加速度大小取 $10\\,\\text{m/s}^2$，忽略空气阻力。重物在此运动过程中，下列说法正确的是（  ）\n\nA. 运动时间为 $2\\sqrt3\\,\\text{s}$\nB. 落地速度与水平方向夹角为 $60^\\circ$\n\nC. 重物离 $PQ$ 连线的最远距离为 $10\\,\\text{m}$\nD. 轨迹最高点与落点的高度差为 $45\\,\\text{m}$",
  officialAnswer: "BD",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 山东卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  targetAnimation: {
    animId: "anim-oblique-throw",
    presetParams: {
      v0: 20,
      angle: 30,
      g: 10
    },
    presetDescription: "斜抛运动水平匀速与竖直匀减速分解"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "沿 PQ 与垂直 PQ 分解",
          textbookModule: "必修二 · 抛体运动",
          coreIdea: "把初速度与重力加速度都分解到沿 $PQ$ 与垂直 $PQ$ 两方向，垂直 $PQ$ 方向为类竖直上抛，返回 $PQ$ 时位移为零。",
          knowledgeId: "mechanics-5-1",
          animId: "anim-oblique-throw",
          animParams: {
            v0: 20,
            angle: 30,
            g: 10
          }
        },
        {
          name: "水平-竖直分解与最高点",
          textbookModule: "必修二 · 抛体运动",
          coreIdea: "水平匀速 $v_x=v_0\\cos30^\\circ$，竖直上抛到最高点 $v_y=0$ 后自由下落。",
          knowledgeId: "mechanics-5-3"
        }
      ],
      stitchingPoints: ["沿 $PQ$ 方向的分解直接给出飞行时间与离 $PQ$ 最远距离；水平-竖直分解直接给出落地速度方向与最高点到落点的高度差。"],
      disguises: ["把“与水平夹角 $30^\\circ$”与“$PQ$ 与水平夹角 $30^\\circ$”混为一谈，误算初速度与 $PQ$ 的夹角为 $30^\\circ$（实为 $60^\\circ$）。"]
    },
    conditionTable: [
      {
        signal: "$v_0=20\\,\\text{m/s}$ 与水平成 $30^\\circ$，$PQ$ 与水平成 $30^\\circ$（向下）",
        triggeredModel: "沿 $PQ$：$v_1=v_0\\cos60^\\circ=10\\,\\text{m/s}$；垂直 $PQ$：$v_2=v_0\\sin60^\\circ=10\\sqrt3\\,\\text{m/s}$",
        hiddenTrap: "把初速度与 $PQ$ 的夹角当成 $30^\\circ$",
        firstAction: "画出 $v_0$ 与 $PQ$ 夹角 $60^\\circ$，分解速度与 $g$"
      },
      {
        signal: "重力加速度 $g=10\\,\\text{m/s}^2$",
        triggeredModel: "沿 $PQ$：$a_1=g\\sin30^\\circ=5$；垂直 $PQ$：$a_2=g\\cos30^\\circ=5\\sqrt3$",
        hiddenTrap: "两方向分量写反",
        firstAction: "垂直 $PQ$ 方向用 $t=2v_2/a_2=4\\,\\text{s}$ 与 $d_{\\max}=v_2^2/(2a_2)=10\\sqrt3\\,\\text{m}$"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "沿 PQ 分解求飞行时间与最远距离",
        isDecisiveMove: true,
        motivation: "斜面上的抛体改用沿 PQ 与垂直 PQ 分解更简便：垂直 PQ 方向做匀减速往返运动，由对称性求飞行时间与最远距离。",
        derivation: "初速度与 $PQ$ 方向夹角为 $60^\\circ$，故 $v_1=v_0\\cos60^\\circ=10\\,\\text{m/s}$，$v_2=v_0\\sin60^\\circ=10\\sqrt3\\,\\text{m/s}$；重力分量 $a_1=g\\sin30^\\circ=5\\,\\text{m/s}^2$，$a_2=g\\cos30^\\circ=5\\sqrt3\\,\\text{m/s}^2$。\n\n垂直 $PQ$ 方向回到 $PQ$ 时位移为零：$t=\\dfrac{2v_2}{a_2}=\\dfrac{2\\times10\\sqrt3}{5\\sqrt3}=4\\,\\text{s}$，A 错。\n\n最远距离 $d_{\\max}=\\dfrac{v_2^2}{2a_2}=\\dfrac{300}{10\\sqrt3}=10\\sqrt3\\,\\text{m}$，C 错。"
      },
      {
        id: "step-2",
        title: "水平-竖直分解判落地角与最高点高度差",
        derivation: "落地时竖直分速度 $v_y=-v_0\\sin30^\\circ+gt=-10+40=30\\,\\text{m/s}$，水平分速度 $v_x=v_0\\cos30^\\circ=10\\sqrt3\\,\\text{m/s}$，故 $\\tan\\theta=\\dfrac{v_y}{v_x}=\\sqrt3$，$\\theta=60^\\circ$，B 正确。\n\n上升到最高点用时 $t_1=\\dfrac{v_0\\sin30^\\circ}{g}=1\\,\\text{s}$，从最高点到落地用时 $t_2=t-t_1=3\\,\\text{s}$，高度差 $h=\\dfrac12gt_2^2=\\dfrac12\\times10\\times9=45\\,\\text{m}$，D 正确。答案为 BD。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "认清夹角",
        prompt: "初速度与 $PQ$ 连线的夹角是 $30^\\circ$ 还是 $60^\\circ$？"
      },
      {
        level: 2,
        stage: "沿 PQ 分解",
        prompt: "垂直 $PQ$ 方向初速度与加速度各是多少？返回 $PQ$ 需要多长时间？"
      },
      {
        level: 3,
        stage: "判落地角",
        prompt: "先求落地时 $v_y$ 与 $v_x$，再用 $\\tan\\theta=v_y/v_x$ 求落地角。"
      }
    ],
    microVariant: {
      title: "微变式：若 $PQ$ 连线与水平夹角改为 $45^\\circ$",
      statement: "初速度仍为 $20\\,\\text{m/s}$、与水平成 $30^\\circ$，飞行时间如何求？",
      oralRequirement: "口述新夹角下的速度分解式。",
      referenceApproach: "初速度在水平上方 $30^\\circ$、$PQ$ 在水平下方 $45^\\circ$，二者夹角为 $30^\\circ+45^\\circ=75^\\circ$；垂直 $PQ$ 初速 $v_2=20\\sin75^\\circ$，垂直 $PQ$ 加速度 $a_2=10\\cos45^\\circ$，由 $t=2v_2/a_2$ 得 $t\\approx 5.5\\,\\text{s}$。"
    }
  },
  coachScript: {
    openingMessage: "斜抛落到斜坡上，沿 $PQ$ 与垂直 $PQ$ 分解能最快算出飞行时间和最远距离；落地角与最高点高度差再换回水平-竖直分解。",
    checkpoints: [
      {
        id: "cp-1",
        title: "沿 PQ 分解求时间与最远距离",
        prompt: "初速度与 $PQ$ 的夹角是多少？飞行时间与最远距离各为多少？",
        expectedKeywords: ["60", "4", "10√3"],
        successFeedback: "对！夹角 $60^\\circ$，$t=4\\,\\text{s}$，$d_{\\max}=10\\sqrt3\\,\\text{m}$，A、C 错。",
        diagnostics: {
          missed_condition: "回看条件表：$v_0=20\\,\\text{m/s}$ 与水平成 $30^\\circ$，$PQ$ 与水平成 $30^\\circ$（向下）。",
          wrong_model: "本题应调用：沿 $PQ$：$v_1=v_0\\cos60^\\circ=10\\,\\text{m/s}$；垂直 $PQ$：$v_2=v_0\\sin60^\\circ=10\\sqrt3\\,\\text{m/s}$。",
          tool_conversion_stuck: "第一步先做条件转译：画出 $v_0$ 与 $PQ$ 夹角 $60^\\circ$，分解速度与 $g$。",
          calculation_slip: "对照条件表末行复核：垂直 $PQ$ 方向用 $t=2v_2/a_2=4\\,\\text{s}$ 与 $d_{\\max}=v_2^2/(2a_2)=10\\sqrt3\\,\\text{m}$。"
        }
      },
      {
        id: "cp-2",
        title: "水平-竖直分解判 B、D",
        prompt: "落地时 $v_y$ 与 $v_x$ 各是多少？最高点到落点高度差是多少？",
        expectedKeywords: ["30", "60", "45", "BD"],
        successFeedback: "正确！$\\tan\\theta=\\sqrt3$ 得 $60^\\circ$，高度差 $45\\,\\text{m}$，答案 BD。",
        diagnostics: {
          missed_condition: "回看条件表：$v_0=20\\,\\text{m/s}$ 与水平成 $30^\\circ$，$PQ$ 与水平成 $30^\\circ$（向下）。",
          wrong_model: "本题应调用：沿 $PQ$：$v_1=v_0\\cos60^\\circ=10\\,\\text{m/s}$；垂直 $PQ$：$v_2=v_0\\sin60^\\circ=10\\sqrt3\\,\\text{m/s}$。",
          tool_conversion_stuck: "第一步先做条件转译：画出 $v_0$ 与 $PQ$ 夹角 $60^\\circ$，分解速度与 $g$。",
          calculation_slip: "对照条件表末行复核：垂直 $PQ$ 方向用 $t=2v_2/a_2=4\\,\\text{s}$ 与 $d_{\\max}=v_2^2/(2a_2)=10\\sqrt3\\,\\text{m}$。"
        }
      }
    ],
    closingSummary: ["第一，抛射方向与斜坡方向的夹角不是抛射仰角，本题为 $60^\\circ$。", "第二，沿斜坡与垂直斜坡分解时，重力也要相应分解，垂直方向是类竖直上抛。", "第三，落地速度与最高点高度差用水平-竖直分解更直接，两套分解按所求量选用。"],
    variantQuestion: "若抛出点和落点等高，沿 $PQ$ 分解还比水平-竖直分解更方便吗？"
  }
}
