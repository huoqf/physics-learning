import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2025_04: GaokaoProblem = {
  id: 'prob-2025-hubei-04',
  subject: 'physics',
  year: 2025,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 4,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '匀强磁场中通电圆线圈轴线对称点的磁场叠加',
  topic: 'magnetism-fields',
  topicLabel: '磁场与组合场',
  knowledgeIds: ['electricity-3-0'],
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/湖北/2025年高考物理试卷（湖北）（教师版）.pdf',
  sourcePages: 'P2–P3',
  diagramId: 'prob-2025-hubei-04',
  stem:
    '如图所示，在磁感应强度大小为 $B$ 的匀强磁场中，放置一通电圆线圈，圆心为 $O$ 点，线圈平面与磁场垂直。在圆线圈的轴线上有 $M$ 和 $N$ 两点，它们到 $O$ 点的距离相等。已知 $M$ 点的总磁感应强度大小为零，则 $N$ 点的总磁感应强度大小为（　　）\n\n' +
    'A. $0$\n' +
    'B. $B$\n' +
    'C. $2B$\n' +
    'D. $3B$',
  officialAnswer: 'A',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025年高考物理试卷（湖北）（解析卷）.docx（P3）+ 公开原卷交叉核对 + 磁场矢量叠加与通电圆线圈轴线对称性独立验算确认。',
  targetAnimation: {
    animId: 'anim-magnetic-field-flux',
    presetParams: { mode: 0, B: 1.0, I: 2.0 },
    presetDescription:
      '载入磁感应强度与磁通量演示，辅助理解磁感应强度矢量方向与空间叠加规则',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '通电圆线圈轴线磁场方向与对称性',
          textbookModule: '必修三 · 磁场 磁感应强度',
          coreIdea:
            '由安培定则（右手螺旋定则），通电圆线圈轴线两侧的磁感线方向**相同**（均从 S 极指向 N 极穿过圆环）；且对称点 $M$、$N$ 处圆线圈产生的磁感应强度大小相等、方向相同。',
          knowledgeId: 'electricity-3-0',
          animId: 'anim-magnetic-field-flux',
          animParams: { mode: 0, B: 1.0, I: 2.0 },
          animLabel: '打开磁感应强度演示',
        },
      ],
      stitchingPoints: [
        '将“$M$ 点总磁感应强度为零”翻译为矢量方程 $\\vec{B}_{\\text{环}}(M) = -\\vec{B}$，再利用轴线对称性 $\\vec{B}_{\\text{环}}(N) = \\vec{B}_{\\text{环}}(M)$ 直接得出 $N$ 点总磁场为零。',
      ],
      disguises: [
        '很多同学把通电圆线圈当成“点电荷”来想，误以为圆环两侧对称点的磁场方向**相反**，从而错算成 $B + B = 2B$（选项 C）。',
      ],
    },
    conditionTable: [
      {
        signal: '通电圆线圈轴线上对称两点 $M$、$N$（$MO = ON$）',
        triggeredModel: '安培定则 + 轴线磁场对称性',
        hiddenTrap: '切忌与点电荷电场混淆！圆环轴线两侧的磁场方向是**相同**的，不是背离圆环',
        firstAction: '用右手握住线圈，标出穿过圆环的磁感线在 $M$、$N$ 两点指向同一方向',
      },
      {
        signal: '线圈平面与匀强磁场 $B$ 垂直，$M$ 点总磁感应强度为 $0$',
        triggeredModel: '磁场矢量叠加原理',
        hiddenTrap: '匀强磁场在空间处处大小相等、方向相同',
        firstAction: '写下 $\\vec{B}_{\\text{环}}(M) + \\vec{B} = 0 \\implies \\vec{B}_{\\text{环}}(M) = -\\vec{B}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：分清圆线圈轴线两侧磁场方向“同向”而非“反向”',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '这题专门钓“类比点电荷直觉”的考生：磁感线是闭合曲线，穿过通电圆线圈内部和轴线时前后方向完全一致，像一根小条形磁铁！抓住了这一点，题就秒解了。',
        derivation:
          '由安培定则及几何对称性可知，通电圆线圈在轴线上对称点 $M$ 与 $N$ 处产生的磁感应强度大小相等、**方向相同**：\n' +
          '$$\\vec{B}_{\\text{环}}(N) = \\vec{B}_{\\text{环}}(M)$$',
      },
      {
        id: 'step-2',
        title: '矢量叠加求 N 点总磁感应强度',
        scorePoint: '结果计算',
        derivation:
          '已知 $M$ 点总磁感应强度为零，由矢量叠加原理得：\n' +
          '$$\\vec{B}_{\\text{环}}(M) + \\vec{B} = 0 \\implies \\vec{B}_{\\text{环}}(M) = -\\vec{B}$$\n' +
          '又因为匀强磁场在 $N$ 点仍为 $\\vec{B}$，故 $N$ 点总磁感应强度为：\n' +
          '$$\\vec{B}_{\\text{总}}(N) = \\vec{B}_{\\text{环}}(N) + \\vec{B} = -\\vec{B} + \\vec{B} = 0$$\n' +
          '故选项 A 正确。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '把通电圆线圈想象成一根放在 $O$ 点的短条形磁铁。它在左端 $M$ 和右端 $N$ 轴线上产生的磁场方向相同还是相反？',
      },
      {
        level: 2,
        stage: '对称性翻译',
        prompt: '既然 $M$、$N$ 到 $O$ 点距离相等，且圆线圈在 $M$、$N$ 产生的磁场方向相同，那么 $\\vec{B}_{\\text{环}}(N)$ 和 $\\vec{B}_{\\text{环}}(M)$ 有什么关系？',
      },
      {
        level: 3,
        stage: '矢量叠加',
        prompt: '已知 $\\vec{B}_{\\text{环}}(M) + \\vec{B} = 0$，直接把 $\\vec{B}_{\\text{环}}(N)$ 替换成 $\\vec{B}_{\\text{环}}(M)$ 求和。',
      },
    ],
    microVariant: {
      title: '微变式：若匀强磁场改为通电圆环内的点电荷电场',
      statement: '如果把“匀强磁场 + 通电圆线圈”换成“匀强电场 $E$ + 带正电圆环”，且 $M$ 点总场强为零，求 $N$ 点总场强大小。',
      oralRequirement: '口述为什么电场变式与原磁场题结论完全不同。',
      referenceApproach:
        '带正电圆环在轴线两侧产生的电场方向**相反**（背离圆环）。若 $\\vec{E}_{\\text{环}}(M) = -\\vec{E}$，则 $\\vec{E}_{\\text{环}}(N) = +\\vec{E}$，故 $N$ 点总场强为 $2E$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道磁场叠加题有一个超级容易踩的直觉坑！你先把通电圆线圈想象成一根短磁铁，判断它在轴线左右两侧 $M$、$N$ 产生的磁场方向是**相同**还是**相反**？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '判断圆线圈轴线磁场方向',
        prompt: '用安培定则（右手螺旋定则）判断，通电圆线圈在 $M$ 点和 $N$ 点产生的磁场方向是相同还是相反？',
        expectedKeywords: ['相同'],
        successFeedback: '太棒了，没掉进点电荷的类比坑！磁感线连续穿过线圈，左右两侧方向完全相同。',
        diagnostics: {
          missed_condition: '把圆线圈想象成小条形磁铁：磁铁外部从 N 到 S，内部和轴线延长线都沿同一轴向指同一边！',
          wrong_model: '不要和正电荷圆环的电场混淆，电场线从圆环向外发散，而磁感线是闭合回路。',
          tool_conversion_stuck: '右手四指顺着电流握线圈，大拇指指向的方向就是轴线上 $M$、$N$ 两点共同的磁场方向。',
          calculation_slip: '这里只需要定性判断：“相同”。',
        },
      },
      {
        id: 'cp-2',
        title: '矢量叠加求 N 点总磁场',
        prompt: '既然 $M$ 点总磁场为零，而且圆线圈在 $N$、$M$ 两点产生的磁场等大同向，那么 $N$ 点总磁感应强度大小是多少？选哪项？',
        expectedKeywords: ['0', 'A'],
        successFeedback: '通关！$\\vec{B}_{\\text{总}}(N) = -\\vec{B} + \\vec{B} = 0$，选 A！',
        diagnostics: {
          missed_condition: '匀强磁场在 $M$ 点和 $N$ 点的大小和方向也完全相同。',
          wrong_model: '若 $\\vec{B}_{\\text{环}}(M) = -\\vec{B}$，且 $\\vec{B}_{\\text{环}}(N) = \\vec{B}_{\\text{环}}(M)$，两者相加抵消。',
          tool_conversion_stuck: '直接代入 $\\vec{B}_{\\text{总}}(N) = \\vec{B}_{\\text{环}}(N) + \\vec{B} = -\\vec{B} + \\vec{B}$。',
          calculation_slip: '核对选项字母：$0$ 对应选项 A。',
        },
      },
    ],
    closingSummary: [
      '第一，通电圆线圈在轴线上对称两点产生的磁场等大、**同向**。',
      '第二，匀强磁场在空间处处等大同向。',
      '第三，切记区分“圆线圈磁场（轴线两侧同向）”与“带电圆环电场（轴线两侧反向）”。',
    ],
    variantQuestion: '如果换成“匀强电场 $E$ + 带正电圆环”且 $M$ 点总场强为零，口述 $N$ 点总场强是多少？',
  },
}
