import type { GaokaoProblem } from '@/types/gaokao'

export const guangdong2026_07: GaokaoProblem = {
  id: 'prob-2026-guangdong-07',
  subject: 'physics',
  year: 2026,
  province: '广东',
  paper: '广东卷',
  questionNumber: 7,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '梳齿状可变电容器充放电与动极板移开过程的 Q-U / U-C 图像',
  topic: 'electrostatics-circuits',
  topicLabel: '电场与恒定电流',
  knowledgeIds: ['electricity-1-4'],
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/广东/2026年高考物理试卷（广东）（教师版）.pdf',
  sourcePages: 'P4',
  diagramId: 'prob-2026-guangdong-07',
  stem:
    '图 a 为某梳齿状可变电容器截面图，上端为固定极板，下端为可上下运动的动极板。将该电容器接入图 b 所示电路，探究其电荷量 $Q$、极板电压 $U$ 和电容 $C$ 的变化。过程为：①当动极板运动到最高处，开关 $\\text{S}$ 接 $a$ 端，电源 $E$ 向电容器充电；②充电结束后 $\\text{S}$ 接 $b$ 端空置，动极板向下运动；③当动极板运动到最低处，$\\text{S}$ 接 $c$ 端，电容器通过 $R$ 放电。关于该过程，下列图像可能正确的是（　　）\n\n' +
    'A. $Q\\text{-}U$ 图像：①过原点斜率较大的直线向上，②向右水平直线（$Q$ 不变、$U$ 增大），③过原点斜率较小的直线回原点\n' +
    'B. $Q\\text{-}U$ 图像：①过原点斜率较大的直线向上，②竖直向下（$U$ 不变、$Q$ 减小），③过原点斜率较小的直线回原点\n' +
    'C. $U\\text{-}C$ 图像：①竖直线上升（$C$ 较大），②斜向下直线连接①顶端与③右端，③竖直线下降（$C$ 较小）\n' +
    'D. $U\\text{-}C$ 图像：①竖直线上升（$C$ 较大），②斜向左上直线连接①顶端与③左端，③竖直线下降（$C$ 较小）',
  officialAnswer: 'A',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 广东卷教师版 .pdf（P4）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-capacitor',
    presetParams: { S: 100, d: 5, epsilon_r: 1, U: 12, connected: 0, mode: 0 },
    presetDescription: '载入平行板电容器仿真并置于断电（Q 不变）状态，观察电容减小时极板电压 U 的反比上升规律',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '电容器定义式 Q = CU',
          textbookModule: '必修三 · 电容器的电容',
          coreIdea: '在 $Q\\text{-}U$ 图像中，定值电容对应过原点的直线，斜率等于电容 $C$；断电时电荷量 $Q$ 不变，在 $Q\\text{-}U$ 图中为水平线，在 $U\\text{-}C$ 图中为反比例曲线（双曲线一支）。',
          knowledgeId: 'electricity-1-4',
          animId: 'anim-capacitor',
          animParams: { S: 100, d: 5, epsilon_r: 1, U: 12, connected: 0, mode: 0 },
          animLabel: '打开电容器仿真',
        },
      ],
      stitchingPoints: [
        '将开关三档切换（$a$ 充电 → $b$ 断路 → $c$ 放电）与极板机械移动（正对面积 $S$ 减小）分三段映射为图像几何特征。',
      ],
      disguises: [
        'C、D 两项在 $U\\text{-}C$ 图中把本应是双曲线（$U = Q/C$）的第②段画成了直线，极具迷惑性。',
      ],
    },
    conditionTable: [
      {
        signal: '①动极板在最高处，$\\text{S}$ 接 $a$ 充电',
        triggeredModel: '电容 $C_1$ 较大且恒定，$Q = C_1 U$',
        hiddenTrap: '把充电斜率与放电斜率大小画反',
        firstAction: '识别最高处正对面积最大、电容 $C_1$ 最大',
      },
      {
        signal: '②$\\text{S}$ 接 $b$ 空置，动极板向下运动',
        triggeredModel: '断电 $Q$ 恒定，$C$ 减小，$U = \\frac{Q}{C}$ 增大',
        hiddenTrap: '在 $Q\\text{-}U$ 图中误认为电压不变（B 错）；在 $U\\text{-}C$ 图中误画成直线（C、D 错）',
        firstAction: '确认 $Q$ 恒定时 $Q\\text{-}U$ 图水平向右、$U\\text{-}C$ 图为双曲线',
      },
      {
        signal: '③动极板在最低处，$\\text{S}$ 接 $c$ 放电',
        triggeredModel: '电容 $C_2 < C_1$ 恒定，放电回到 $(0,0)$',
        hiddenTrap: '忽视放电后电压和电量同时归零',
        firstAction: '对应过原点且斜率较小的直线',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '分段梳理 Q、U、C 三量变化规律',
        scorePoint: '三段分析',
        derivation:
          '① **过程①（充电）**：动极板位于最高处，梳齿重叠正对面积最大，电容 $C_1$ 恒定且较大。接电源充电时 $Q = C_1 U$，$Q$ 与 $U$ 均从 $0$ 线性增大，在 $Q\\text{-}U$ 图中为过原点、斜率较大的向上直线。\n' +
          '② **过程②（断电移极板）**：$\\text{S}$ 接 $b$ 空置，电容器与外电路断开，电荷量 **$Q$ 保持不变**；动极板向下运动，梳齿交错正对面积减小（板间距增大），电容 $C$ 减小。由 $U = \\frac{Q}{C}$ 可知电压 $U$ 增大。\n' +
          '③ **过程③（放电）**：动极板位于最低处，电容 $C_2$ 恒定且满足 $C_2 < C_1$。接电阻 $R$ 放电时 $Q = C_2 U$，在 $Q\\text{-}U$ 图中为过原点、斜率较小的向下直线回到原点。',
      },
      {
        id: 'step-2',
        title: '胜负手：抓住过程②的 Q 恒定排除 B、C、D',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '断电时“电荷量 $Q$ 不变”是整道题最硬的铁律：在 $Q\\text{-}U$ 图上必然是水平向右线段（排 B），在 $U\\text{-}C$ 图上因 $U = Q/C$ 必然是弯曲的双曲线而非直线（排 C、D），答案直接锁定 A！',
        derivation:
          '对照四个选项：\n' +
          '- A 项 $Q\\text{-}U$ 图像完全符合“大斜率上升 → 水平向右 → 小斜率回原点”，正确；\n' +
          '- B 项过程②竖直向下意味着 $U$ 不变、$Q$ 减小，违背断电电荷量守恒，错误；\n' +
          '- C、D 项为 $U\\text{-}C$ 图像，当 $Q$ 恒定时 $U = \\frac{Q}{C}$ 与 $C$ 成反比，应为双曲线的一支而非直线，故均错误。\n' +
          '故选 A。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '抓不变量',
        prompt: '过程②中开关接在空置的 $b$ 端，电容器的哪个物理量保持不变？',
      },
      {
        level: 2,
        stage: '电容变化',
        prompt: '动极板向下运动，梳齿交错减小，电容 $C$ 变大还是变小？由 $U = Q/C$ 判断 $U$ 怎么变？',
      },
      {
        level: 3,
        stage: '图像辨伪',
        prompt: '$Q$ 不变时，$Q\\text{-}U$ 图是什么线？$U\\text{-}C$ 图（$U = Q/C$）是直线还是双曲线？',
      },
    ],
    microVariant: {
      title: '微变式：若过程②保持开关接在 a 端不拨开',
      statement: '若充电结束后保持 $\\text{S}$ 接 $a$ 端（电源不断开），再将动极板向下运动，在 $Q\\text{-}U$ 图中②段是什么形状？',
      oralRequirement: '口述恒压条件下 $Q\\text{-}U$ 图中②段的走向。',
      referenceApproach:
        '不断开电源则电压 $U = E$ 恒定，电容 $C$ 减小使 $Q = CU$ 减小，在 $Q\\text{-}U$ 图中②段为竖直向下的线段（即对应原题 B 选项的走向）。',
    },
  },
  coachScript: {
    openingMessage:
      '这道电容器三段图像题看似花哨，只要盯住第②段“开关接空端 $b$”这个条件，就能连排三个错误选项！',
    checkpoints: [
      {
        id: 'cp-1',
        title: '判断过程②的不变量与变化趋势',
        prompt: '开关接 $b$ 端空置，动极板向下移出时，$Q$、$C$、$U$ 分别怎么变？',
        expectedKeywords: ['不变', '减小', '增大'],
        successFeedback: '非常精准！断电 $Q$ 不变，移开极板 $C$ 减小，由 $U = Q/C$ 得 $U$ 增大。',
        diagnostics: {
          missed_condition: '开关接 $b$ 端表示断路，电容器电荷无处可走。',
          wrong_model: '动极板下移减小正对面积（增大间距），电容 $C$ 减小。',
          tool_conversion_stuck: '代入 $U = \\frac{Q}{C}$，分子不变分母变小则 $U$ 变大。',
          calculation_slip: '$Q$ 不变，$C$ 减小，$U$ 增大。',
        },
      },
      {
        id: 'cp-2',
        title: '排除错误图像并选答案',
        prompt: '为什么 C、D 的 $U\\text{-}C$ 图像不对？最终哪个选项完全正确？',
        expectedKeywords: ['反比', '双曲线', 'A'],
        successFeedback: '通关！$Q$ 恒定时 $U$ 与 $C$ 成反比，应为双曲线而非直线；只有 A 符合全部三段规律。',
        diagnostics: {
          missed_condition: '仔细看 C、D 的纵横轴是 $U$ 和 $C$，②段画成了直线。',
          wrong_model: '$U = Q/C$ 在 $Q$ 恒定时是反比例函数（双曲线）。',
          tool_conversion_stuck: '对照 A 项 $Q\\text{-}U$ 图：大斜率→水平向右→小斜率回原点。',
          calculation_slip: '唯一正确选项是 A。',
        },
      },
    ],
    closingSummary: [
      '第一，电容器题先判开关状态：接电源则 $U$ 不变，断开则 $Q$ 不变。',
      '第二，$Q\\text{-}U$ 图像斜率就是电容 $C$，过原点直线越陡电容越大。',
      '第三，$Q$ 恒定时 $U = Q/C$ 是双曲线的一支，凡是画成直线的 $U\\text{-}C$ 图直接判错。',
    ],
    variantQuestion:
      '如果第②步开关一直连着电源 $a$ 端不拨开，口述 $Q\\text{-}U$ 图中②段会朝哪个方向走？',
  },
}
