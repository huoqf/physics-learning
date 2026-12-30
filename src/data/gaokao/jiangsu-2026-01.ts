import type { GaokaoProblem } from '@/types/gaokao'

export const jiangsu2026_01: GaokaoProblem = {
  id: 'prob-2026-jiangsu-01',
  subject: 'physics',
  year: 2026,
  province: '江苏',
  paper: '江苏卷',
  questionNumber: 1,
  totalScore: 4,
  category: 'objective-finale',
  questionFormat: 'single-choice',
  title: '电子垂直射入向外匀强磁场的左手定则轨迹判别',
  topic: 'magnetism-fields',
  topicLabel: '磁场与粒子运动',
  knowledgeIds: ['electricity-3-2', 'electricity-3-3'],
  difficulty: 1,
  textbookVersion: '2019人教版新教材',
  sourcePdf: '高考真题/江苏/2026年高考物理试卷（江苏）（教师版）.pdf',
  sourcePages: 'P1',
  diagramId: 'prob-2026-jiangsu-01',
  stem:
    '如图所示，一电子沿着与磁场垂直的方向射入匀强磁场，图中能正确表示电子运动轨迹的是（　　）\n\n' +
    'A. ①\n' +
    'B. ②\n' +
    'C. ③\n' +
    'D. ④',
  officialAnswer: 'A. ①',
  answerAnchorStatus: 'official_verified',
  answerAnchorNote:
    '经文档页面渲染逐页核阅本地 2026 江苏卷教师版 .pdf（P1）+ 公开原卷交叉核对 + 独立物理验算确认。',
  targetAnimation: {
    animId: 'anim-charge-in-bfield',
    presetParams: {
      mode: 0,
      boundaryType: 0,
      q: 1,
      m: 1,
      v: 12,
      B: 1.2,
      bDirection: 1,
      showGeometry: 1,
      showArc: 1,
    },
    presetDescription: '载入带电粒子在匀强磁场中运动仿真，回顾左手定则与圆周偏转轨迹',
  },
  deconstruction: {
    onion: {
      baseModels: [
        {
          name: '洛伦兹力与左手定则（负电荷反向）',
          textbookModule: '选择性必修二 · 洛伦兹力',
          coreIdea: '磁感线垂直纸面向外（$\\odot$），手心迎向读者；电子带负电向上运动，左手四指应**向下**指，大拇指指向**左侧**，故电子向左偏转。',
          knowledgeId: 'electricity-3-2',
        },
        {
          name: '匀强磁场匀速圆周运动',
          textbookModule: '选择性必修二 · 带电粒子在匀强磁场中的运动',
          coreIdea: '垂直射入匀强磁场的带电粒子轨迹必为**圆弧**（排除直线③与抛物线式轨迹②）。',
          knowledgeId: 'electricity-3-3',
          animId: 'anim-charge-in-bfield',
          animParams: {
            mode: 0,
            boundaryType: 0,
            q: 1,
            m: 1,
            v: 12,
            B: 1.2,
            bDirection: 1,
            showGeometry: 1,
            showArc: 1,
          },
          animLabel: '打开磁场粒子运动动画',
        },
      ],
      stitchingPoints: [
        '先由“轨迹必为圆弧”排除非圆弧轨迹，再用“左手定则 + 电子负电反向”锁定左偏圆弧①。',
      ],
      disguises: [
        '轨迹②也向左偏转，但形状越来越陡直并非圆弧（曲率半径不断变化），是经典视觉干扰。',
      ],
    },
    conditionTable: [
      {
        signal: '电子（负电）垂直射入垂直纸面向外（$\\odot$）的匀强磁场',
        triggeredModel: '左手定则',
        hiddenTrap: '忘记电子带负电，误判向右偏转选④',
        firstAction: '四指向下（负电反向）、掌心向外、拇指向左',
      },
      {
        signal: '对比同为左偏的轨迹①与②',
        triggeredModel: '匀速圆周运动曲率恒定',
        hiddenTrap: '忽视圆弧对称性与切线方向平滑变化',
        firstAction: '确认①为标准圆弧（向左绕回），排除②',
      },
    ],
    logicSteps: [
      {
        id: 'step-1',
        title: '胜负手：左手定则定左偏 + 圆弧形状唯一锁定①',
        scorePoint: '核心突破',
        isDecisiveMove: true,
        motivation:
          '电子带负电，用左手定则时四指必须指向速度的反方向！判出向左偏后，再看哪条才是真正的匀速圆周运动圆弧。',
        derivation:
          '磁场方向垂直纸面向外（用黑点“$\\odot$”表示），电子带负电且初速度竖直向上。伸开左手，使磁感线穿入手心（手心向里、背向读者？注意：磁感线从纸面向外穿出，故**手心朝向纸面内侧**以便向外穿出的磁感线从手心进入），四指指向正电荷等效运动方向（即竖直向下），此时大拇指指向左侧，故电子刚进入磁场时所受洛伦兹力向左。\n' +
          '又电子只受洛伦兹力，做匀速圆周运动，轨迹应为标准圆弧①（向左弯曲形成半圆）。故 A 正确。',
      },
    ],
    hintCards: [
      {
        level: 1,
        stage: '电子负电',
        prompt: '电子带什么电？用左手定则时，四指应该指向电子速度的同方向还是反方向？',
      },
      {
        level: 2,
        stage: '掌心朝向',
        prompt: '圆点“$\\odot$”表示磁感线从纸里穿出来。要让磁感线“进入”手心，你的手心应该朝向纸面里还是外？',
      },
      {
        level: 3,
        stage: '圆弧辨别',
        prompt: '判出向左偏转后，对比①和②：哪一条是圆心在左侧的标准圆弧？',
      },
    ],
    microVariant: {
      title: '微变式：若改为质子沿同一方向射入',
      statement: '若将入射电子换成质子，其余条件不变，图中哪条轨迹正确？',
      oralRequirement: '口述质子偏转方向与对应轨迹编号。',
      referenceApproach:
        '质子带正电，洛伦兹力与电子反向（向右），轨迹为标准右偏圆弧④。',
    },
  },
  coachScript: {
    openingMessage:
      '这道送分起手题只有一个坑：电子带负电！伸出左手比一下偏转方向，再选标准圆弧。',
    checkpoints: [
      {
        id: 'cp-1',
        title: '判别偏转方向与轨迹',
        prompt: '磁场向外（$\\odot$），电子向上射入。电子受洛伦兹力向哪边？哪条轨迹是正确的圆弧？',
        expectedKeywords: ['左', '①', 'A'],
        successFeedback: '通关！电子向左偏转且轨迹为标准圆弧①，选 A！',
        diagnostics: {
          missed_condition: '电子带负电，四指须指向速度的反方向（向下）。',
          wrong_model: '磁感线向外穿入掌心，手心应贴向纸面。',
          tool_conversion_stuck: '在①和②之间，①才是标准圆弧。',
          calculation_slip: '对应选项 A（①）。',
        },
      },
    ],
    closingSummary: [
      '第一，左手定则遇到负电荷，务必先把四指指向速度的反方向。',
      '第二，圆点“$\\odot$”表示磁感线由纸内射向读者，手心须面向纸面才能让磁感线“穿入手心”。',
      '第三，匀强磁场中轨迹必为标准圆弧，既不是直线也不是偏曲不匀的弧线。',
    ],
    variantQuestion:
      '如果把电子换成质子以相同方向射入，口述对应图中的哪一条轨迹？',
  },
}
