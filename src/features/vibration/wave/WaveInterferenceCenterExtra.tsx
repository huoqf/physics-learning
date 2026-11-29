import { useMemo, useId } from 'react'
import { useAnimationStore } from '@/stores'
import { useShallow } from 'zustand/react/shallow'
import { BasePhysicsChart, ChartCursor, ChartLine, useChartContext } from '@/components/Chart'
import { Card } from '@/components/UI'
import { CANVAS_COLORS, PHYSICS_COLORS, SCENE_COLORS, WAVE_COLORS } from '@/theme/physics'
import {
  computeProbeSuperposition,
  computeTwoSourceScreenIntensity,
  computeWavePeriod,
  WAVE_INTERFERENCE_SCENE_DEFAULTS,
  type ProbeSuperpositionResult,
} from '@/physics/wave'

function InterferenceStrips({
  a,
  lambda,
  screenDistance,
  yMax,
  phaseDiff,
  ampRatio,
  isCoherent,
}: {
  a: number
  lambda: number
  screenDistance: number
  yMax: number
  phaseDiff: number
  ampRatio: number
  isCoherent: boolean
}) {
  const ctx = useChartContext()
  const gradientId = useId()

  const stops = useMemo(() => {
    const list = []
    const nStops = 60
    const avgI = (1 + ampRatio * ampRatio) / ((1 + ampRatio) * (1 + ampRatio))
    for (let i = 0; i <= nStops; i++) {
      const pct = (i / nStops) * 100
      const yVal = -yMax + (2 * yMax * i) / nStops
      const I = isCoherent
        ? computeTwoSourceScreenIntensity(yVal, a, lambda, screenDistance, 1, phaseDiff, ampRatio)
        : avgI
      list.push(
        <stop
          key={i}
          offset={`${pct}%`}
          stopColor={WAVE_COLORS.waveform}
          stopOpacity={Math.max(0, Math.min(1, I))}
        />,
      )
    }
    return list
  }, [a, lambda, yMax, screenDistance, phaseDiff, ampRatio, isCoherent])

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

function AmplitudeEnvelopeLines({ amplitude }: { amplitude: number }) {
  const ctx = useChartContext()
  if (!ctx || amplitude <= 0) return null
  const { toSvgY, plotOrigin, plotSize } = ctx
  const yTop = toSvgY(amplitude)
  const yBot = toSvgY(-amplitude)
  return (
    <g opacity={0.65}>
      <line
        x1={plotOrigin.x}
        y1={yTop}
        x2={plotOrigin.x + plotSize.width}
        y2={yTop}
        stroke={WAVE_COLORS.antinodePoint}
        strokeWidth={1}
        strokeDasharray="4 4"
      />
      <line
        x1={plotOrigin.x}
        y1={yBot}
        x2={plotOrigin.x + plotSize.width}
        y2={yBot}
        stroke={WAVE_COLORS.antinodePoint}
        strokeWidth={1}
        strokeDasharray="4 4"
      />
    </g>
  )
}

function conditionBadge(cond: ProbeSuperpositionResult['condition']): { text: string; color: string } {
  switch (cond) {
    case 'constructive':
      return { text: '加强点 (A合 = A₁+A₂)', color: WAVE_COLORS.antinodePoint }
    case 'destructive':
      return { text: '减弱点 (A合 = |A₁−A₂|)', color: WAVE_COLORS.nodePoint }
    case 'incoherent':
      return { text: '非相干 (合振幅不稳定)', color: WAVE_COLORS.waveformB }
    default:
      return { text: '中间态叠加', color: CANVAS_COLORS.labelTextLight }
  }
}

export default function WaveInterferenceCenterExtra() {
  const { params, time } = useAnimationStore(
    useShallow((s) => ({
      params: s.params,
      time: s.time,
    })),
  )

  const chartMode = params.chartMode ?? 0
  const phaseMode = params.phaseMode ?? 0
  const a_cm = params.a ?? 12
  const lambda_cm = params.lambda ?? 5
  const A1 = params.A1 ?? 1.0
  const A2 = params.A2 ?? 1.0
  const freqRatio = params.freqRatio ?? 1.0

  const {
    sourceX,
    screenDistance,
    waveSpeed,
    defaultProbeX,
    defaultProbeY,
  } = WAVE_INTERFERENCE_SCENE_DEFAULTS

  const a = a_cm / 100
  const lambda = lambda_cm / 100
  const phaseDiff = phaseMode === 1 ? Math.PI : 0
  const isCoherent = Math.abs(freqRatio - 1) < 1e-4

  const probePhys = useMemo(() => {
    const rawX = (params.probeX ?? defaultProbeX * 100) / 100
    const rawY = (params.probeY ?? defaultProbeY * 100) / 100
    return {
      x: Math.max(0.22, Math.min(1.06, rawX)),
      y: Math.max(-0.78, Math.min(0.78, rawY)),
    }
  }, [params.probeX, params.probeY, defaultProbeX, defaultProbeY])

  const fieldParams = useMemo(
    () => ({
      source1: { x: sourceX, y: a / 2 },
      source2: { x: sourceX, y: -a / 2 },
      wavelength: lambda,
      amplitude: A1,
      amplitude2: A2,
      waveSpeed,
      phaseDiff,
      freqRatio,
    }),
    [sourceX, a, lambda, A1, A2, waveSpeed, phaseDiff, freqRatio],
  )

  // ─── 模式 0: 探针 P 叠加振动 y(t) 图 ───────────────────────────────────
  const T1 = computeWavePeriod(waveSpeed / Math.max(lambda, 1e-6))
  const tWindow = Math.max(0.24, 4 * T1)
  const tStart = Math.max(0, time - 0.75 * tWindow)
  const tEnd = tStart + tWindow
  const yLim = Math.max(1.0, (A1 + A2) * 1.15)

  const probeNow = useMemo(
    () => computeProbeSuperposition(probePhys, time, fieldParams),
    [probePhys, time, fieldParams],
  )

  const waveTimeSeries = useMemo(() => {
    const p1Pts: { x: number; y: number }[] = []
    const p2Pts: { x: number; y: number }[] = []
    const sumPts: { x: number; y: number }[] = []
    const steps = 150
    for (let i = 0; i <= steps; i++) {
      const tSample = tStart + ((tEnd - tStart) * i) / steps
      const res = computeProbeSuperposition(probePhys, tSample, fieldParams)
      p1Pts.push({ x: tSample, y: res.y1 })
      p2Pts.push({ x: tSample, y: res.y2 })
      sumPts.push({ x: tSample, y: res.yTotal })
    }
    return { p1Pts, p2Pts, sumPts }
  }, [tStart, tEnd, probePhys, fieldParams])

  // ─── 模式 1: 接收屏相对强度分布 I(y) ─────────────────────────────────────
  const yMax = 0.55
  const ampRatio = A2 / Math.max(A1, 1e-6)
  const screenPoints = useMemo(() => {
    const pts: { x: number; y: number }[] = []
    const steps = 140
    const avgI = (1 + ampRatio * ampRatio) / ((1 + ampRatio) * (1 + ampRatio))
    for (let i = 0; i <= steps; i++) {
      const yPos = -yMax + (2 * yMax * i) / steps
      const intensity = isCoherent
        ? computeTwoSourceScreenIntensity(yPos, a, lambda, screenDistance, 1, phaseDiff, ampRatio)
        : avgI
      pts.push({ x: yPos, y: intensity })
    }
    return pts
  }, [a, lambda, screenDistance, phaseDiff, ampRatio, isCoherent])

  const badge = conditionBadge(probeNow.condition)

  if (chartMode === 1) {
    return (
      <div className="w-full h-full p-3 flex flex-col gap-2 bg-neutral-50/50 min-h-0">
        <div className="flex justify-between items-center px-1">
          <span className="text-xs font-semibold text-neutral-600">双源干涉屏强 I(y) & 条纹</span>
          <span className="text-[11px] font-medium" style={{ color: WAVE_COLORS.antinodePoint }}>
            {isCoherent ? (phaseMode === 1 ? '反相: 中央为暗纹' : '同相: 中央为亮纹') : '非相干: 无稳定条纹'}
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
            <InterferenceStrips
              a={a}
              lambda={lambda}
              screenDistance={screenDistance}
              yMax={yMax}
              phaseDiff={phaseDiff}
              ampRatio={ampRatio}
              isCoherent={isCoherent}
            />
            <ChartLine points={screenPoints} color={PHYSICS_COLORS.waveform} strokeWidth={2.5} />
          </BasePhysicsChart>
        </Card>
      </div>
    )
  }

  return (
    <div className="w-full h-full p-3 flex flex-col gap-2 bg-neutral-50/50 min-h-0">
      <div className="flex justify-between items-center px-1 gap-2">
        <span className="text-xs font-semibold text-neutral-600">探针 P 叠加振动 y(t)</span>
        <span className="text-[11px] font-medium" style={{ color: badge.color }}>
          {badge.text}
        </span>
      </div>
      <div className="flex items-center gap-3 px-1 text-[11px] text-neutral-500">
        <span className="inline-flex items-center gap-1">
          <span className="inline-block w-3 border-t-2 border-dashed" style={{ borderColor: WAVE_COLORS.waveform }} />
          y₁(S₁)
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="inline-block w-3 border-t-2 border-dashed" style={{ borderColor: WAVE_COLORS.waveformB }} />
          y₂(S₂)
        </span>
        <span className="inline-flex items-center gap-1 font-medium text-neutral-700">
          <span className="inline-block w-3 border-t-2" style={{ borderColor: WAVE_COLORS.antinodePoint }} />
          y合 = y₁+y₂
        </span>
      </div>
      <Card className="flex-1 min-h-0 p-2">
        <BasePhysicsChart
          xDomain={[tStart, tEnd]}
          yDomain={[-yLim, yLim]}
          yBaseline={0}
          xLabel="时间 t (s)"
          yLabel="位移 y (cm)"
          variant="mini"
        >
          {probeNow.isCoherent && (
            <AmplitudeEnvelopeLines amplitude={probeNow.resultantAmplitude} />
          )}
          <ChartLine
            points={waveTimeSeries.p1Pts}
            color={WAVE_COLORS.waveform}
            strokeWidth={1.5}
            dash={[4, 3]}
            opacity={0.75}
          />
          <ChartLine
            points={waveTimeSeries.p2Pts}
            color={WAVE_COLORS.waveformB}
            strokeWidth={1.5}
            dash={[4, 3]}
            opacity={0.75}
          />
          <ChartLine
            points={waveTimeSeries.sumPts}
            color={WAVE_COLORS.antinodePoint}
            strokeWidth={2.5}
          />
          <ChartCursor
            x={time}
            dataPoints={[
              { y: probeNow.yTotal, label: 'y合', series: 'warm', color: WAVE_COLORS.antinodePoint },
              { y: probeNow.y1, label: 'y₁', series: 'primary', color: WAVE_COLORS.waveform },
              { y: probeNow.y2, label: 'y₂', series: 'accent', color: WAVE_COLORS.waveformB },
            ]}
            formatValue={(v) => v.toFixed(2)}
          />
        </BasePhysicsChart>
      </Card>
    </div>
  )
}
