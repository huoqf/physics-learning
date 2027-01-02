import React from 'react'
import {
  Prob2023Hubei15Diagram,
  Prob2023Hubei14Diagram,
  Prob2023Hubei13Diagram,
  Prob2023Hubei12Diagram,
  Prob2023Hubei11Diagram,
  Prob2023Hubei10Diagram,
  Prob2023Hubei09Diagram,
  Prob2023Hubei08Diagram,
  Prob2023Hubei07Diagram,
  Prob2023Hubei06Diagram,
  Prob2023Hubei05Diagram,
  Prob2023Hubei02Diagram,
  Prob2023Hubei01Diagram,
  Prob2022Hubei16Diagram,
  Prob2022Hubei15Diagram,
  Prob2022Hubei14Diagram,
  Prob2021Hubei16Diagram,
  Prob2021Hubei15Diagram,
  Prob2021Hubei14Diagram,
  type ProblemDiagramProps,
} from './GaokaoProblemDiagrams'
import { prob2024ExtractedRegistry } from './Gaokao2024ExtractedDiagrams'
import { prob2025ExtractedRegistry } from './Gaokao2025ExtractedDiagrams'
import { prob2026ExtractedRegistry } from './Gaokao2026ExtractedDiagrams'

export type { ProblemDiagramProps }

/**
 * 高考物理真题纯净题干示意图注册表
 * - 2024–2026 全部 17 套教师版 PDF 卷：采用零水印 PDF 原图提取件（见 Gaokao2024/2025/2026ExtractedDiagrams.tsx）
 * - 2021–2023 湖北卷（.doc/.docx 原卷）：保留精修手绘矢量 SVG（见 GaokaoProblemDiagrams.tsx）
 */
export const problemDiagramRegistry: Record<string, React.FC<ProblemDiagramProps>> = {
  // 2021–2023 湖北（.doc / .docx 原卷手绘矢量 SVG）
  'prob-2023-hubei-15': Prob2023Hubei15Diagram,
  'prob-2023-hubei-14': Prob2023Hubei14Diagram,
  'prob-2023-hubei-13': Prob2023Hubei13Diagram,
  'prob-2023-hubei-12': Prob2023Hubei12Diagram,
  'prob-2023-hubei-11': Prob2023Hubei11Diagram,
  'prob-2023-hubei-10': Prob2023Hubei10Diagram,
  'prob-2023-hubei-09': Prob2023Hubei09Diagram,
  'prob-2023-hubei-08': Prob2023Hubei08Diagram,
  'prob-2023-hubei-07': Prob2023Hubei07Diagram,
  'prob-2023-hubei-06': Prob2023Hubei06Diagram,
  'prob-2023-hubei-05': Prob2023Hubei05Diagram,
  'prob-2023-hubei-02': Prob2023Hubei02Diagram,
  'prob-2023-hubei-01': Prob2023Hubei01Diagram,
  'prob-2022-hubei-16': Prob2022Hubei16Diagram,
  'prob-2022-hubei-15': Prob2022Hubei15Diagram,
  'prob-2022-hubei-14': Prob2022Hubei14Diagram,
  'prob-2021-hubei-16': Prob2021Hubei16Diagram,
  'prob-2021-hubei-15': Prob2021Hubei15Diagram,
  'prob-2021-hubei-14': Prob2021Hubei14Diagram,
  // 2024–2026 教师版 PDF 原图提取件（17 卷）
  ...prob2024ExtractedRegistry,
  ...prob2025ExtractedRegistry,
  ...prob2026ExtractedRegistry,
}

export function getProblemDiagram(
  diagramId: string,
): React.FC<ProblemDiagramProps> | undefined {
  return problemDiagramRegistry[diagramId]
}
