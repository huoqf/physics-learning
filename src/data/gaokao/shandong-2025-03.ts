import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2025_03: GaokaoProblem = {
  id: 'prob-2025-shandong-03',
  subject: 'physics',
  year: 2025,
  province: '山东',
  paper: '山东卷',
  questionNumber: 3,
  totalScore: 3,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '双缝干涉加装两偏振片旋转后的条纹间距与亮度',
  topic: 'thermodynamics-optics',
  topicLabel: '热学与光学',
  knowledgeIds: ['wave-optics-1-1', 'wave-optics-1-3'],
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/山东/2025年高考物理试卷（山东）（教师版）.pdf',
  sourcePages: 'P2',
  diagramId: 'prob-2025-shandong-03',
  stem:
    '用如图所示的装置观察光的干涉和偏振现象。狭缝 $S_1$、$S_2$ 关于 $OO\'$ 轴对称，光屏垂直于 $OO\'$ 轴放置。将偏振片 $P_1$ 垂直于 $OO\'$ 轴置于双缝左侧，单色平行光沿 $OO\'$ 轴方向入射，在屏上观察到干涉条纹，再将偏振片 $P_2$ 置于双缝右侧，$P_1$、$P_2$ 透振方向平行。保持 $P_1$ 不动，将 $P_2$ 绕 $OO\'$ 轴转动 $90^\\circ$ 的过程中，关于光屏上的干涉条纹，下列说法正确的是（　　）\n\n' +
    'A. 条纹间距不变，亮度减小\n' +
    'B. 条纹间距增大，亮度不变\n' +
    'C. 条纹间距减小，亮度减小\n' +
    'D. 条纹间距不变，亮度增大',
  officialAnswer: 'A',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2025 山东卷教师版 .pdf（P2）+ 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-double-slit-interference',
    presetParams: { wavelength: 550, slitDistance: 0.5, screenDistance: 1.5 },
    presetDescription: '载入光的双缝干涉动画，确认条纹间距 Δx = Lλ/d 与光强无关',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '双缝干涉条纹间距公式',
          textbookModule: '选择性必修一 · 光的干涉',
          coreIdea: '条纹间距 $\\Delta x = \\frac{L}{d}\\lambda$，只由屏距 $L$、缝距 $d$ 与波长 $\\lambda$ 决定，与光强和偏振角度无关。',
          knowledgeId: 'wave-optics-1-1',
          animId: 'anim-double-slit-interference',
          animParams: { wavelength: 550, slitDistance: 0.5, screenDistance: 1.5 },
          animLabel: '打开双缝干涉动画',
        },
        {
          name: '偏振片的起偏与检偏',
          textbookModule: '选择性必修一 · 光的偏振',
          coreIdea: '检偏片 $P_2$ 从平行转动到垂直 $P_1$（$90^\\circ$）的过程中，透射光强度持续减小直至消光。',
          knowledgeId: 'wave-optics-1-3',
        },
      ],
      stitchingPoints: ['双缝后放同一块大偏振片 $P_2$，同时调制两束光的光强但保持二者同偏振方向，因此始终干涉、仅亮度变暗。'],
      disguises: ['与“分别在两狭缝后放正交偏振片”不同，本题是一整块 $P_2$ 覆盖双缝右侧，因此两束光依然相干。'],
    },
    conditionTable: [
      {
        signal: '保持 $L, d, \\lambda$ 不变，将 $P_2$ 转动 $90^\\circ$',
        triggeredModel: '双缝干涉 + 偏振片消光',
        hiddenTrap: '条纹间距只看 $\\frac{L}{d}\\lambda$；偏振片从平行转到垂直时透光减弱',
        firstAction: '间距不变，亮度减小',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：间距公式与偏振检偏各自独立判断',
        scorePoint: '3 分',
        isDecisiveMove: true,
        motivation: '条纹间距看 $\\Delta x = \\frac{L}{d}\\lambda$，亮度看 $P_1, P_2$ 透振方向夹角，两件事互不干扰！',
        derivation:
          '转动 $P_2$ 的过程中，$L$、$d$、$\\lambda$ 均不变，由 $\\Delta x = \\frac{L}{d}\\lambda$ 可知条纹间距保持不变。\n' +
          '由于 $P_1$、$P_2$ 透振方向从平行（$0^\\circ$）转至垂直（$90^\\circ$），透过 $P_2$ 的光强逐渐减小直至消失，因此干涉条纹的亮度逐渐减小。\n' +
          '故选 A。',
      },
    ],
    hintCards: [
      { level: 1, stage: '看间距公式', prompt: '转动偏振片 $P_2$ 改变了 $L$、$d$、$\\lambda$ 中的任何一个量吗？' },
      { level: 2, stage: '看亮度', prompt: '两块偏振片从平行转到垂直 $90^\\circ$，透射光强怎么变化？' },
      { level: 3, stage: '选答案', prompt: '合并两个结论选出选项。' },
    ],
    microVariant: {
      title: '微变式：把 P₂ 剪成两半分别正交贴在 S₁、S₂ 后',
      statement: '若在 $S_1$、$S_2$ 后分别放置透振方向互相垂直的两块偏振片，光屏上还能看到干涉条纹吗？',
      oralRequirement: '口述原因与现象。',
      referenceApproach: '不能！振动方向互相垂直的两束光不满足相干条件，光屏上只会出现均匀亮光而无明暗干涉条纹。',
    },
  },
  coachScript: {
    openingMessage: '偏振与干涉组合题：拆成“间距看什么”和“亮度看什么”两句判断。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '判断条纹间距与亮度',
        prompt: '$P_2$ 从平行转到垂直 $90^\\circ$ 过程中，条纹间距和亮度各怎么变化？',
        expectedKeywords: ['不变', '减小'],
        successFeedback: '精准！间距不变，亮度减小直至暗屏。',
        diagnostics: {
          missed_condition: '$L, d, \\lambda$ 全都没有改变。',
          wrong_model: '两偏振片透振方向夹角由 $0^\\circ$ 增至 $90^\\circ$，光强持续减弱。',
          tool_conversion_stuck: '对照 $\\Delta x = L\\lambda/d$。',
          calculation_slip: '间距不变，亮度减小。',
        },
      },
      {
        id: 'cp-2',
        title: '确认选项',
        prompt: '本题选哪个字母？',
        expectedKeywords: ['A'],
        successFeedback: '通关！选 A。',
        diagnostics: {
          missed_condition: '核对 A 项文字。',
          wrong_model: '间距不变、亮度减小对应 A。',
          tool_conversion_stuck: '排除 B、C、D。',
          calculation_slip: '核对选项字母为 A。',
        },
      },
    ],
    closingSummary: [
      '第一，双缝干涉条纹间距 $\\Delta x = \\frac{L}{d}\\lambda$ 与光强和偏振角度无关。',
      '第二，两偏振片由平行转到垂直，透射光强单调减小直至消光。',
      '第三，整块 $P_2$ 覆盖双缝后两光仍同偏振方向，故干涉条纹依然存在只是变暗。',
    ],
    variantQuestion: '如果将 $P_2$ 从 $90^\\circ$ 继续转到 $180^\\circ$，条纹亮度会怎么变化？',
  },
}
