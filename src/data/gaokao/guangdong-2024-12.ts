import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2024_12: GaokaoProblem = {
  id: "prob-2024-guangdong-12",
  subject: "physics",
  year: 2024,
  province: "广东",
  paper: "广东卷",
  questionNumber: 12,
  totalScore: 9,
  category: "experiment",
  questionFormat: "experiment",
  title: "光敏电阻光源跟踪实验",
  topic: "electrostatics-circuits",
  topicLabel: "传感器实验",
  knowledgeIds: ["experiment-4-1", "electricity-2-3"],
  difficulty: 3,
  textbookVersion: "2019人教版新教材",
  sourcePdf: "高考真题/广东/2024年高考物理试卷（广东）（教师版）.pdf",
  sourcePages: "P9–P11",
  diagramId: "prob-2024-guangdong-12",
  stem: "某科技小组模仿太阳能发电中的太阳光自动跟踪系统，制作光源跟踪演示装置，实现太阳能电池板方向的调整，使电池板正对光源。图甲是光照方向检测电路。所用器材有：电源 $E$（电动势 $3\\,\\text{V}$）；电压表（$V_1$）和（$V_2$）（量程均有 $3\\,\\text{V}$ 和 $15\\,\\text{V}$，内阻均可视为无穷大）；滑动变阻器 $R$；两个相同的光敏电阻 $R_{G1}$ 和 $R_{G2}$；开关 $S$；手电筒；导线若干。图乙是实物图。图中电池板上垂直安装有半透明隔板，隔板两侧装有光敏电阻，电池板固定在电动机转轴上。控制单元与检测电路的连接未画出。控制单元对光照方向检测电路无影响。请完成下列实验操作和判断。\n\n（1）电路连接：图乙中已正确连接了部分电路，请完成虚线框中滑动变阻器 $R$、电源 $E$、开关 $S$ 和电压表 $V_1$ 间的实物图连线。\n\n（2）光敏电阻阻值与光照强度关系测试：\n①将图甲中 $R$ 的滑片置于____端。用手电筒的光斜照射到 $R_{G1}$ 和 $R_{G2}$，使 $R_{G1}$ 表面的光照强度比 $R_{G2}$ 表面的小。\n②闭合 $S$，将 $R$ 的滑片缓慢滑到某一位置。$V_1$ 的示数如图丙所示，读数 $U_1$ 为____$\\,\\text{V}$，$V_2$ 的示数 $U_2$ 为 $1.17\\,\\text{V}$。由此可知，表面光照强度较小的光敏电阻的阻值____（填“较大”或“较小”）。\n③断开 $S$。\n\n（3）光源跟踪测试：\n①将手电筒的光从电池板上方斜照射到 $R_{G1}$ 和 $R_{G2}$。\n②闭合 $S$，并启动控制单元。控制单元检测并比较两光敏电阻的电压，控制电动机转动。此时两电压表的示数 $U_1<U_2$，图乙中的电动机带动电池板____（填“逆时针”或“顺时针”）转动，直至____时停止转动，电池板正对手电筒发出的光。",
  officialAnswer: "（1）电路连线见解析图（$V_1$ 选 $3\\,\\text{V}$ 量程并联在 $R_{G1}$ 两端，$R$ 限流式串联接入）；（2）① $b$；② $1.63$（公开原卷估读范围 $1.60\\sim1.63$），较大；（3）逆时针，$U_1=U_2$",
  answerAnchorStatus: "official_verified",
  answerAnchorNote: "基于本地 2024 广东卷教师版 .pdf 文本层核阅（L1 解析）+ 公开原卷交叉核对 + 独立物理验算；已由本地教师版 .pdf 提取原卷题干配图并逐图核对入库，图像类设问与答案表述经看图复核。第 12(2) 电压表读数按本地教师版 1.63 V（公开原卷估读范围 1.60–1.63 V）录入。",
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: "限流电路安全操作",
          textbookModule: "必修三 · 电路及其应用",
          coreIdea: "图甲中滑动变阻器 $R$ 为限流式串联接法（$a$ 端接 $R_{G2}$、滑片接开关 $S$、$b$ 端悬空），闭合开关前滑片应置于接入阻值最大的 $b$ 端。",
          knowledgeId: "experiment-4-1"
        },
        {
          name: "串联分压与光敏电阻特性",
          textbookModule: "选择性必修二 · 传感器",
          coreIdea: "两光敏电阻串联时 $\\frac{U_1}{U_2}=\\frac{R_{G1}}{R_{G2}}$，光照越弱阻值越大、分压越高。",
          knowledgeId: "electricity-2-3"
        }
      ],
      stitchingPoints: ["由 $U_1>U_2$ 判断 $R_{G1}>R_{G2}$，从而确定光照较弱一侧；跟踪时两电压相等即两侧光照相同、电池板正对光源。"],
      disguises: ["电压表量程选 $3\\,\\text{V}$ 而非 $15\\,\\text{V}$，否则指针偏角太小读数误差大。"]
    },
    conditionTable: [
      {
        signal: "滑动变阻器限流式串联接法、电源电动势 $3\\,\\text{V}$",
        triggeredModel: "开关闭合前接入阻值应最大",
        hiddenTrap: "看清图甲中 $b$ 端悬空、$a$ 端接回路，属限流式而非分压式接法",
        firstAction: "将滑片置于接入阻值最大的 $b$ 端，并给 $V_1$ 选 $3\\,\\text{V}$ 量程并联在 $R_{G1}$ 两端"
      },
      {
        signal: "$U_1=1.63\\,\\text{V}>U_2=1.17\\,\\text{V}$，$R_{G1}$、$R_{G2}$ 串联",
        triggeredModel: "$\\frac{U_1}{U_2}=\\frac{R_{G1}}{R_{G2}}$",
        hiddenTrap: "把电压大的一侧误判为光照强",
        firstAction: "得 $R_{G1}>R_{G2}$，故光照弱的光敏电阻阻值较大"
      }
    ],
    logicSteps: [
      {
        id: "step-1",
        title: "限流安全位置与串联分压判断",
        derivation: "（1）$V_1$ 选 $3\\,\\text{V}$ 量程并联在 $R_{G1}$ 两端，滑动变阻器 $R$ 采用限流式串联接法（$a$ 端接 $R_{G2}$、滑片接开关 $S$）。\n\n（2）①为保证电路安全，闭合开关前应使滑动变阻器接入阻值最大，故滑片置于 $b$ 端。\n\n②$V_1$ 读数 $U_1=1.63\\,\\text{V}$（原表估读允许 $1.60\\sim1.63\\,\\text{V}$）。两光敏电阻串联，$U_1>U_2$ 说明 $R_{G1}>R_{G2}$，即表面光照强度较小的光敏电阻阻值较大。"
      },
      {
        id: "step-2",
        title: "由电压比较确定电动机转向与停止条件",
        isDecisiveMove: true,
        motivation: "跟踪目标是让隔板两侧受光均匀，光敏电阻阻值相等，因而两电压表示数相等；转向则由当前哪一侧受光更强决定。",
        derivation: "（3）当 $U_1<U_2$ 时 $R_{G1}<R_{G2}$，说明光源偏左上方、隔板遮挡了右侧 $R_{G2}$，电池板需在图乙中逆时针转动以正对光源、消除隔板对 $R_{G2}$ 的遮挡（增大 $R_{G2}$ 受光强度），直至两侧受光均匀、$U_1=U_2$ 时停止。"
      }
    ],
    hintCards: [
      {
        level: 1,
        stage: "限流安全",
        prompt: "滑动变阻器采用限流式串联接法（$a$ 端接入回路、$b$ 端悬空）时，闭合开关前应将滑片置于阻值最大端还是最小端？"
      },
      {
        level: 2,
        stage: "串联分压",
        prompt: "两光敏电阻串联，$U_1>U_2$ 说明 $R_{G1}$ 与 $R_{G2}$ 谁更大？"
      },
      {
        level: 3,
        stage: "跟踪闭环",
        prompt: "$U_1<U_2$ 时哪一侧受光更强？电池板何时正对光源、电动机何时停？"
      }
    ],
    microVariant: {
      title: "微变式：电压表误选 15 V 量程",
      statement: "若 $V_1$ 误接到 $15\\,\\text{V}$ 量程，对 $1.63\\,\\text{V}$ 左右的读数有什么影响？",
      oralRequirement: "说明分度值与估读误差。",
      referenceApproach: "分度值变为 $0.5\\,\\text{V}$，指针偏角小，读数相对误差显著增大。"
    }
  },
  coachScript: {
    openingMessage: "光敏电阻是串联分压，电压大的一侧阻值大、受光弱；跟踪闭环的终点是两电压相等。",
    checkpoints: [
      {
        id: "cp-1",
        title: "滑片位置、读数与阻值关系",
        prompt: "滑片初始置于哪端？$U_1$ 约多少？由 $U_1>U_2$ 判断光照弱的光敏电阻阻值大小。",
        expectedKeywords: ["b", "1.63", "较大"],
        successFeedback: "正确！置于 $b$ 端、$U_1\\approx1.63\\,\\text{V}$，光照弱的阻值较大。",
        diagnostics: {
          missed_condition: "限流接法闭合开关前接入阻值应最大。",
          wrong_model: "串联电路电压与电阻成正比。",
          tool_conversion_stuck: "由 $R_{G1}/R_{G2}=U_1/U_2$ 判断。",
          calculation_slip: "注意 $V_1$ 选 $3\\,\\text{V}$ 量程，分度值 $0.1\\,\\text{V}$。"
        }
      },
      {
        id: "cp-2",
        title: "电动机转向与停止条件",
        prompt: "$U_1<U_2$ 时哪一侧受光强？电池板往哪转、何时停止？",
        expectedKeywords: ["RG1", "逆时针", "U1=U2"],
        successFeedback: "满分！逆时针转动直至 $U_1=U_2$。",
        diagnostics: {
          missed_condition: "隔板遮挡使两侧受光不同。",
          wrong_model: "电压小对应阻值小、光照强。",
          tool_conversion_stuck: "结合图乙中 $R_{G1}$ 的位置判断转向。",
          calculation_slip: "两电压相等意味着两侧光照强度相等。"
        }
      }
    ],
    closingSummary: ["第一，限流式接法开关闭合前滑片置于阻值最大的 $b$ 端，保证电路安全。", "第二，两光敏电阻串联分压，$U_1>U_2$ 表明 $R_{G1}>R_{G2}$，光照越弱阻值越大。", "第三，$U_1<U_2$ 时电池板逆时针转动，直至 $U_1=U_2$ 表示两侧受光均匀、正对光源。"],
    variantQuestion: "若控制单元改为比较两电阻的电流而非电压，串联情况下还能区分光照方向吗？"
  }
}
