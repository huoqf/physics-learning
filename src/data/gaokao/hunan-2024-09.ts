import type { GaokaoProblem } from '@/types/gaokao'

export const hunan2024_09: GaokaoProblem = {
  id: "prob-2024-hunan-09",
  subject: "physics",
  year: 2024,
  province: "湖南",
  paper: "湖南卷",
  questionNumber: 9,
  totalScore: 5,
  category: "objective-finale",
  questionFormat: "multi-choice",
  title: "洛埃镜实验与平面镜微小倾斜对条纹的影响",
  topic: "thermodynamics-optics",
  topicLabel: "光的干涉",
  knowledgeIds: ["wave-optics-1-5", "wave-optics-1-6"],
  difficulty: 4,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/湖南/2024年高考物理试卷（湖南）（教师版）.pdf",
  sourcePages: "P6–P8",
  diagramId: "prob-2024-hunan-09",
  stem: "1834 年，洛埃利用平面镜得到杨氏双缝干涉的结果（称洛埃镜实验），平面镜沿 $OA$ 放置，靠近并垂直于光屏。某同学重复此实验时，平面镜意外倾斜了某微小角度 $\\theta$，如图所示。$S$ 为单色点光源。下列说法正确的是（  ）\n\nA. 沿 $AO$ 向左略微平移平面镜，干涉条纹不移动\n\nB. 沿 $OA$ 向右略微平移平面镜，干涉条纹间距减小\n\nC. 若 $\\theta=0^\\circ$，沿 $OA$ 向右略微平移平面镜，干涉条纹间距不变\n\nD. 若 $\\theta=0^\\circ$，沿 $AO$ 向左略微平移平面镜，干涉条纹向 $A$ 处移动",
  officialAnswer: "BC",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 湖南卷教师版 .pdf 文本层核阅（L1 解析）+ 教育考试院公开参考答案交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。",
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "洛埃镜虚像等效双光源",
          textbookModule: "选择性必修一 · 光的干涉",
          coreIdea: "反射光等效为虚像 $S'$ 发出，与 $S$ 构成相干光源，等效双缝间距 $d=2a$。",
          knowledgeId: "wave-optics-1-5"
        },
        {
          name: "双缝干涉条纹间距",
          textbookModule: "选择性必修一 · 光的干涉",
          coreIdea: "$\\Delta x=\\frac{l}{d}\\lambda$，$l$ 为光源到光屏距离，$d$ 为等效双光源间距。",
          knowledgeId: "wave-optics-1-6"
        }
      ],
      stitchingPoints: ["$\\theta=0$ 时平移平面镜不改变 $S$、$S'$ 位置与到屏距离，条纹间距与位置都不变；$\\theta\\neq0$ 时右移使虚像 $S'$ 远离 $S$，等效间距增大、条纹变密。"],
      disguises: ["平面镜的平移是否改变虚像位置，取决于镜面是否倾斜，不能一概而论。"]
    },
    conditionTable: [
      {
        signal: "$\\theta=0^\\circ$，沿镜面平移平面镜",
        triggeredModel: "$S'$ 是 $S$ 关于镜面的对称像，镜面所在直线不变则 $S'$ 不变",
        hiddenTrap: "以为镜面平移会带动虚像移动",
        firstAction: "$l$、$d$ 均不变，条纹间距不变且不移动，C 对 D 错"
      },
      {
        signal: "$\\theta\\neq0$，平面镜沿 $OA$ 右移",
        triggeredModel: "镜面倾斜使虚像 $S'$ 偏移量增大，$d$ 增大，$\\Delta x=l\\lambda/d$ 减小",
        hiddenTrap: "误判虚像向 $S$ 靠近",
        firstAction: "由光路图得 $d$ 增大、条纹间距减小，B 对 A 错"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "镜面不倾斜时的等效双光源",
        derivation: "$S$ 发出的直射光与经平面镜反射的光来自同一光源，满足相干条件。反射光可等效为虚像 $S'$ 发出的光，设 $S$ 与 $S'$ 距离为 $d=2a$、到光屏距离为 $l$，则条纹间距\n$$\\Delta x=\\frac{l}{d}\\lambda$$\n当 $\\theta=0^\\circ$ 时，沿镜面方向平移平面镜不改变镜面所在直线，故虚像 $S'$ 位置不变，$l$、$d$ 均不变，条纹间距不变也不移动：C 正确，D 错误。"
      },
      {
        id: "step-2",
        title: "镜面倾斜时平移的影响",
        isDecisiveMove: true,
        motivation: "倾斜镜面的对称轴随平面镜移动而改变，必须重新作出虚像 $S'$，比较它与 $S$ 的距离变化。",
        derivation: "当镜面倾斜微小角 $\\theta$ 时，沿 $OA$ 向右略微平移平面镜，镜面所在直线相对 $S$ 的位置改变，虚像 $S'$ 与 $S$ 的等效间距 $d$ 增大，由 $\\Delta x=\\frac{l}{d}\\lambda$ 知条纹间距减小：B 正确。\n\n沿 $AO$ 向左平移时虚像与条纹位置都会变化，A 错误。选 BC。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "等效光源",
        prompt: "洛埃镜中哪一束光可看作虚像 $S'$ 发出？$S$ 与 $S'$ 是不是相干光源？"
      },
      {
        level: 2,
        stage: "不倾斜平移",
        prompt: "$\\theta=0$ 时沿镜面方向平移平面镜，镜面所在直线变不变？虚像 $S'$ 动不动？"
      },
      {
        level: 3,
        stage: "倾斜平移",
        prompt: "$\\theta\\neq0$ 时右移平面镜，虚像 $S'$ 远离还是靠近 $S$？由 $\\Delta x=l\\lambda/d$ 判断条纹疏密。"
      }
    ],
    microVariant: {
      title: "微变式：增大点光源 $S$ 到镜面的距离",
      statement: "$\\theta=0$ 时把 $S$ 向上远离镜面少许，条纹间距如何变化？",
      oralRequirement: "口述 $d$ 的变化。",
      referenceApproach: "$d=2a$ 增大，$\\Delta x=l\\lambda/d$ 减小，条纹变密。"
    }
  },
  coachScript: {
    openingMessage: "洛埃镜的反射光等效为虚像光源，平移镜面是否影响虚像，取决于镜面是否倾斜。",
    checkpoints: [
      {
        id: "cp-1",
        title: "不倾斜时的结论",
        prompt: "$\\theta=0$ 时平移平面镜，虚像 $S'$ 的位置与条纹间距、位置是否改变？",
        expectedKeywords: ["不变", "C"],
        successFeedback: "正确！镜面所在直线不变，虚像不动，条纹不变，C 对 D 错。",
        diagnostics: {
          missed_condition: "虚像是 $S$ 关于镜面所在直线的对称点。",
          wrong_model: "$\\Delta x=l\\lambda/d$。",
          tool_conversion_stuck: "先确认镜面直线是否改变。",
          calculation_slip: "沿镜面平移不改变镜面所在直线。"
        }
      },
      {
        id: "cp-2",
        title: "倾斜时的结论",
        prompt: "$\\theta\\neq0$ 时沿 $OA$ 右移，等效间距 $d$ 如何变化、条纹间距如何变化？",
        expectedKeywords: ["增大", "减小", "BC"],
        successFeedback: "满分！$d$ 增大、条纹间距减小，选 BC。",
        diagnostics: {
          missed_condition: "倾斜镜面的对称轴随平移而改变。",
          wrong_model: "需重作虚像 $S'$ 比较 $d$。",
          tool_conversion_stuck: "$d$ 增大导致 $\\Delta x$ 减小。",
          calculation_slip: "条纹间距与 $d$ 成反比。"
        }
      }
    ],
    closingSummary: ["第一，洛埃镜反射光等效为点光源 $S$ 的虚像 $S'$，与直射光构成相干光源。", "第二，$\\theta=0$ 时沿镜面平移不改变镜面所在直线，虚像与条纹均不变，C 对 D 错。", "第三，镜面倾斜时右移使等效双光源间距增大，条纹间距减小，B 对 A 错。"],
    variantQuestion: "洛埃镜实验中，反射光在镜面反射处是否有半波损失？这会影响条纹间距吗？"
  }
}
