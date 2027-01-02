import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2024_07: GaokaoProblem = {
  id: "prob-2024-guangdong-07",
  subject: "physics",
  year: 2024,
  province: "广东",
  paper: "广东卷",
  questionNumber: 7,
  totalScore: 4,
  category: "objective-finale",
  questionFormat: "single-choice",
  title: "落体压缩弹簧的合力与位移图像",
  topic: "kinematics-dynamics",
  topicLabel: "牛顿运动定律与图像",
  knowledgeIds: ["mechanics-2-5", "mechanics-5-3"],
  masterModelId: "model-vertical-spring",
  difficulty: 4,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/广东/2024年高考物理试卷（广东）（教师版）.pdf",
  sourcePages: "P4–P5",
  diagramId: "prob-2024-guangdong-07",
  stem: "如图所示，轻质弹簧竖直放置，下端固定。木块从弹簧正上方 $H$ 高度处由静止释放。以木块释放点为原点，取竖直向下为正方向。木块的位移为 $y$，所受合外力为 $F$，运动时间为 $t$。忽略空气阻力，弹簧在弹性限度内。关于木块从释放到第一次回到原点的过程中，其 $F-y$ 图像或 $y-t$ 图像可能正确的是（  ）\n\n（A、B、C、D 四个图像选项见下方配图）",
  officialAnswer: "C",
  answerAnchorStatus: "official_with_pdf_typo_fixed",
  answerAnchorNote: "基于本地 2024 广东卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。官方标准答案为 C；本地教师版 PDF 第 7 题重绘选项 A、B 时 $H$ 标记与拐点位置略显暧昧，已按官方解析口径修补 SVG：A 图斜线过零点清晰对齐 $y=H$（接触瞬间 $F=mg>0$ 而非 $0$），B 图虚线 $H$ 清晰位于拐点左侧（$y>H$ 后弹力立即出现，合力不应继续恒为 $mg$）。",
  targetAnimation: {
    animId: "anim-spring-blocks",
    presetParams: {
      mA_spring: 1,
      mB_spring: 1,
      v0_spring: 0,
      k_spring: 20,
      connectionMode_spring: 1
    },
    presetDescription: "观察落体接触弹簧后合力变化与位移时间曲线"
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "分阶段受力分析",
          textbookModule: "必修一 · 牛顿第二定律",
          coreIdea: "接触弹簧前 $F=mg$ 恒定；接触后 $F=mg-k(y-H)$ 随 $y$ 线性减小并反向。",
          knowledgeId: "mechanics-2-5"
        },
        {
          name: "加速度与 $y-t$ 图像斜率",
          textbookModule: "必修一 · 匀变速直线运动",
          coreIdea: "$y-t$ 图像斜率即速度；加速度先为正后为负，故斜率连续增大后减小至零再反向。",
          knowledgeId: "mechanics-1-3"
        }
      ],
      stitchingPoints: ["把“接触弹簧—合力为零—最低点—回到原点”四个阶段的加速度符号串起来，得到光滑单峰的 $y-t$ 曲线。"],
      disguises: ["选项 D 用折线拼接，忽略了接触弹簧瞬间加速度连续但并非突变后的恒定值。"]
    },
    conditionTable: [
      {
        signal: "木块未接触弹簧（$y<H$）",
        triggeredModel: "$F=mg$，$y=\\frac{1}{2}gt^2$",
        hiddenTrap: "误以为全程为匀加速运动",
        firstAction: "先确认 $y-t$ 斜率从零开始逐渐增大"
      },
      {
        signal: "木块压缩弹簧（$y\\ge H$）",
        triggeredModel: "$F=mg-k(y-H)$，先减至零再反向增大",
        hiddenTrap: "把 $F-y$ 画成始终为正或斜率不连续",
        firstAction: "由 $F=0$ 定速度最大点，最低点速度为零对应 $y-t$ 切线水平"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "分段列合力与运动性质",
        isDecisiveMove: true,
        motivation: "把运动按接触弹簧前后分段：接触前合力恒为 mg 做自由落体，接触后合力随位移线性变化，先定各段受力性质再判断图像斜率与凸凹。",
        derivation: "接触弹簧前（$y<H$）：$F=mg$ 恒定，做自由落体，$y=\\frac{1}{2}gt^2$，故 $y-t$ 图像斜率逐渐增大。\n\n接触弹簧后：$F=mg-k(y-H)$。随 $y$ 增大 $F$ 线性减小，经 $F=0$ 后反向。A 图中 $y=H$ 处斜线直接过零（刚接触弹簧时弹簧形变量为零，合外力应为 $mg>0$ 而非 $0$），错误；B 图中拐点位于 $y=H$ 右侧（$y>H$ 后弹力立即出现，合外力应随即线性减小而非继续恒为 $mg$），错误。\n\n当 $F=0$ 时速度最大；此后合力向上、加速度为负，速度减小至最低点为零，此时 $y-t$ 图像切线水平；随后向上返回原点。整个过程速度连续变化，故 $y-t$ 为光滑单峰曲线，C 正确、D 的折线错误。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "分段",
        prompt: "木块在接触弹簧前受几个力？合力大小是否变化？"
      },
      {
        level: 2,
        stage: "合力零点",
        prompt: "接触弹簧后 $F=mg-k(y-H)$，什么时候合力为零、速度最大？"
      },
      {
        level: 3,
        stage: "图像斜率",
        prompt: "$y-t$ 图像的斜率是速度，最低点处斜率为多少？据此排除折线选项。"
      }
    ],
    microVariant: {
      title: "微变式：若释放高度 $H=0$",
      statement: "木块从弹簧上端由静止释放，最低点前的运动有几个阶段？",
      oralRequirement: "说明合力起始值。",
      referenceApproach: "只有一个阶段：从一开始 $F=mg-k y$，随 $y$ 线性减小直至最低点。"
    }
  },
  coachScript: {
    openingMessage: "这道图像题的关键是把四个运动阶段的加速度符号连成一条连续曲线，而不是背图形。",
    checkpoints: [
      {
        id: "cp-1",
        title: "写出分段合力表达式",
        prompt: "接触弹簧前后合外力 $F$ 各是多少？$F=0$ 时木块处于什么状态？",
        expectedKeywords: ["mg", "mg-k", "速度最大"],
        successFeedback: "正确！$F=mg-k(y-H)$，$F=0$ 时速度最大。",
        diagnostics: {
          missed_condition: "以释放点为原点，弹簧压缩量是 $y-H$。",
          wrong_model: "接触后合力按胡克定律线性变化。",
          tool_conversion_stuck: "先写接触前的 $F=mg$ 再补上弹力。",
          calculation_slip: "注意向下为正，弹力向上取负。"
        }
      },
      {
        id: "cp-2",
        title: "由斜率连续性选图",
        prompt: "最低点处 $y-t$ 图像斜率是多少？为什么 D 的折线不对？",
        expectedKeywords: ["0", "光滑", "C"],
        successFeedback: "满分！最低点速度为零、切线水平，曲线光滑，选 C。",
        diagnostics: {
          missed_condition: "最低点瞬时速度为零。",
          wrong_model: "速度连续变化对应 $y-t$ 曲线光滑。",
          tool_conversion_stuck: "把斜率与速度对应起来。",
          calculation_slip: "折线意味着速度突变，与弹簧弹力连续矛盾。"
        }
      }
    ],
    closingSummary: ["第一，接触弹簧前合力恒为 $mg$，接触后按 $F=mg-k(y-H)$ 线性减小并反向。", "第二，$F=0$ 处速度最大，最低点速度为零，对应 $y-t$ 切线水平。", "第三，速度连续变化使 $y-t$ 为光滑单峰曲线，故选 C。"],
    variantQuestion: "若木块与弹簧粘连后一起振动，回到原点时的速度与释放时相同吗？"
  }
}
