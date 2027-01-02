/**
 * @file src/components/Physics/ProblemDiagrams/extractedDiagramFactory.tsx
 * @description 教师版 PDF 原图提取件的公共排版渲染工厂。
 * 支持多行自适应排布与智能行高上限，防止多行组合图竖向超高霸屏。
 * 严格遵守项目规范：零硬编码 hex 颜色（使用 theme TOKENS）。
 */

import React from 'react'
import { colors } from '@/theme'
import type { ProblemDiagramProps } from './GaokaoProblemDiagrams'

export interface ExtractedDiagramItem {
  readonly src: string
  readonly w: number
  readonly h: number
  readonly label?: string
}

export interface ExtractedSpec {
  readonly title: string
  readonly items: readonly ExtractedDiagramItem[]
  readonly rows: readonly (readonly number[])[]
  readonly maxRowH?: number
}

const W = 560
const GAP = 14
const LABEL_H = 20

/**
 * 依据行数自适应限制单行最大高度，避免 2/3 行组合图在 560px 宽容器下竖向超过 520px。
 */
export function makeExtractedDiagram(spec: ExtractedSpec): React.FC<ProblemDiagramProps> {
  return function ExtractedDiagram() {
    const defaultMaxH =
      spec.maxRowH ?? (spec.rows.length >= 3 ? 160 : spec.rows.length === 2 ? 225 : 290)
    const rowHeights = spec.rows.map((idxs) => {
      const aspect = idxs.reduce((s, i) => s + spec.items[i].w / spec.items[i].h, 0)
      return Math.min(defaultMaxH, (W - GAP * (idxs.length - 1)) / aspect)
    })
    const rowLabelPad = spec.rows.map((idxs) => (idxs.some((i) => spec.items[i].label) ? LABEL_H : 0))
    const heights = spec.rows.map((_, r) => rowHeights[r] + rowLabelPad[r])
    const H = heights.reduce((a, b) => a + b, 0) + GAP * (spec.rows.length - 1)
    let y = 0

    return (
      <svg
        role="img"
        aria-label={spec.title}
        viewBox={`0 0 ${W} ${H}`}
        className="mx-auto block w-full max-w-[560px] select-none"
      >
        <title>{spec.title}</title>
        {spec.rows.map((idxs, r) => {
          const rh = rowHeights[r]
          const totalW =
            idxs.reduce((s, i) => s + spec.items[i].w * (rh / spec.items[i].h), 0) +
            GAP * (idxs.length - 1)
          let x = (W - totalW) / 2
          const top = y + rowLabelPad[r]
          const nodes = idxs.map((i, k) => {
            const it = spec.items[i]
            const w = it.w * (rh / it.h)
            const node = (
              <g key={`${r}-${k}`}>
                {it.label && (
                  <text
                    x={x + w / 2}
                    y={top - 6}
                    textAnchor="middle"
                    fontSize={13}
                    fill={colors.neutral[700]}
                  >
                    {it.label}
                  </text>
                )}
                <image href={it.src} x={x} y={top} width={w} height={rh} />
              </g>
            )
            x += w + GAP
            return node
          })
          y += heights[r] + GAP
          return <g key={r}>{nodes}</g>
        })}
      </svg>
    )
  }
}
