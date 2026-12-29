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
import { hubei2022_16 } from './hubei-2022-16'
import { hubei2022_15 } from './hubei-2022-15'
import { hubei2022_14 } from './hubei-2022-14'
import { hubei2021_16 } from './hubei-2021-16'
import { hubei2021_15 } from './hubei-2021-15'
import { hubei2021_14 } from './hubei-2021-14'
import { guangdong2026_15 } from './guangdong-2026-15'
import { guangdong2026_14 } from './guangdong-2026-14'
import { guangdong2026_13 } from './guangdong-2026-13'
import { hunan2026_15 } from './hunan-2026-15'
import { hunan2026_14 } from './hunan-2026-14'
import { hunan2026_13 } from './hunan-2026-13'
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
  hubei2022_16,
  hubei2022_15,
  hubei2022_14,
  hubei2021_16,
  hubei2021_15,
  hubei2021_14,
  guangdong2026_15,
  guangdong2026_14,
  guangdong2026_13,
  hunan2026_15,
  hunan2026_14,
  hunan2026_13,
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
