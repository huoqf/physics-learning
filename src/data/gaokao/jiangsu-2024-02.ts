import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2024_02: GaokaoProblem = {
  id: "prob-2024-jiangsu-02",
  subject: "physics",
  year: 2024,
  province: "江苏",
  paper: "江苏卷",
  questionNumber: 2,
  totalScore: 4,
  category: "objective-finale",
  questionFormat: "single-choice",
  title: "偏振片与液晶屏旋转",
  topic: "thermodynamics-optics",
  topicLabel: "光的偏振",
  knowledgeIds: ["wave-optics-1-3"],
  difficulty: 2,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/江苏/2024年高考物理试卷（江苏）（教师版）.pdf",
  sourcePages: "P1",
  stem: "用立体影院的特殊眼镜去观看手机液晶屏幕，左镜片明亮，右镜片暗，现在将手机屏幕旋转 $90^\\circ$，会观察到（  ）\n\nA. 两镜片都变亮　　B. 两镜片都变暗\n\nC. 两镜片没有任何变化　　D. 左镜片变暗，右镜片变亮",
  officialAnswer: "D",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 江苏卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；本题原卷无题干配图。",
  targetAnimation: {
    animId: "anim-polarization",
    presetParams: {
      mode: 0,
      polarizerAngle: 0,
      analyzerAngle: 90
    },
    presetDescription: "偏振片透振方向与线偏振光"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "偏振片透振方向与线偏振光",
          textbookModule: "选择性必修一 · 光",
          coreIdea: "线偏振光通过偏振片：透振方向平行时最亮，垂直时最暗，夹角越大透射光越弱。",
          knowledgeId: "wave-optics-1-3",
          animId: "anim-polarization",
          animParams: {
            mode: 0,
            polarizerAngle: 0,
            analyzerAngle: 90
          }
        }
      ],
      stitchingPoints: ["液晶屏发出线偏振光；旋转屏幕 $90^\\circ$ 等于把入射线偏振光的振动方向转过 $90^\\circ$，原来平行变垂直、原来垂直变平行。"],
      disguises: ["把“旋转手机屏幕”误认为旋转眼镜镜片；认为两镜片同时变亮或变暗。"]
    },
    conditionTable: [
      {
        signal: "初始左镜片明亮、右镜片暗",
        triggeredModel: "左镜透振方向与屏幕偏振方向平行，右镜与之垂直",
        hiddenTrap: "认为左右镜片透振方向相同",
        firstAction: "判定两镜片透振方向互相垂直，且分别与屏幕初始偏振方向平行、垂直"
      },
      {
        signal: "手机屏幕旋转 $90^\\circ$",
        triggeredModel: "夹角由 $0^\\circ\\to90^\\circ$、$90^\\circ\\to0^\\circ$，平行亮、垂直暗",
        hiddenTrap: "旋转后仍按原夹角判断",
        firstAction: "左镜由亮变暗、右镜由暗变亮"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "由偏振方向夹角变化判断明暗",
        isDecisiveMove: true,
        motivation: "把左右镜片透振方向互相垂直与屏幕发出线偏振光作为出发点，屏幕转过 90° 后两镜片与偏振方向的夹角互换，按平行亮、垂直暗判断。",
        derivation: "立体影院眼镜左右镜片是透振方向互相垂直的偏振片，手机液晶屏发出线偏振光。\n\n初始左镜片明亮（透振方向与屏幕偏振方向平行）、右镜片暗（垂直）。将屏幕旋转 $90^\\circ$ 后，入射光偏振方向随之转过 $90^\\circ$：左镜夹角变为 $90^\\circ$ 而变暗，右镜夹角变为 $0^\\circ$ 而变亮，选 D。",
        extensionNote: "定量说明可用马吕斯定律 $I=I_0\\cos^2\\theta$（超出\"选择性必修一\"仅作定性要求的部分）：夹角在 $0^\\circ$ 与 $90^\\circ$ 间互换时，透射光强在 $I_0$ 与 $0$ 间互换，结论与定性判断一致。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "认器件",
        prompt: "立体眼镜的两片镜片是什么光学元件？它们的透振方向关系如何？"
      },
      {
        level: 2,
        stage: "定初态",
        prompt: "左亮右暗说明镜片透振方向与屏幕偏振方向分别是什么关系？"
      },
      {
        level: 3,
        stage: "转 90°",
        prompt: "屏幕转过 $90^\\circ$ 后两夹角各变成多少？明暗如何互换？"
      }
    ],
    microVariant: {
      title: "微变式：若只把屏幕旋转 $45^\\circ$",
      statement: "左右镜片透过的光强各变为原来的多少？",
      oralRequirement: "定性比较旋转后两镜片的明暗关系（新教材仅作定性要求）。",
      referenceApproach: "屏幕转过 $45^\\circ$ 后，入射光偏振方向与左右两镜片透振方向的夹角均为 $45^\\circ$，由对称性可知两镜片一样亮（拓展验证：按马吕斯定律透射光强均为 $I_0\\cos^2 45^\\circ=I_0/2$）。"
    }
  },
  coachScript: {
    openingMessage: "偏振题只盯“入射线偏振光振动方向”与“偏振片透振方向”的夹角，按“透振方向平行最亮、垂直最暗”判断明暗。",
    checkpoints: [
      {
        id: "cp-1",
        title: "判断两镜片透振方向",
        prompt: "左亮右暗说明左右镜片透振方向互相垂直吗？各与屏幕成什么角？",
        expectedKeywords: ["垂直", "平行", "0", "90"],
        successFeedback: "对！左镜与屏幕平行、右镜与屏幕垂直。",
        diagnostics: {
          missed_condition: "回看条件表：初始左镜片明亮、右镜片暗。",
          wrong_model: "本题应调用：左镜透振方向与屏幕偏振方向平行，右镜与之垂直。",
          tool_conversion_stuck: "第一步先做条件转译：判定两镜片透振方向互相垂直，且分别与屏幕初始偏振方向平行、垂直。",
          calculation_slip: "对照条件表末行复核：左镜由亮变暗、右镜由暗变亮。"
        }
      },
      {
        id: "cp-2",
        title: "旋转 90° 后明暗变化",
        prompt: "屏幕转 $90^\\circ$ 后哪个镜片变亮、哪个变暗？选哪个？",
        expectedKeywords: ["左暗", "右亮", "D"],
        successFeedback: "正确！夹角互换，左镜片变暗、右镜片变亮，选 D。",
        diagnostics: {
          missed_condition: "回看条件表：初始左镜片明亮、右镜片暗。",
          wrong_model: "本题应调用：左镜透振方向与屏幕偏振方向平行，右镜与之垂直。",
          tool_conversion_stuck: "第一步先做条件转译：判定两镜片透振方向互相垂直，且分别与屏幕初始偏振方向平行、垂直。",
          calculation_slip: "对照条件表末行复核：左镜由亮变暗、右镜由暗变亮。"
        }
      }
    ],
    closingSummary: ["第一，立体影院眼镜的两镜片是透振方向互相垂直的偏振片。", "第二，手机液晶屏发出线偏振光，透振方向与偏振方向平行时最亮、垂直时最暗。", "第三，旋转屏幕 $90^\\circ$ 使两镜片的夹角互换，明暗也随之互换。"],
    variantQuestion: "若用自然光代替液晶屏的光，旋转屏幕还会出现明暗互换吗？"
  }
}
