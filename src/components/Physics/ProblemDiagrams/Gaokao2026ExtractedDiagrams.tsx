/**
 * @file src/components/Physics/ProblemDiagrams/Gaokao2026ExtractedDiagrams.tsx
 * @description 2026 湖北/广东/湖南/山东/江苏五卷真题题干配图（全部取自零水印教师版 PDF 原图提取件）。
 * 本文件由 scripts/migrate-diagrams-2024-2026.py 生成，请勿手工编辑生成段。
 * 严格遵守项目规范：零硬编码 hex 颜色（公共工厂使用 theme TOKENS）。
 */

import React from 'react'
import type { ProblemDiagramProps } from './GaokaoProblemDiagrams'
import { makeExtractedDiagram } from './extractedDiagramFactory'

import prob_2026_guangdong_02_src from '@/assets/gaokao-diagrams/prob-2026-guangdong-02.png'
import prob_2026_guangdong_03_src from '@/assets/gaokao-diagrams/prob-2026-guangdong-03.png'
import prob_2026_guangdong_05_src from '@/assets/gaokao-diagrams/prob-2026-guangdong-05.png'
import prob_2026_guangdong_06_src from '@/assets/gaokao-diagrams/prob-2026-guangdong-06.png'
import prob_2026_guangdong_07_a from '@/assets/gaokao-diagrams/prob-2026-guangdong-07-a.png'
import prob_2026_guangdong_07_b from '@/assets/gaokao-diagrams/prob-2026-guangdong-07-b.png'
import prob_2026_guangdong_07_c from '@/assets/gaokao-diagrams/prob-2026-guangdong-07-c.png'
import prob_2026_guangdong_07_d from '@/assets/gaokao-diagrams/prob-2026-guangdong-07-d.png'
import prob_2026_guangdong_07_e from '@/assets/gaokao-diagrams/prob-2026-guangdong-07-e.png'
import prob_2026_guangdong_07_f from '@/assets/gaokao-diagrams/prob-2026-guangdong-07-f.png'
import prob_2026_guangdong_08_src from '@/assets/gaokao-diagrams/prob-2026-guangdong-08.png'
import prob_2026_guangdong_09_src from '@/assets/gaokao-diagrams/prob-2026-guangdong-09.png'
import prob_2026_guangdong_10_src from '@/assets/gaokao-diagrams/prob-2026-guangdong-10.png'
import prob_2026_guangdong_11_a from '@/assets/gaokao-diagrams/prob-2026-guangdong-11-a.png'
import prob_2026_guangdong_11_b from '@/assets/gaokao-diagrams/prob-2026-guangdong-11-b.png'
import prob_2026_guangdong_11_c from '@/assets/gaokao-diagrams/prob-2026-guangdong-11-c.png'
import prob_2026_guangdong_12_a from '@/assets/gaokao-diagrams/prob-2026-guangdong-12-a.png'
import prob_2026_guangdong_12_b from '@/assets/gaokao-diagrams/prob-2026-guangdong-12-b.png'
import prob_2026_guangdong_12_c from '@/assets/gaokao-diagrams/prob-2026-guangdong-12-c.png'
import prob_2026_guangdong_12_d from '@/assets/gaokao-diagrams/prob-2026-guangdong-12-d.png'
import prob_2026_guangdong_13_a from '@/assets/gaokao-diagrams/prob-2026-guangdong-13-a.png'
import prob_2026_guangdong_13_b from '@/assets/gaokao-diagrams/prob-2026-guangdong-13-b.png'
import prob_2026_guangdong_13_c from '@/assets/gaokao-diagrams/prob-2026-guangdong-13-c.png'
import prob_2026_guangdong_14_src from '@/assets/gaokao-diagrams/prob-2026-guangdong-14.png'
import prob_2026_guangdong_15_a from '@/assets/gaokao-diagrams/prob-2026-guangdong-15-a.png'
import prob_2026_guangdong_15_b from '@/assets/gaokao-diagrams/prob-2026-guangdong-15-b.png'
import prob_2026_hubei_04_src from '@/assets/gaokao-diagrams/prob-2026-hubei-04.png'
import prob_2026_hubei_05_src from '@/assets/gaokao-diagrams/prob-2026-hubei-05.png'
import prob_2026_hubei_07_src from '@/assets/gaokao-diagrams/prob-2026-hubei-07.png'
import prob_2026_hubei_08_src from '@/assets/gaokao-diagrams/prob-2026-hubei-08.png'
import prob_2026_hubei_09_src from '@/assets/gaokao-diagrams/prob-2026-hubei-09.png'
import prob_2026_hubei_10_src from '@/assets/gaokao-diagrams/prob-2026-hubei-10.png'
import prob_2026_hubei_11_a from '@/assets/gaokao-diagrams/prob-2026-hubei-11-a.png'
import prob_2026_hubei_11_b from '@/assets/gaokao-diagrams/prob-2026-hubei-11-b.png'
import prob_2026_hubei_11_c from '@/assets/gaokao-diagrams/prob-2026-hubei-11-c.png'
import prob_2026_hubei_12_src from '@/assets/gaokao-diagrams/prob-2026-hubei-12.png'
import prob_2026_hubei_13_src from '@/assets/gaokao-diagrams/prob-2026-hubei-13.png'
import prob_2026_hubei_14_src from '@/assets/gaokao-diagrams/prob-2026-hubei-14.png'
import prob_2026_hubei_15_src from '@/assets/gaokao-diagrams/prob-2026-hubei-15.png'
import prob_2026_hunan_01_src from '@/assets/gaokao-diagrams/prob-2026-hunan-01.png'
import prob_2026_hunan_04_src from '@/assets/gaokao-diagrams/prob-2026-hunan-04.png'
import prob_2026_hunan_05_src from '@/assets/gaokao-diagrams/prob-2026-hunan-05.png'
import prob_2026_hunan_06_src from '@/assets/gaokao-diagrams/prob-2026-hunan-06.png'
import prob_2026_hunan_07_src from '@/assets/gaokao-diagrams/prob-2026-hunan-07.png'
import prob_2026_hunan_08_src from '@/assets/gaokao-diagrams/prob-2026-hunan-08.png'
import prob_2026_hunan_09_src from '@/assets/gaokao-diagrams/prob-2026-hunan-09.png'
import prob_2026_hunan_10_src from '@/assets/gaokao-diagrams/prob-2026-hunan-10.png'
import prob_2026_hunan_11_a from '@/assets/gaokao-diagrams/prob-2026-hunan-11-a.png'
import prob_2026_hunan_11_b from '@/assets/gaokao-diagrams/prob-2026-hunan-11-b.png'
import prob_2026_hunan_12_a from '@/assets/gaokao-diagrams/prob-2026-hunan-12-a.png'
import prob_2026_hunan_12_b from '@/assets/gaokao-diagrams/prob-2026-hunan-12-b.png'
import prob_2026_hunan_12_c from '@/assets/gaokao-diagrams/prob-2026-hunan-12-c.png'
import prob_2026_hunan_12_d from '@/assets/gaokao-diagrams/prob-2026-hunan-12-d.png'
import prob_2026_hunan_12_e from '@/assets/gaokao-diagrams/prob-2026-hunan-12-e.png'
import prob_2026_hunan_13_src from '@/assets/gaokao-diagrams/prob-2026-hunan-13.png'
import prob_2026_hunan_14_src from '@/assets/gaokao-diagrams/prob-2026-hunan-14.png'
import prob_2026_hunan_15_src from '@/assets/gaokao-diagrams/prob-2026-hunan-15.png'
import prob_2026_jiangsu_01_src from '@/assets/gaokao-diagrams/prob-2026-jiangsu-01.png'
import prob_2026_jiangsu_04_src from '@/assets/gaokao-diagrams/prob-2026-jiangsu-04.png'
import prob_2026_jiangsu_05_a from '@/assets/gaokao-diagrams/prob-2026-jiangsu-05-a.png'
import prob_2026_jiangsu_05_b from '@/assets/gaokao-diagrams/prob-2026-jiangsu-05-b.png'
import prob_2026_jiangsu_05_c from '@/assets/gaokao-diagrams/prob-2026-jiangsu-05-c.png'
import prob_2026_jiangsu_05_d from '@/assets/gaokao-diagrams/prob-2026-jiangsu-05-d.png'
import prob_2026_jiangsu_06_src from '@/assets/gaokao-diagrams/prob-2026-jiangsu-06.png'
import prob_2026_jiangsu_07_src from '@/assets/gaokao-diagrams/prob-2026-jiangsu-07.png'
import prob_2026_jiangsu_08_src from '@/assets/gaokao-diagrams/prob-2026-jiangsu-08.png'
import prob_2026_jiangsu_09_a from '@/assets/gaokao-diagrams/prob-2026-jiangsu-09-a.png'
import prob_2026_jiangsu_09_b from '@/assets/gaokao-diagrams/prob-2026-jiangsu-09-b.png'
import prob_2026_jiangsu_11_src from '@/assets/gaokao-diagrams/prob-2026-jiangsu-11.png'
import prob_2026_jiangsu_12_a from '@/assets/gaokao-diagrams/prob-2026-jiangsu-12-a.png'
import prob_2026_jiangsu_12_b from '@/assets/gaokao-diagrams/prob-2026-jiangsu-12-b.png'
import prob_2026_jiangsu_12_c from '@/assets/gaokao-diagrams/prob-2026-jiangsu-12-c.png'
import prob_2026_jiangsu_12_d from '@/assets/gaokao-diagrams/prob-2026-jiangsu-12-d.png'
import prob_2026_jiangsu_14_src from '@/assets/gaokao-diagrams/prob-2026-jiangsu-14.png'
import prob_2026_jiangsu_15_src from '@/assets/gaokao-diagrams/prob-2026-jiangsu-15.png'
import prob_2026_jiangsu_16_src from '@/assets/gaokao-diagrams/prob-2026-jiangsu-16.png'
import prob_2026_shandong_02_a from '@/assets/gaokao-diagrams/prob-2026-shandong-02-a.png'
import prob_2026_shandong_02_b from '@/assets/gaokao-diagrams/prob-2026-shandong-02-b.png'
import prob_2026_shandong_03_src from '@/assets/gaokao-diagrams/prob-2026-shandong-03.png'
import prob_2026_shandong_05_src from '@/assets/gaokao-diagrams/prob-2026-shandong-05.png'
import prob_2026_shandong_06_src from '@/assets/gaokao-diagrams/prob-2026-shandong-06.png'
import prob_2026_shandong_07_a from '@/assets/gaokao-diagrams/prob-2026-shandong-07-a.png'
import prob_2026_shandong_07_b from '@/assets/gaokao-diagrams/prob-2026-shandong-07-b.png'
import prob_2026_shandong_08_src from '@/assets/gaokao-diagrams/prob-2026-shandong-08.png'
import prob_2026_shandong_09_src from '@/assets/gaokao-diagrams/prob-2026-shandong-09.png'
import prob_2026_shandong_10_src from '@/assets/gaokao-diagrams/prob-2026-shandong-10.png'
import prob_2026_shandong_11_a from '@/assets/gaokao-diagrams/prob-2026-shandong-11-a.png'
import prob_2026_shandong_11_b from '@/assets/gaokao-diagrams/prob-2026-shandong-11-b.png'
import prob_2026_shandong_11_c from '@/assets/gaokao-diagrams/prob-2026-shandong-11-c.png'
import prob_2026_shandong_11_d from '@/assets/gaokao-diagrams/prob-2026-shandong-11-d.png'
import prob_2026_shandong_11_e from '@/assets/gaokao-diagrams/prob-2026-shandong-11-e.png'
import prob_2026_shandong_12_src from '@/assets/gaokao-diagrams/prob-2026-shandong-12.png'
import prob_2026_shandong_13_a from '@/assets/gaokao-diagrams/prob-2026-shandong-13-a.png'
import prob_2026_shandong_13_b from '@/assets/gaokao-diagrams/prob-2026-shandong-13-b.png'
import prob_2026_shandong_14_a from '@/assets/gaokao-diagrams/prob-2026-shandong-14-a.png'
import prob_2026_shandong_14_b from '@/assets/gaokao-diagrams/prob-2026-shandong-14-b.png'
import prob_2026_shandong_15_src from '@/assets/gaokao-diagrams/prob-2026-shandong-15.png'
import prob_2026_shandong_16_src from '@/assets/gaokao-diagrams/prob-2026-shandong-16.png'
import prob_2026_shandong_17_a from '@/assets/gaokao-diagrams/prob-2026-shandong-17-a.png'
import prob_2026_shandong_17_b from '@/assets/gaokao-diagrams/prob-2026-shandong-17-b.png'
import prob_2026_shandong_18_src from '@/assets/gaokao-diagrams/prob-2026-shandong-18.png'

export const prob2026ExtractedRegistry: Record<string, React.FC<ProblemDiagramProps>> = {
  'prob-2026-hubei-04': makeExtractedDiagram({ title: "2026 湖北第 4 题题干示意图", items: [{ src: prob_2026_hubei_04_src, w: 513, h: 324 }], rows: [[0]] }),
  'prob-2026-hubei-05': makeExtractedDiagram({ title: "2026 湖北第 5 题题干示意图", items: [{ src: prob_2026_hubei_05_src, w: 884, h: 884 }], rows: [[0]] }),
  'prob-2026-hubei-07': makeExtractedDiagram({ title: "2026 湖北第 7 题题干示意图", items: [{ src: prob_2026_hubei_07_src, w: 1186, h: 603 }], rows: [[0]] }),
  'prob-2026-hubei-08': makeExtractedDiagram({ title: "2026 湖北第 8 题题干示意图", items: [{ src: prob_2026_hubei_08_src, w: 1580, h: 796 }], rows: [[0]] }),
  'prob-2026-hubei-09': makeExtractedDiagram({ title: "2026 湖北第 9 题题干示意图", items: [{ src: prob_2026_hubei_09_src, w: 888, h: 1086 }], rows: [[0]] }),
  'prob-2026-hubei-10': makeExtractedDiagram({ title: "2026 湖北第 10 题题干示意图", items: [{ src: prob_2026_hubei_10_src, w: 748, h: 641 }], rows: [[0]] }),
  'prob-2026-hubei-11': makeExtractedDiagram({ title: "2026 湖北第 11 题题干示意图", items: [{ src: prob_2026_hubei_11_a, w: 1369, h: 910, label: "图 a" }, { src: prob_2026_hubei_11_b, w: 753, h: 913, label: "图 b" }, { src: prob_2026_hubei_11_c, w: 2391, h: 1513, label: "图 c" }], rows: [[0,1],[2]] }),
  'prob-2026-hubei-12': makeExtractedDiagram({ title: "2026 湖北第 12 题题干示意图", items: [{ src: prob_2026_hubei_12_src, w: 2716, h: 1198 }], rows: [[0]] }),
  'prob-2026-hubei-13': makeExtractedDiagram({ title: "2026 湖北第 13 题题干示意图", items: [{ src: prob_2026_hubei_13_src, w: 1807, h: 916 }], rows: [[0]] }),
  'prob-2026-hubei-14': makeExtractedDiagram({ title: "2026 湖北第 14 题题干示意图", items: [{ src: prob_2026_hubei_14_src, w: 1465, h: 1583 }], rows: [[0]] }),
  'prob-2026-hubei-15': makeExtractedDiagram({ title: "2026 湖北第 15 题题干示意图", items: [{ src: prob_2026_hubei_15_src, w: 3263, h: 730 }], rows: [[0]] }),
  'prob-2026-guangdong-02': makeExtractedDiagram({ title: "2026 广东第 2 题题干示意图", items: [{ src: prob_2026_guangdong_02_src, w: 496, h: 274 }], rows: [[0]] }),
  'prob-2026-guangdong-03': makeExtractedDiagram({ title: "2026 广东第 3 题题干示意图", items: [{ src: prob_2026_guangdong_03_src, w: 459, h: 309 }], rows: [[0]] }),
  'prob-2026-guangdong-05': makeExtractedDiagram({ title: "2026 广东第 5 题题干示意图", items: [{ src: prob_2026_guangdong_05_src, w: 412, h: 286 }], rows: [[0]] }),
  'prob-2026-guangdong-06': makeExtractedDiagram({ title: "2026 广东第 6 题题干示意图", items: [{ src: prob_2026_guangdong_06_src, w: 471, h: 247 }], rows: [[0]] }),
  'prob-2026-guangdong-07': makeExtractedDiagram({ title: "2026 广东第 7 题题干示意图", items: [{ src: prob_2026_guangdong_07_a, w: 364, h: 205, label: "图 a" }, { src: prob_2026_guangdong_07_b, w: 301, h: 241, label: "图 b" }, { src: prob_2026_guangdong_07_c, w: 262, h: 202, label: "A" }, { src: prob_2026_guangdong_07_d, w: 259, h: 193, label: "B" }, { src: prob_2026_guangdong_07_e, w: 259, h: 192, label: "C" }, { src: prob_2026_guangdong_07_f, w: 253, h: 192, label: "D" }], rows: [[0,1],[2,3],[4,5]] }),
  'prob-2026-guangdong-08': makeExtractedDiagram({ title: "2026 广东第 8 题题干示意图", items: [{ src: prob_2026_guangdong_08_src, w: 462, h: 161 }], rows: [[0]] }),
  'prob-2026-guangdong-09': makeExtractedDiagram({ title: "2026 广东第 9 题题干示意图", items: [{ src: prob_2026_guangdong_09_src, w: 364, h: 328 }], rows: [[0]] }),
  'prob-2026-guangdong-10': makeExtractedDiagram({ title: "2026 广东第 10 题题干示意图", items: [{ src: prob_2026_guangdong_10_src, w: 736, h: 343 }], rows: [[0]] }),
  'prob-2026-guangdong-11': makeExtractedDiagram({ title: "2026 广东第 11 题题干示意图", items: [{ src: prob_2026_guangdong_11_a, w: 684, h: 385, label: "图 a" }, { src: prob_2026_guangdong_11_b, w: 637, h: 455, label: "图 b" }, { src: prob_2026_guangdong_11_c, w: 601, h: 423, label: "图 c" }], rows: [[0,1],[2]] }),
  'prob-2026-guangdong-12': makeExtractedDiagram({ title: "2026 广东第 12 题题干示意图", items: [{ src: prob_2026_guangdong_12_a, w: 490, h: 382, label: "图 a" }, { src: prob_2026_guangdong_12_b, w: 382, h: 310, label: "图 b" }, { src: prob_2026_guangdong_12_c, w: 325, h: 190, label: "图 c" }, { src: prob_2026_guangdong_12_d, w: 378, h: 339, label: "图 d" }], rows: [[0,1],[2,3]] }),
  'prob-2026-guangdong-13': makeExtractedDiagram({ title: "2026 广东第 13 题题干示意图", items: [{ src: prob_2026_guangdong_13_a, w: 403, h: 206, label: "图 a" }, { src: prob_2026_guangdong_13_b, w: 460, h: 286, label: "图 b" }, { src: prob_2026_guangdong_13_c, w: 441, h: 264, label: "图 c" }], rows: [[0],[1,2]] }),
  'prob-2026-guangdong-14': makeExtractedDiagram({ title: "2026 广东第 14 题题干示意图", items: [{ src: prob_2026_guangdong_14_src, w: 442, h: 361 }], rows: [[0]] }),
  'prob-2026-guangdong-15': makeExtractedDiagram({ title: "2026 广东第 15 题题干示意图", items: [{ src: prob_2026_guangdong_15_a, w: 333, h: 411, label: "图 a" }, { src: prob_2026_guangdong_15_b, w: 270, h: 241, label: "图 b" }], rows: [[0,1]] }),
  'prob-2026-hunan-01': makeExtractedDiagram({ title: "2026 湖南第 1 题题干示意图", items: [{ src: prob_2026_hunan_01_src, w: 1006, h: 773 }], rows: [[0]] }),
  'prob-2026-hunan-04': makeExtractedDiagram({ title: "2026 湖南第 4 题题干示意图", items: [{ src: prob_2026_hunan_04_src, w: 1236, h: 907 }], rows: [[0]] }),
  'prob-2026-hunan-05': makeExtractedDiagram({ title: "2026 湖南第 5 题题干示意图", items: [{ src: prob_2026_hunan_05_src, w: 1131, h: 679 }], rows: [[0]] }),
  'prob-2026-hunan-06': makeExtractedDiagram({ title: "2026 湖南第 6 题题干示意图", items: [{ src: prob_2026_hunan_06_src, w: 1152, h: 894 }], rows: [[0]] }),
  'prob-2026-hunan-07': makeExtractedDiagram({ title: "2026 湖南第 7 题题干示意图", items: [{ src: prob_2026_hunan_07_src, w: 913, h: 919 }], rows: [[0]] }),
  'prob-2026-hunan-08': makeExtractedDiagram({ title: "2026 湖南第 8 题题干示意图", items: [{ src: prob_2026_hunan_08_src, w: 1543, h: 765 }], rows: [[0]] }),
  'prob-2026-hunan-09': makeExtractedDiagram({ title: "2026 湖南第 9 题题干示意图", items: [{ src: prob_2026_hunan_09_src, w: 965, h: 995 }], rows: [[0]] }),
  'prob-2026-hunan-10': makeExtractedDiagram({ title: "2026 湖南第 10 题题干示意图", items: [{ src: prob_2026_hunan_10_src, w: 1284, h: 1002 }], rows: [[0]] }),
  'prob-2026-hunan-11': makeExtractedDiagram({ title: "2026 湖南第 11 题题干示意图", items: [{ src: prob_2026_hunan_11_a, w: 1707, h: 1184 }, { src: prob_2026_hunan_11_b, w: 1149, h: 1289 }], rows: [[0,1]] }),
  'prob-2026-hunan-12': makeExtractedDiagram({ title: "2026 湖南第 12 题题干示意图", items: [{ src: prob_2026_hunan_12_a, w: 794, h: 1444 }, { src: prob_2026_hunan_12_b, w: 1386, h: 1372 }, { src: prob_2026_hunan_12_c, w: 1269, h: 707 }, { src: prob_2026_hunan_12_d, w: 954, h: 903 }, { src: prob_2026_hunan_12_e, w: 2031, h: 2044 }], rows: [[0,1],[2,3],[4]] }),
  'prob-2026-hunan-13': makeExtractedDiagram({ title: "2026 湖南第 13 题题干示意图", items: [{ src: prob_2026_hunan_13_src, w: 2817, h: 819 }], rows: [[0]] }),
  'prob-2026-hunan-14': makeExtractedDiagram({ title: "2026 湖南第 14 题题干示意图", items: [{ src: prob_2026_hunan_14_src, w: 2045, h: 882 }], rows: [[0]] }),
  'prob-2026-hunan-15': makeExtractedDiagram({ title: "2026 湖南第 15 题题干示意图", items: [{ src: prob_2026_hunan_15_src, w: 1491, h: 486 }], rows: [[0]] }),
  'prob-2026-shandong-02': makeExtractedDiagram({ title: "2026 山东第 2 题题干示意图", items: [{ src: prob_2026_shandong_02_a, w: 388, h: 73, label: "图甲" }, { src: prob_2026_shandong_02_b, w: 294, h: 325, label: "图乙" }], rows: [[0,1]] }),
  'prob-2026-shandong-03': makeExtractedDiagram({ title: "2026 山东第 3 题题干示意图", items: [{ src: prob_2026_shandong_03_src, w: 330, h: 289 }], rows: [[0]] }),
  'prob-2026-shandong-05': makeExtractedDiagram({ title: "2026 山东第 5 题题干示意图", items: [{ src: prob_2026_shandong_05_src, w: 340, h: 181 }], rows: [[0]] }),
  'prob-2026-shandong-06': makeExtractedDiagram({ title: "2026 山东第 6 题题干示意图", items: [{ src: prob_2026_shandong_06_src, w: 340, h: 169 }], rows: [[0]] }),
  'prob-2026-shandong-07': makeExtractedDiagram({ title: "2026 山东第 7 题题干示意图", items: [{ src: prob_2026_shandong_07_a, w: 289, h: 304, label: "图甲" }, { src: prob_2026_shandong_07_b, w: 295, h: 304, label: "图乙" }], rows: [[0,1]] }),
  'prob-2026-shandong-08': makeExtractedDiagram({ title: "2026 山东第 8 题题干示意图", items: [{ src: prob_2026_shandong_08_src, w: 342, h: 262 }], rows: [[0]] }),
  'prob-2026-shandong-09': makeExtractedDiagram({ title: "2026 山东第 9 题题干示意图", items: [{ src: prob_2026_shandong_09_src, w: 475, h: 441 }], rows: [[0]] }),
  'prob-2026-shandong-10': makeExtractedDiagram({ title: "2026 山东第 10 题题干示意图", items: [{ src: prob_2026_shandong_10_src, w: 520, h: 223 }], rows: [[0]] }),
  'prob-2026-shandong-11': makeExtractedDiagram({ title: "2026 山东第 11 题题干示意图", items: [{ src: prob_2026_shandong_11_a, w: 386, h: 157 }, { src: prob_2026_shandong_11_b, w: 295, h: 256, label: "A" }, { src: prob_2026_shandong_11_c, w: 298, h: 256, label: "B" }, { src: prob_2026_shandong_11_d, w: 298, h: 256, label: "C" }, { src: prob_2026_shandong_11_e, w: 298, h: 256, label: "D" }], rows: [[0],[1,2],[3,4]] }),
  'prob-2026-shandong-12': makeExtractedDiagram({ title: "2026 山东第 12 题题干示意图", items: [{ src: prob_2026_shandong_12_src, w: 533, h: 228 }], rows: [[0]] }),
  'prob-2026-shandong-13': makeExtractedDiagram({ title: "2026 山东第 13 题题干示意图", items: [{ src: prob_2026_shandong_13_a, w: 651, h: 180, label: "图甲" }, { src: prob_2026_shandong_13_b, w: 592, h: 598, label: "图乙" }], rows: [[0,1]] }),
  'prob-2026-shandong-14': makeExtractedDiagram({ title: "2026 山东第 14 题题干示意图", items: [{ src: prob_2026_shandong_14_a, w: 778, h: 298, label: "图甲" }, { src: prob_2026_shandong_14_b, w: 558, h: 322, label: "图乙" }], rows: [[0,1]] }),
  'prob-2026-shandong-15': makeExtractedDiagram({ title: "2026 山东第 15 题题干示意图", items: [{ src: prob_2026_shandong_15_src, w: 2063, h: 3938 }], rows: [[0]] }),
  'prob-2026-shandong-16': makeExtractedDiagram({ title: "2026 山东第 16 题题干示意图", items: [{ src: prob_2026_shandong_16_src, w: 657, h: 415 }], rows: [[0]] }),
  'prob-2026-shandong-17': makeExtractedDiagram({ title: "2026 山东第 17 题题干示意图", items: [{ src: prob_2026_shandong_17_a, w: 285, h: 430, label: "图甲" }, { src: prob_2026_shandong_17_b, w: 223, h: 295, label: "图乙" }], rows: [[0,1]] }),
  'prob-2026-shandong-18': makeExtractedDiagram({ title: "2026 山东第 18 题题干示意图", items: [{ src: prob_2026_shandong_18_src, w: 829, h: 525 }], rows: [[0]] }),
  'prob-2026-jiangsu-01': makeExtractedDiagram({ title: "2026 江苏第 1 题题干示意图", items: [{ src: prob_2026_jiangsu_01_src, w: 382, h: 291 }], rows: [[0]] }),
  'prob-2026-jiangsu-04': makeExtractedDiagram({ title: "2026 江苏第 4 题题干示意图", items: [{ src: prob_2026_jiangsu_04_src, w: 600, h: 200 }], rows: [[0]] }),
  'prob-2026-jiangsu-05': makeExtractedDiagram({ title: "2026 江苏第 5 题题干示意图", items: [{ src: prob_2026_jiangsu_05_a, w: 590, h: 450, label: "A" }, { src: prob_2026_jiangsu_05_b, w: 590, h: 450, label: "B" }, { src: prob_2026_jiangsu_05_c, w: 590, h: 450, label: "C" }, { src: prob_2026_jiangsu_05_d, w: 590, h: 450, label: "D" }], rows: [[0,1],[2,3]] }),
  'prob-2026-jiangsu-06': makeExtractedDiagram({ title: "2026 江苏第 6 题题干示意图", items: [{ src: prob_2026_jiangsu_06_src, w: 569, h: 342 }], rows: [[0]] }),
  'prob-2026-jiangsu-07': makeExtractedDiagram({ title: "2026 江苏第 7 题题干示意图", items: [{ src: prob_2026_jiangsu_07_src, w: 1219, h: 1185 }], rows: [[0]] }),
  'prob-2026-jiangsu-08': makeExtractedDiagram({ title: "2026 江苏第 8 题题干示意图", items: [{ src: prob_2026_jiangsu_08_src, w: 727, h: 274 }], rows: [[0]] }),
  'prob-2026-jiangsu-09': makeExtractedDiagram({ title: "2026 江苏第 9 题题干示意图", items: [{ src: prob_2026_jiangsu_09_a, w: 292, h: 178, label: "甲" }, { src: prob_2026_jiangsu_09_b, w: 292, h: 177, label: "乙" }], rows: [[0,1]] }),
  'prob-2026-jiangsu-11': makeExtractedDiagram({ title: "2026 江苏第 11 题题干示意图", items: [{ src: prob_2026_jiangsu_11_src, w: 694, h: 687 }], rows: [[0]] }),
  'prob-2026-jiangsu-12': makeExtractedDiagram({ title: "2026 江苏第 12 题题干示意图", items: [{ src: prob_2026_jiangsu_12_a, w: 616, h: 312, label: "图 1" }, { src: prob_2026_jiangsu_12_b, w: 376, h: 246, label: "图 2" }, { src: prob_2026_jiangsu_12_c, w: 500, h: 310, label: "图 3" }, { src: prob_2026_jiangsu_12_d, w: 505, h: 447, label: "图 4" }], rows: [[0,1],[2,3]] }),
  'prob-2026-jiangsu-14': makeExtractedDiagram({ title: "2026 江苏第 14 题题干示意图", items: [{ src: prob_2026_jiangsu_14_src, w: 600, h: 98 }], rows: [[0]] }),
  'prob-2026-jiangsu-15': makeExtractedDiagram({ title: "2026 江苏第 15 题题干示意图", items: [{ src: prob_2026_jiangsu_15_src, w: 1453, h: 827 }], rows: [[0]] }),
  'prob-2026-jiangsu-16': makeExtractedDiagram({ title: "2026 江苏第 16 题题干示意图", items: [{ src: prob_2026_jiangsu_16_src, w: 782, h: 544 }], rows: [[0]] }),
}
