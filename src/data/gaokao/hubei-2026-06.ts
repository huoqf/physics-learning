import type { GaokaoProblem } from '@/types/gaokao'

export const hubei2026_06: GaokaoProblem = {
  id: 'prob-2026-hubei-06',
  subject: 'physics',
  year: 2026,
  province: '湖北',
  paper: '湖北卷',
  questionNumber: 6,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '椭圆轨道卫星由近远地点引力比反推半长轴与周期',
  topic: 'circular-gravitation',
  topicLabel: '圆周与天体',
  knowledgeIds: ['mechanics-6-1', 'mechanics-6-2', 'mechanics-6-3'],
  masterModelId: 'model-gravitational-orbit',
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/2026/2026年高考湖北卷物理高考真题（网络 收集版）（原卷版）.docx',
  sourcePages: 'P2–P3',
  stem:
    '已知某卫星绕地球做椭圆运动，在近地点所受的地球引力为其在地面附近的 $\\frac{1}{4}$，在远地点所受的地球引力为其在地面附近的 $\\frac{1}{16}$。地面附近的重力加速度大小为 $g$，地球半径为 $R$，该卫星的运动周期为（　　）\n\n' +
    'A. $4\\pi\\sqrt{\\frac{2R}{g}}$\n' +
    'B. $6\\pi\\sqrt{\\frac{3R}{g}}$\n' +
    'C. $16\\pi\\sqrt{\\frac{R}{g}}$\n' +
    'D. $12\\pi\\sqrt{\\frac{6R}{g}}$',
  officialAnswer: 'B. $6\\pi\\sqrt{\\frac{3R}{g}}$',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 湖北原卷版 .docx（P2–P3）与解析版 .docx（P5–P6）+ 公开原卷交叉核对 + 万有引力平方反比、半长轴与开普勒第三定律独立验算确认。',
  targetAnimation: {
    animId: 'anim-kepler',
    presetParams: { mode: 2, a: 3.0, e: 0.35, a2: 6.0, e2: 0.35 },
    presetDescription:
      '载入开普勒第三定律仿真（椭圆偏心率约 1/3），直观体会周期仅由半长轴 a 决定',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '万有引力定律与黄金代换',
          textbookModule: '必修二 · 万有引力与宇宙航行',
          coreIdea:
            '引力大小与到地心距离平方成反比 $F = \\frac{GMm}{r^2}$；地球表面 $GM = gR^2$ 是把引力常量消成 $g$、$R$ 的桥梁。',
          knowledgeId: 'mechanics-6-2',
        },
        {
          name: '开普勒第三定律',
          textbookModule: '必修二 · 万有引力与宇宙航行',
          coreIdea:
            '同一中心天体的所有圆轨道和椭圆轨道共享同一比值：$\\frac{a^3}{T^2} = \\frac{R^3}{T_0^2}$。',
          knowledgeId: 'mechanics-6-1',
          animId: 'anim-kepler',
          animParams: { mode: 2, a: 3.0, e: 0.35, a2: 6.0, e2: 0.35 },
          animLabel: '打开开普勒第三定律动画',
        },
      ],
      stitchingPoints: [
        '通过“引力比”先用平方反比还原 $r_{\\text{近}} = 2R$、$r_{\\text{远}} = 4R$，算出半长轴 $a = 3R$，再和近地圆轨道周期 $T_0 = 2\\pi\\sqrt{\\frac{R}{g}}$ 做开普勒第三定律对比。',
      ],
      disguises: [
        '不直接给近地点/远地点“离地面高度”，而是绕一层弯给“引力是地面的 $1/4$ 和 $1/16$”，专考是否会用平方反比以及是否误把长轴 $6R$ 当成半长轴。',
      ],
    },
    conditionTable: [
      {
        signal: '近地点引力为地面 $1/4$，远地点为 $1/16$',
        triggeredModel: '平方反比 $F \\propto \\frac{1}{r^2}$',
        hiddenTrap: '算出来的 $2R$ 和 $4R$ 是“到地心的距离”，不要再额外加一个 $R$',
        firstAction: '写 $r_{\\text{近}} = 2R$、$r_{\\text{远}} = 4R$，得半长轴 $a = \\frac{2R + 4R}{2} = 3R$',
      },
      {
        signal: '已知地面附近重力加速度 $g$ 与地球半径 $R$',
        triggeredModel: '近地卫星周期 $T_0$ + 开普勒第三定律',
        hiddenTrap: '开普勒第三定律里是半长轴的**三次方**除以周期的**平方**',
        firstAction: '写 $T_0 = 2\\pi\\sqrt{\\frac{R}{g}}$，联立 $T = T_0\\left(\\frac{a}{R}\\right)^{3/2}$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '平方反比还原轨道半长轴 $a$',
        scorePoint: '关键转化',
        derivation:
          '由万有引力公式 $F = \\frac{GMm}{r^2}$ 可知，卫星到地心的距离 $r \\propto \\frac{1}{\\sqrt{F}}$。\n' +
          '在地面附近 $r_0 = R$，故近地点与远地点到地心的距离分别为：\n' +
          '$$r_{\\text{近}} = \\sqrt{4}\\,R = 2R, \\qquad r_{\\text{远}} = \\sqrt{16}\\,R = 4R$$\n' +
          '因此椭圆轨道半长轴为：\n' +
          '$$a = \\frac{r_{\\text{近}} + r_{\\text{远}}}{2} = \\frac{2R + 4R}{2} = 3R$$',
      },
      {
        id: 'step-2',
        title: '胜负手：借近地圆轨道做参照，开普勒第三定律一步出周期',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '直接用椭圆公式不好写，最省力的方法是请出“贴地飞行的近地圆轨道卫星”当标尺：它的周期是背熟的 $2\\pi\\sqrt{\\frac{R}{g}}$，椭圆周期只要乘一个 $\\left(\\frac{a}{R}\\right)^{3/2}$ 就完事！',
        derivation:
          '近地卫星绕地球做圆周运动时，重力近似提供向心力：\n' +
          '$$mg = m\\frac{4\\pi^2}{T_0^2}R \\implies T_0 = 2\\pi\\sqrt{\\frac{R}{g}}$$\n' +
          '由开普勒第三定律 $\\frac{a^3}{T^2} = \\frac{R^3}{T_0^2}$，代入 $a = 3R$：\n' +
          '$$T = T_0\\sqrt{\\left(\\frac{3R}{R}\\right)^3} = 2\\pi\\sqrt{\\frac{R}{g}} \\cdot 3\\sqrt{3} = 6\\pi\\sqrt{\\frac{3R}{g}}$$\n' +
          '故正确选项为 B。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '破冰读题',
        prompt: '万有引力与距离平方成反比。引力变成地面的 $\\frac{1}{4}$ 和 $\\frac{1}{16}$，说明近地点和远地点到地心的距离各是几个 $R$？',
      },
      {
        level: 2,
        stage: '椭圆几何',
        prompt: '已知近地点距离 $2R$、远地点距离 $4R$，椭圆的“半长轴” $a$ 是多少？别误用长轴。',
      },
      {
        level: 3,
        stage: '周期比例',
        prompt: '写出近地卫星周期 $T_0 = 2\\pi\\sqrt{\\frac{R}{g}}$，再用开普勒第三定律把半长轴倍数 $3$ 的 $\\frac{3}{2}$ 次方乘上去。',
      },
    ],
    microVariant: {
      title: '微变式：若近地点引力为地面 $1/4$、远地点引力为地面 $1/36$',
      statement:
        '其他条件不变，若远地点引力改为地面的 $\\frac{1}{36}$，该椭圆轨道的半长轴 $a$ 和周期 $T$ 各变为多少？',
      oralRequirement: '口述远地点距离、半长轴 $a$ 和周期与近地周期 $T_0$ 的倍数。',
      referenceApproach:
        '远地点距离 $r_{\\text{远}} = 6R$，半长轴 $a = \\frac{2R + 6R}{2} = 4R$，故 $T = 4^{3/2}T_0 = 8T_0 = 16\\pi\\sqrt{\\frac{R}{g}}$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道天体题把“距离”藏在了“引力比”里面。你先用平方反比算一算：近地点和远地点到地心的距离各是地球半径 $R$ 的几倍？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '还原近远地点距离与半长轴',
        prompt: '引力为地面的 $\\frac{1}{4}$ 和 $\\frac{1}{16}$，近、远地点距地心各是多少 $R$？椭圆半长轴 $a$ 是多少 $R$？',
        expectedKeywords: ['2', '4', '3'],
        successFeedback: '非常顺畅！近地点 $2R$，远地点 $4R$，半长轴 $a = \\frac{2R+4R}{2} = 3R$！',
        diagnostics: {
          missed_condition: '算出的距离已经是从地心算起的，不用再额外加地球半径 $R$。',
          wrong_model: '万有引力与距离平方成反比，所以距离倍数是引力倍数的倒数开方。',
          tool_conversion_stuck: '半长轴等于近地点到地心距离与远地点到地心距离的平均值。',
          calculation_slip: '$\\sqrt{4}=2$，$\\sqrt{16}=4$，平均值为 $(2+4)/2=3$。',
        },
      },
      {
        id: 'cp-2',
        title: '开普勒第三定律求周期',
        prompt: '已知近地卫星周期 $T_0 = 2\\pi\\sqrt{\\frac{R}{g}}$，代入 $a = 3R$，该椭圆轨道周期 $T$ 是多少？选哪项？',
        expectedKeywords: ['B', '6'],
        successFeedback: '干脆通关！$3\\sqrt{3}\\times 2\\pi\\sqrt{\\frac{R}{g}} = 6\\pi\\sqrt{\\frac{3R}{g}}$，选 B！',
        diagnostics: {
          missed_condition: '别把半长轴 $3R$ 的平方和三次方弄反了。',
          wrong_model: '由开普勒第三定律 $\\frac{a^3}{T^2} = \\frac{R^3}{T_0^2}$，得 $T = T_0\\sqrt{27}$。',
          tool_conversion_stuck: '$\\sqrt{3^3} = \\sqrt{27} = 3\\sqrt{3}$，把 $3$ 提到根号外和 $2\\pi$ 相乘。',
          calculation_slip: '核对系数：$2\\pi \\times 3 = 6\\pi$，根号内是 $\\frac{3R}{g}$，对应选项 B。',
        },
      },
    ],
    closingSummary: [
      '第一，看到引力比为 $1/n^2$，立刻翻译成到地心距离为 $nR$。',
      '第二，椭圆轨道半长轴 $a = \\frac{r_{\\text{近}} + r_{\\text{远}}}{2}$，切勿忘除以 2。',
      '第三，记住近地卫星周期标尺 $T_0 = 2\\pi\\sqrt{\\frac{R}{g}}$，椭圆周期直接乘 $(a/R)^{3/2}$。',
    ],
    variantQuestion:
      '如果远地点引力改为地面的 $\\frac{1}{36}$，口述半长轴和周期各变成多少？',
  },
}
