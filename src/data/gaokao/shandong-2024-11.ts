import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2024_11: GaokaoProblem = {
  id: "prob-2024-shandong-11",
  subject: "physics",
  year: 2024,
  province: "山东",
  paper: "山东卷",
  questionNumber: 11,
  totalScore: 4,
  category: "objective-finale",
  questionFormat: "multi-choice",
  title: "半圆弧导轨金属棒电磁阻尼",
  topic: "electromagnetic-induction",
  topicLabel: "电磁阻尼与能量转化",
  knowledgeIds: ["electricity-4-5", "electricity-4-9", "electricity-3-1"],
  difficulty: 4,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/山东/2024年高考物理试卷（山东）（教师版）.pdf",
  sourcePages: "P7–P8",
  diagramId: "prob-2024-shandong-11",
  stem: "如图所示，两条相同的半圆弧形光滑金属导轨固定在水平桌面上，其所在平面竖直且平行，导轨最高点到水平桌面的距离等于半径，最低点的连线 $OO'$ 与导轨所在竖直面垂直。空间充满竖直向下的匀强磁场（图中未画出），导轨左端由导线连接。现将具有一定质量和电阻的金属棒 $MN$ 平行 $OO'$ 放置在导轨图示位置，由静止释放。$MN$ 运动过程中始终平行于 $OO'$ 且与两导轨接触良好，不考虑自感影响，下列说法正确的是（  ）\n\nA. $MN$ 最终一定静止于 $OO'$ 位置\n\nB. $MN$ 运动过程中安培力始终做负功\n\nC. 从释放到第一次到达 $OO'$ 位置过程中，$MN$ 的速率一直在增大\n\nD. 从释放到第一次到达 $OO'$ 位置过程中，$MN$ 中电流方向由 $M$ 到 $N$",
  officialAnswer: "ABD",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 山东卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  targetAnimation: {
    animId: "anim-induction-single-rod",
    presetParams: {
      magneticB: 0.5,
      resistance: 1,
      rodMass: 1,
      railSpacing: 1
    },
    presetDescription: "单杆切割磁感线产生感应电流与安培力"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "电磁阻尼与能量耗散",
          textbookModule: "选择性必修二 · 电磁感应",
          coreIdea: "回路有感应电流产生焦耳热，机械能不断转化为内能，最终停在重力势能最低的 $OO'$ 处。",
          knowledgeId: "electricity-4-9",
          animId: "anim-induction-single-rod",
          animParams: {
            magneticB: 0.5,
            resistance: 1,
            rodMass: 1,
            railSpacing: 1
          }
        },
        {
          name: "右手定则与安培力做功",
          textbookModule: "选择性必修二 · 电磁感应",
          coreIdea: "感应电流所受安培力总是阻碍相对运动，故安培力始终做负功。",
          knowledgeId: "electricity-4-5"
        }
      ],
      stitchingPoints: ["把“光滑导轨但有电阻”识别为电磁阻尼：机械能单调减少；再分别用右手定则判电流方向、用切向合力判速率是否一直增大。"],
      disguises: ["把“重力沿切向分力趋近零”误认为速率一直增大；把安培力方向判为有时做正功。"]
    },
    conditionTable: [
      {
        signal: "导轨光滑、金属棒有电阻、磁场竖直向下且不考虑自感",
        triggeredModel: "$W_{\\text{安}}<0$，机械能转化为焦耳热",
        hiddenTrap: "认为无摩擦即机械能守恒",
        firstAction: "确认回路中有感应电流，机械能不断减少"
      },
      {
        signal: "第一次到达 $OO'$ 位置前，重力切向分力逐渐减小到零",
        triggeredModel: "到达 $OO'$ 前切向合力已反向，棒先加速后减速",
        hiddenTrap: "认为到最低点前速率单调增大",
        firstAction: "在 $OO'$ 附近重力切向分力趋零而安培力仍阻碍运动，故此前已减速"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "能量与安培力做功判断",
        derivation: "棒运动时切割磁感线，回路产生感应电流并放出焦耳热，机械能不断减小；导轨光滑，故经多次往返后棒最终静止在重力势能最低的 $OO'$ 位置，A 正确。\n\n无论棒向右还是向左运动，安培力总阻碍其运动，故安培力始终做负功，B 正确。"
      },
      {
        id: "step-2",
        title: "速率变化与电流方向判断",
        isDecisiveMove: true,
        motivation: "棒从释放到第一次到 OO' 前切向合力已由重力分量转为安培力主导，速率先增后减；用右手定则判电流方向要先认准磁场竖直向下。",
        derivation: "在靠近 $OO'$ 时重力沿切线方向的分力趋于零，而安培力仍沿切线阻碍运动，说明在到达 $OO'$ 之前切向合力已反向，棒已开始减速，故速率不是一直增大，C 错误。\n\n从释放到第一次到达 $OO'$ 过程中棒向右运动，磁场竖直向下，由右手定则可知 $MN$ 中电流方向由 $M$ 到 $N$，D 正确。答案为 ABD。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "判能量",
        prompt: "导轨光滑但回路有电阻，棒的机械能会守恒吗？最终停在哪里？"
      },
      {
        level: 2,
        stage: "判速率",
        prompt: "在最低点 $OO'$ 附近，重力切向分力与安培力谁占优？"
      },
      {
        level: 3,
        stage: "判电流",
        prompt: "用右手定则判断棒第一次向右下滑时 $MN$ 中的电流方向。"
      }
    ],
    microVariant: {
      title: "微变式：若导轨与棒电阻均为零（超导回路）",
      statement: "棒释放后还能最终停在 $OO'$ 吗？",
      oralRequirement: "口述焦耳热与机械能转化的关系。",
      referenceApproach: "回路无电阻则不产生焦耳热（且不考虑自感时模型需另行讨论），机械能不再因电阻耗散，不能按本题结论停在 $OO'$。"
    }
  },
  coachScript: {
    openingMessage: "先认出“电磁阻尼”这条主线：机械能变焦耳热、安培力始终做负功，再用切向合力与右手定则判细节。",
    checkpoints: [
      {
        id: "cp-1",
        title: "能量与安培力做功",
        prompt: "机械能为什么减少？安培力做功正负如何？最终停在何处？",
        expectedKeywords: ["焦耳热", "负功", "OO"],
        successFeedback: "对！机械能转化为焦耳热，安培力始终做负功，最终停在 $OO'$。",
        diagnostics: {
          missed_condition: "回看条件表：导轨光滑、金属棒有电阻、磁场竖直向下且不考虑自感。",
          wrong_model: "本题应调用：$W_{\\text{安}}<0$，机械能转化为焦耳热。",
          tool_conversion_stuck: "第一步先做条件转译：确认回路中有感应电流，机械能不断减少。",
          calculation_slip: "对照条件表末行复核：在 $OO'$ 附近重力切向分力趋零而安培力仍阻碍运动，故此前已减速。"
        }
      },
      {
        id: "cp-2",
        title: "速率与电流方向",
        prompt: "第一次到 $OO'$ 前速率是否一直增大？电流从 M 到 N 还是 N 到 M？",
        expectedKeywords: ["减速", "M到N", "ABD"],
        successFeedback: "正确！到最低点前已减速，电流由 M 到 N，答案 ABD。",
        diagnostics: {
          missed_condition: "回看条件表：导轨光滑、金属棒有电阻、磁场竖直向下且不考虑自感。",
          wrong_model: "本题应调用：$W_{\\text{安}}<0$，机械能转化为焦耳热。",
          tool_conversion_stuck: "第一步先做条件转译：确认回路中有感应电流，机械能不断减少。",
          calculation_slip: "对照条件表末行复核：在 $OO'$ 附近重力切向分力趋零而安培力仍阻碍运动，故此前已减速。"
        }
      }
    ],
    closingSummary: ["第一，光滑导轨上的闭合有阻回路会因焦耳热产生电磁阻尼，机械能单调减少。", "第二，安培力总是阻碍导体相对磁场的运动，故始终做负功。", "第三，最低点附近重力切向分力趋零，棒在到达最低点前就可能转为减速。"],
    variantQuestion: "若把磁场方向改为竖直向上，最终静止位置与安培力做功正负会改变吗？"
  }
}
