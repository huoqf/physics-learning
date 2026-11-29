import { useCallback, useEffect, useMemo, useRef } from 'react'
import { useSceneScale } from '@/hooks'
import type { ViewportInfo } from '@/utils/useViewport'
import type { CanvasPreset } from '@/hooks/useAnimationViewport'
import { worldToDesign } from '@/scene'
import { CANVAS_COLORS, WAVE_COLORS } from '@/theme/physics'
import { hexToRgb } from '@/utils'
import {
  getDiffractionRegime,
  sampleDiffractionField,
  WAVE_DIFFRACTION_SCENE_DEFAULTS,
  type DiffractionFieldParams,
} from '@/physics/wave'

const FIELD_COLS = 96
const FIELD_ROWS = 144
const REF_AMPLITUDE = 1.6

export interface UseWaveDiffractionPhysicsOptions {
  params: Record<string, number>
  time: number
  vp: ViewportInfo
  preset: CanvasPreset
  cssW: number
  cssH: number
  setupFrame: () => CanvasRenderingContext2D | null
}

export function useWaveDiffractionPhysics({
  params,
  time,
  vp,
  preset,
  cssW,
  cssH,
  setupFrame,
}: UseWaveDiffractionPhysicsOptions) {
  const mode: 0 | 1 = (params.mode ?? 0) === 1 ? 1 : 0
  const d_cm = params.d ?? 8
  const lambda_cm = params.lambda ?? 4
  const A = params.A ?? 1.0
  const showShadow = (params.showShadow ?? 1) === 1
  const showLambdaMark = (params.showLambdaMark ?? 1) === 1

  const d = d_cm / 100
  const lambda = lambda_cm / 100
  const { slitX, screenDistance, waveSpeed, worldWidth, worldHeight } =
    WAVE_DIFFRACTION_SCENE_DEFAULTS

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

  const fieldParams = useMemo<DiffractionFieldParams>(
    () => ({
      slitWidth: d,
      wavelength: lambda,
      amplitude: A,
      slitX,
      slitY: 0,
      waveSpeed,
      mode,
    }),
    [d, lambda, A, slitX, waveSpeed, mode],
  )

  const offscreenRef = useRef<HTMLCanvasElement | null>(null)
  const imageDataRef = useRef<ImageData | null>(null)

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

  const paintField = useCallback(() => {
    const ctx = setupFrame()
    if (!ctx) return

    ctx.fillStyle = CANVAS_COLORS.objectFillNeutral
    ctx.fillRect(vp.designLeft, vp.designTop, vp.designVisibleW, vp.designVisibleH)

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

    const halfH = worldHeight / 2
    for (let j = 0; j < FIELD_ROWS; j++) {
      const y = halfH - (worldHeight * j) / (FIELD_ROWS - 1)
      for (let i = 0; i < FIELD_COLS; i++) {
        const x = (worldWidth * i) / (FIELD_COLS - 1)
        const val = sampleDiffractionField(x, y, time, fieldParams)
        const n = Math.max(-1, Math.min(1, val / REF_AMPLITUDE))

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

  const slitCenter = worldToDesign(slitX, 0, sceneScale)
  const slitTop = worldToDesign(slitX, d / 2, sceneScale)
  const slitBottom = worldToDesign(slitX, -d / 2, sceneScale)
  const screenPt = worldToDesign(slitX + screenDistance, 0, sceneScale)

  const lambdaBeforeStart = worldToDesign(0.06, 0.58, sceneScale)
  const lambdaBeforeEnd = worldToDesign(0.06 + lambda, 0.58, sceneScale)
  const lambdaAfterY = mode === 0 ? 0 : 0.58
  const lambdaAfterStart = worldToDesign(0.58, lambdaAfterY, sceneScale)
  const lambdaAfterEnd = worldToDesign(0.58 + lambda, lambdaAfterY, sceneScale)

  const regime = getDiffractionRegime(d, lambda)

  return {
    mode,
    d,
    d_cm,
    lambda,
    lambda_cm,
    showShadow,
    showLambdaMark,
    regime,
    fieldBoundsDesign,
    slitDesignX: slitCenter.px,
    slitTopY: slitTop.py,
    slitBottomY: slitBottom.py,
    screenX: screenPt.px,
    lambdaBefore: { x1: lambdaBeforeStart.px, x2: lambdaBeforeEnd.px, y: lambdaBeforeStart.py },
    lambdaAfter: { x1: lambdaAfterStart.px, x2: lambdaAfterEnd.px, y: lambdaAfterStart.py },
  }
}
