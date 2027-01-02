/**
 * @file src/components/Physics/ProblemDiagrams/Gaokao2024ExtractedDiagrams.tsx
 * @description 2024 江苏/广东/湖南/山东/湖北五省真题题干配图（全部取自零水印教师版 PDF 原图提取件）。
 * 本文件由 scripts/migrate-diagrams-2024-2026.py 生成，请勿手工编辑生成段。
 * 严格遵守项目规范：零硬编码 hex 颜色（公共工厂使用 theme TOKENS）。
 */

import React from 'react'
import type { ProblemDiagramProps } from './GaokaoProblemDiagrams'
import { makeExtractedDiagram } from './extractedDiagramFactory'

import prob_2024_guangdong_01_src from '@/assets/gaokao-diagrams/prob-2024-guangdong-01.svg'
import prob_2024_guangdong_03_src from '@/assets/gaokao-diagrams/prob-2024-guangdong-03.svg'
import prob_2024_guangdong_04_src from '@/assets/gaokao-diagrams/prob-2024-guangdong-04.png'
import prob_2024_guangdong_05_src from '@/assets/gaokao-diagrams/prob-2024-guangdong-05.svg'
import prob_2024_guangdong_06_src from '@/assets/gaokao-diagrams/prob-2024-guangdong-06.svg'
import prob_2024_guangdong_07_a from '@/assets/gaokao-diagrams/prob-2024-guangdong-07-a.svg'
import prob_2024_guangdong_07_b from '@/assets/gaokao-diagrams/prob-2024-guangdong-07-b.svg'
import prob_2024_guangdong_07_c from '@/assets/gaokao-diagrams/prob-2024-guangdong-07-c.svg'
import prob_2024_guangdong_07_d from '@/assets/gaokao-diagrams/prob-2024-guangdong-07-d.svg'
import prob_2024_guangdong_07_e from '@/assets/gaokao-diagrams/prob-2024-guangdong-07-e.svg'
import prob_2024_guangdong_08_src from '@/assets/gaokao-diagrams/prob-2024-guangdong-08.svg'
import prob_2024_guangdong_09_src from '@/assets/gaokao-diagrams/prob-2024-guangdong-09.svg'
import prob_2024_guangdong_10_src from '@/assets/gaokao-diagrams/prob-2024-guangdong-10.svg'
import prob_2024_guangdong_11_a from '@/assets/gaokao-diagrams/prob-2024-guangdong-11-a.png'
import prob_2024_guangdong_11_b from '@/assets/gaokao-diagrams/prob-2024-guangdong-11-b.svg'
import prob_2024_guangdong_12_a from '@/assets/gaokao-diagrams/prob-2024-guangdong-12-a.svg'
import prob_2024_guangdong_12_b from '@/assets/gaokao-diagrams/prob-2024-guangdong-12-b.svg'
import prob_2024_guangdong_12_c from '@/assets/gaokao-diagrams/prob-2024-guangdong-12-c.svg'
import prob_2024_guangdong_13_src from '@/assets/gaokao-diagrams/prob-2024-guangdong-13.svg'
import prob_2024_guangdong_14_a from '@/assets/gaokao-diagrams/prob-2024-guangdong-14-a.svg'
import prob_2024_guangdong_14_b from '@/assets/gaokao-diagrams/prob-2024-guangdong-14-b.png'
import prob_2024_guangdong_15_src from '@/assets/gaokao-diagrams/prob-2024-guangdong-15.png'
import prob_2024_hubei_03_src from '@/assets/gaokao-diagrams/prob-2024-hubei-03.png'
import prob_2024_hubei_04_src from '@/assets/gaokao-diagrams/prob-2024-hubei-04.png'
import prob_2024_hubei_05_src from '@/assets/gaokao-diagrams/prob-2024-hubei-05.png'
import prob_2024_hubei_06_src from '@/assets/gaokao-diagrams/prob-2024-hubei-06.png'
import prob_2024_hubei_07_src from '@/assets/gaokao-diagrams/prob-2024-hubei-07.png'
import prob_2024_hubei_09_src from '@/assets/gaokao-diagrams/prob-2024-hubei-09.png'
import prob_2024_hubei_10_src from '@/assets/gaokao-diagrams/prob-2024-hubei-10.png'
import prob_2024_hubei_11_a from '@/assets/gaokao-diagrams/prob-2024-hubei-11-a.png'
import prob_2024_hubei_11_b from '@/assets/gaokao-diagrams/prob-2024-hubei-11-b.png'
import prob_2024_hubei_12_a from '@/assets/gaokao-diagrams/prob-2024-hubei-12-a.png'
import prob_2024_hubei_12_b from '@/assets/gaokao-diagrams/prob-2024-hubei-12-b.png'
import prob_2024_hubei_13_src from '@/assets/gaokao-diagrams/prob-2024-hubei-13.png'
import prob_2024_hubei_14_src from '@/assets/gaokao-diagrams/prob-2024-hubei-14.png'
import prob_2024_hubei_15_src from '@/assets/gaokao-diagrams/prob-2024-hubei-15.png'
import prob_2024_hunan_02_src from '@/assets/gaokao-diagrams/prob-2024-hunan-02.svg'
import prob_2024_hunan_03_src from '@/assets/gaokao-diagrams/prob-2024-hunan-03.svg'
import prob_2024_hunan_04_src from '@/assets/gaokao-diagrams/prob-2024-hunan-04.svg'
import prob_2024_hunan_05_a from '@/assets/gaokao-diagrams/prob-2024-hunan-05-a.svg'
import prob_2024_hunan_05_b from '@/assets/gaokao-diagrams/prob-2024-hunan-05-b.svg'
import prob_2024_hunan_05_c from '@/assets/gaokao-diagrams/prob-2024-hunan-05-c.svg'
import prob_2024_hunan_05_d from '@/assets/gaokao-diagrams/prob-2024-hunan-05-d.svg'
import prob_2024_hunan_06_src from '@/assets/gaokao-diagrams/prob-2024-hunan-06.svg'
import prob_2024_hunan_08_src from '@/assets/gaokao-diagrams/prob-2024-hunan-08.png'
import prob_2024_hunan_09_src from '@/assets/gaokao-diagrams/prob-2024-hunan-09.svg'
import prob_2024_hunan_10_src from '@/assets/gaokao-diagrams/prob-2024-hunan-10.svg'
import prob_2024_hunan_11_a from '@/assets/gaokao-diagrams/prob-2024-hunan-11-a.svg'
import prob_2024_hunan_11_b from '@/assets/gaokao-diagrams/prob-2024-hunan-11-b.svg'
import prob_2024_hunan_11_c from '@/assets/gaokao-diagrams/prob-2024-hunan-11-c.png'
import prob_2024_hunan_11_d from '@/assets/gaokao-diagrams/prob-2024-hunan-11-d.svg'
import prob_2024_hunan_12_a from '@/assets/gaokao-diagrams/prob-2024-hunan-12-a.svg'
import prob_2024_hunan_12_b from '@/assets/gaokao-diagrams/prob-2024-hunan-12-b.svg'
import prob_2024_hunan_14_src from '@/assets/gaokao-diagrams/prob-2024-hunan-14.svg'
import prob_2024_hunan_15_src from '@/assets/gaokao-diagrams/prob-2024-hunan-15.svg'
import prob_2024_jiangsu_01_src from '@/assets/gaokao-diagrams/prob-2024-jiangsu-01.svg'
import prob_2024_jiangsu_04_src from '@/assets/gaokao-diagrams/prob-2024-jiangsu-04.svg'
import prob_2024_jiangsu_05_src from '@/assets/gaokao-diagrams/prob-2024-jiangsu-05.svg'
import prob_2024_jiangsu_06_a from '@/assets/gaokao-diagrams/prob-2024-jiangsu-06-a.svg'
import prob_2024_jiangsu_06_b from '@/assets/gaokao-diagrams/prob-2024-jiangsu-06-b.svg'
import prob_2024_jiangsu_07_src from '@/assets/gaokao-diagrams/prob-2024-jiangsu-07.svg'
import prob_2024_jiangsu_08_src from '@/assets/gaokao-diagrams/prob-2024-jiangsu-08.svg'
import prob_2024_jiangsu_09_src from '@/assets/gaokao-diagrams/prob-2024-jiangsu-09.svg'
import prob_2024_jiangsu_10_src from '@/assets/gaokao-diagrams/prob-2024-jiangsu-10.svg'
import prob_2024_jiangsu_11_src from '@/assets/gaokao-diagrams/prob-2024-jiangsu-11.svg'
import prob_2024_jiangsu_12_a from '@/assets/gaokao-diagrams/prob-2024-jiangsu-12-a.svg'
import prob_2024_jiangsu_12_b from '@/assets/gaokao-diagrams/prob-2024-jiangsu-12-b.svg'
import prob_2024_jiangsu_12_c from '@/assets/gaokao-diagrams/prob-2024-jiangsu-12-c.svg'
import prob_2024_jiangsu_12_d from '@/assets/gaokao-diagrams/prob-2024-jiangsu-12-d.svg'
import prob_2024_jiangsu_15_src from '@/assets/gaokao-diagrams/prob-2024-jiangsu-15.svg'
import prob_2024_jiangsu_16_src from '@/assets/gaokao-diagrams/prob-2024-jiangsu-16.svg'
import prob_2024_shandong_02_src from '@/assets/gaokao-diagrams/prob-2024-shandong-02.png'
import prob_2024_shandong_03_src from '@/assets/gaokao-diagrams/prob-2024-shandong-03.svg'
import prob_2024_shandong_04_src from '@/assets/gaokao-diagrams/prob-2024-shandong-04.png'
import prob_2024_shandong_06_src from '@/assets/gaokao-diagrams/prob-2024-shandong-06.svg'
import prob_2024_shandong_07_src from '@/assets/gaokao-diagrams/prob-2024-shandong-07.svg'
import prob_2024_shandong_08_a from '@/assets/gaokao-diagrams/prob-2024-shandong-08-a.png'
import prob_2024_shandong_08_b from '@/assets/gaokao-diagrams/prob-2024-shandong-08-b.svg'
import prob_2024_shandong_08_c from '@/assets/gaokao-diagrams/prob-2024-shandong-08-c.svg'
import prob_2024_shandong_08_d from '@/assets/gaokao-diagrams/prob-2024-shandong-08-d.svg'
import prob_2024_shandong_08_e from '@/assets/gaokao-diagrams/prob-2024-shandong-08-e.svg'
import prob_2024_shandong_09_src from '@/assets/gaokao-diagrams/prob-2024-shandong-09.svg'
import prob_2024_shandong_10_src from '@/assets/gaokao-diagrams/prob-2024-shandong-10.svg'
import prob_2024_shandong_11_src from '@/assets/gaokao-diagrams/prob-2024-shandong-11.svg'
import prob_2024_shandong_12_src from '@/assets/gaokao-diagrams/prob-2024-shandong-12.svg'
import prob_2024_shandong_13_src from '@/assets/gaokao-diagrams/prob-2024-shandong-13.png'
import prob_2024_shandong_14_a from '@/assets/gaokao-diagrams/prob-2024-shandong-14-a.png'
import prob_2024_shandong_14_b from '@/assets/gaokao-diagrams/prob-2024-shandong-14-b.svg'
import prob_2024_shandong_15_src from '@/assets/gaokao-diagrams/prob-2024-shandong-15.svg'
import prob_2024_shandong_16_src from '@/assets/gaokao-diagrams/prob-2024-shandong-16.png'
import prob_2024_shandong_17_src from '@/assets/gaokao-diagrams/prob-2024-shandong-17.png'
import prob_2024_shandong_18_src from '@/assets/gaokao-diagrams/prob-2024-shandong-18.svg'

export const prob2024ExtractedRegistry: Record<string, React.FC<ProblemDiagramProps>> = {
  'prob-2024-jiangsu-01': makeExtractedDiagram({ title: "2024 江苏第 1 题题干示意图", items: [{ src: prob_2024_jiangsu_01_src, w: 110.0, h: 85.0 }], rows: [[0]] }),
  'prob-2024-jiangsu-04': makeExtractedDiagram({ title: "2024 江苏第 4 题题干示意图", items: [{ src: prob_2024_jiangsu_04_src, w: 124.0, h: 44.0 }], rows: [[0]] }),
  'prob-2024-jiangsu-05': makeExtractedDiagram({ title: "2024 江苏第 5 题题干示意图", items: [{ src: prob_2024_jiangsu_05_src, w: 100.0, h: 80.0 }], rows: [[0]] }),
  'prob-2024-jiangsu-06': makeExtractedDiagram({ title: "2024 江苏第 6 题题干示意图", items: [{ src: prob_2024_jiangsu_06_a, w: 71.0, h: 83.5, label: "图甲" }, { src: prob_2024_jiangsu_06_b, w: 70.0, h: 83.4, label: "图乙" }], rows: [[0,1]] }),
  'prob-2024-jiangsu-07': makeExtractedDiagram({ title: "2024 江苏第 7 题题干示意图", items: [{ src: prob_2024_jiangsu_07_src, w: 143.0, h: 12.0 }], rows: [[0]] }),
  'prob-2024-jiangsu-08': makeExtractedDiagram({ title: "2024 江苏第 8 题题干示意图", items: [{ src: prob_2024_jiangsu_08_src, w: 85.0, h: 83.0 }], rows: [[0]] }),
  'prob-2024-jiangsu-09': makeExtractedDiagram({ title: "2024 江苏第 9 题题干示意图", items: [{ src: prob_2024_jiangsu_09_src, w: 119.0, h: 51.0 }], rows: [[0]] }),
  'prob-2024-jiangsu-10': makeExtractedDiagram({ title: "2024 江苏第 10 题题干示意图", items: [{ src: prob_2024_jiangsu_10_src, w: 120.0, h: 68.0 }], rows: [[0]] }),
  'prob-2024-jiangsu-11': makeExtractedDiagram({ title: "2024 江苏第 11 题题干示意图", items: [{ src: prob_2024_jiangsu_11_src, w: 53.0, h: 78.0 }], rows: [[0]] }),
  'prob-2024-jiangsu-12': makeExtractedDiagram({ title: "2024 江苏第 12 题题干示意图", items: [{ src: prob_2024_jiangsu_12_a, w: 85.0, h: 67.0, label: "图1" }, { src: prob_2024_jiangsu_12_b, w: 88.0, h: 61.4, label: "图2" }, { src: prob_2024_jiangsu_12_c, w: 200.0, h: 178.4, label: "图3" }, { src: prob_2024_jiangsu_12_d, w: 152.0, h: 107.9, label: "图4" }], rows: [[0,1],[2,3]] }),
  'prob-2024-jiangsu-15': makeExtractedDiagram({ title: "2024 江苏第 15 题题干示意图", items: [{ src: prob_2024_jiangsu_15_src, w: 183.0, h: 77.0 }], rows: [[0]] }),
  'prob-2024-jiangsu-16': makeExtractedDiagram({ title: "2024 江苏第 16 题题干示意图", items: [{ src: prob_2024_jiangsu_16_src, w: 100.0, h: 117.0 }], rows: [[0]] }),
  'prob-2024-guangdong-01': makeExtractedDiagram({ title: "2024 广东第 1 题题干示意图", items: [{ src: prob_2024_guangdong_01_src, w: 230.0, h: 98.0 }], rows: [[0]] }),
  'prob-2024-guangdong-03': makeExtractedDiagram({ title: "2024 广东第 3 题题干示意图", items: [{ src: prob_2024_guangdong_03_src, w: 203.0, h: 91.0 }], rows: [[0]] }),
  'prob-2024-guangdong-04': makeExtractedDiagram({ title: "2024 广东第 4 题题干示意图", items: [{ src: prob_2024_guangdong_04_src, w: 170.1, h: 96.2 }], rows: [[0]] }),
  'prob-2024-guangdong-05': makeExtractedDiagram({ title: "2024 广东第 5 题题干示意图", items: [{ src: prob_2024_guangdong_05_src, w: 127.0, h: 77.0 }], rows: [[0]] }),
  'prob-2024-guangdong-06': makeExtractedDiagram({ title: "2024 广东第 6 题题干示意图", items: [{ src: prob_2024_guangdong_06_src, w: 132.0, h: 57.0 }], rows: [[0]] }),
  'prob-2024-guangdong-07': makeExtractedDiagram({ title: "2024 广东第 7 题题干示意图", items: [{ src: prob_2024_guangdong_07_a, w: 51.0, h: 94.0 }, { src: prob_2024_guangdong_07_b, w: 95.0, h: 83.0, label: "A" }, { src: prob_2024_guangdong_07_c, w: 95.0, h: 83.0, label: "B" }, { src: prob_2024_guangdong_07_d, w: 95.0, h: 80.0, label: "C" }, { src: prob_2024_guangdong_07_e, w: 95.0, h: 80.0, label: "D" }], rows: [[0],[1,2],[3,4]] }),
  'prob-2024-guangdong-08': makeExtractedDiagram({ title: "2024 广东第 8 题题干示意图", items: [{ src: prob_2024_guangdong_08_src, w: 139.0, h: 95.0 }], rows: [[0]] }),
  'prob-2024-guangdong-09': makeExtractedDiagram({ title: "2024 广东第 9 题题干示意图", items: [{ src: prob_2024_guangdong_09_src, w: 95.0, h: 95.0 }], rows: [[0]] }),
  'prob-2024-guangdong-10': makeExtractedDiagram({ title: "2024 广东第 10 题题干示意图", items: [{ src: prob_2024_guangdong_10_src, w: 156.0, h: 77.0 }], rows: [[0]] }),
  'prob-2024-guangdong-11': makeExtractedDiagram({ title: "2024 广东第 11 题题干示意图", items: [{ src: prob_2024_guangdong_11_a, w: 460.6, h: 120.9 }, { src: prob_2024_guangdong_11_b, w: 240.0, h: 124.0 }], rows: [[0],[1]] }),
  'prob-2024-guangdong-12': makeExtractedDiagram({ title: "2024 广东第 12 题题干示意图", items: [{ src: prob_2024_guangdong_12_a, w: 95.0, h: 97.0 }, { src: prob_2024_guangdong_12_b, w: 238.0, h: 109.0 }, { src: prob_2024_guangdong_12_c, w: 108.0, h: 72.0 }], rows: [[0,1],[2]] }),
  'prob-2024-guangdong-13': makeExtractedDiagram({ title: "2024 广东第 13 题题干示意图", items: [{ src: prob_2024_guangdong_13_src, w: 124.0, h: 92.0 }], rows: [[0]] }),
  'prob-2024-guangdong-14': makeExtractedDiagram({ title: "2024 广东第 14 题题干示意图", items: [{ src: prob_2024_guangdong_14_a, w: 135.0, h: 127.0 }, { src: prob_2024_guangdong_14_b, w: 226.8, h: 126.3 }], rows: [[0,1]] }),
  'prob-2024-guangdong-15': makeExtractedDiagram({ title: "2024 广东第 15 题题干示意图", items: [{ src: prob_2024_guangdong_15_src, w: 226.8, h: 74.3 }], rows: [[0]] }),
  'prob-2024-hunan-02': makeExtractedDiagram({ title: "2024 湖南第 2 题题干示意图", items: [{ src: prob_2024_hunan_02_src, w: 134.0, h: 24.0 }], rows: [[0]] }),
  'prob-2024-hunan-03': makeExtractedDiagram({ title: "2024 湖南第 3 题题干示意图", items: [{ src: prob_2024_hunan_03_src, w: 40.0, h: 106.0 }], rows: [[0]] }),
  'prob-2024-hunan-04': makeExtractedDiagram({ title: "2024 湖南第 4 题题干示意图", items: [{ src: prob_2024_hunan_04_src, w: 106.0, h: 106.0 }], rows: [[0]] }),
  'prob-2024-hunan-05': makeExtractedDiagram({ title: "2024 湖南第 5 题题干示意图", items: [{ src: prob_2024_hunan_05_a, w: 97.0, h: 72.0, label: "A" }, { src: prob_2024_hunan_05_b, w: 97.0, h: 72.0, label: "B" }, { src: prob_2024_hunan_05_c, w: 96.0, h: 72.0, label: "C" }, { src: prob_2024_hunan_05_d, w: 97.0, h: 72.0, label: "D" }], rows: [[0,1],[2,3]] }),
  'prob-2024-hunan-06': makeExtractedDiagram({ title: "2024 湖南第 6 题题干示意图", items: [{ src: prob_2024_hunan_06_src, w: 242.0, h: 91.0 }], rows: [[0]] }),
  'prob-2024-hunan-08': makeExtractedDiagram({ title: "2024 湖南第 8 题题干示意图", items: [{ src: prob_2024_hunan_08_src, w: 238.4, h: 123.5 }], rows: [[0]] }),
  'prob-2024-hunan-09': makeExtractedDiagram({ title: "2024 湖南第 9 题题干示意图", items: [{ src: prob_2024_hunan_09_src, w: 137.0, h: 77.0 }], rows: [[0]] }),
  'prob-2024-hunan-10': makeExtractedDiagram({ title: "2024 湖南第 10 题题干示意图", items: [{ src: prob_2024_hunan_10_src, w: 133.0, h: 102.0 }], rows: [[0]] }),
  'prob-2024-hunan-11': makeExtractedDiagram({ title: "2024 湖南第 11 题题干示意图", items: [{ src: prob_2024_hunan_11_a, w: 118.0, h: 117.0, label: "图a" }, { src: prob_2024_hunan_11_b, w: 112.0, h: 95.4, label: "图b" }, { src: prob_2024_hunan_11_c, w: 200.7, h: 90.7, label: "图c" }, { src: prob_2024_hunan_11_d, w: 100.0, h: 78.3, label: "图d" }], rows: [[0,1],[2,3]] }),
  'prob-2024-hunan-12': makeExtractedDiagram({ title: "2024 湖南第 12 题题干示意图", items: [{ src: prob_2024_hunan_12_a, w: 200.0, h: 63.5, label: "图a" }, { src: prob_2024_hunan_12_b, w: 202.0, h: 210.7, label: "图b" }], rows: [[0],[1]] }),
  'prob-2024-hunan-14': makeExtractedDiagram({ title: "2024 湖南第 14 题题干示意图", items: [{ src: prob_2024_hunan_14_src, w: 160.0, h: 91.0 }], rows: [[0]] }),
  'prob-2024-hunan-15': makeExtractedDiagram({ title: "2024 湖南第 15 题题干示意图", items: [{ src: prob_2024_hunan_15_src, w: 95.0, h: 91.0 }], rows: [[0]] }),
  'prob-2024-shandong-02': makeExtractedDiagram({ title: "2024 山东第 2 题题干示意图", items: [{ src: prob_2024_shandong_02_src, w: 134.9, h: 96.3 }], rows: [[0]] }),
  'prob-2024-shandong-03': makeExtractedDiagram({ title: "2024 山东第 3 题题干示意图", items: [{ src: prob_2024_shandong_03_src, w: 116.0, h: 53.0 }], rows: [[0]] }),
  'prob-2024-shandong-04': makeExtractedDiagram({ title: "2024 山东第 4 题题干示意图", items: [{ src: prob_2024_shandong_04_src, w: 212.6, h: 91.1 }], rows: [[0]] }),
  'prob-2024-shandong-06': makeExtractedDiagram({ title: "2024 山东第 6 题题干示意图", items: [{ src: prob_2024_shandong_06_src, w: 118.0, h: 88.0 }], rows: [[0]] }),
  'prob-2024-shandong-07': makeExtractedDiagram({ title: "2024 山东第 7 题题干示意图", items: [{ src: prob_2024_shandong_07_src, w: 164.0, h: 34.0 }], rows: [[0]] }),
  'prob-2024-shandong-08': makeExtractedDiagram({ title: "2024 山东第 8 题题干示意图", items: [{ src: prob_2024_shandong_08_a, w: 241.0, h: 80.6 }, { src: prob_2024_shandong_08_b, w: 106.0, h: 111.0, label: "A" }, { src: prob_2024_shandong_08_c, w: 107.0, h: 111.0, label: "B" }, { src: prob_2024_shandong_08_d, w: 107.0, h: 111.0, label: "C" }, { src: prob_2024_shandong_08_e, w: 108.0, h: 111.0, label: "D" }], rows: [[0],[1,2],[3,4]] }),
  'prob-2024-shandong-09': makeExtractedDiagram({ title: "2024 山东第 9 题题干示意图", items: [{ src: prob_2024_shandong_09_src, w: 171.0, h: 86.0 }], rows: [[0]] }),
  'prob-2024-shandong-10': makeExtractedDiagram({ title: "2024 山东第 10 题题干示意图", items: [{ src: prob_2024_shandong_10_src, w: 115.0, h: 74.0 }], rows: [[0]] }),
  'prob-2024-shandong-11': makeExtractedDiagram({ title: "2024 山东第 11 题题干示意图", items: [{ src: prob_2024_shandong_11_src, w: 145.0, h: 78.0 }], rows: [[0]] }),
  'prob-2024-shandong-12': makeExtractedDiagram({ title: "2024 山东第 12 题题干示意图", items: [{ src: prob_2024_shandong_12_src, w: 94.0, h: 75.0 }], rows: [[0]] }),
  'prob-2024-shandong-13': makeExtractedDiagram({ title: "2024 山东第 13 题题干示意图", items: [{ src: prob_2024_shandong_13_src, w: 255.1, h: 178.4 }], rows: [[0]] }),
  'prob-2024-shandong-14': makeExtractedDiagram({ title: "2024 山东第 14 题题干示意图", items: [{ src: prob_2024_shandong_14_a, w: 255.1, h: 113.7 }, { src: prob_2024_shandong_14_b, w: 186.0, h: 110.0 }], rows: [[0],[1]] }),
  'prob-2024-shandong-15': makeExtractedDiagram({ title: "2024 山东第 15 题题干示意图", items: [{ src: prob_2024_shandong_15_src, w: 117.0, h: 110.0 }], rows: [[0]] }),
  'prob-2024-shandong-16': makeExtractedDiagram({ title: "2024 山东第 16 题题干示意图", items: [{ src: prob_2024_shandong_16_src, w: 116.2, h: 111.4 }], rows: [[0]] }),
  'prob-2024-shandong-17': makeExtractedDiagram({ title: "2024 山东第 17 题题干示意图", items: [{ src: prob_2024_shandong_17_src, w: 255.1, h: 87.2 }], rows: [[0]] }),
  'prob-2024-shandong-18': makeExtractedDiagram({ title: "2024 山东第 18 题题干示意图", items: [{ src: prob_2024_shandong_18_src, w: 183.0, h: 117.0 }], rows: [[0]] }),
  'prob-2024-hubei-03': makeExtractedDiagram({ title: "2024 湖北第 3 题题干示意图", items: [{ src: prob_2024_hubei_03_src, w: 459, h: 294 }], rows: [[0]] }),
  'prob-2024-hubei-04': makeExtractedDiagram({ title: "2024 湖北第 4 题题干示意图", items: [{ src: prob_2024_hubei_04_src, w: 225, h: 261 }], rows: [[0]] }),
  'prob-2024-hubei-05': makeExtractedDiagram({ title: "2024 湖北第 5 题题干示意图", items: [{ src: prob_2024_hubei_05_src, w: 324, h: 210 }], rows: [[0]] }),
  'prob-2024-hubei-06': makeExtractedDiagram({ title: "2024 湖北第 6 题题干示意图", items: [{ src: prob_2024_hubei_06_src, w: 261, h: 207 }], rows: [[0]] }),
  'prob-2024-hubei-07': makeExtractedDiagram({ title: "2024 湖北第 7 题题干示意图", items: [{ src: prob_2024_hubei_07_src, w: 417, h: 300 }], rows: [[0]] }),
  'prob-2024-hubei-09': makeExtractedDiagram({ title: "2024 湖北第 9 题题干示意图", items: [{ src: prob_2024_hubei_09_src, w: 417, h: 225 }], rows: [[0]] }),
  'prob-2024-hubei-10': makeExtractedDiagram({ title: "2024 湖北第 10 题题干示意图", items: [{ src: prob_2024_hubei_10_src, w: 462, h: 126 }], rows: [[0]] }),
  'prob-2024-hubei-11': makeExtractedDiagram({ title: "2024 湖北第 11 题题干示意图", items: [{ src: prob_2024_hubei_11_a, w: 439, h: 423, label: "图 a" }, { src: prob_2024_hubei_11_b, w: 740, h: 905, label: "图 b" }], rows: [[0,1]] }),
  'prob-2024-hubei-12': makeExtractedDiagram({ title: "2024 湖北第 12 题题干示意图", items: [{ src: prob_2024_hubei_12_a, w: 395, h: 582, label: "图 a" }, { src: prob_2024_hubei_12_b, w: 776, h: 835, label: "图 b" }], rows: [[0,1]] }),
  'prob-2024-hubei-13': makeExtractedDiagram({ title: "2024 湖北第 13 题题干示意图", items: [{ src: prob_2024_hubei_13_src, w: 291, h: 300 }], rows: [[0]] }),
  'prob-2024-hubei-14': makeExtractedDiagram({ title: "2024 湖北第 14 题题干示意图", items: [{ src: prob_2024_hubei_14_src, w: 456, h: 216 }], rows: [[0]] }),
  'prob-2024-hubei-15': makeExtractedDiagram({ title: "2024 湖北第 15 题题干示意图", items: [{ src: prob_2024_hubei_15_src, w: 744, h: 234 }], rows: [[0]] }),
}
