import type { GaokaoProblem } from '@/types/gaokao'

export const shandong2026_16: GaokaoProblem = {
  id: 'prob-2026-shandong-16',
  subject: 'physics',
  year: 2026,
  province: '山东',
  paper: '山东卷',
  questionNumber: 16,
  totalScore: 8,
  category: 'free-response',
  questionFormat: 'free-response',
  title: '磁场平行倾斜导轨双电源反向切换的安培压紧与无切割匀加速',
  topic: 'magnetism-fields',
  topicLabel: '磁场与粒子运动',
  knowledgeIds: ['electricity-3-1', 'electricity-2-3', 'mechanics-4-2'],
  difficulty: 3,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/山东/2026年高考物理试卷（山东）（教师版）.pdf',
  sourcePages: 'P14–P15',
  diagramId: 'prob-2026-shandong-16',
  stem:
    '如图所示，平行金属导轨间距为 $L$，导轨平面与水平面夹角为定值，二者交线与导轨垂直。电动势均为 $E$、内阻为 $r$ 的两电源，开关 $\\text{S}_1$、$\\text{S}_2$ 及滑动变阻器 $R_P$ 与导轨相连，导轨处于磁感应强度为 $B$、方向平行于导轨向下的匀强磁场中。$\\text{S}_1$ 闭合、$\\text{S}_2$ 断开，质量为 $m$、长为 $L$、内阻为 $r$ 的金属杆 $cd$ 静止于导轨上。调节滑片，当 $R_P$ 阻值为 $r$ 时，$cd$ 刚好要下滑。保持滑片位置不变，断开 $\\text{S}_1$，闭合 $\\text{S}_2$，$cd$ 开始下滑并始终与导轨接触良好。已知 $cd$ 与导轨间动摩擦因数为 $\\mu$，最大静摩擦力等于滑动摩擦力，不计导轨电阻。$cd$ 下滑过程中，求：\n' +
    '（1）$cd$ 的电功率 $P$；\n' +
    '（2）$cd$ 的加速度大小 $a$。',
  officialAnswer:
    '（1）$P = \\frac{E^2}{9r}$；\n' +
    '（2）$a = \\frac{2\\mu BEL}{3mr}$。',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 山东卷教师版 .pdf（P14–P15）+ 公开原卷交叉核对 + 独立安培力方向与牛顿第二定律验算确认。',
  targetAnimation: {
    animId: 'anim-ampere-force',
    presetParams: {
      mode: 1,
      I: 2.0,
      B: 1.0,
      L: 4.0,
      theta: 30,
      mu: 0.2,
      showLeftHand: 1,
      showForceComponents: 1,
    },
    presetDescription: '载入安培力斜面平衡仿真，观察磁场方向改变时安培力对正压力与摩擦力的影响',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '闭合电路欧姆定律与电功率',
          textbookModule: '必修三 · 闭合电路的欧姆定律',
          coreIdea: '注意磁场方向**平行于导轨向下**，金属杆下滑不切割磁感线，无感应电动势！总电阻 $R_{\\text{总}} = r + r + r = 3r$，电流恒为 $I = \\frac{E}{3r}$。',
          knowledgeId: 'electricity-2-3',
        },
        {
          name: '安培力改变正压力与滑动摩擦力',
          textbookModule: '选择性必修二 · 磁场对通电导线的作用力',
          coreIdea: '磁场平行导轨向下，电流垂直导轨方向，故安培力**垂直于导轨平面**（压紧或抬起）：$\\text{S}_1$ 闭合时压紧导轨，增大最大静摩擦力；$\\text{S}_2$ 闭合电流反向时抬起杆，减小摩擦力从而下滑！',
          knowledgeId: 'electricity-3-1',
          animId: 'anim-ampere-force',
          animParams: {
            mode: 1,
            I: 2.0,
            B: 1.0,
            L: 4.0,
            theta: 30,
            mu: 0.2,
            showLeftHand: 1,
            showForceComponents: 1,
          },
          animLabel: '打开安培力斜面动画',
        },
        {
          name: '牛顿第二定律消去斜面倾角',
          textbookModule: '必修一 · 牛顿第二定律',
          coreIdea: '联立恰下滑平衡式与反向加速式，未知倾角项 $mg\\sin\\theta - \\mu mg\\cos\\theta$ 整体抵消！',
          knowledgeId: 'mechanics-4-2',
        },
      ],
      stitchingPoints: [
        '反常规磁场方向“平行导轨向下”一箭双雕：① 运动不切割磁感线（没有反电动势）；② 安培力只改法向正压力 $F_N$，通过摩擦力间接控制下滑！',
      ],
      disguises: [
        '题目没给斜面倾角 $\\theta$，且刻意把导轨题画成熟悉的斜轨模型，极易条件反射套用 $E = BLv$！',
      ],
    },
    conditionTable: [
      {
        signal: '磁场方向**平行于导轨向下**',
        triggeredModel: '不切割磁感线（无动生电动势）+ 安培力垂直导轨平面',
        hiddenTrap: '惯性思维以为杆下滑会产生感应电动势 $BLv$',
        firstAction: '确认 $I = \\frac{E}{3r}$ 恒定，左手定则判安培力垂直斜面向下/向上',
      },
      {
        signal: '题干未给出导轨倾角 $\\theta$',
        triggeredModel: '前后两式相减整体消去 $\\theta$',
        hiddenTrap: '纠结如何用 $\\mu$ 表示 $\\theta$',
        firstAction: '写 $mg\\sin\\theta = \\mu(mg\\cos\\theta + BIL)$ 与 $mg\\sin\\theta - \\mu(mg\\cos\\theta - BIL) = ma$',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '第（1）问：确认无切割磁感线，求恒定电功率 P',
        scorePoint: '3 分',
        derivation:
          '由于匀强磁场方向平行于导轨向下，金属杆 $cd$ 沿导轨下滑时速度方向与磁场方向平行，**不切割磁感线**，回路中不产生动生感应电动势。\n' +
          '断开 $\\text{S}_1$、闭合 $\\text{S}_2$ 后，电源内阻 $r$、滑动变阻器 $R_P = r$、金属杆内阻 $r$ 三者串联，回路恒定电流为：\n' +
          '$$I = \\frac{E}{r + R_P + r} = \\frac{E}{3r}$$\n' +
          '故 $cd$ 的电功率为：\n' +
          '$$P = I^2 r = \\left(\\frac{E}{3r}\\right)^2 r = \\frac{E^2}{9r}$$',
      },
      {
        id: 'step-2',
        title: '第（2）问胜负手：由安培力垂直导轨改变摩擦力，两式相减消去 θ',
        scorePoint: '5 分',
        isDecisiveMove: true,
        motivation:
          '为什么题目连斜面倾角 $\\theta$ 都没给？因为切换电源开关后电流大小不变、方向反向，安培力从“垂直斜面向下压”翻转成“垂直斜面向上抬”，两式一减就把含 $\\theta$ 的两项全消光了！',
        derivation:
          '设导轨倾角为 $\\theta$。由于两电源电动势均为 $E$、内阻均为 $r$，切换前后回路电流大小相等，均为 $I = \\frac{E}{3r}$。\n' +
          '① $\\text{S}_1$ 闭合、$\\text{S}_2$ 断开时，电流由 $d$ 流向 $c$（由左手定则），安培力 $F_A = BIL$ 方向垂直于导轨平面**向下**，杆刚好要下滑：\n' +
          '$$mg\\sin\\theta = \\mu(mg\\cos\\theta + BIL)$$\n' +
          '② 断开 $\\text{S}_1$、闭合 $\\text{S}_2$ 后，电流由 $c$ 流向 $d$，安培力大小仍为 $BIL$，方向变为垂直于导轨平面**向上**，杆沿导轨匀加速下滑：\n' +
          '$$mg\\sin\\theta - \\mu(mg\\cos\\theta - BIL) = ma$$\n' +
          '将两式相减（或把第一式代入第二式）得：\n' +
          '$$2\\mu BIL = ma \\implies a = \\frac{2\\mu BIL}{m} = \\frac{2\\mu BEL}{3mr}$$',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '审清磁场方向',
        prompt: '磁场方向平行于导轨向下，金属杆沿导轨下滑时会不会切割磁感线？回路电流会随速度变化吗？',
      },
      {
        level: 2,
        stage: '安培力方向',
        prompt: '用左手定则判断：$\\text{S}_1$ 闭合与 $\\text{S}_2$ 闭合时，金属杆受到的安培力分别指向导轨平面的哪一侧？',
      },
      {
        level: 3,
        stage: '整体消 θ',
        prompt: '写出“刚好下滑”和“反向加速下滑”两个方程，把含 $\\sin\\theta$ 和 $\\cos\\theta$ 的项全部消掉！',
      },
    ],
    microVariant: {
      title: '微变式：若金属杆在 S₂ 闭合后恰离开导轨瞬间',
      statement: '在 $\\text{S}_2$ 闭合后，要使金属杆不压在导轨上（导轨支持力恰为 $0$），需满足什么条件？',
      oralRequirement: '口述法向平衡条件 $BIL = mg\\cos\\theta$。',
      referenceApproach:
        '支持力为 $0$ 时安培力恰平衡重力法向分力：$B\\frac{E}{3r}L = mg\\cos\\theta$，此时摩擦力也为 $0$，加速度达 $g\\sin\\theta$。',
    },
  },
  coachScript: {
    openingMessage:
      '这道斜轨安培力大题有个绝妙的反套路：磁场平行于导轨！先确认杆下滑时会不会切割磁感线？',
    checkpoints: [
      {
        id: 'cp-1',
        title: '算电流与电功率',
        prompt: '磁场平行导轨向下，杆下滑不切割磁感线。总电阻是 $r + R_P + r = 3r$，求电流 $I$ 和 $cd$ 的电功率 $P$。',
        expectedKeywords: ['E', '9r'],
        successFeedback: '精准！$I = \\frac{E}{3r}$，$P = I^2 r = \\frac{E^2}{9r}$。',
        diagnostics: {
          missed_condition: '杆运动方向平行于磁感线，没有动生感应电动势。',
          wrong_model: '闭合电路欧姆定律 $I = \\frac{E}{3r}$，金属杆电功率 $P = I^2 r$。',
          tool_conversion_stuck: '注意是三个 $r$ 串联，别漏掉电源内阻或杆电阻。',
          calculation_slip: '$P = \\left(\\frac{E}{3r}\\right)^2 r = \\frac{E^2}{9r}$。',
        },
      },
      {
        id: 'cp-2',
        title: '联立消 θ 求加速度 a',
        prompt: '切换开关后安培力从垂直向下压变为垂直向上抬，两式 $mg\\sin\\theta=\\mu(mg\\cos\\theta+BIL)$ 与 $mg\\sin\\theta-\\mu(mg\\cos\\theta-BIL)=ma$ 相减，求 $a$。',
        expectedKeywords: ['2μBEL', '3mr'],
        successFeedback: '满分通关！两式相减得 $2\\mu BIL = ma$，代入 $I = \\frac{E}{3r}$ 得 $a = \\frac{2\\mu BEL}{3mr}$！',
        diagnostics: {
          missed_condition: '两电源电动势和内阻相同，故切换后电流大小仍为 $I$。',
          wrong_model: '安培力垂直斜面改变正压力，滑动摩擦力变化量为 $2\\mu BIL$。',
          tool_conversion_stuck: '把 $I = \\frac{E}{3r}$ 代入 $a = \\frac{2\\mu BIL}{m}$。',
          calculation_slip: '系数是 $\\frac{2}{3}$，结果为 $\\frac{2\\mu BEL}{3mr}$。',
        },
      },
    ],
    closingSummary: [
      '第一，斜轨题第一眼先看磁场方向：平行导轨时既无动生电动势，安培力也垂直导轨平面。',
      '第二，电流反向让安培力由“压紧”变“抬起”，摩擦力直接差了 $2\\mu BIL$。',
      '第三，题目没给倾角 $\\theta$ 时别慌，把前后两个方程一减，含 $\\theta$ 项自然消失。',
    ],
    variantQuestion:
      '如果 $\\text{S}_2$ 闭合后刚好满足 $BIL = mg\\cos\\theta$，口述此时杆受到的摩擦力和加速度各是多少？',
  },
}
