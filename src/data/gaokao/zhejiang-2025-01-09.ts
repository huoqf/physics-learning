import type { GaokaoProblem } from '@/types/gaokao'

export const zhejiang2025_01_09: GaokaoProblem = {
  id: 'prob-2025-zhejiang-01-09',
  subject: 'physics',
  year: 2025,
  province: '浙江',
  paper: '浙江卷（1月）',
  questionNumber: 9,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '新能源动能回收低压向高压升压充电自感电路判别',
  topic: 'electromagnetic-induction',
  topicLabel: '电磁感应',
  knowledgeIds: ['electricity-4-8'],
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/浙江/2025年高考物理试卷（浙江）（1月）（教师版）.pdf',
  sourcePages: 'P5–P6',
  diagramId: 'prob-2025-zhejiang-01-09',
  stem:
    '新能源汽车日趋普及，其能量回收系统可将制动时的动能回收再利用，当制动过程中回收系统的输出电压（$U$）比动力电池所需充电电压（$U_0$）低时，不能直接充入其中。在下列电路中，通过不断打开和闭合开关 $S$，实现由低压向高压充电，其中正确的是（　　）\n\n' +
    'A. 开关 $S$ 串联在电感 $L$ 与二极管之间（断开后断路）\n' +
    'B. 开关 $S$ 并联在电源 $U$ 与电感 $L$ 串联支路右侧对地（断开时 $U$ 与 $L$ 串联通过二极管充向 $U_0$）\n' +
    'C. 二极管并联在主路，电感 $L$ 与开关 $S$ 串联在支路（断开后 $L$ 被切出）\n' +
    'D. 开关 $S$ 串联在电源 $U$ 与电感 $L$ 之间（断开后仅 $L$ 接 $U_0$）',
  officialAnswer: 'B',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote: '经文档页面渲染逐页核阅本地 2025 1月浙江卷教师版 .pdf（P5–P6）+ 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-self-induction-eddy',
    presetParams: { mode: 0, E: 12, L: 2, RL: 1, RA: 1, B: 1, isSlotted: 0, switchState: 1 },
    presetDescription: '载入自感现象动画，理解断开开关瞬间电感产生高自感电动势阻碍电流减小的原理',
  },
  deconstruction: {
    onion: {
      baseModels: [
        { name: 'Boost 升压斩波自感叠加原理', textbookModule: '选择性必修二 · 互感和自感', coreIdea: '闭合 $S$ 时电源给电感 $L$ 充磁储能；断开 $S$ 瞬间 $L$ 产生向右的自感电动势与电源 $U$ **串联叠加**（$U + E_L > U_0$），突破二极管向高压电池充电！', knowledgeId: 'electricity-4-8', animId: 'anim-self-induction-eddy', animParams: { mode: 0, E: 12, L: 2, RL: 1, RA: 1, B: 1, isSlotted: 0, switchState: 1 }, animLabel: '打开自感动画' },
      ],
      stitchingPoints: ['要实现“低压→高压充电”，必须满足两个动作：① 闭合 $S$ 时电流经过 $L$ 储能；② 断开 $S$ 时 $U$ 与 $L$ 仍保持串联且能导通二极管充进 $U_0$。'],
      disguises: ['A、C、D 都在断开 $S$ 时错误地把电感 $L$ 或电源 $U$ 断开了。'],
    },
    conditionTable: [
      { signal: '不断开关 $S$，由低压 $U$ 向高压 $U_0$ 充电', triggeredModel: '自感升压电路', hiddenTrap: '断开 $S$ 瞬间 $U$ 和 $L$ 必须组成回路连向 $U_0$', firstAction: '逐个看断开 $S$ 后的电流通路，只有 B 能形成 $U + L \\to$ 二极管 $\\to U_0$' },
    ],
    logicSteps: [
      { id: 'step-1', title: '胜负手：逐图模拟 S 断开瞬间的自感叠加回路', scorePoint: '3 分', isDecisiveMove: true, motivation: '开关 $S$ 断开那一瞬，$L$ 必须和电源 $U$ 串联在一起冲向 $U_0$，才能把电压抬高！', derivation: 'A. 断开 $S$ 时整个回路断开，无法充电，A 错。\nB. 闭合 $S$ 时电流经 $U\\to L\\to S$ 储能（二极管反偏截止）；断开 $S$ 瞬间 $L$ 产生与原电流同向的自感电动势，与 $U$ 串联叠加导通二极管向 $U_0$ 高压充电，B 正确。\nC. 断开 $S$ 时 $L$ 被切出回路，只剩低压 $U$，无法向高压充电，C 错。\nD. 断开 $S$ 时电源 $U$ 被断开，无法实现 $U$ 与 $L$ 共同叠加充电，D 错。故选 B。' },
    ],
    hintCards: [
      { level: 1, stage: '闭合储能', prompt: '闭合开关 $S$ 时，电路需要让哪个元件积累磁能？' },
      { level: 2, stage: '断开升压', prompt: '断开开关 $S$ 瞬间，电感 $L$ 会产生什么电动势？它需要和电源 $U$ 怎么连接才能大于 $U_0$？' },
      { level: 3, stage: '选图', prompt: '四个图中哪个在断开 $S$ 后仍能让 $U$、$L$、二极管、$U_0$ 组成串联回路？' },
    ],
    microVariant: {
      title: '微变式：二极管在 B 图中起什么作用？',
      statement: '在正确电路 B 中，当开关 $S$ 再次闭合给电感储能时，如果没有那只二极管会出现什么危险？',
      oralRequirement: '口述原因。',
      referenceApproach: '高压电池 $U_0$ 会通过闭合的开关 $S$ 直接反向短路放电，造成严重危险且无法升压储能。',
    },
  },
  coachScript: {
    openingMessage: '这就是工程界大名鼎鼎的 Boost 升压电路！盯紧“断开 $S$ 瞬间 $U$ 与 $L$ 串联叠加”！',
    checkpoints: [
      { id: 'cp-1', title: '判别升压通路', prompt: '断开开关 $S$ 瞬间，电感 $L$ 产生同向自感电动势。哪幅图能让 $U$ 和 $L$ 串联通过二极管充向 $U_0$？', expectedKeywords: ['B'], successFeedback: '通关！选 B！闭合时 $L$ 储能，断开时 $U+E_L$ 叠加升压充电。', diagnostics: { missed_condition: '看 A、C、D 断开后是否切断了 $U$ 或 $L$。', wrong_model: '需要 $U$ 和 $L$ 串联叠加。', tool_conversion_stuck: '对照图 B。', calculation_slip: '核对字母 B。' } },
      { id: 'cp-2', title: '说明二极管作用', prompt: '当开关 $S$ 闭合时，图 B 中的二极管是导通还是截止？', expectedKeywords: ['截止'], successFeedback: '精准！二极管反向截止，防止高压电池 $U_0$ 短路放电！', diagnostics: { missed_condition: '此时二极管右侧接高压 $U_0$ 正极、左侧接 $S$ 地端。', wrong_model: '二极管单向导电，此时反偏截止。', tool_conversion_stuck: '答“截止”。', calculation_slip: '答案是截止。' } },
    ],
    closingSummary: ['第一，电感升压两步曲：闭合储能、断开串联叠加。', '第二，逐个画出“断开瞬间回路”即可秒判正确电路图。', '第三，二极管防止高压侧在储能阶段反向短路。'],
    variantQuestion: '若不断开关 $S$ 而一直保持 $S$ 断开，低压 $U$ 还能给高压 $U_0$ 充电吗？',
  },
}
