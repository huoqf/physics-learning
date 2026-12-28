import React from 'react'
import {
  Prob2026Hubei07Diagram,
  Prob2026Hubei08Diagram,
  Prob2026Hubei09Diagram,
  Prob2026Hubei10Diagram,
  Prob2026Hubei11Diagram,
  Prob2026Hubei12Diagram,
  Prob2026Hubei13Diagram,
  Prob2026Hubei14Diagram,
  Prob2026Hubei15Diagram,
  Prob2026Hubei04Diagram,
  Prob2026Hubei05Diagram,
  Prob2025Hubei15Diagram,
  Prob2025Hubei14Diagram,
  Prob2025Hubei13Diagram,
  Prob2024Hubei15Diagram,
  Prob2024Hubei14Diagram,
  Prob2024Hubei13Diagram,
  Prob2023Hubei15Diagram,
  Prob2023Hubei14Diagram,
  Prob2023Hubei13Diagram,
  Prob2022Hubei16Diagram,
  Prob2022Hubei15Diagram,
  Prob2022Hubei14Diagram,
  Prob2021Hubei16Diagram,
  Prob2021Hubei15Diagram,
  Prob2021Hubei14Diagram,
  Prob2026Guangdong15Diagram,
  type ProblemDiagramProps,
} from './GaokaoProblemDiagrams'

export type { ProblemDiagramProps }

/**
 * 高考物理真题纯净矢量示意图注册表
 * 所有示意图均为纯题干态（不含解题受力分解、轨迹与辅助线）。
 */
export const problemDiagramRegistry: Record<string, React.FC<ProblemDiagramProps>> = {
  'prob-2026-hubei-15': Prob2026Hubei15Diagram,
  'prob-2026-hubei-14': Prob2026Hubei14Diagram,
  'prob-2026-hubei-13': Prob2026Hubei13Diagram,
  'prob-2026-hubei-12': Prob2026Hubei12Diagram,
  'prob-2026-hubei-11': Prob2026Hubei11Diagram,
  'prob-2026-hubei-10': Prob2026Hubei10Diagram,
  'prob-2026-hubei-09': Prob2026Hubei09Diagram,
  'prob-2026-hubei-08': Prob2026Hubei08Diagram,
  'prob-2026-hubei-07': Prob2026Hubei07Diagram,
  'prob-2026-hubei-05': Prob2026Hubei05Diagram,
  'prob-2026-hubei-04': Prob2026Hubei04Diagram,
  'prob-2025-hubei-15': Prob2025Hubei15Diagram,
  'prob-2025-hubei-14': Prob2025Hubei14Diagram,
  'prob-2025-hubei-13': Prob2025Hubei13Diagram,
  'prob-2024-hubei-15': Prob2024Hubei15Diagram,
  'prob-2024-hubei-14': Prob2024Hubei14Diagram,
  'prob-2024-hubei-13': Prob2024Hubei13Diagram,
  'prob-2023-hubei-15': Prob2023Hubei15Diagram,
  'prob-2023-hubei-14': Prob2023Hubei14Diagram,
  'prob-2023-hubei-13': Prob2023Hubei13Diagram,
  'prob-2022-hubei-16': Prob2022Hubei16Diagram,
  'prob-2022-hubei-15': Prob2022Hubei15Diagram,
  'prob-2022-hubei-14': Prob2022Hubei14Diagram,
  'prob-2021-hubei-16': Prob2021Hubei16Diagram,
  'prob-2021-hubei-15': Prob2021Hubei15Diagram,
  'prob-2021-hubei-14': Prob2021Hubei14Diagram,
  'prob-2026-guangdong-15': Prob2026Guangdong15Diagram,
}

export function getProblemDiagram(
  diagramId: string,
): React.FC<ProblemDiagramProps> | undefined {
  return problemDiagramRegistry[diagramId]
}
