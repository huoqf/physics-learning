import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2025_05: GaokaoProblem = {
  id: 'prob-2025-jiangsu-05',
  subject: 'physics',
  year: 2025,
  province: '江苏',
  paper: '江苏卷',
  questionNumber: 5,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: 'LC 振荡回路阻尼电流 i-t 图像辨识',
  topic: 'electromagnetic-induction',
  topicLabel: '电磁振荡与电磁波',
  knowledgeIds: ['electricity-6-1', 'electricity-6-2'],
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/江苏/2025年高考物理试卷（江苏）（教师版）.pdf',
  sourcePages: 'P2–P3',
  diagramId: 'prob-2025-jiangsu-05',
  stem:
    '如图所示，将开关 $S$ 由 $a$ 拨到 $b$，使电容器 $C$ 与线圈 $L$ 构成回路。以电容器 $C$ 开始放电取作 $0$ 时刻，能正确反映电路中电流 $i$ 随时间 $t$ 变化关系的图象是（　　）\n\n' +
    '（见下方题干示意图中的选项 A、B、C、D 图像）',
  officialAnswer: 'A',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 江苏卷教师版 .pdf（P2–P3）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-lc-oscillation',
    presetParams: { scene: 0, showDamping: 1, Q0: 1 },
    presetDescription: '载入 LC 振荡电路阻尼模式，观察电流 i-t 周期性衰减波形',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: 'LC 振荡电路与阻尼振荡',
          textbookModule: '选择性必修二 · 电磁振荡与电磁波',
          coreIdea: '实际 LC 回路中因电阻发热和向外辐射电磁波，能量逐渐耗散，电流做振幅渐减的周期性阻尼振荡。',
          knowledgeId: 'electricity-6-1',
          animId: 'anim-lc-oscillation',
          animParams: { scene: 0, showDamping: 1, Q0: 1 },
          animLabel: '打开 LC 振荡动画（开启阻尼）',
        },
      ],
      stitchingPoints: ['开关由 $a$ 拨到 $b$ 时电容器已完成充电（$q$ 最大、$i = 0$），故电流从 $0$ 开始做交变阻尼振荡。'],
      disguises: ['选项 C（指数衰减直流）与 D（线性衰减直流）是学生把 LC 振荡误当成 RC 放电的常见干扰项。'],
    },
    conditionTable: [
      {
        signal: '开关由 $a$ 拨到 $b$，电容 $C$ 与线圈 $L$ 构成回路',
        triggeredModel: 'LC 电磁振荡',
        hiddenTrap: '忽略电感线圈的阻碍作用，误选单向衰减的 C/D',
        firstAction: '确认电流方向周期性正负交替变化，且从 $i = 0$ 起振',
      },
      {
        signal: '实际电路辐射电磁波与存在电阻耗散',
        triggeredModel: '阻尼振荡振幅衰减',
        hiddenTrap: '误以为必须画成等幅正弦曲线',
        firstAction: '锁定从原点出发、正负交替且峰值渐小的 A 图',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '由 LC 回路物理过程锁定阻尼振荡波形 A',
        scorePoint: '4 分',
        isDecisiveMove: true,
        motivation: '抓住两个特征：方向周期性正负交替（排除 B/C/D）以及初始电流为零且能量耗散导致振幅减小。',
        derivation:
          '开关接 $a$ 时电容器被电源充电；拨到 $b$ 后，$C$ 与 $L$ 构成 LC 振荡回路。$t = 0$ 时刻开始放电，由于线圈自感阻碍电流突变，电流从 $0$ 逐渐增大（电场能→磁场能）；放电完毕电流达最大，随后线圈给电容反向充电（磁场能→电场能），电流减至 $0$；如此正负交替往复振荡。\n' +
          '由于回路电阻损耗及向外辐射电磁波，能量逐渐耗散，电流最大值逐周期减小，故正确图像为 A。',
      },
    ],
    hintCards: [
      { level: 1, stage: '初始电流', prompt: '电感线圈会阻碍电流突变，开始放电的 $t = 0$ 时刻电流 $i$ 是多少？' },
      { level: 2, stage: '方向变化', prompt: '放电完毕后线圈会给电容器反向充电，电路中电流方向会不会正负交替？' },
      { level: 3, stage: '能量耗散', prompt: '实际电路会向外辐射电磁波，峰值电流会保持不变还是逐渐减小？' },
    ],
    microVariant: {
      title: '微变式：理想无电阻、无辐射的 LC 回路',
      statement: '若是理想 LC 振荡回路（忽略一切能量损耗），图像与 A 相比有何不同？',
      oralRequirement: '口述波形变化。',
      referenceApproach: '峰值不再衰减，呈等幅正弦曲线周期性振荡。',
    },
  },
  coachScript: {
    openingMessage: 'LC 振荡电路经典图像题！别跟 RC 放电混淆，抓住“周期性正负交替”和“能量耗散”。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '辨识 LC 振荡电流波形',
        prompt: 'LC 回路中的电流是单向衰减还是正负交替振荡？振幅怎么变化？选哪张图？',
        expectedKeywords: ['交替', '减小', 'A'],
        successFeedback: '通关！LC 阻尼振荡电流正负交替且峰值渐减，选 A！',
        diagnostics: {
          missed_condition: '存在电感 $L$，放电完毕会反向充电。',
          wrong_model: 'RC 放电才是单向衰减，LC 回路产生周期性振荡电流。',
          tool_conversion_stuck: '只有 A 图同时满足从 0 起振、正负交替、振幅渐减。',
          calculation_slip: '核对选项字母为 A。',
        },
      },
    ],
    closingSummary: [
      '第一，LC 回路在 $t = 0$ 开始放电时 $i = 0$，随后电流大小与方向均做周期性变化。',
      '第二，电阻发热与电磁波辐射使能量耗散，最大电流逐周期减小。',
      '第三，切勿把 LC 振荡误认作 RC 单向指数衰减，本题选 A。',
    ],
    variantQuestion: '若把线圈 $L$ 换成纯电阻 $R$，图中哪一条曲线最接近放电电流？',
  },
}
