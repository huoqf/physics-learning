/**
 * @file src/components/Physics/ProblemDiagrams/Gaokao2025ExtractedDiagrams.tsx
 * @description 2025 湖北/广东/湖南/山东/江苏/浙江(1月)/浙江(6月)七卷真题题干配图（全部取自零水印教师版 PDF 原图提取件）。
 * 本文件由 scripts/migrate-diagrams-2024-2026.py 生成，请勿手工编辑生成段。
 * 严格遵守项目规范：零硬编码 hex 颜色（公共工厂使用 theme TOKENS）。
 */

import React from 'react'
import type { ProblemDiagramProps } from './GaokaoProblemDiagrams'
import { makeExtractedDiagram } from './extractedDiagramFactory'

import prob_2025_guangdong_02_src from '@/assets/gaokao-diagrams/prob-2025-guangdong-02.png'
import prob_2025_guangdong_04_src from '@/assets/gaokao-diagrams/prob-2025-guangdong-04.png'
import prob_2025_guangdong_06_src from '@/assets/gaokao-diagrams/prob-2025-guangdong-06.png'
import prob_2025_guangdong_07_a from '@/assets/gaokao-diagrams/prob-2025-guangdong-07-a.png'
import prob_2025_guangdong_07_b from '@/assets/gaokao-diagrams/prob-2025-guangdong-07-b.png'
import prob_2025_guangdong_07_c from '@/assets/gaokao-diagrams/prob-2025-guangdong-07-c.png'
import prob_2025_guangdong_07_d from '@/assets/gaokao-diagrams/prob-2025-guangdong-07-d.png'
import prob_2025_guangdong_07_e from '@/assets/gaokao-diagrams/prob-2025-guangdong-07-e.png'
import prob_2025_guangdong_08_src from '@/assets/gaokao-diagrams/prob-2025-guangdong-08.png'
import prob_2025_guangdong_09_src from '@/assets/gaokao-diagrams/prob-2025-guangdong-09.png'
import prob_2025_guangdong_10_src from '@/assets/gaokao-diagrams/prob-2025-guangdong-10.png'
import prob_2025_guangdong_11_a from '@/assets/gaokao-diagrams/prob-2025-guangdong-11-a.png'
import prob_2025_guangdong_11_b from '@/assets/gaokao-diagrams/prob-2025-guangdong-11-b.png'
import prob_2025_guangdong_12_a from '@/assets/gaokao-diagrams/prob-2025-guangdong-12-a.png'
import prob_2025_guangdong_12_b from '@/assets/gaokao-diagrams/prob-2025-guangdong-12-b.png'
import prob_2025_guangdong_12_c from '@/assets/gaokao-diagrams/prob-2025-guangdong-12-c.png'
import prob_2025_guangdong_12_d from '@/assets/gaokao-diagrams/prob-2025-guangdong-12-d.png'
import prob_2025_guangdong_13_src from '@/assets/gaokao-diagrams/prob-2025-guangdong-13.png'
import prob_2025_guangdong_14_a from '@/assets/gaokao-diagrams/prob-2025-guangdong-14-a.png'
import prob_2025_guangdong_14_b from '@/assets/gaokao-diagrams/prob-2025-guangdong-14-b.png'
import prob_2025_guangdong_15_src from '@/assets/gaokao-diagrams/prob-2025-guangdong-15.png'
import prob_2025_hubei_03_src from '@/assets/gaokao-diagrams/prob-2025-hubei-03.png'
import prob_2025_hubei_04_src from '@/assets/gaokao-diagrams/prob-2025-hubei-04.png'
import prob_2025_hubei_05_a from '@/assets/gaokao-diagrams/prob-2025-hubei-05-a.png'
import prob_2025_hubei_05_b from '@/assets/gaokao-diagrams/prob-2025-hubei-05-b.png'
import prob_2025_hubei_07_a from '@/assets/gaokao-diagrams/prob-2025-hubei-07-a.png'
import prob_2025_hubei_07_b from '@/assets/gaokao-diagrams/prob-2025-hubei-07-b.png'
import prob_2025_hubei_08_src from '@/assets/gaokao-diagrams/prob-2025-hubei-08.png'
import prob_2025_hubei_09_src from '@/assets/gaokao-diagrams/prob-2025-hubei-09.png'
import prob_2025_hubei_10_src from '@/assets/gaokao-diagrams/prob-2025-hubei-10.png'
import prob_2025_hubei_11_a from '@/assets/gaokao-diagrams/prob-2025-hubei-11-a.png'
import prob_2025_hubei_11_b from '@/assets/gaokao-diagrams/prob-2025-hubei-11-b.png'
import prob_2025_hubei_12_a from '@/assets/gaokao-diagrams/prob-2025-hubei-12-a.png'
import prob_2025_hubei_12_b from '@/assets/gaokao-diagrams/prob-2025-hubei-12-b.png'
import prob_2025_hubei_13_src from '@/assets/gaokao-diagrams/prob-2025-hubei-13.png'
import prob_2025_hubei_14_src from '@/assets/gaokao-diagrams/prob-2025-hubei-14.png'
import prob_2025_hubei_15_src from '@/assets/gaokao-diagrams/prob-2025-hubei-15.png'
import prob_2025_hunan_02_a from '@/assets/gaokao-diagrams/prob-2025-hunan-02-a.png'
import prob_2025_hunan_02_b from '@/assets/gaokao-diagrams/prob-2025-hunan-02-b.png'
import prob_2025_hunan_02_c from '@/assets/gaokao-diagrams/prob-2025-hunan-02-c.png'
import prob_2025_hunan_02_d from '@/assets/gaokao-diagrams/prob-2025-hunan-02-d.png'
import prob_2025_hunan_02_e from '@/assets/gaokao-diagrams/prob-2025-hunan-02-e.png'
import prob_2025_hunan_03_src from '@/assets/gaokao-diagrams/prob-2025-hunan-03.png'
import prob_2025_hunan_05_src from '@/assets/gaokao-diagrams/prob-2025-hunan-05.png'
import prob_2025_hunan_06_src from '@/assets/gaokao-diagrams/prob-2025-hunan-06.png'
import prob_2025_hunan_07_src from '@/assets/gaokao-diagrams/prob-2025-hunan-07.png'
import prob_2025_hunan_08_src from '@/assets/gaokao-diagrams/prob-2025-hunan-08.png'
import prob_2025_hunan_09_src from '@/assets/gaokao-diagrams/prob-2025-hunan-09.png'
import prob_2025_hunan_10_src from '@/assets/gaokao-diagrams/prob-2025-hunan-10.png'
import prob_2025_hunan_11_a from '@/assets/gaokao-diagrams/prob-2025-hunan-11-a.png'
import prob_2025_hunan_11_b from '@/assets/gaokao-diagrams/prob-2025-hunan-11-b.png'
import prob_2025_hunan_12_a from '@/assets/gaokao-diagrams/prob-2025-hunan-12-a.png'
import prob_2025_hunan_12_b from '@/assets/gaokao-diagrams/prob-2025-hunan-12-b.png'
import prob_2025_hunan_12_c from '@/assets/gaokao-diagrams/prob-2025-hunan-12-c.png'
import prob_2025_hunan_12_d from '@/assets/gaokao-diagrams/prob-2025-hunan-12-d.png'
import prob_2025_hunan_13_src from '@/assets/gaokao-diagrams/prob-2025-hunan-13.png'
import prob_2025_hunan_14_src from '@/assets/gaokao-diagrams/prob-2025-hunan-14.png'
import prob_2025_hunan_15_src from '@/assets/gaokao-diagrams/prob-2025-hunan-15.png'
import prob_2025_jiangsu_02_src from '@/assets/gaokao-diagrams/prob-2025-jiangsu-02.png'
import prob_2025_jiangsu_03_src from '@/assets/gaokao-diagrams/prob-2025-jiangsu-03.png'
import prob_2025_jiangsu_04_src from '@/assets/gaokao-diagrams/prob-2025-jiangsu-04.png'
import prob_2025_jiangsu_05_a from '@/assets/gaokao-diagrams/prob-2025-jiangsu-05-a.png'
import prob_2025_jiangsu_05_b from '@/assets/gaokao-diagrams/prob-2025-jiangsu-05-b.png'
import prob_2025_jiangsu_05_c from '@/assets/gaokao-diagrams/prob-2025-jiangsu-05-c.png'
import prob_2025_jiangsu_05_d from '@/assets/gaokao-diagrams/prob-2025-jiangsu-05-d.png'
import prob_2025_jiangsu_05_e from '@/assets/gaokao-diagrams/prob-2025-jiangsu-05-e.png'
import prob_2025_jiangsu_06_src from '@/assets/gaokao-diagrams/prob-2025-jiangsu-06.png'
import prob_2025_jiangsu_07_src from '@/assets/gaokao-diagrams/prob-2025-jiangsu-07.png'
import prob_2025_jiangsu_08_src from '@/assets/gaokao-diagrams/prob-2025-jiangsu-08.png'
import prob_2025_jiangsu_09_src from '@/assets/gaokao-diagrams/prob-2025-jiangsu-09.png'
import prob_2025_jiangsu_10_src from '@/assets/gaokao-diagrams/prob-2025-jiangsu-10.png'
import prob_2025_jiangsu_11_a from '@/assets/gaokao-diagrams/prob-2025-jiangsu-11-a.png'
import prob_2025_jiangsu_11_b from '@/assets/gaokao-diagrams/prob-2025-jiangsu-11-b.png'
import prob_2025_jiangsu_11_c from '@/assets/gaokao-diagrams/prob-2025-jiangsu-11-c.png'
import prob_2025_jiangsu_11_d from '@/assets/gaokao-diagrams/prob-2025-jiangsu-11-d.png'
import prob_2025_jiangsu_13_src from '@/assets/gaokao-diagrams/prob-2025-jiangsu-13.png'
import prob_2025_jiangsu_14_src from '@/assets/gaokao-diagrams/prob-2025-jiangsu-14.png'
import prob_2025_jiangsu_15_a from '@/assets/gaokao-diagrams/prob-2025-jiangsu-15-a.png'
import prob_2025_jiangsu_15_b from '@/assets/gaokao-diagrams/prob-2025-jiangsu-15-b.png'
import prob_2025_shandong_01_src from '@/assets/gaokao-diagrams/prob-2025-shandong-01.png'
import prob_2025_shandong_02_src from '@/assets/gaokao-diagrams/prob-2025-shandong-02.png'
import prob_2025_shandong_03_src from '@/assets/gaokao-diagrams/prob-2025-shandong-03.png'
import prob_2025_shandong_06_src from '@/assets/gaokao-diagrams/prob-2025-shandong-06.png'
import prob_2025_shandong_07_src from '@/assets/gaokao-diagrams/prob-2025-shandong-07.png'
import prob_2025_shandong_08_src from '@/assets/gaokao-diagrams/prob-2025-shandong-08.png'
import prob_2025_shandong_09_src from '@/assets/gaokao-diagrams/prob-2025-shandong-09.png'
import prob_2025_shandong_10_src from '@/assets/gaokao-diagrams/prob-2025-shandong-10.png'
import prob_2025_shandong_11_src from '@/assets/gaokao-diagrams/prob-2025-shandong-11.png'
import prob_2025_shandong_12_a from '@/assets/gaokao-diagrams/prob-2025-shandong-12-a.png'
import prob_2025_shandong_12_b from '@/assets/gaokao-diagrams/prob-2025-shandong-12-b.png'
import prob_2025_shandong_13_a from '@/assets/gaokao-diagrams/prob-2025-shandong-13-a.png'
import prob_2025_shandong_13_b from '@/assets/gaokao-diagrams/prob-2025-shandong-13-b.png'
import prob_2025_shandong_14_a from '@/assets/gaokao-diagrams/prob-2025-shandong-14-a.png'
import prob_2025_shandong_14_b from '@/assets/gaokao-diagrams/prob-2025-shandong-14-b.png'
import prob_2025_shandong_14_c from '@/assets/gaokao-diagrams/prob-2025-shandong-14-c.png'
import prob_2025_shandong_15_src from '@/assets/gaokao-diagrams/prob-2025-shandong-15.png'
import prob_2025_shandong_16_src from '@/assets/gaokao-diagrams/prob-2025-shandong-16.png'
import prob_2025_shandong_17_src from '@/assets/gaokao-diagrams/prob-2025-shandong-17.png'
import prob_2025_shandong_18_src from '@/assets/gaokao-diagrams/prob-2025-shandong-18.png'
import prob_2025_zhejiang_01_02_src from '@/assets/gaokao-diagrams/prob-2025-zhejiang-01-02.png'
import prob_2025_zhejiang_01_03_src from '@/assets/gaokao-diagrams/prob-2025-zhejiang-01-03.png'
import prob_2025_zhejiang_01_04_src from '@/assets/gaokao-diagrams/prob-2025-zhejiang-01-04.png'
import prob_2025_zhejiang_01_06_src from '@/assets/gaokao-diagrams/prob-2025-zhejiang-01-06.png'
import prob_2025_zhejiang_01_07_a from '@/assets/gaokao-diagrams/prob-2025-zhejiang-01-07-a.png'
import prob_2025_zhejiang_01_07_b from '@/assets/gaokao-diagrams/prob-2025-zhejiang-01-07-b.png'
import prob_2025_zhejiang_01_07_c from '@/assets/gaokao-diagrams/prob-2025-zhejiang-01-07-c.png'
import prob_2025_zhejiang_01_07_d from '@/assets/gaokao-diagrams/prob-2025-zhejiang-01-07-d.png'
import prob_2025_zhejiang_01_08_src from '@/assets/gaokao-diagrams/prob-2025-zhejiang-01-08.png'
import prob_2025_zhejiang_01_09_a from '@/assets/gaokao-diagrams/prob-2025-zhejiang-01-09-a.png'
import prob_2025_zhejiang_01_09_b from '@/assets/gaokao-diagrams/prob-2025-zhejiang-01-09-b.png'
import prob_2025_zhejiang_01_09_c from '@/assets/gaokao-diagrams/prob-2025-zhejiang-01-09-c.png'
import prob_2025_zhejiang_01_09_d from '@/assets/gaokao-diagrams/prob-2025-zhejiang-01-09-d.png'
import prob_2025_zhejiang_01_10_a from '@/assets/gaokao-diagrams/prob-2025-zhejiang-01-10-a.png'
import prob_2025_zhejiang_01_10_b from '@/assets/gaokao-diagrams/prob-2025-zhejiang-01-10-b.png'
import prob_2025_zhejiang_01_11_a from '@/assets/gaokao-diagrams/prob-2025-zhejiang-01-11-a.png'
import prob_2025_zhejiang_01_11_b from '@/assets/gaokao-diagrams/prob-2025-zhejiang-01-11-b.png'
import prob_2025_zhejiang_01_12_a from '@/assets/gaokao-diagrams/prob-2025-zhejiang-01-12-a.png'
import prob_2025_zhejiang_01_12_b from '@/assets/gaokao-diagrams/prob-2025-zhejiang-01-12-b.png'
import prob_2025_zhejiang_01_13_a from '@/assets/gaokao-diagrams/prob-2025-zhejiang-01-13-a.png'
import prob_2025_zhejiang_01_13_b from '@/assets/gaokao-diagrams/prob-2025-zhejiang-01-13-b.png'
import prob_2025_zhejiang_01_14_a from '@/assets/gaokao-diagrams/prob-2025-zhejiang-01-14-a.png'
import prob_2025_zhejiang_01_14_b from '@/assets/gaokao-diagrams/prob-2025-zhejiang-01-14-b.png'
import prob_2025_zhejiang_01_14_c from '@/assets/gaokao-diagrams/prob-2025-zhejiang-01-14-c.png'
import prob_2025_zhejiang_01_14_d from '@/assets/gaokao-diagrams/prob-2025-zhejiang-01-14-d.png'
import prob_2025_zhejiang_01_15_src from '@/assets/gaokao-diagrams/prob-2025-zhejiang-01-15.png'
import prob_2025_zhejiang_01_16_src from '@/assets/gaokao-diagrams/prob-2025-zhejiang-01-16.png'
import prob_2025_zhejiang_01_17_src from '@/assets/gaokao-diagrams/prob-2025-zhejiang-01-17.png'
import prob_2025_zhejiang_01_18_src from '@/assets/gaokao-diagrams/prob-2025-zhejiang-01-18.png'
import prob_2025_zhejiang_01_19_src from '@/assets/gaokao-diagrams/prob-2025-zhejiang-01-19.png'
import prob_2025_zhejiang_01_20_a from '@/assets/gaokao-diagrams/prob-2025-zhejiang-01-20-a.png'
import prob_2025_zhejiang_01_20_b from '@/assets/gaokao-diagrams/prob-2025-zhejiang-01-20-b.png'
import prob_2025_zhejiang_06_03_src from '@/assets/gaokao-diagrams/prob-2025-zhejiang-06-03.png'
import prob_2025_zhejiang_06_04_src from '@/assets/gaokao-diagrams/prob-2025-zhejiang-06-04.png'
import prob_2025_zhejiang_06_05_a from '@/assets/gaokao-diagrams/prob-2025-zhejiang-06-05-a.png'
import prob_2025_zhejiang_06_05_b from '@/assets/gaokao-diagrams/prob-2025-zhejiang-06-05-b.png'
import prob_2025_zhejiang_06_05_c from '@/assets/gaokao-diagrams/prob-2025-zhejiang-06-05-c.png'
import prob_2025_zhejiang_06_05_d from '@/assets/gaokao-diagrams/prob-2025-zhejiang-06-05-d.png'
import prob_2025_zhejiang_06_05_e from '@/assets/gaokao-diagrams/prob-2025-zhejiang-06-05-e.png'
import prob_2025_zhejiang_06_06_src from '@/assets/gaokao-diagrams/prob-2025-zhejiang-06-06.png'
import prob_2025_zhejiang_06_07_src from '@/assets/gaokao-diagrams/prob-2025-zhejiang-06-07.png'
import prob_2025_zhejiang_06_08_src from '@/assets/gaokao-diagrams/prob-2025-zhejiang-06-08.png'
import prob_2025_zhejiang_06_10_src from '@/assets/gaokao-diagrams/prob-2025-zhejiang-06-10.png'
import prob_2025_zhejiang_06_12_src from '@/assets/gaokao-diagrams/prob-2025-zhejiang-06-12.png'
import prob_2025_zhejiang_06_13_src from '@/assets/gaokao-diagrams/prob-2025-zhejiang-06-13.png'
import prob_2025_zhejiang_06_14_a from '@/assets/gaokao-diagrams/prob-2025-zhejiang-06-14-a.png'
import prob_2025_zhejiang_06_14_b from '@/assets/gaokao-diagrams/prob-2025-zhejiang-06-14-b.png'
import prob_2025_zhejiang_06_15_src from '@/assets/gaokao-diagrams/prob-2025-zhejiang-06-15.png'
import prob_2025_zhejiang_06_16_src from '@/assets/gaokao-diagrams/prob-2025-zhejiang-06-16.png'
import prob_2025_zhejiang_06_17_src from '@/assets/gaokao-diagrams/prob-2025-zhejiang-06-17.png'
import prob_2025_zhejiang_06_18_src from '@/assets/gaokao-diagrams/prob-2025-zhejiang-06-18.png'

export const prob2025ExtractedRegistry: Record<string, React.FC<ProblemDiagramProps>> = {
  'prob-2025-hubei-03': makeExtractedDiagram({ title: "2025 湖北第 3 题题干示意图", items: [{ src: prob_2025_hubei_03_src, w: 251, h: 332 }], rows: [[0]] }),
  'prob-2025-hubei-04': makeExtractedDiagram({ title: "2025 湖北第 4 题题干示意图", items: [{ src: prob_2025_hubei_04_src, w: 368, h: 242 }], rows: [[0]] }),
  'prob-2025-hubei-05': makeExtractedDiagram({ title: "2025 湖北第 5 题题干示意图", items: [{ src: prob_2025_hubei_05_a, w: 414, h: 236, label: "图 a" }, { src: prob_2025_hubei_05_b, w: 273, h: 266, label: "图 b" }], rows: [[0,1]] }),
  'prob-2025-hubei-07': makeExtractedDiagram({ title: "2025 湖北第 7 题题干示意图", items: [{ src: prob_2025_hubei_07_a, w: 446, h: 125, label: "图 a" }, { src: prob_2025_hubei_07_b, w: 444, h: 82, label: "图 b" }], rows: [[0,1]] }),
  'prob-2025-hubei-08': makeExtractedDiagram({ title: "2025 湖北第 8 题题干示意图", items: [{ src: prob_2025_hubei_08_src, w: 800, h: 221 }], rows: [[0]] }),
  'prob-2025-hubei-09': makeExtractedDiagram({ title: "2025 湖北第 9 题题干示意图", items: [{ src: prob_2025_hubei_09_src, w: 180, h: 277 }], rows: [[0]] }),
  'prob-2025-hubei-10': makeExtractedDiagram({ title: "2025 湖北第 10 题题干示意图", items: [{ src: prob_2025_hubei_10_src, w: 318, h: 286 }], rows: [[0]] }),
  'prob-2025-hubei-11': makeExtractedDiagram({ title: "2025 湖北第 11 题题干示意图", items: [{ src: prob_2025_hubei_11_a, w: 417, h: 358, label: "图 a" }, { src: prob_2025_hubei_11_b, w: 563, h: 437, label: "图 b" }], rows: [[0,1]] }),
  'prob-2025-hubei-12': makeExtractedDiagram({ title: "2025 湖北第 12 题题干示意图", items: [{ src: prob_2025_hubei_12_a, w: 408, h: 473, label: "图 a" }, { src: prob_2025_hubei_12_b, w: 599, h: 175, label: "图 b" }], rows: [[0,1]] }),
  'prob-2025-hubei-13': makeExtractedDiagram({ title: "2025 湖北第 13 题题干示意图", items: [{ src: prob_2025_hubei_13_src, w: 556, h: 240 }], rows: [[0]] }),
  'prob-2025-hubei-14': makeExtractedDiagram({ title: "2025 湖北第 14 题题干示意图", items: [{ src: prob_2025_hubei_14_src, w: 364, h: 374 }], rows: [[0]] }),
  'prob-2025-hubei-15': makeExtractedDiagram({ title: "2025 湖北第 15 题题干示意图", items: [{ src: prob_2025_hubei_15_src, w: 800, h: 95 }], rows: [[0]] }),
  'prob-2025-guangdong-02': makeExtractedDiagram({ title: "2025 广东第 2 题题干示意图", items: [{ src: prob_2025_guangdong_02_src, w: 424, h: 235 }], rows: [[0]] }),
  'prob-2025-guangdong-04': makeExtractedDiagram({ title: "2025 广东第 4 题题干示意图", items: [{ src: prob_2025_guangdong_04_src, w: 382, h: 397 }], rows: [[0]] }),
  'prob-2025-guangdong-06': makeExtractedDiagram({ title: "2025 广东第 6 题题干示意图", items: [{ src: prob_2025_guangdong_06_src, w: 391, h: 427 }], rows: [[0]] }),
  'prob-2025-guangdong-07': makeExtractedDiagram({ title: "2025 广东第 7 题题干示意图", items: [{ src: prob_2025_guangdong_07_a, w: 321, h: 93 }, { src: prob_2025_guangdong_07_b, w: 265, h: 235, label: "A" }, { src: prob_2025_guangdong_07_c, w: 264, h: 235, label: "B" }, { src: prob_2025_guangdong_07_d, w: 289, h: 235, label: "C" }, { src: prob_2025_guangdong_07_e, w: 310, h: 235, label: "D" }], rows: [[0],[1,2],[3,4]] }),
  'prob-2025-guangdong-08': makeExtractedDiagram({ title: "2025 广东第 8 题题干示意图", items: [{ src: prob_2025_guangdong_08_src, w: 643, h: 184 }], rows: [[0]] }),
  'prob-2025-guangdong-09': makeExtractedDiagram({ title: "2025 广东第 9 题题干示意图", items: [{ src: prob_2025_guangdong_09_src, w: 800, h: 365 }], rows: [[0]] }),
  'prob-2025-guangdong-10': makeExtractedDiagram({ title: "2025 广东第 10 题题干示意图", items: [{ src: prob_2025_guangdong_10_src, w: 639, h: 279 }], rows: [[0]] }),
  'prob-2025-guangdong-11': makeExtractedDiagram({ title: "2025 广东第 11 题题干示意图", items: [{ src: prob_2025_guangdong_11_a, w: 257, h: 154, label: "图 a" }, { src: prob_2025_guangdong_11_b, w: 745, h: 238, label: "图 b" }], rows: [[0,1]] }),
  'prob-2025-guangdong-12': makeExtractedDiagram({ title: "2025 广东第 12 题题干示意图", items: [{ src: prob_2025_guangdong_12_a, w: 616, h: 256, label: "图 a" }, { src: prob_2025_guangdong_12_b, w: 793, h: 352, label: "图 b" }, { src: prob_2025_guangdong_12_c, w: 347, h: 187, label: "图 c" }, { src: prob_2025_guangdong_12_d, w: 463, h: 511, label: "图 d" }], rows: [[0,1],[2,3]] }),
  'prob-2025-guangdong-13': makeExtractedDiagram({ title: "2025 广东第 13 题题干示意图", items: [{ src: prob_2025_guangdong_13_src, w: 472, h: 319 }], rows: [[0]] }),
  'prob-2025-guangdong-14': makeExtractedDiagram({ title: "2025 广东第 14 题题干示意图", items: [{ src: prob_2025_guangdong_14_a, w: 678, h: 766, label: "图 a" }, { src: prob_2025_guangdong_14_b, w: 249, h: 214, label: "图 b" }], rows: [[0,1]] }),
  'prob-2025-guangdong-15': makeExtractedDiagram({ title: "2025 广东第 15 题题干示意图", items: [{ src: prob_2025_guangdong_15_src, w: 442, h: 403 }], rows: [[0]] }),
  'prob-2025-hunan-02': makeExtractedDiagram({ title: "2025 湖南第 2 题题干示意图", items: [{ src: prob_2025_hunan_02_a, w: 898, h: 483 }, { src: prob_2025_hunan_02_b, w: 2050, h: 1663, label: "A" }, { src: prob_2025_hunan_02_c, w: 2050, h: 1663, label: "B" }, { src: prob_2025_hunan_02_d, w: 2050, h: 1663, label: "C" }, { src: prob_2025_hunan_02_e, w: 2050, h: 1663, label: "D" }], rows: [[0],[1,2],[3,4]] }),
  'prob-2025-hunan-03': makeExtractedDiagram({ title: "2025 湖南第 3 题题干示意图", items: [{ src: prob_2025_hunan_03_src, w: 1104, h: 810 }], rows: [[0]] }),
  'prob-2025-hunan-05': makeExtractedDiagram({ title: "2025 湖南第 5 题题干示意图", items: [{ src: prob_2025_hunan_05_src, w: 406, h: 436 }], rows: [[0]] }),
  'prob-2025-hunan-06': makeExtractedDiagram({ title: "2025 湖南第 6 题题干示意图", items: [{ src: prob_2025_hunan_06_src, w: 458, h: 229 }], rows: [[0]] }),
  'prob-2025-hunan-07': makeExtractedDiagram({ title: "2025 湖南第 7 题题干示意图", items: [{ src: prob_2025_hunan_07_src, w: 374, h: 250 }], rows: [[0]] }),
  'prob-2025-hunan-08': makeExtractedDiagram({ title: "2025 湖南第 8 题题干示意图", items: [{ src: prob_2025_hunan_08_src, w: 451, h: 317 }], rows: [[0]] }),
  'prob-2025-hunan-09': makeExtractedDiagram({ title: "2025 湖南第 9 题题干示意图", items: [{ src: prob_2025_hunan_09_src, w: 449, h: 385 }], rows: [[0]] }),
  'prob-2025-hunan-10': makeExtractedDiagram({ title: "2025 湖南第 10 题题干示意图", items: [{ src: prob_2025_hunan_10_src, w: 2402, h: 847 }], rows: [[0]] }),
  'prob-2025-hunan-11': makeExtractedDiagram({ title: "2025 湖南第 11 题题干示意图", items: [{ src: prob_2025_hunan_11_a, w: 500, h: 175, label: "图 1" }, { src: prob_2025_hunan_11_b, w: 500, h: 600, label: "图 2" }], rows: [[0,1]] }),
  'prob-2025-hunan-12': makeExtractedDiagram({ title: "2025 湖南第 12 题题干示意图", items: [{ src: prob_2025_hunan_12_a, w: 460, h: 280, label: "图 1" }, { src: prob_2025_hunan_12_b, w: 540, h: 280, label: "图 2" }, { src: prob_2025_hunan_12_c, w: 316, h: 280, label: "图 3" }, { src: prob_2025_hunan_12_d, w: 484, h: 280, label: "图 4" }], rows: [[0,1],[2,3]] }),
  'prob-2025-hunan-13': makeExtractedDiagram({ title: "2025 湖南第 13 题题干示意图", items: [{ src: prob_2025_hunan_13_src, w: 428, h: 320 }], rows: [[0]] }),
  'prob-2025-hunan-14': makeExtractedDiagram({ title: "2025 湖南第 14 题题干示意图", items: [{ src: prob_2025_hunan_14_src, w: 598, h: 277 }], rows: [[0]] }),
  'prob-2025-hunan-15': makeExtractedDiagram({ title: "2025 湖南第 15 题题干示意图", items: [{ src: prob_2025_hunan_15_src, w: 552, h: 509 }], rows: [[0]] }),
  'prob-2025-shandong-01': makeExtractedDiagram({ title: "2025 山东第 1 题题干示意图", items: [{ src: prob_2025_shandong_01_src, w: 537, h: 316 }], rows: [[0]] }),
  'prob-2025-shandong-02': makeExtractedDiagram({ title: "2025 山东第 2 题题干示意图", items: [{ src: prob_2025_shandong_02_src, w: 436, h: 345 }], rows: [[0]] }),
  'prob-2025-shandong-03': makeExtractedDiagram({ title: "2025 山东第 3 题题干示意图", items: [{ src: prob_2025_shandong_03_src, w: 667, h: 355 }], rows: [[0]] }),
  'prob-2025-shandong-06': makeExtractedDiagram({ title: "2025 山东第 6 题题干示意图", items: [{ src: prob_2025_shandong_06_src, w: 600, h: 431 }], rows: [[0]] }),
  'prob-2025-shandong-07': makeExtractedDiagram({ title: "2025 山东第 7 题题干示意图", items: [{ src: prob_2025_shandong_07_src, w: 766, h: 250 }], rows: [[0]] }),
  'prob-2025-shandong-08': makeExtractedDiagram({ title: "2025 山东第 8 题题干示意图", items: [{ src: prob_2025_shandong_08_src, w: 468, h: 259 }], rows: [[0]] }),
  'prob-2025-shandong-09': makeExtractedDiagram({ title: "2025 山东第 9 题题干示意图", items: [{ src: prob_2025_shandong_09_src, w: 567, h: 282 }], rows: [[0]] }),
  'prob-2025-shandong-10': makeExtractedDiagram({ title: "2025 山东第 10 题题干示意图", items: [{ src: prob_2025_shandong_10_src, w: 475, h: 439 }], rows: [[0]] }),
  'prob-2025-shandong-11': makeExtractedDiagram({ title: "2025 山东第 11 题题干示意图", items: [{ src: prob_2025_shandong_11_src, w: 451, h: 292 }], rows: [[0]] }),
  'prob-2025-shandong-12': makeExtractedDiagram({ title: "2025 山东第 12 题题干示意图", items: [{ src: prob_2025_shandong_12_a, w: 348, h: 343, label: "图甲" }, { src: prob_2025_shandong_12_b, w: 429, h: 351, label: "图乙" }], rows: [[0,1]] }),
  'prob-2025-shandong-13': makeExtractedDiagram({ title: "2025 山东第 13 题题干示意图", items: [{ src: prob_2025_shandong_13_a, w: 745, h: 421, label: "图甲" }, { src: prob_2025_shandong_13_b, w: 607, h: 466, label: "图乙" }], rows: [[0,1]] }),
  'prob-2025-shandong-14': makeExtractedDiagram({ title: "2025 山东第 14 题题干示意图", items: [{ src: prob_2025_shandong_14_a, w: 552, h: 276, label: "图甲" }, { src: prob_2025_shandong_14_b, w: 612, h: 220, label: "图乙" }, { src: prob_2025_shandong_14_c, w: 691, h: 232, label: "图丙" }], rows: [[0,1],[2]] }),
  'prob-2025-shandong-15': makeExtractedDiagram({ title: "2025 山东第 15 题题干示意图", items: [{ src: prob_2025_shandong_15_src, w: 502, h: 553 }], rows: [[0]] }),
  'prob-2025-shandong-16': makeExtractedDiagram({ title: "2025 山东第 16 题题干示意图", items: [{ src: prob_2025_shandong_16_src, w: 354, h: 322 }], rows: [[0]] }),
  'prob-2025-shandong-17': makeExtractedDiagram({ title: "2025 山东第 17 题题干示意图", items: [{ src: prob_2025_shandong_17_src, w: 645, h: 279 }], rows: [[0]] }),
  'prob-2025-shandong-18': makeExtractedDiagram({ title: "2025 山东第 18 题题干示意图", items: [{ src: prob_2025_shandong_18_src, w: 799, h: 541 }], rows: [[0]] }),
  'prob-2025-jiangsu-02': makeExtractedDiagram({ title: "2025 江苏第 2 题题干示意图", items: [{ src: prob_2025_jiangsu_02_src, w: 337, h: 342 }], rows: [[0]] }),
  'prob-2025-jiangsu-03': makeExtractedDiagram({ title: "2025 江苏第 3 题题干示意图", items: [{ src: prob_2025_jiangsu_03_src, w: 600, h: 334 }], rows: [[0]] }),
  'prob-2025-jiangsu-04': makeExtractedDiagram({ title: "2025 江苏第 4 题题干示意图", items: [{ src: prob_2025_jiangsu_04_src, w: 1236, h: 1038 }], rows: [[0]] }),
  'prob-2025-jiangsu-05': makeExtractedDiagram({ title: "2025 江苏第 5 题题干示意图", items: [{ src: prob_2025_jiangsu_05_a, w: 317, h: 189 }, { src: prob_2025_jiangsu_05_b, w: 2238, h: 1328, label: "A" }, { src: prob_2025_jiangsu_05_c, w: 1435, h: 1328, label: "B" }, { src: prob_2025_jiangsu_05_d, w: 1434, h: 1328, label: "C" }, { src: prob_2025_jiangsu_05_e, w: 1432, h: 1332, label: "D" }], rows: [[0],[1,2],[3,4]] }),
  'prob-2025-jiangsu-06': makeExtractedDiagram({ title: "2025 江苏第 6 题题干示意图", items: [{ src: prob_2025_jiangsu_06_src, w: 149, h: 307 }], rows: [[0]] }),
  'prob-2025-jiangsu-07': makeExtractedDiagram({ title: "2025 江苏第 7 题题干示意图", items: [{ src: prob_2025_jiangsu_07_src, w: 385, h: 392 }], rows: [[0]] }),
  'prob-2025-jiangsu-08': makeExtractedDiagram({ title: "2025 江苏第 8 题题干示意图", items: [{ src: prob_2025_jiangsu_08_src, w: 600, h: 377 }], rows: [[0]] }),
  'prob-2025-jiangsu-09': makeExtractedDiagram({ title: "2025 江苏第 9 题题干示意图", items: [{ src: prob_2025_jiangsu_09_src, w: 472, h: 215 }], rows: [[0]] }),
  'prob-2025-jiangsu-10': makeExtractedDiagram({ title: "2025 江苏第 10 题题干示意图", items: [{ src: prob_2025_jiangsu_10_src, w: 581, h: 103 }], rows: [[0]] }),
  'prob-2025-jiangsu-11': makeExtractedDiagram({ title: "2025 江苏第 11 题题干示意图", items: [{ src: prob_2025_jiangsu_11_a, w: 468, h: 308, label: "装置图" }, { src: prob_2025_jiangsu_11_b, w: 465, h: 276, label: "图甲" }, { src: prob_2025_jiangsu_11_c, w: 465, h: 276, label: "图乙" }, { src: prob_2025_jiangsu_11_d, w: 453, h: 165, label: "图丙" }], rows: [[0,3],[1,2]] }),
  'prob-2025-jiangsu-13': makeExtractedDiagram({ title: "2025 江苏第 13 题题干示意图", items: [{ src: prob_2025_jiangsu_13_src, w: 289, h: 316 }], rows: [[0]] }),
  'prob-2025-jiangsu-14': makeExtractedDiagram({ title: "2025 江苏第 14 题题干示意图", items: [{ src: prob_2025_jiangsu_14_src, w: 800, h: 94 }], rows: [[0]] }),
  'prob-2025-jiangsu-15': makeExtractedDiagram({ title: "2025 江苏第 15 题题干示意图", items: [{ src: prob_2025_jiangsu_15_a, w: 470, h: 210, label: "图甲" }, { src: prob_2025_jiangsu_15_b, w: 291, h: 269, label: "图乙" }], rows: [[0,1]] }),
  'prob-2025-zhejiang-01-02': makeExtractedDiagram({ title: "2025 浙江(1月)第 2 题题干示意图", items: [{ src: prob_2025_zhejiang_01_02_src, w: 325, h: 199 }], rows: [[0]] }),
  'prob-2025-zhejiang-01-03': makeExtractedDiagram({ title: "2025 浙江(1月)第 3 题题干示意图", items: [{ src: prob_2025_zhejiang_01_03_src, w: 266, h: 373 }], rows: [[0]] }),
  'prob-2025-zhejiang-01-04': makeExtractedDiagram({ title: "2025 浙江(1月)第 4 题题干示意图", items: [{ src: prob_2025_zhejiang_01_04_src, w: 328, h: 339 }], rows: [[0]] }),
  'prob-2025-zhejiang-01-06': makeExtractedDiagram({ title: "2025 浙江(1月)第 6 题题干示意图", items: [{ src: prob_2025_zhejiang_01_06_src, w: 561, h: 291 }], rows: [[0]] }),
  'prob-2025-zhejiang-01-07': makeExtractedDiagram({ title: "2025 浙江(1月)第 7 题题干示意图", items: [{ src: prob_2025_zhejiang_01_07_a, w: 423, h: 310, label: "图 1" }, { src: prob_2025_zhejiang_01_07_b, w: 226, h: 325, label: "图 2" }, { src: prob_2025_zhejiang_01_07_c, w: 324, h: 274, label: "图 3" }, { src: prob_2025_zhejiang_01_07_d, w: 172, h: 274, label: "图 4" }], rows: [[0,1],[2,3]] }),
  'prob-2025-zhejiang-01-08': makeExtractedDiagram({ title: "2025 浙江(1月)第 8 题题干示意图", items: [{ src: prob_2025_zhejiang_01_08_src, w: 495, h: 106 }], rows: [[0]] }),
  'prob-2025-zhejiang-01-09': makeExtractedDiagram({ title: "2025 浙江(1月)第 9 题题干示意图", items: [{ src: prob_2025_zhejiang_01_09_a, w: 313, h: 160, label: "A" }, { src: prob_2025_zhejiang_01_09_b, w: 313, h: 160, label: "B" }, { src: prob_2025_zhejiang_01_09_c, w: 297, h: 163, label: "C" }, { src: prob_2025_zhejiang_01_09_d, w: 298, h: 166, label: "D" }], rows: [[0,1],[2,3]] }),
  'prob-2025-zhejiang-01-10': makeExtractedDiagram({ title: "2025 浙江(1月)第 10 题题干示意图", items: [{ src: prob_2025_zhejiang_01_10_a, w: 798, h: 321, label: "图 1" }, { src: prob_2025_zhejiang_01_10_b, w: 315, h: 264, label: "图 2" }], rows: [[0,1]] }),
  'prob-2025-zhejiang-01-11': makeExtractedDiagram({ title: "2025 浙江(1月)第 11 题题干示意图", items: [{ src: prob_2025_zhejiang_01_11_a, w: 343, h: 403, label: "图 1" }, { src: prob_2025_zhejiang_01_11_b, w: 406, h: 259, label: "图 2" }], rows: [[0,1]] }),
  'prob-2025-zhejiang-01-12': makeExtractedDiagram({ title: "2025 浙江(1月)第 12 题题干示意图", items: [{ src: prob_2025_zhejiang_01_12_a, w: 379, h: 115, label: "图 1" }, { src: prob_2025_zhejiang_01_12_b, w: 490, h: 241, label: "图 2" }], rows: [[0,1]] }),
  'prob-2025-zhejiang-01-13': makeExtractedDiagram({ title: "2025 浙江(1月)第 13 题题干示意图", items: [{ src: prob_2025_zhejiang_01_13_a, w: 235, h: 340, label: "图 1" }, { src: prob_2025_zhejiang_01_13_b, w: 355, h: 268, label: "图 2" }], rows: [[0,1]] }),
  'prob-2025-zhejiang-01-14': makeExtractedDiagram({ title: "2025 浙江(1月)第 14 题题干示意图", items: [{ src: prob_2025_zhejiang_01_14_a, w: 728, h: 244, label: "装置图" }, { src: prob_2025_zhejiang_01_14_b, w: 787, h: 142, label: "纸带图" }, { src: prob_2025_zhejiang_01_14_c, w: 655, h: 289, label: "图 1" }, { src: prob_2025_zhejiang_01_14_d, w: 334, h: 152, label: "图 2" }], rows: [[0,1],[2,3]] }),
  'prob-2025-zhejiang-01-15': makeExtractedDiagram({ title: "2025 浙江(1月)第 15 题题干示意图", items: [{ src: prob_2025_zhejiang_01_15_src, w: 600, h: 517 }], rows: [[0]] }),
  'prob-2025-zhejiang-01-16': makeExtractedDiagram({ title: "2025 浙江(1月)第 16 题题干示意图", items: [{ src: prob_2025_zhejiang_01_16_src, w: 406, h: 387 }], rows: [[0]] }),
  'prob-2025-zhejiang-01-17': makeExtractedDiagram({ title: "2025 浙江(1月)第 17 题题干示意图", items: [{ src: prob_2025_zhejiang_01_17_src, w: 181, h: 268 }], rows: [[0]] }),
  'prob-2025-zhejiang-01-18': makeExtractedDiagram({ title: "2025 浙江(1月)第 18 题题干示意图", items: [{ src: prob_2025_zhejiang_01_18_src, w: 756, h: 276 }], rows: [[0]] }),
  'prob-2025-zhejiang-01-19': makeExtractedDiagram({ title: "2025 浙江(1月)第 19 题题干示意图", items: [{ src: prob_2025_zhejiang_01_19_src, w: 525, h: 417 }], rows: [[0]] }),
  'prob-2025-zhejiang-01-20': makeExtractedDiagram({ title: "2025 浙江(1月)第 20 题题干示意图", items: [{ src: prob_2025_zhejiang_01_20_a, w: 694, h: 388, label: "图 1" }, { src: prob_2025_zhejiang_01_20_b, w: 665, h: 415, label: "图 2" }], rows: [[0,1]] }),
  'prob-2025-zhejiang-06-03': makeExtractedDiagram({ title: "2025 浙江(6月)第 3 题题干示意图", items: [{ src: prob_2025_zhejiang_06_03_src, w: 463, h: 286 }], rows: [[0]] }),
  'prob-2025-zhejiang-06-04': makeExtractedDiagram({ title: "2025 浙江(6月)第 4 题题干示意图", items: [{ src: prob_2025_zhejiang_06_04_src, w: 157, h: 130 }], rows: [[0]] }),
  'prob-2025-zhejiang-06-05': makeExtractedDiagram({ title: "2025 浙江(6月)第 5 题题干示意图", items: [{ src: prob_2025_zhejiang_06_05_a, w: 256, h: 219 }, { src: prob_2025_zhejiang_06_05_b, w: 244, h: 228, label: "A" }, { src: prob_2025_zhejiang_06_05_c, w: 211, h: 219, label: "B" }, { src: prob_2025_zhejiang_06_05_d, w: 214, h: 216, label: "C" }, { src: prob_2025_zhejiang_06_05_e, w: 217, h: 216, label: "D" }], rows: [[0],[1,2],[3,4]] }),
  'prob-2025-zhejiang-06-06': makeExtractedDiagram({ title: "2025 浙江(6月)第 6 题题干示意图", items: [{ src: prob_2025_zhejiang_06_06_src, w: 334, h: 315 }], rows: [[0]] }),
  'prob-2025-zhejiang-06-07': makeExtractedDiagram({ title: "2025 浙江(6月)第 7 题题干示意图", items: [{ src: prob_2025_zhejiang_06_07_src, w: 404, h: 328 }], rows: [[0]] }),
  'prob-2025-zhejiang-06-08': makeExtractedDiagram({ title: "2025 浙江(6月)第 8 题题干示意图", items: [{ src: prob_2025_zhejiang_06_08_src, w: 430, h: 388 }], rows: [[0]] }),
  'prob-2025-zhejiang-06-10': makeExtractedDiagram({ title: "2025 浙江(6月)第 10 题题干示意图", items: [{ src: prob_2025_zhejiang_06_10_src, w: 1000, h: 331 }], rows: [[0]] }),
  'prob-2025-zhejiang-06-12': makeExtractedDiagram({ title: "2025 浙江(6月)第 12 题题干示意图", items: [{ src: prob_2025_zhejiang_06_12_src, w: 1500, h: 258 }], rows: [[0]] }),
  'prob-2025-zhejiang-06-13': makeExtractedDiagram({ title: "2025 浙江(6月)第 13 题题干示意图", items: [{ src: prob_2025_zhejiang_06_13_src, w: 346, h: 517 }], rows: [[0]] }),
  'prob-2025-zhejiang-06-14': makeExtractedDiagram({ title: "2025 浙江(6月)第 14 题题干示意图", items: [{ src: prob_2025_zhejiang_06_14_a, w: 600, h: 243 }, { src: prob_2025_zhejiang_06_14_b, w: 1500, h: 393 }], rows: [[0],[1]] }),
  'prob-2025-zhejiang-06-15': makeExtractedDiagram({ title: "2025 浙江(6月)第 15 题题干示意图", items: [{ src: prob_2025_zhejiang_06_15_src, w: 429, h: 291 }], rows: [[0]] }),
  'prob-2025-zhejiang-06-16': makeExtractedDiagram({ title: "2025 浙江(6月)第 16 题题干示意图", items: [{ src: prob_2025_zhejiang_06_16_src, w: 734, h: 205 }], rows: [[0]] }),
  'prob-2025-zhejiang-06-17': makeExtractedDiagram({ title: "2025 浙江(6月)第 17 题题干示意图", items: [{ src: prob_2025_zhejiang_06_17_src, w: 1400, h: 249 }], rows: [[0]] }),
  'prob-2025-zhejiang-06-18': makeExtractedDiagram({ title: "2025 浙江(6月)第 18 题题干示意图", items: [{ src: prob_2025_zhejiang_06_18_src, w: 1200, h: 416 }], rows: [[0]] }),
}
