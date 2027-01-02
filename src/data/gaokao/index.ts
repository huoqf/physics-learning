/**
 * @file src/data/gaokao/index.ts
 * @description 纯粹的高考物理真题库统一出口（湖北最高优先级）。
 */

import type { GaokaoProblem } from '@/types/gaokao'
import { hubei2026_15 } from './hubei-2026-15'
import { hubei2026_14 } from './hubei-2026-14'
import { hubei2026_13 } from './hubei-2026-13'
import { hubei2026_12 } from './hubei-2026-12'
import { hubei2026_11 } from './hubei-2026-11'
import { hubei2026_10 } from './hubei-2026-10'
import { hubei2026_09 } from './hubei-2026-09'
import { hubei2026_08 } from './hubei-2026-08'
import { hubei2026_07 } from './hubei-2026-07'
import { hubei2026_06 } from './hubei-2026-06'
import { hubei2026_05 } from './hubei-2026-05'
import { hubei2026_04 } from './hubei-2026-04'
import { hubei2026_03 } from './hubei-2026-03'
import { hubei2026_02 } from './hubei-2026-02'
import { hubei2026_01 } from './hubei-2026-01'
import { hubei2025_15 } from './hubei-2025-15'
import { hubei2025_14 } from './hubei-2025-14'
import { hubei2025_13 } from './hubei-2025-13'
import { hubei2025_12 } from './hubei-2025-12'
import { hubei2025_11 } from './hubei-2025-11'
import { hubei2025_10 } from './hubei-2025-10'
import { hubei2025_09 } from './hubei-2025-09'
import { hubei2025_08 } from './hubei-2025-08'
import { hubei2025_07 } from './hubei-2025-07'
import { hubei2025_06 } from './hubei-2025-06'
import { hubei2025_05 } from './hubei-2025-05'
import { hubei2025_04 } from './hubei-2025-04'
import { hubei2025_03 } from './hubei-2025-03'
import { hubei2025_02 } from './hubei-2025-02'
import { hubei2025_01 } from './hubei-2025-01'
import { hubei2024_15 } from './hubei-2024-15'
import { hubei2024_14 } from './hubei-2024-14'
import { hubei2024_13 } from './hubei-2024-13'
import { hubei2024_12 } from './hubei-2024-12'
import { hubei2024_11 } from './hubei-2024-11'
import { hubei2024_10 } from './hubei-2024-10'
import { hubei2024_09 } from './hubei-2024-09'
import { hubei2024_08 } from './hubei-2024-08'
import { hubei2024_07 } from './hubei-2024-07'
import { hubei2024_06 } from './hubei-2024-06'
import { hubei2024_05 } from './hubei-2024-05'
import { hubei2024_04 } from './hubei-2024-04'
import { hubei2024_03 } from './hubei-2024-03'
import { hubei2024_02 } from './hubei-2024-02'
import { hubei2024_01 } from './hubei-2024-01'
import { hubei2023_15 } from './hubei-2023-15'
import { hubei2023_14 } from './hubei-2023-14'
import { hubei2023_13 } from './hubei-2023-13'
import { hubei2023_12 } from './hubei-2023-12'
import { hubei2023_11 } from './hubei-2023-11'
import { hubei2023_10 } from './hubei-2023-10'
import { hubei2023_09 } from './hubei-2023-09'
import { hubei2023_08 } from './hubei-2023-08'
import { hubei2023_07 } from './hubei-2023-07'
import { hubei2023_06 } from './hubei-2023-06'
import { hubei2023_05 } from './hubei-2023-05'
import { hubei2023_04 } from './hubei-2023-04'
import { hubei2023_03 } from './hubei-2023-03'
import { hubei2023_02 } from './hubei-2023-02'
import { hubei2023_01 } from './hubei-2023-01'
import { hubei2022_16 } from './hubei-2022-16'
import { hubei2022_15 } from './hubei-2022-15'
import { hubei2022_14 } from './hubei-2022-14'
import { hubei2021_16 } from './hubei-2021-16'
import { hubei2021_15 } from './hubei-2021-15'
import { hubei2021_14 } from './hubei-2021-14'
import { guangdong2026_15 } from './guangdong-2026-15'
import { guangdong2026_14 } from './guangdong-2026-14'
import { guangdong2026_13 } from './guangdong-2026-13'
import { guangdong2026_12 } from './guangdong-2026-12'
import { guangdong2026_11 } from './guangdong-2026-11'
import { guangdong2026_10 } from './guangdong-2026-10'
import { guangdong2026_09 } from './guangdong-2026-09'
import { guangdong2026_08 } from './guangdong-2026-08'
import { guangdong2026_07 } from './guangdong-2026-07'
import { guangdong2026_06 } from './guangdong-2026-06'
import { guangdong2026_05 } from './guangdong-2026-05'
import { guangdong2026_04 } from './guangdong-2026-04'
import { guangdong2026_03 } from './guangdong-2026-03'
import { guangdong2026_02 } from './guangdong-2026-02'
import { guangdong2026_01 } from './guangdong-2026-01'
import { guangdong2025_15 } from './guangdong-2025-15'
import { guangdong2025_14 } from './guangdong-2025-14'
import { guangdong2025_13 } from './guangdong-2025-13'
import { guangdong2025_12 } from './guangdong-2025-12'
import { guangdong2025_11 } from './guangdong-2025-11'
import { guangdong2025_10 } from './guangdong-2025-10'
import { guangdong2025_09 } from './guangdong-2025-09'
import { guangdong2025_08 } from './guangdong-2025-08'
import { guangdong2025_07 } from './guangdong-2025-07'
import { guangdong2025_06 } from './guangdong-2025-06'
import { guangdong2025_05 } from './guangdong-2025-05'
import { guangdong2025_04 } from './guangdong-2025-04'
import { guangdong2025_03 } from './guangdong-2025-03'
import { guangdong2025_02 } from './guangdong-2025-02'
import { guangdong2025_01 } from './guangdong-2025-01'
import { hunan2026_15 } from './hunan-2026-15'
import { hunan2026_14 } from './hunan-2026-14'
import { hunan2026_13 } from './hunan-2026-13'
import { hunan2026_12 } from './hunan-2026-12'
import { hunan2026_11 } from './hunan-2026-11'
import { hunan2026_10 } from './hunan-2026-10'
import { hunan2026_09 } from './hunan-2026-09'
import { hunan2026_08 } from './hunan-2026-08'
import { hunan2026_07 } from './hunan-2026-07'
import { hunan2026_06 } from './hunan-2026-06'
import { hunan2026_05 } from './hunan-2026-05'
import { hunan2026_04 } from './hunan-2026-04'
import { hunan2026_03 } from './hunan-2026-03'
import { hunan2026_02 } from './hunan-2026-02'
import { hunan2026_01 } from './hunan-2026-01'
import { hunan2025_15 } from './hunan-2025-15'
import { hunan2025_14 } from './hunan-2025-14'
import { hunan2025_13 } from './hunan-2025-13'
import { hunan2025_12 } from './hunan-2025-12'
import { hunan2025_11 } from './hunan-2025-11'
import { hunan2025_10 } from './hunan-2025-10'
import { hunan2025_09 } from './hunan-2025-09'
import { hunan2025_08 } from './hunan-2025-08'
import { hunan2025_07 } from './hunan-2025-07'
import { hunan2025_06 } from './hunan-2025-06'
import { hunan2025_05 } from './hunan-2025-05'
import { hunan2025_04 } from './hunan-2025-04'
import { hunan2025_03 } from './hunan-2025-03'
import { hunan2025_02 } from './hunan-2025-02'
import { hunan2025_01 } from './hunan-2025-01'
import { shandong2026_18 } from './shandong-2026-18'
import { shandong2026_17 } from './shandong-2026-17'
import { shandong2026_16 } from './shandong-2026-16'
import { shandong2026_15 } from './shandong-2026-15'
import { shandong2026_14 } from './shandong-2026-14'
import { shandong2026_13 } from './shandong-2026-13'
import { shandong2026_12 } from './shandong-2026-12'
import { shandong2026_11 } from './shandong-2026-11'
import { shandong2026_10 } from './shandong-2026-10'
import { shandong2026_09 } from './shandong-2026-09'
import { shandong2026_08 } from './shandong-2026-08'
import { shandong2026_07 } from './shandong-2026-07'
import { shandong2026_06 } from './shandong-2026-06'
import { shandong2026_05 } from './shandong-2026-05'
import { shandong2026_04 } from './shandong-2026-04'
import { shandong2026_03 } from './shandong-2026-03'
import { shandong2026_02 } from './shandong-2026-02'
import { shandong2026_01 } from './shandong-2026-01'
import { shandong2025_18 } from './shandong-2025-18'
import { shandong2025_17 } from './shandong-2025-17'
import { shandong2025_16 } from './shandong-2025-16'
import { shandong2025_15 } from './shandong-2025-15'
import { shandong2025_14 } from './shandong-2025-14'
import { shandong2025_13 } from './shandong-2025-13'
import { shandong2025_12 } from './shandong-2025-12'
import { shandong2025_11 } from './shandong-2025-11'
import { shandong2025_10 } from './shandong-2025-10'
import { shandong2025_09 } from './shandong-2025-09'
import { shandong2025_08 } from './shandong-2025-08'
import { shandong2025_07 } from './shandong-2025-07'
import { shandong2025_06 } from './shandong-2025-06'
import { shandong2025_05 } from './shandong-2025-05'
import { shandong2025_04 } from './shandong-2025-04'
import { shandong2025_03 } from './shandong-2025-03'
import { shandong2025_02 } from './shandong-2025-02'
import { shandong2025_01 } from './shandong-2025-01'
import { zhejiang2025_06_18 } from './zhejiang-2025-06-18'
import { zhejiang2025_06_17 } from './zhejiang-2025-06-17'
import { zhejiang2025_06_16 } from './zhejiang-2025-06-16'
import { zhejiang2025_06_15 } from './zhejiang-2025-06-15'
import { zhejiang2025_06_14 } from './zhejiang-2025-06-14'
import { zhejiang2025_06_13 } from './zhejiang-2025-06-13'
import { zhejiang2025_06_12 } from './zhejiang-2025-06-12'
import { zhejiang2025_06_11 } from './zhejiang-2025-06-11'
import { zhejiang2025_06_10 } from './zhejiang-2025-06-10'
import { zhejiang2025_06_09 } from './zhejiang-2025-06-09'
import { zhejiang2025_06_08 } from './zhejiang-2025-06-08'
import { zhejiang2025_06_07 } from './zhejiang-2025-06-07'
import { zhejiang2025_06_06 } from './zhejiang-2025-06-06'
import { zhejiang2025_06_05 } from './zhejiang-2025-06-05'
import { zhejiang2025_06_04 } from './zhejiang-2025-06-04'
import { zhejiang2025_06_03 } from './zhejiang-2025-06-03'
import { zhejiang2025_06_02 } from './zhejiang-2025-06-02'
import { zhejiang2025_06_01 } from './zhejiang-2025-06-01'
import { zhejiang2025_01_20 } from './zhejiang-2025-01-20'
import { zhejiang2025_01_19 } from './zhejiang-2025-01-19'
import { zhejiang2025_01_18 } from './zhejiang-2025-01-18'
import { zhejiang2025_01_17 } from './zhejiang-2025-01-17'
import { zhejiang2025_01_16 } from './zhejiang-2025-01-16'
import { zhejiang2025_01_15 } from './zhejiang-2025-01-15'
import { zhejiang2025_01_14 } from './zhejiang-2025-01-14'
import { zhejiang2025_01_13 } from './zhejiang-2025-01-13'
import { zhejiang2025_01_12 } from './zhejiang-2025-01-12'
import { zhejiang2025_01_11 } from './zhejiang-2025-01-11'
import { zhejiang2025_01_10 } from './zhejiang-2025-01-10'
import { zhejiang2025_01_09 } from './zhejiang-2025-01-09'
import { zhejiang2025_01_08 } from './zhejiang-2025-01-08'
import { zhejiang2025_01_07 } from './zhejiang-2025-01-07'
import { zhejiang2025_01_06 } from './zhejiang-2025-01-06'
import { zhejiang2025_01_05 } from './zhejiang-2025-01-05'
import { zhejiang2025_01_04 } from './zhejiang-2025-01-04'
import { zhejiang2025_01_03 } from './zhejiang-2025-01-03'
import { zhejiang2025_01_02 } from './zhejiang-2025-01-02'
import { zhejiang2025_01_01 } from './zhejiang-2025-01-01'
import { jiangsu2026_16 } from './jiangsu-2026-16'
import { jiangsu2026_15 } from './jiangsu-2026-15'
import { jiangsu2026_14 } from './jiangsu-2026-14'
import { jiangsu2026_13 } from './jiangsu-2026-13'
import { jiangsu2026_12 } from './jiangsu-2026-12'
import { jiangsu2026_11 } from './jiangsu-2026-11'
import { jiangsu2026_10 } from './jiangsu-2026-10'
import { jiangsu2026_09 } from './jiangsu-2026-09'
import { jiangsu2026_08 } from './jiangsu-2026-08'
import { jiangsu2026_07 } from './jiangsu-2026-07'
import { jiangsu2026_06 } from './jiangsu-2026-06'
import { jiangsu2026_05 } from './jiangsu-2026-05'
import { jiangsu2026_04 } from './jiangsu-2026-04'
import { jiangsu2026_03 } from './jiangsu-2026-03'
import { jiangsu2026_02 } from './jiangsu-2026-02'
import { jiangsu2026_01 } from './jiangsu-2026-01'
import { jiangsu2025_15 } from './jiangsu-2025-15'
import { jiangsu2025_14 } from './jiangsu-2025-14'
import { jiangsu2025_13 } from './jiangsu-2025-13'
import { jiangsu2025_12 } from './jiangsu-2025-12'
import { jiangsu2025_11 } from './jiangsu-2025-11'
import { jiangsu2025_10 } from './jiangsu-2025-10'
import { jiangsu2025_09 } from './jiangsu-2025-09'
import { jiangsu2025_08 } from './jiangsu-2025-08'
import { jiangsu2025_07 } from './jiangsu-2025-07'
import { jiangsu2025_06 } from './jiangsu-2025-06'
import { jiangsu2025_05 } from './jiangsu-2025-05'
import { jiangsu2025_04 } from './jiangsu-2025-04'
import { jiangsu2025_03 } from './jiangsu-2025-03'
import { jiangsu2025_02 } from './jiangsu-2025-02'
import { jiangsu2025_01 } from './jiangsu-2025-01'
import { guangdong2024_01 } from './guangdong-2024-01'
import { guangdong2024_02 } from './guangdong-2024-02'
import { guangdong2024_03 } from './guangdong-2024-03'
import { guangdong2024_04 } from './guangdong-2024-04'
import { guangdong2024_05 } from './guangdong-2024-05'
import { guangdong2024_06 } from './guangdong-2024-06'
import { guangdong2024_07 } from './guangdong-2024-07'
import { guangdong2024_08 } from './guangdong-2024-08'
import { guangdong2024_09 } from './guangdong-2024-09'
import { guangdong2024_10 } from './guangdong-2024-10'
import { guangdong2024_11 } from './guangdong-2024-11'
import { guangdong2024_12 } from './guangdong-2024-12'
import { guangdong2024_13 } from './guangdong-2024-13'
import { guangdong2024_14 } from './guangdong-2024-14'
import { guangdong2024_15 } from './guangdong-2024-15'
import { hunan2024_01 } from './hunan-2024-01'
import { hunan2024_02 } from './hunan-2024-02'
import { hunan2024_03 } from './hunan-2024-03'
import { hunan2024_04 } from './hunan-2024-04'
import { hunan2024_05 } from './hunan-2024-05'
import { hunan2024_06 } from './hunan-2024-06'
import { hunan2024_07 } from './hunan-2024-07'
import { hunan2024_08 } from './hunan-2024-08'
import { hunan2024_09 } from './hunan-2024-09'
import { hunan2024_10 } from './hunan-2024-10'
import { hunan2024_11 } from './hunan-2024-11'
import { hunan2024_12 } from './hunan-2024-12'
import { hunan2024_13 } from './hunan-2024-13'
import { hunan2024_14 } from './hunan-2024-14'
import { hunan2024_15 } from './hunan-2024-15'
import { shandong2024_01 } from './shandong-2024-01'
import { shandong2024_02 } from './shandong-2024-02'
import { shandong2024_03 } from './shandong-2024-03'
import { shandong2024_04 } from './shandong-2024-04'
import { shandong2024_05 } from './shandong-2024-05'
import { shandong2024_06 } from './shandong-2024-06'
import { shandong2024_07 } from './shandong-2024-07'
import { shandong2024_08 } from './shandong-2024-08'
import { shandong2024_09 } from './shandong-2024-09'
import { shandong2024_10 } from './shandong-2024-10'
import { shandong2024_11 } from './shandong-2024-11'
import { shandong2024_12 } from './shandong-2024-12'
import { shandong2024_13 } from './shandong-2024-13'
import { shandong2024_14 } from './shandong-2024-14'
import { shandong2024_15 } from './shandong-2024-15'
import { shandong2024_16 } from './shandong-2024-16'
import { shandong2024_17 } from './shandong-2024-17'
import { shandong2024_18 } from './shandong-2024-18'
import { jiangsu2024_01 } from './jiangsu-2024-01'
import { jiangsu2024_02 } from './jiangsu-2024-02'
import { jiangsu2024_03 } from './jiangsu-2024-03'
import { jiangsu2024_04 } from './jiangsu-2024-04'
import { jiangsu2024_05 } from './jiangsu-2024-05'
import { jiangsu2024_06 } from './jiangsu-2024-06'
import { jiangsu2024_07 } from './jiangsu-2024-07'
import { jiangsu2024_08 } from './jiangsu-2024-08'
import { jiangsu2024_09 } from './jiangsu-2024-09'
import { jiangsu2024_10 } from './jiangsu-2024-10'
import { jiangsu2024_11 } from './jiangsu-2024-11'
import { jiangsu2024_12 } from './jiangsu-2024-12'
import { jiangsu2024_13 } from './jiangsu-2024-13'
import { jiangsu2024_14 } from './jiangsu-2024-14'
import { jiangsu2024_15 } from './jiangsu-2024-15'
import { jiangsu2024_16 } from './jiangsu-2024-16'
import { sortWithHubeiFirst } from '@/utils/gaokao/gaokaoIndex'

export { PDF_ARCHIVE_CATALOG } from './archiveCatalog'

/** 默认首屏排序：湖北置顶 → 年份倒序 → 题号升序 */
export const GAOKAO_PROBLEMS: readonly GaokaoProblem[] = [
  hubei2026_15,
  hubei2026_14,
  hubei2026_13,
  hubei2026_12,
  hubei2026_11,
  hubei2026_10,
  hubei2026_09,
  hubei2026_08,
  hubei2026_07,
  hubei2026_06,
  hubei2026_05,
  hubei2026_04,
  hubei2026_03,
  hubei2026_02,
  hubei2026_01,
  hubei2025_15,
  hubei2025_14,
  hubei2025_13,
  hubei2025_12,
  hubei2025_11,
  hubei2025_10,
  hubei2025_09,
  hubei2025_08,
  hubei2025_07,
  hubei2025_06,
  hubei2025_05,
  hubei2025_04,
  hubei2025_03,
  hubei2025_02,
  hubei2025_01,
  hubei2024_15,
  hubei2024_14,
  hubei2024_13,
  hubei2024_12,
  hubei2024_11,
  hubei2024_10,
  hubei2024_09,
  hubei2024_08,
  hubei2024_07,
  hubei2024_06,
  hubei2024_05,
  hubei2024_04,
  hubei2024_03,
  hubei2024_02,
  hubei2024_01,
  hubei2023_15,
  hubei2023_14,
  hubei2023_13,
  hubei2023_12,
  hubei2023_11,
  hubei2023_10,
  hubei2023_09,
  hubei2023_08,
  hubei2023_07,
  hubei2023_06,
  hubei2023_05,
  hubei2023_04,
  hubei2023_03,
  hubei2023_02,
  hubei2023_01,
  hubei2022_16,
  hubei2022_15,
  hubei2022_14,
  hubei2021_16,
  hubei2021_15,
  hubei2021_14,
  guangdong2026_15,
  guangdong2026_14,
  guangdong2026_13,
  guangdong2026_12,
  guangdong2026_11,
  guangdong2026_10,
  guangdong2026_09,
  guangdong2026_08,
  guangdong2026_07,
  guangdong2026_06,
  guangdong2026_05,
  guangdong2026_04,
  guangdong2026_03,
  guangdong2026_02,
  guangdong2026_01,
  guangdong2025_15,
  guangdong2025_14,
  guangdong2025_13,
  guangdong2025_12,
  guangdong2025_11,
  guangdong2025_10,
  guangdong2025_09,
  guangdong2025_08,
  guangdong2025_07,
  guangdong2025_06,
  guangdong2025_05,
  guangdong2025_04,
  guangdong2025_03,
  guangdong2025_02,
  guangdong2025_01,
  hunan2026_15,
  hunan2026_14,
  hunan2026_13,
  hunan2026_12,
  hunan2026_11,
  hunan2026_10,
  hunan2026_09,
  hunan2026_08,
  hunan2026_07,
  hunan2026_06,
  hunan2026_05,
  hunan2026_04,
  hunan2026_03,
  hunan2026_02,
  hunan2026_01,
  hunan2025_15,
  hunan2025_14,
  hunan2025_13,
  hunan2025_12,
  hunan2025_11,
  hunan2025_10,
  hunan2025_09,
  hunan2025_08,
  hunan2025_07,
  hunan2025_06,
  hunan2025_05,
  hunan2025_04,
  hunan2025_03,
  hunan2025_02,
  hunan2025_01,
  shandong2026_18,
  shandong2026_17,
  shandong2026_16,
  shandong2026_15,
  shandong2026_14,
  shandong2026_13,
  shandong2026_12,
  shandong2026_11,
  shandong2026_10,
  shandong2026_09,
  shandong2026_08,
  shandong2026_07,
  shandong2026_06,
  shandong2026_05,
  shandong2026_04,
  shandong2026_03,
  shandong2026_02,
  shandong2026_01,
  shandong2025_18,
  shandong2025_17,
  shandong2025_16,
  shandong2025_15,
  shandong2025_14,
  shandong2025_13,
  shandong2025_12,
  shandong2025_11,
  shandong2025_10,
  shandong2025_09,
  shandong2025_08,
  shandong2025_07,
  shandong2025_06,
  shandong2025_05,
  shandong2025_04,
  shandong2025_03,
  shandong2025_02,
  shandong2025_01,
  zhejiang2025_06_18,
  zhejiang2025_06_17,
  zhejiang2025_06_16,
  zhejiang2025_06_15,
  zhejiang2025_06_14,
  zhejiang2025_06_13,
  zhejiang2025_06_12,
  zhejiang2025_06_11,
  zhejiang2025_06_10,
  zhejiang2025_06_09,
  zhejiang2025_06_08,
  zhejiang2025_06_07,
  zhejiang2025_06_06,
  zhejiang2025_06_05,
  zhejiang2025_06_04,
  zhejiang2025_06_03,
  zhejiang2025_06_02,
  zhejiang2025_06_01,
  zhejiang2025_01_20,
  zhejiang2025_01_19,
  zhejiang2025_01_18,
  zhejiang2025_01_17,
  zhejiang2025_01_16,
  zhejiang2025_01_15,
  zhejiang2025_01_14,
  zhejiang2025_01_13,
  zhejiang2025_01_12,
  zhejiang2025_01_11,
  zhejiang2025_01_10,
  zhejiang2025_01_09,
  zhejiang2025_01_08,
  zhejiang2025_01_07,
  zhejiang2025_01_06,
  zhejiang2025_01_05,
  zhejiang2025_01_04,
  zhejiang2025_01_03,
  zhejiang2025_01_02,
  zhejiang2025_01_01,
  jiangsu2026_16,
  jiangsu2026_15,
  jiangsu2026_14,
  jiangsu2026_13,
  jiangsu2026_12,
  jiangsu2026_11,
  jiangsu2026_10,
  jiangsu2026_09,
  jiangsu2026_08,
  jiangsu2026_07,
  jiangsu2026_06,
  jiangsu2026_05,
  jiangsu2026_04,
  jiangsu2026_03,
  jiangsu2026_02,
  jiangsu2026_01,
  jiangsu2025_15,
  jiangsu2025_14,
  jiangsu2025_13,
  jiangsu2025_12,
  jiangsu2025_11,
  jiangsu2025_10,
  jiangsu2025_09,
  jiangsu2025_08,
  jiangsu2025_07,
  jiangsu2025_06,
  jiangsu2025_05,
  jiangsu2025_04,
  jiangsu2025_03,
  jiangsu2025_02,
  jiangsu2025_01,

  guangdong2024_01,
  guangdong2024_02,
  guangdong2024_03,
  guangdong2024_04,
  guangdong2024_05,
  guangdong2024_06,
  guangdong2024_07,
  guangdong2024_08,
  guangdong2024_09,
  guangdong2024_10,
  guangdong2024_11,
  guangdong2024_12,
  guangdong2024_13,
  guangdong2024_14,
  guangdong2024_15,

  hunan2024_01,
  hunan2024_02,
  hunan2024_03,
  hunan2024_04,
  hunan2024_05,
  hunan2024_06,
  hunan2024_07,
  hunan2024_08,
  hunan2024_09,
  hunan2024_10,
  hunan2024_11,
  hunan2024_12,
  hunan2024_13,
  hunan2024_14,
  hunan2024_15,

  shandong2024_01,
  shandong2024_02,
  shandong2024_03,
  shandong2024_04,
  shandong2024_05,
  shandong2024_06,
  shandong2024_07,
  shandong2024_08,
  shandong2024_09,
  shandong2024_10,
  shandong2024_11,
  shandong2024_12,
  shandong2024_13,
  shandong2024_14,
  shandong2024_15,
  shandong2024_16,
  shandong2024_17,
  shandong2024_18,

  jiangsu2024_01,
  jiangsu2024_02,
  jiangsu2024_03,
  jiangsu2024_04,
  jiangsu2024_05,
  jiangsu2024_06,
  jiangsu2024_07,
  jiangsu2024_08,
  jiangsu2024_09,
  jiangsu2024_10,
  jiangsu2024_11,
  jiangsu2024_12,
  jiangsu2024_13,
  jiangsu2024_14,
  jiangsu2024_15,
  jiangsu2024_16,
].sort(sortWithHubeiFirst)

export const DEFAULT_GAOKAO_PROBLEM_ID = GAOKAO_PROBLEMS[0].id

export const gaokaoProblemIndex: Readonly<Record<string, GaokaoProblem>> =
  Object.fromEntries(GAOKAO_PROBLEMS.map((p) => [p.id, p]))

export function getGaokaoProblemById(id: string): GaokaoProblem | undefined {
  return gaokaoProblemIndex[id]
}

export function getGaokaoProblemsByKnowledgeId(
  knowledgeId: string,
): GaokaoProblem[] {
  return GAOKAO_PROBLEMS.filter((p) => p.knowledgeIds.includes(knowledgeId))
}
