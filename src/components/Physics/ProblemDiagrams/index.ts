import React from 'react'
import {
  Prob2026Hubei15Diagram,
  Prob2025Hubei15Diagram,
  Prob2025Hubei14Diagram,
  Prob2024Hubei15Diagram,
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
  'prob-2025-hubei-15': Prob2025Hubei15Diagram,
  'prob-2025-hubei-14': Prob2025Hubei14Diagram,
  'prob-2024-hubei-15': Prob2024Hubei15Diagram,
  'prob-2026-guangdong-15': Prob2026Guangdong15Diagram,
}

export function getProblemDiagram(
  diagramId: string,
): React.FC<ProblemDiagramProps> | undefined {
  return problemDiagramRegistry[diagramId]
}
