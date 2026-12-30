import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2026_08: GaokaoProblem = {
  id: 'prob-2026-jiangsu-08',
  subject: 'physics',
  year: 2026,
  province: '江苏',
  paper: '江苏卷',
  questionNumber: 8,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '阳光下肥皂泡顶部彩色环纹的薄膜干涉与重力变薄扩环',
  topic: 'thermodynamics-optics',
  topicLabel: '热学与光学',
  knowledgeIds: ['wave-optics-1-5'],
  difficulty: 2,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/江苏/2026年高考物理试卷（江苏）（教师版）.pdf',
  sourcePages: 'P4',
  diagramId: 'prob-2026-jiangsu-08',
  stem:
    '阳光照射下肥皂泡顶部会出现彩色环纹，如图所示。由于重力作用，肥皂膜的厚度发生变化。该条纹（　　）\n\n' +
    'A. 是干涉条纹，半径逐渐增大\n' +
    'B. 是干涉条纹，半径保持不变\n' +
    'C. 是衍射条纹，半径逐渐增大\n' +
    'D. 是衍射条纹，半径保持不变',
  officialAnswer: 'A. 是干涉条纹，半径逐渐增大',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 江苏卷教师版 .pdf（P4）+ 公开原卷交叉核对 + 独立薄膜干涉原理验算确认。',
  targetAnimation: {
    animId: 'anim-thin-film-interference',
    presetParams: { mode: 0, wavelength: 550, filmThickness: 100, n_film: 1.38 },
    presetDescription: '载入薄膜干涉仿真，观察膜厚变化时等厚干涉条纹的移动规律',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '等厚薄膜干涉原理',
          textbookModule: '选择性必修一 · 光的干涉（薄膜干涉）',
          coreIdea: '肥皂泡彩色环纹由肥皂膜前、后两个表面的反射光叠加产生干涉形成，属于**干涉条纹**；同一条亮纹/暗纹对应固定的膜厚度 $d$。',
          knowledgeId: 'wave-optics-1-5',
          animId: 'anim-thin-film-interference',
          animParams: { mode: 0, wavelength: 550, filmThickness: 100, n_film: 1.38 },
          animLabel: '打开薄膜干涉动画',
        },
      ],
      stitchingPoints: [
        '在重力作用下肥皂液向下流动，顶部膜厚随时间逐渐变薄；原来处于顶部附近的某个固定厚度 $d$ 会不断向下“外扩”移动，因此在球冠顶部俯视时，彩色圆环半径逐渐增大！',
      ],
      disguises: [
        '很多同学看到“彩色环纹”容易误记为光的衍射；其实肥皂膜、油膜、牛顿环均是经典的薄膜干涉！',
      ],
    },
    conditionTable: [
      {
        signal: '阳光照在肥皂泡顶部出现彩色环纹',
        triggeredModel: '薄膜干涉（前后表面反射光叠加）',
        hiddenTrap: '把薄膜干涉误判为衍射',
        firstAction: '排除 C、D（衍射条纹）',
      },
      {
        signal: '由于重力作用，肥皂膜厚度发生变化',
        triggeredModel: '等厚轮廓下移扩环',
        hiddenTrap: '误以为环纹静止不动',
        firstAction: '顶部液膜流走变薄 $\\Rightarrow$ 同一厚度 $d$ 位置下移 $\\Rightarrow$ 环纹半径增大',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：辨明薄膜干涉 + 追踪固定厚度轮廓向下迁移',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '肥皂泡顶部受重力影响会越变越薄（直到顶端出现黑膜甚至破裂）。记住“等厚条纹跟着厚度跑”：某一颜色对应固定厚度，液膜往四周下面流，这个厚度就得往低处、更大的圆环处退！',
        derivation:
          '阳光照在肥皂泡上，肥皂膜前、后两个表面反射的光是相干光，叠加后形成**薄膜干涉**彩色条纹（故 C、D 错）。\n' +
          '由于重力作用，肥皂液不断向下流动，导致肥皂泡顶部变薄、下端变厚。每一条特定颜色的亮纹（或暗纹）对应固定的膜厚度；随着时间推移，原先靠近顶部、厚度为 $d$ 的位置会向下迁移到球冠半径更大的圆周处，因此观察到彩色环纹的半径逐渐增大（B 错、A 对）。\n' +
          '故选 A。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '干涉还是衍射',
        prompt: '肥皂膜、水面油膜上的彩色条纹，是前后表面反射光叠加的干涉还是衍射？',
      },
      {
        level: 2,
        stage: '重力流向',
        prompt: '在重力作用下，肥皂泡顶部的液体往下流，顶部的膜厚随时间变厚还是变薄？',
      },
      {
        level: 3,
        stage: '等厚条纹迁移',
        prompt: '每条彩色圆环对应固定的膜厚度。顶部变薄后，这个厚度位置要往高处收还是往低处（大圆周）扩？',
      },
    ],
    microVariant: {
      title: '微变式：肥皂泡破裂前顶部通常呈什么颜色',
      statement: '当肥皂泡顶部变得极薄（厚度远小于可见光波长）时，由于存在半波损失，顶部会呈现什么颜色？',
      oralRequirement: '口述两反射光程差趋于半波长时的相消干涉现象。',
      referenceApproach:
        '膜厚 $d \\to 0$ 时，前表面反射有半波损失、后表面反射无半波损失，两反射光反相抵消，顶部会呈现极暗的“黑膜”（透明无色/发黑），随后容易破裂。',
    },
  },
  coachScript: {
    openingMessage:
      '肥皂泡彩虹纹是生活里最美的波动光学现象！先确定它是什么条纹，再追着“重力让液膜下流”判半径怎么变。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '判别条纹性质与半径变化',
        prompt: '肥皂泡彩色环纹是干涉还是衍射？重力让顶部变薄后，彩色环纹的半径增大还是不变？选哪一项？',
        expectedKeywords: ['干涉', '增大', 'A'],
        successFeedback: '通关！属于薄膜干涉，等厚轮廓随液体下流向低处大圆周外扩，半径逐渐增大，选 A！',
        diagnostics: {
          missed_condition: '肥皂膜有前后两个表面反射光叠加。',
          wrong_model: '油膜/肥皂膜属于薄膜干涉，不是衍射。',
          tool_conversion_stuck: '顶部变薄，原来厚度 $d$ 的位置向下移，球面上圆环半径变大。',
          calculation_slip: '对应选项 A。',
        },
      },
    ],
    closingSummary: [
      '第一，肥皂膜、油膜、牛顿环均由前后表面反射光叠加形成，属于**薄膜干涉**。',
      '第二，等厚条纹“跟着固定厚度跑”：哪边变薄，原厚度就向更厚的那边迁移。',
      '第三，球冠上越往下圆周半径越大，因此肥皂泡顶部环纹随时间逐渐向外扩大。',
    ],
    variantQuestion:
      '口述肥皂泡快破的时候，顶部极薄处因为存在半波损失会呈现什么颜色？',
  },
}
