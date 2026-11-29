import { useMemo, useId } from 'react'
import { useAnimationStore } from '@/stores'
import { useShallow } from 'zustand/react/shallow'
import { BasePhysicsChart, ChartLine, useChartContext } from '@/components/Chart'
import { Card } from '@/components/UI'
import { CANVAS_COLORS, PHYSICS_COLORS, SCENE_COLORS, WAVE_COLORS, withAlpha } from '@/theme/physics'
import {
  computeObstacleScreenIntensity,
  computeSingleSlitIntensity,
  getDiffractionRegime,
  WAVE_DIFFRACTION_SCENE_DEFAULTS,
} from '@/physics/wave'

function GeometricProjectionBand({ d }: { d: number }) {
  const ctx = useChartContext()
  if (!ctx) return null
  const { toSvgX, plotOrigin, plotSize } = ctx
  const xLeft = Math.max(plotOrigin.x, toSvgX(-d / 2))
  const xRight = Math.min(plotOrigin.x + plotSize.width, toSvgX(d / 2))
  const width = Math.max(0, xRight - xLeft)
  if (width <= 0) return null

  return (
    <rect
      x={xLeft}
      y={plotOrigin.y}
      width={width}
      height={plotSize.height}
      fill={withAlpha(CANVAS_COLORS.axis, 0.2)}
    />
  )
}

function DiffractionStrips({
  mode,
  d,
  lambda,
  screenDistance,
  yMax,
}: {
  mode: 0 | 1
  d: number
  lambda: number
  screenDistance: number
  yMax: number
}) {
  const ctx = useChartContext()
  const gradientId = useId()

  const stops = useMemo(() => {
    const list = []
    const nStops = 60
    for (let i = 0; i <= nStops; i++) {
      const pct = (i / nStops) * 100
      const yVal = -yMax + (2 * yMax * i) / nStops
      const I =
        mode === 1
          ? computeObstacleScreenIntensity(yVal, d, lambda, screenDistance, 1)
          : computeSingleSlitIntensity(yVal, d, lambda, screenDistance, 1)
      const clampedI = Math.max(0, Math.min(1, I))
      list.push(
        <stop
          key={i}
          offset={`${pct}%`}
          stopColor={WAVE_COLORS.waveform}
          stopOpacity={clampedI}
        />,
      )
    }
    return list
  }, [mode, d, lambda, yMax, screenDistance])

  if (!ctx) return null
  const { toSvgX, plotOrigin, plotSize } = ctx

  const xStart = toSvgX(-yMax)
  const xEnd = toSvgX(yMax)
  const stripWidth = Math.max(0, xEnd - xStart)

  const heightVal = 14
  const yPos = plotOrigin.y + plotSize.height - heightVal

  return (
    <g opacity={0.8}>
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
          {stops}
        </linearGradient>
      </defs>
      <rect
        x={xStart}
        y={yPos}
        width={stripWidth}
        height={heightVal}
        fill={SCENE_COLORS.darkScreen.pitch}
        rx={1}
      />
      <rect
        x={xStart}
        y={yPos}
        width={stripWidth}
        height={heightVal}
        fill={`url(#${gradientId})`}
        rx={1}
      />
      <rect
        x={xStart}
        y={yPos}
        width={stripWidth}
        height={heightVal}
        fill="none"
        stroke={CANVAS_COLORS.grid}
        strokeWidth={1}
        rx={1}
      />
    </g>
  )
}

export default function WaveDiffractionCenterExtra() {
  const { params } = useAnimationStore(
    useShallow((s) => ({
      params: s.params,
    })),
  )

  const mode: 0 | 1 = (params.mode ?? 0) === 1 ? 1 : 0
  const d_cm = params.d ?? 8
  const lambda_cm = params.lambda ?? 4
  const d = d_cm / 100
  const lambda = lambda_cm / 100
  const screenDistance = WAVE_DIFFRACTION_SCENE_DEFAULTS.screenDistance
  const yMax = 0.6

  const points = useMemo(() => {
    const pts: { x: number; y: number }[] = []
    const steps = 120
    for (let i = 0; i <= steps; i++) {
      const yPos = -yMax + (2 * yMax * i) / steps
      const intensity =
        mode === 1
          ? computeObstacleScreenIntensity(yPos, d, lambda, screenDistance, 1)
          : computeSingleSlitIntensity(yPos, d, lambda, screenDistance, 1)
      pts.push({ x: yPos, y: intensity })
    }
    return pts
  }, [mode, d, lambda, screenDistance])

  const ratio = d / Math.max(lambda, 1e-12)
  const regime = getDiffractionRegime(d, lambda)

  return (
    <div className="w-full h-full p-3 flex flex-col gap-2 bg-neutral-50/50 min-h-0">
      <div className="flex justify-between items-center px-1">
        <span className="text-xs font-semibold text-neutral-600">
          {mode === 1 ? '障碍物屏强 I(y) & 阴影对照' : '单缝屏强 I(y) & 几何投影对照'}
        </span>
        <span className="text-[11px] font-medium text-neutral-500">
          {`d/λ = ${ratio.toFixed(2)} · ${regime.label}`}
        </span>
      </div>
      <Card className="flex-1 min-h-0 p-2">
        <BasePhysicsChart
          xDomain={[-yMax, yMax]}
          yDomain={[0, 1.08]}
          xLabel="屏上位置 y (m)"
          yLabel="相对强度 I/I₀"
          variant="mini"
        >
          <GeometricProjectionBand d={d} />
          <DiffractionStrips
            mode={mode}
            d={d}
            lambda={lambda}
            screenDistance={screenDistance}
            yMax={yMax}
          />
          <ChartLine points={points} color={PHYSICS_COLORS.waveform} strokeWidth={2.5} />
        </BasePhysicsChart>
      </Card>
    </div>
  )
}
