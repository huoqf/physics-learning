import { useCallback, useEffect, useMemo, useRef, type PointerEvent as ReactPointerEvent, type RefObject } from 'react'
import { useSceneScale } from '@/hooks'
import type { ViewportInfo } from '@/utils/useViewport'
import type { CanvasPreset } from '@/hooks/useAnimationViewport'
import { worldToDesign } from '@/scene'
import { CANVAS_COLORS, WAVE_COLORS } from '@/theme/physics'
import { hexToRgb, useViewportPointer } from '@/utils'
import {
  computeLineInterferenceCounts,
  computeProbeSuperposition,
  computeWavefrontIntersections,
  computeWavefrontRadii,
  sampleTwoSourceField,
  WAVE_INTERFERENCE_SCENE_DEFAULTS,
  type TwoSourceParams,
  type WavefrontIntersection,
} from '@/physics/wave'

const FIELD_COLS = 96
const FIELD_ROWS = 144
const REF_AMPLITUDE = 2.6

export interface InterferenceHyperbola {
  delta: number
  kind: 'constructive' | 'destructive'
  isCentral: boolean
  pathD: string
  linePointDesign: { px: number; py: number }
}

export interface UseWaveInterferencePhysicsOptions {
  params: Record<string, number>
  time: number
  vp: ViewportInfo
  preset: CanvasPreset
  cssW: number
  cssH: number
  setupFrame: () => CanvasRenderingContext2D | null
  svgRef: RefObject<SVGSVGElement | null>
  patchParams: (partial: Record<string, number>) => void
}

export function useWaveInterferencePhysics({
  params,
  time,
  vp,
  preset,
  cssW,
  cssH,
  setupFrame,
  svgRef,
  patchParams,
}: UseWaveInterferencePhysicsOptions) {
  const viewMode = params.viewMode ?? 2 // 0: 波场云图, 1: 波峰波谷, 2: 叠加双显
  const phaseMode = params.phaseMode ?? 0 // 0: 同相, 1: 反相
  const chartMode = params.chartMode ?? 0 // 0: P点振动图, 1: 屏强分布
  const a_cm = params.a ?? 12
  const lambda_cm = params.lambda ?? 5
  const A1 = params.A1 ?? 1.0
  const A2 = params.A2 ?? 1.0
  const freqRatio = params.freqRatio ?? 1.0
  const showNodes = (params.showNodes ?? 1) === 1
  const showProbe = (params.showProbe ?? 1) === 1

  const {
    sourceX,
    screenDistance,
    waveSpeed,
    worldWidth,
    worldHeight,
    defaultProbeX,
    defaultProbeY,
  } = WAVE_INTERFERENCE_SCENE_DEFAULTS

  const a = a_cm / 100
  const lambda = lambda_cm / 100
  const phaseDiff = phaseMode === 1 ? Math.PI : 0

  const probePhys = useMemo(() => {
    const rawX = (params.probeX ?? defaultProbeX * 100) / 100
    const rawY = (params.probeY ?? defaultProbeY * 100) / 100
    return {
      x: Math.max(0.22, Math.min(1.06, rawX)),
      y: Math.max(-0.78, Math.min(0.78, rawY)),
    }
  }, [params.probeX, params.probeY, defaultProbeX, defaultProbeY])

  // 等比缩放：1 m = 320 设计单位，视野 [0..1.2] × [-0.9..+0.9] 映射至 [18..402] × [37..613]
  const sceneScale = useSceneScale({
    vp,
    preset,
    anchor: 'custom',
    customScaleX: 320,
    customScaleY: 320,
    customOriginX: 18,
    customOriginY: 325,
  })

  const s1 = useMemo(() => ({ x: sourceX, y: a / 2 }), [sourceX, a])
  const s2 = useMemo(() => ({ x: sourceX, y: -a / 2 }), [sourceX, a])

  const fieldParams = useMemo<TwoSourceParams>(
    () => ({
      source1: s1,
      source2: s2,
      wavelength: lambda,
      amplitude: A1,
      amplitude2: A2,
      waveSpeed,
      phaseDiff,
      freqRatio,
    }),
    [s1, s2, lambda, A1, A2, waveSpeed, phaseDiff, freqRatio],
  )

  const fieldBoundsDesign = useMemo(() => {
    const topLeft = worldToDesign(0, worldHeight / 2, sceneScale)
    const bottomRight = worldToDesign(worldWidth, -worldHeight / 2, sceneScale)
    return {
      x: topLeft.px,
      y: topLeft.py,
      width: bottomRight.px - topLeft.px,
      height: bottomRight.py - topLeft.py,
    }
  }, [sceneScale, worldWidth, worldHeight])

  const offscreenRef = useRef<HTMLCanvasElement | null>(null)
  const imageDataRef = useRef<ImageData | null>(null)

  const paintField = useCallback(() => {
    const ctx = setupFrame()
    if (!ctx) return

    ctx.fillStyle = CANVAS_COLORS.objectFillNeutral
    ctx.fillRect(vp.designLeft, vp.designTop, vp.designVisibleW, vp.designVisibleH)

    // 纯波峰波谷模式下保持净白底以凸显同心圆与交点
    if (viewMode === 1) return

    if (!offscreenRef.current) {
      const off = document.createElement('canvas')
      off.width = FIELD_COLS
      off.height = FIELD_ROWS
      offscreenRef.current = off
    }
    const off = offscreenRef.current
    const octx = off.getContext('2d')
    if (!octx) return

    if (!imageDataRef.current) {
      imageDataRef.current = octx.createImageData(FIELD_COLS, FIELD_ROWS)
    }
    const img = imageDataRef.current

    const bg = hexToRgb(CANVAS_COLORS.objectFillNeutral)!
    const pos = hexToRgb(WAVE_COLORS.waveform)!
    const neg = hexToRgb(WAVE_COLORS.waveformB)!
    const contrast = viewMode === 2 ? 0.65 : 1.0

    const halfH = worldHeight / 2
    for (let j = 0; j < FIELD_ROWS; j++) {
      const y = halfH - (worldHeight * j) / (FIELD_ROWS - 1)
      for (let i = 0; i < FIELD_COLS; i++) {
        const x = (worldWidth * i) / (FIELD_COLS - 1)
        const val = sampleTwoSourceField(x, y, time, fieldParams)
        const n = Math.max(-1, Math.min(1, val / REF_AMPLITUDE)) * contrast

        let r = bg.r
        let g = bg.g
        let b = bg.b
        if (n >= 0) {
          r = bg.r + n * (pos.r - bg.r)
          g = bg.g + n * (pos.g - bg.g)
          b = bg.b + n * (pos.b - bg.b)
        } else {
          const absN = -n
          r = bg.r + absN * (neg.r - bg.r)
          g = bg.g + absN * (neg.g - bg.g)
          b = bg.b + absN * (neg.b - bg.b)
        }

        const idx = (j * FIELD_COLS + i) * 4
        img.data[idx] = Math.floor(r)
        img.data[idx + 1] = Math.floor(g)
        img.data[idx + 2] = Math.floor(b)
        img.data[idx + 3] = 255
      }
    }

    octx.putImageData(img, 0, 0)
    ctx.imageSmoothingEnabled = true
    ctx.drawImage(
      off,
      fieldBoundsDesign.x,
      fieldBoundsDesign.y,
      fieldBoundsDesign.width,
      fieldBoundsDesign.height,
    )
  }, [
    setupFrame,
    vp.designLeft,
    vp.designTop,
    vp.designVisibleW,
    vp.designVisibleH,
    viewMode,
    worldHeight,
    worldWidth,
    time,
    fieldParams,
    fieldBoundsDesign,
  ])

  useEffect(() => {
    if (cssW <= 0 || cssH <= 0) return
    paintField()
  }, [cssW, cssH, paintField])

  const p1 = worldToDesign(s1.x, s1.y, sceneScale)
  const p2 = worldToDesign(s2.x, s2.y, sceneScale)
  const probeDesign = worldToDesign(probePhys.x, probePhys.y, sceneScale)
  const screenDesign = worldToDesign(sourceX + screenDistance, 0, sceneScale)

  const probeResult = useMemo(
    () => computeProbeSuperposition(probePhys, time, fieldParams),
    [probePhys, time, fieldParams],
  )

  const buildHyperbolaPath = useCallback(
    (deltaVal: number) => {
      const deltaAbs = Math.abs(deltaVal)
      if (deltaAbs >= a - 1e-6) return ''
      if (deltaAbs < 1e-6) {
        const start = worldToDesign(sourceX, 0, sceneScale)
        const end = worldToDesign(worldWidth, 0, sceneScale)
        return `M ${start.px.toFixed(1)},${start.py.toFixed(1)} L ${end.px.toFixed(1)},${end.py.toFixed(1)}`
      }
      const Ah = deltaAbs / 2
      const Bh = Math.sqrt(Math.max(1e-9, (a / 2) ** 2 - Ah ** 2))
      const points: string[] = []
      const steps = 36
      for (let i = 0; i <= steps; i++) {
        const x = sourceX + ((worldWidth - sourceX) * i) / steps
        const term = (x - sourceX) / Bh
        const yPhys = Ah * Math.sqrt(1 + term * term)
        const y = deltaVal > 0 ? yPhys : -yPhys
        const pt = worldToDesign(x, y, sceneScale)
        points.push(`${pt.px.toFixed(1)},${pt.py.toFixed(1)}`)
      }
      return 'M ' + points.join(' L ')
    },
    [a, sourceX, worldWidth, sceneScale],
  )

  const hyperbolas = useMemo<InterferenceHyperbola[]>(() => {
    if (!probeResult.isCoherent || !showNodes) return []
    const counts = computeLineInterferenceCounts(a, lambda, phaseDiff)
    const items: InterferenceHyperbola[] = []
    for (const d of counts.constructiveDeltas) {
      const pathD = buildHyperbolaPath(d)
      if (!pathD) continue
      items.push({
        delta: d,
        kind: 'constructive',
        isCentral: Math.abs(d) < 1e-6,
        pathD,
        linePointDesign: worldToDesign(sourceX, d / 2, sceneScale),
      })
    }
    for (const d of counts.destructiveDeltas) {
      const pathD = buildHyperbolaPath(d)
      if (!pathD) continue
      items.push({
        delta: d,
        kind: 'destructive',
        isCentral: Math.abs(d) < 1e-6,
        pathD,
        linePointDesign: worldToDesign(sourceX, d / 2, sceneScale),
      })
    }
    return items
  }, [probeResult.isCoherent, showNodes, a, lambda, phaseDiff, buildHyperbolaPath, sourceX, sceneScale])

  const wavefrontData = useMemo(() => {
    if (viewMode === 0) {
      return {
        crests1Px: [] as number[],
        troughs1Px: [] as number[],
        crests2Px: [] as number[],
        troughs2Px: [] as number[],
        intersectionsDesign: [] as { px: number; py: number; kind: WavefrontIntersection['kind'] }[],
      }
    }
    const maxR = 1.45
    const wf1 = computeWavefrontRadii(time, lambda, waveSpeed, maxR, 0)
    const wf2 = computeWavefrontRadii(time, lambda / Math.max(freqRatio, 0.2), waveSpeed, maxR, phaseDiff)

    const intersectionsDesign =
      viewMode === 1
        ? computeWavefrontIntersections(
            s1,
            s2,
            wf1.crests,
            wf1.troughs,
            wf2.crests,
            wf2.troughs,
            {
              minX: 0.03,
              maxX: worldWidth - 0.03,
              minY: -worldHeight / 2 + 0.03,
              maxY: worldHeight / 2 - 0.03,
            },
          ).map((pt) => {
            const dPt = worldToDesign(pt.x, pt.y, sceneScale)
            return { px: dPt.px, py: dPt.py, kind: pt.kind }
          })
        : []

    return {
      crests1Px: wf1.crests.map((r) => r * sceneScale.scale),
      troughs1Px: wf1.troughs.map((r) => r * sceneScale.scale),
      crests2Px: wf2.crests.map((r) => r * sceneScale.scale),
      troughs2Px: wf2.troughs.map((r) => r * sceneScale.scale),
      intersectionsDesign,
    }
  }, [viewMode, time, lambda, waveSpeed, freqRatio, phaseDiff, s1, s2, worldWidth, worldHeight, sceneScale])

  // ── 探针拖拽交互 ───────────────────────────────────────────────────────
  const draggingRef = useRef(false)
  const getSvgPoint = useViewportPointer(svgRef)

  const updateProbeFromClient = useCallback(
    (clientX: number, clientY: number) => {
      const pt = getSvgPoint(clientX, clientY)
      if (!pt) return
      const designX = (pt.x - vp.tx) / vp.scale
      const designY = (pt.y - vp.ty) / vp.scale
      const physX = (designX - sceneScale.originX) / sceneScale.scaleX
      const physY = (sceneScale.originY - designY) / sceneScale.scaleY
      const clampedX = Math.max(0.22, Math.min(1.06, physX))
      const clampedY = Math.max(-0.78, Math.min(0.78, physY))
      patchParams({
        probeX: Math.round(clampedX * 1000) / 10,
        probeY: Math.round(clampedY * 1000) / 10,
      })
    },
    [getSvgPoint, vp.tx, vp.ty, vp.scale, sceneScale, patchParams],
  )

  const onProbePointerDown = useCallback((e: ReactPointerEvent<SVGGElement>) => {
    e.preventDefault()
    e.stopPropagation()
    draggingRef.current = true
    svgRef.current?.setPointerCapture?.(e.pointerId)
  }, [svgRef])

  const onSvgPointerMove = useCallback(
    (e: ReactPointerEvent<SVGSVGElement>) => {
      if (!draggingRef.current) return
      updateProbeFromClient(e.clientX, e.clientY)
    },
    [updateProbeFromClient],
  )

  const stopDragging = useCallback((e: ReactPointerEvent<SVGSVGElement>) => {
    if (!draggingRef.current) return
    draggingRef.current = false
    if (typeof e.pointerId === 'number' && svgRef.current?.hasPointerCapture?.(e.pointerId)) {
      svgRef.current.releasePointerCapture(e.pointerId)
    }
  }, [svgRef])

  return {
    viewMode,
    phaseMode,
    chartMode,
    a,
    a_cm,
    lambda,
    lambda_cm,
    showNodes,
    showProbe,
    fieldBoundsDesign,
    p1,
    p2,
    probeDesign,
    screenX: screenDesign.px,
    probeResult,
    hyperbolas,
    wavefrontData,
    onProbePointerDown,
    onSvgPointerMove,
    stopDragging,
  }
}
