import { finalizeCriticalPoints, type RawCriticalPoint } from '@/utils/criticalTime'
import type { CriticalTimePoint } from '@/data/types'

/**
 * 机械波（Mechanical Wave）纯函数库。
 *
 * 约定（全文件一致）：
 *  - 位移 y / 振幅 A：米 (m)
 *  - 位置 x：米 (m)
 *  - 时间 t：秒 (s)
 *  - 频率 f：赫兹 (Hz)
 *  - 波速 v：米/秒 (m/s)
 *  - 波长 λ = v / f：米 (m)
 *
 * 向右传播行波（因果阶跃）：
 *   y(x,t) = A · sin(2π f (t − x/v) + φ₀) · Θ(t − x/v)
 *
 * 本文件为纯函数模块，禁止依赖 DOM / React / window（铁律 2），
 * 所有输出均为可序列化数值，兼容 IndexedDB 持久化。
 */

/** 默认质点链个数（含振源） */
export const DEFAULT_WAVE_PARTICLE_COUNT = 25

/** 默认质点链物理长度 (m) */
export const DEFAULT_WAVE_CHAIN_LENGTH = 4

/** 追踪质点默认索引（0-based，第 13 个 → 12） */
export const DEFAULT_TRACKED_PARTICLE_INDEX = 12

/** 单脉冲包络默认半宽 σ (s) */
export const DEFAULT_PULSE_SIGMA = 0.18

/** 单脉冲中心相对延迟 t_c (s) */
export const DEFAULT_PULSE_CENTER = 0.45

/** 波模式：0 连续简谐，1 单脉冲 */
export type MechanicalWaveMode = 0 | 1

export interface MechanicalWaveParams {
  /** 振幅 A，单位 m；须 ≥ 0 */
  amplitude: number
  /** 频率 f，单位 Hz；须 > 0（脉冲模式下仍用于载波） */
  frequency: number
  /** 波速 v，单位 m/s；须 > 0 */
  waveSpeed: number
  /** 初相 φ₀，单位 rad */
  phase0?: number
  /** 0=连续简谐，1=单脉冲 */
  mode: MechanicalWaveMode
  /** 单脉冲包络 σ，单位 s；可选 */
  pulseSigma?: number
  /** 单脉冲中心 t_c，单位 s；可选 */
  pulseCenter?: number
}

export interface WaveParticleState {
  /** 平衡位置 x，单位 m */
  x: number
  /** 横向位移 y，单位 m（横波：垂直于传播方向） */
  y: number
  /** 质点索引，0 = 振源 */
  index: number
}

export interface DiffractionFieldParams {
  /** 缝宽或障碍物宽度 d，单位 m；须 > 0 */
  slitWidth: number
  /** 波长 λ，单位 m；须 > 0 */
  wavelength: number
  /** 入射振幅 A，单位 cm 或相对值 */
  amplitude: number
  /** 缝/障碍物中心 x 坐标（传播方向），单位 m */
  slitX: number
  /** 缝/障碍物中心 y 坐标，单位 m */
  slitY?: number
  /** 波速 v，单位 m/s；须 > 0 */
  waveSpeed: number
  /** 模式：0=单缝衍射（默认），1=障碍物衍射 */
  mode?: 0 | 1
}

export interface TwoSourceParams {
  /** 源 1 坐标 (m) */
  source1: { x: number; y: number }
  /** 源 2 坐标 (m) */
  source2: { x: number; y: number }
  /** 波长 λ，单位 m；须 > 0 */
  wavelength: number
  /** 源 1 振幅 A₁ */
  amplitude: number
  /** 源 2 振幅 A₂（可选，默认等于 amplitude） */
  amplitude2?: number
  /** 波速 v，单位 m/s；须 > 0 */
  waveSpeed: number
  /** 初相差 φ₂−φ₁，单位 rad */
  phaseDiff?: number
  /** 频率比 f₂/f₁（可选，默认 1.0；非 1 时表示非相干波源） */
  freqRatio?: number
}

export interface DiffractionRegimeInfo {
  label: '明显衍射' | '过渡区间' | '近似直线传播'
  level: 'obvious' | 'transition' | 'rectilinear'
}

export type InterferencePointKind = 'constructive' | 'destructive' | 'partial' | 'incoherent'

export interface ProbeSuperpositionResult {
  r1: number
  r2: number
  delta: number
  y1: number
  y2: number
  yTotal: number
  arrived1: boolean
  arrived2: boolean
  isCoherent: boolean
  resultantAmplitude: number
  condition: InterferencePointKind
}

export interface LineInterferenceCounts {
  constructiveCount: number
  destructiveCount: number
  constructiveDeltas: number[]
  destructiveDeltas: number[]
}

export interface WavefrontRadii {
  crests: number[]
  troughs: number[]
}

export interface WavefrontIntersection {
  x: number
  y: number
  kind: 'crest-crest' | 'trough-trough' | 'crest-trough'
}

/**
 * 波长 λ = v / f。
 * @returns 单位 m；非法输入返回 0
 */
export function computeWavelength(frequency: number, waveSpeed: number): number {
  if (frequency <= 0 || waveSpeed <= 0) return 0
  return waveSpeed / frequency
}

/**
 * 周期 T = 1 / f。
 * @returns 单位 s；非法输入返回 0
 */
export function computeWavePeriod(frequency: number): number {
  if (frequency <= 0) return 0
  return 1 / frequency
}

/**
 * 波数 k = 2π / λ。
 * @returns 单位 rad/m；非法输入返回 0
 */
export function computeWaveNumber(wavelength: number): number {
  if (wavelength <= 0) return 0
  return (2 * Math.PI) / wavelength
}

/**
 * 角频率 ω = 2π f。
 * @returns 单位 rad/s
 */
export function computeWaveAngularFrequency(frequency: number): number {
  if (frequency <= 0) return 0
  return 2 * Math.PI * frequency
}

/**
 * 单缝夫琅禾费相对强度 I/I₀ = sinc²(β)，β = π d sinθ / λ。
 * 屏远场：sinθ ≈ y / √(y² + D²)。
 *
 * @param y 屏上位置，单位 m（相对中央）
 * @param slitWidth 缝宽 d，单位 m
 * @param wavelength 波长 λ，单位 m
 * @param screenDistance 缝到屏距离 D，单位 m
 * @param I0 中央强度，默认 1
 */
export function computeSingleSlitIntensity(
  y: number,
  slitWidth: number,
  wavelength: number,
  screenDistance: number,
  I0 = 1,
): number {
  if (slitWidth <= 0 || wavelength <= 0 || screenDistance <= 0) return 0
  const r = Math.hypot(y, screenDistance)
  if (r === 0) return I0
  const sinTheta = y / r
  const beta = (Math.PI * slitWidth * sinTheta) / wavelength
  if (Math.abs(beta) < 1e-10) return I0
  const sinc = Math.sin(beta) / beta
  return I0 * sinc * sinc
}

function clampZero(val: number, eps = 1e-4): number {
  return Math.abs(val) < eps ? 0 : val
}

/**
 * 判别衍射明显程度（高中定性三档）。
 */
export function getDiffractionRegime(d: number, wavelength: number): DiffractionRegimeInfo {
  if (wavelength <= 0) return { label: '近似直线传播', level: 'rectilinear' }
  const ratio = d / wavelength
  if (ratio <= 1.2) return { label: '明显衍射', level: 'obvious' }
  if (ratio <= 3.0) return { label: '过渡区间', level: 'transition' }
  return { label: '近似直线传播', level: 'rectilinear' }
}

/**
 * 障碍物（宽高 obstacleWidth）在远处屏上的相对强度（巴比涅原理近似）。
 */
export function computeObstacleScreenIntensity(
  y: number,
  obstacleWidth: number,
  wavelength: number,
  screenDistance: number,
  I0 = 1,
): number {
  if (obstacleWidth <= 0 || wavelength <= 0 || screenDistance <= 0) return I0
  const k = computeWaveNumber(wavelength)
  const nSources = Math.max(15, Math.min(45, Math.ceil(obstacleWidth / (wavelength * 0.25)) + 1))
  const dy = obstacleWidth / nSources

  let reSlit = 0
  let imSlit = 0
  for (let i = 0; i < nSources; i++) {
    const sy = -obstacleWidth / 2 + (i + 0.5) * dy
    const r = Math.hypot(screenDistance, y - sy)
    const cosTheta = screenDistance / Math.max(r, 1e-6)
    const obliquity = 0.5 * (1 + cosTheta)
    const ampFactor = dy / Math.sqrt(wavelength * Math.max(r, wavelength * 0.25))
    const phase = -k * r + Math.PI / 4
    reSlit += ampFactor * obliquity * Math.cos(phase)
    imSlit += ampFactor * obliquity * Math.sin(phase)
  }

  const rePlane = Math.cos(-k * screenDistance)
  const imPlane = Math.sin(-k * screenDistance)
  const reDiff = rePlane - reSlit
  const imDiff = imPlane - imSlit
  const rawI = I0 * (reDiff * reDiff + imDiff * imDiff)
  return Math.min(I0 * 1.05, Math.max(0, rawI))
}

/**
 * 程差 δ = r₂ − r₁，单位 m。
 */
export function computeTwoSourcePathDifference(r1: number, r2: number): number {
  return r2 - r1
}

/**
 * 干涉条件判定（相对波长，支持反相等初相差）。
 * 容差默认 0.05λ。
 */
export function computeInterferenceCondition(
  delta: number,
  wavelength: number,
  tolerance = 0.05,
  phaseDiff = 0,
): 'constructive' | 'destructive' | 'partial' {
  if (wavelength <= 0) return 'partial'
  const n = delta / wavelength - phaseDiff / (2 * Math.PI)
  const frac = n - Math.floor(n)
  // 映射到 [-0.5, 0.5]
  const wrapped = frac > 0.5 ? frac - 1 : frac
  if (Math.abs(wrapped) <= tolerance) return 'constructive'
  if (Math.abs(Math.abs(wrapped) - 0.5) <= tolerance) return 'destructive'
  return 'partial'
}

/**
 * 行波 / 脉冲在 (x, t) 处的横向位移。
 * 因果性：t < x/v 时 y = 0。
 */
export function computeWaveDisplacement(
  x: number,
  t: number,
  params: MechanicalWaveParams,
): number {
  const A = params.amplitude
  const f = params.frequency
  const v = params.waveSpeed
  if (A === 0 || f <= 0 || v <= 0) return 0

  const travel = x / v
  if (t < travel) return 0

  const tau = t - travel
  const phase0 = params.phase0 ?? 0
  const omega = computeWaveAngularFrequency(f)

  if (params.mode === 1) {
    const sigma = params.pulseSigma ?? DEFAULT_PULSE_SIGMA
    const tc = params.pulseCenter ?? DEFAULT_PULSE_CENTER
    if (sigma <= 0) return 0
    const u = (tau - tc) / sigma
    const envelope = Math.exp(-0.5 * u * u)
    // 载波取与连续波相同的 ω，便于对照
    return A * envelope * Math.sin(omega * tau + phase0)
  }

  // 连续简谐波
  return A * Math.sin(omega * tau + phase0)
}

/**
 * 生成等间距质点链在时刻 t 的状态（可序列化）。
 */
export function computeWaveParticleStates(
  t: number,
  params: MechanicalWaveParams,
  options?: { count?: number; length?: number },
): WaveParticleState[] {
  const count = options?.count ?? DEFAULT_WAVE_PARTICLE_COUNT
  const length = options?.length ?? DEFAULT_WAVE_CHAIN_LENGTH
  if (count < 2 || length <= 0) return []

  const dx = length / (count - 1)
  const states: WaveParticleState[] = []
  for (let i = 0; i < count; i++) {
    const x = i * dx
    states.push({
      x,
      y: computeWaveDisplacement(x, t, params),
      index: i,
    })
  }
  return states
}

/**
 * 2D 惠更斯-菲涅耳衍射标量场采样（支持单缝衍射与障碍物衍射）。
 * 子波源数按 d/λ 自适应，保留倾斜因子与柱面波衰减，避免宽缝光栅伪影。
 */
export function sampleDiffractionField(
  x: number,
  y: number,
  t: number,
  params: DiffractionFieldParams,
): number {
  const { slitWidth, wavelength, amplitude, slitX, waveSpeed } = params
  const slitY = params.slitY ?? 0
  const mode = params.mode ?? 0
  if (wavelength <= 0 || waveSpeed <= 0 || amplitude === 0 || slitWidth <= 0) return 0

  const k = computeWaveNumber(wavelength)
  const omega = (2 * Math.PI * waveSpeed) / wavelength

  const uPlane = t >= x / waveSpeed ? amplitude * Math.sin(omega * t - k * x) : 0

  // 缝/障碍物前：入射平面波向 +x 传播
  if (x < slitX) {
    return uPlane
  }

  // 缝/障碍物后：沿孔径均匀取子波源进行二维离散相干叠加
  const nSources = Math.max(15, Math.min(45, Math.ceil(slitWidth / (wavelength * 0.25)) + 1))
  const dy = slitWidth / nSources
  const half = slitWidth / 2
  let slitSum = 0
  for (let i = 0; i < nSources; i++) {
    const sy = slitY - half + (i + 0.5) * dy
    const r = Math.hypot(x - slitX, y - sy)
    const travel = (slitX + r) / waveSpeed
    if (t < travel) continue
    const cosTheta = (x - slitX) / Math.max(r, 1e-6)
    const obliquity = 0.5 * (1 + Math.max(0, cosTheta))
    const ampFactor = dy / Math.sqrt(wavelength * Math.max(r, wavelength * 0.25))
    slitSum += ampFactor * obliquity * Math.sin(omega * t - k * (slitX + r) + Math.PI / 4)
  }

  const uSlit = amplitude * Math.max(-1.6, Math.min(1.6, slitSum))
  if (mode === 1) {
    return uPlane - uSlit
  }
  return uSlit
}

/**
 * 双源干涉标量场采样（支持不等幅、反相及非相干频率比）。
 */
export function sampleTwoSourceField(
  x: number,
  y: number,
  t: number,
  params: TwoSourceParams,
): number {
  const { source1, source2, wavelength, amplitude, waveSpeed } = params
  const amplitude2 = params.amplitude2 ?? amplitude
  const phaseDiff = params.phaseDiff ?? 0
  const freqRatio = params.freqRatio ?? 1
  if (wavelength <= 0 || waveSpeed <= 0 || (amplitude === 0 && amplitude2 === 0)) return 0

  const k1 = computeWaveNumber(wavelength)
  const omega1 = (2 * Math.PI * waveSpeed) / wavelength
  const k2 = k1 * freqRatio
  const omega2 = omega1 * freqRatio

  const r1 = Math.hypot(x - source1.x, y - source1.y)
  const r2 = Math.hypot(x - source2.x, y - source2.y)
  const t1 = r1 / waveSpeed
  const t2 = r2 / waveSpeed

  let y1 = 0
  let y2 = 0
  if (t >= t1) {
    const a1 = 1 / Math.sqrt(Math.max(r1 / 0.25, 0.25))
    y1 = amplitude * a1 * Math.sin(omega1 * t - k1 * r1)
  }
  if (t >= t2) {
    const a2 = 1 / Math.sqrt(Math.max(r2 / 0.25, 0.25))
    y2 = amplitude2 * a2 * Math.sin(omega2 * t - k2 * r2 + phaseDiff)
  }
  return y1 + y2
}

/**
 * 双缝/双源在远场屏上的相对强度（支持反相与不等幅）。
 * 归一至最大可能强度 (A₁ + A₂)²，即完全加强处为 I₀。
 */
export function computeTwoSourceScreenIntensity(
  y: number,
  sourceSeparation: number,
  wavelength: number,
  screenDistance: number,
  I0 = 1,
  phaseDiff = 0,
  amplitudeRatio = 1,
): number {
  if (sourceSeparation < 0 || wavelength <= 0 || screenDistance <= 0) return 0
  const rDist = Math.hypot(y, screenDistance)
  if (rDist === 0) return I0
  const sinTheta = y / rDist
  const phase = (2 * Math.PI * sourceSeparation * sinTheta) / wavelength - phaseDiff
  const r = Math.max(0, amplitudeRatio)
  const denom = (1 + r) * (1 + r)
  if (denom <= 0) return 0
  return (I0 * (1 + r * r + 2 * r * Math.cos(phase))) / denom
}

/**
 * 计算探测点 P 在时刻 t 的两列波瞬时叠加与合振幅（单一真源）。
 */
export function computeProbeSuperposition(
  probe: { x: number; y: number },
  t: number,
  params: TwoSourceParams,
): ProbeSuperpositionResult {
  const { source1, source2, wavelength, amplitude, waveSpeed } = params
  const amplitude2 = params.amplitude2 ?? amplitude
  const phaseDiff = params.phaseDiff ?? 0
  const freqRatio = params.freqRatio ?? 1

  const r1 = Math.hypot(probe.x - source1.x, probe.y - source1.y)
  const r2 = Math.hypot(probe.x - source2.x, probe.y - source2.y)
  const delta = clampZero(r2 - r1)

  const k1 = computeWaveNumber(wavelength)
  const omega1 = wavelength > 0 ? (2 * Math.PI * waveSpeed) / wavelength : 0
  const k2 = k1 * freqRatio
  const omega2 = omega1 * freqRatio

  const arrived1 = waveSpeed > 0 && t >= r1 / waveSpeed
  const arrived2 = waveSpeed > 0 && t >= r2 / waveSpeed

  const y1Raw = arrived1 ? amplitude * Math.sin(omega1 * t - k1 * r1) : 0
  const y2Raw = arrived2 ? amplitude2 * Math.sin(omega2 * t - k2 * r2 + phaseDiff) : 0
  const y1 = clampZero(y1Raw)
  const y2 = clampZero(y2Raw)
  const yTotal = clampZero(y1Raw + y2Raw)

  const isCoherent = Math.abs(freqRatio - 1) < 1e-4
  let resultantAmplitude = amplitude + amplitude2
  let condition: InterferencePointKind = 'incoherent'
  if (isCoherent && wavelength > 0) {
    const phase = (2 * Math.PI * (r2 - r1)) / wavelength - phaseDiff
    const ampSq = Math.max(0, amplitude * amplitude + amplitude2 * amplitude2 + 2 * amplitude * amplitude2 * Math.cos(phase))
    resultantAmplitude = clampZero(Math.sqrt(ampSq))
    condition = computeInterferenceCondition(r2 - r1, wavelength, 0.05, phaseDiff)
  }

  return {
    r1,
    r2,
    delta,
    y1,
    y2,
    yTotal,
    arrived1,
    arrived2,
    isCoherent,
    resultantAmplitude,
    condition,
  }
}

/**
 * 统计双源连线上（不含波源自身，|δ| < a）所有加强点与减弱点及对应的 δ 值。
 */
export function computeLineInterferenceCounts(
  a: number,
  wavelength: number,
  phaseDiff = 0,
): LineInterferenceCounts {
  if (a <= 0 || wavelength <= 0) {
    return { constructiveCount: 0, destructiveCount: 0, constructiveDeltas: [], destructiveDeltas: [] }
  }
  const shift = phaseDiff / (2 * Math.PI)
  const maxOrder = Math.ceil(a / wavelength) + 2
  const eps = 1e-9

  const constructiveDeltas: number[] = []
  const destructiveDeltas: number[] = []
  for (let k = -maxOrder; k <= maxOrder; k++) {
    const dc = (k + shift) * wavelength
    if (Math.abs(dc) < a - eps) {
      constructiveDeltas.push(clampZero(dc, 1e-9))
    }
    const dd = (k + 0.5 + shift) * wavelength
    if (Math.abs(dd) < a - eps) {
      destructiveDeltas.push(clampZero(dd, 1e-9))
    }
  }
  constructiveDeltas.sort((u, v) => u - v)
  destructiveDeltas.sort((u, v) => u - v)

  return {
    constructiveCount: constructiveDeltas.length,
    destructiveCount: destructiveDeltas.length,
    constructiveDeltas,
    destructiveDeltas,
  }
}

/**
 * 计算时刻 t 单个波源在视野半径 maxR 内的所有波峰与波谷同心圆半径。
 */
export function computeWavefrontRadii(
  t: number,
  wavelength: number,
  waveSpeed: number,
  maxR: number,
  phaseOffset = 0,
): WavefrontRadii {
  if (t <= 0 || wavelength <= 0 || waveSpeed <= 0 || maxR <= 0) {
    return { crests: [], troughs: [] }
  }
  const front = Math.min(waveSpeed * t, maxR)
  const phaseShift = phaseOffset / (2 * Math.PI)

  const collect = (quarterShift: number) => {
    const list: number[] = []
    const base = waveSpeed * t + wavelength * (phaseShift - quarterShift)
    const mMin = Math.ceil((base - front) / wavelength)
    const mMax = Math.floor(base / wavelength)
    for (let m = mMin; m <= mMax; m++) {
      const r = base - m * wavelength
      if (r > 1e-4 && r <= front + 1e-6) {
        list.push(r)
      }
    }
    return list
  }

  return {
    crests: collect(0.25),
    troughs: collect(0.75),
  }
}

/**
 * 几何求交：计算两列波同心波峰/波谷圆在视野矩形内的交点。
 */
export function computeWavefrontIntersections(
  s1: { x: number; y: number },
  s2: { x: number; y: number },
  crests1: number[],
  troughs1: number[],
  crests2: number[],
  troughs2: number[],
  bounds: { minX: number; maxX: number; minY: number; maxY: number },
): WavefrontIntersection[] {
  const dx = s2.x - s1.x
  const dy = s2.y - s1.y
  const d = Math.hypot(dx, dy)
  if (d < 1e-6) return []
  const ux = dx / d
  const uy = dy / d
  const vx = -uy
  const vy = ux

  const points: WavefrontIntersection[] = []
  const intersectPair = (r1: number, r2: number, kind: WavefrontIntersection['kind']) => {
    if (r1 + r2 <= d + 1e-6 || Math.abs(r1 - r2) >= d - 1e-6) return
    const l = (r1 * r1 - r2 * r2 + d * d) / (2 * d)
    const hSq = r1 * r1 - l * l
    if (hSq < 0) return
    const h = Math.sqrt(hSq)
    const candidates = h < 1e-5
      ? [{ x: s1.x + l * ux, y: s1.y + l * uy }]
      : [
          { x: s1.x + l * ux + h * vx, y: s1.y + l * uy + h * vy },
          { x: s1.x + l * ux - h * vx, y: s1.y + l * uy - h * vy },
        ]
    for (const pt of candidates) {
      if (pt.x >= bounds.minX && pt.x <= bounds.maxX && pt.y >= bounds.minY && pt.y <= bounds.maxY) {
        points.push({ x: pt.x, y: pt.y, kind })
      }
    }
  }

  for (const r1 of crests1) {
    for (const r2 of crests2) intersectPair(r1, r2, 'crest-crest')
    for (const r2 of troughs2) intersectPair(r1, r2, 'crest-trough')
  }
  for (const r1 of troughs1) {
    for (const r2 of troughs2) intersectPair(r1, r2, 'trough-trough')
    for (const r2 of crests2) intersectPair(r1, r2, 'crest-trough')
  }
  return points
}

/** 单缝/障碍物衍射舞台默认物理配置（共用单一真源） */
export const WAVE_DIFFRACTION_SCENE_DEFAULTS = {
  slitX: 0.35,
  screenDistance: 0.75,
  waveSpeed: 0.18,
  worldWidth: 1.2,
  worldHeight: 1.8,
} as const

/** 双源干涉舞台默认物理配置（共用单一真源） */
export const WAVE_INTERFERENCE_SCENE_DEFAULTS = {
  sourceX: 0.16,
  screenDistance: 0.92,
  waveSpeed: 0.18,
  worldWidth: 1.2,
  worldHeight: 1.8,
  defaultProbeX: 0.72,
  defaultProbeY: 0.258,
} as const

/**
 * 机械波形成与传播（anim-mechanical-wave）临界时刻。
 */
export function getMechanicalWaveCriticalTimes(
  params: Record<string, number>,
  maxTime = 40,
): CriticalTimePoint[] {
  const f = params.f ?? 1
  const v = params.v ?? 2
  const mode = params.mode ?? 0
  if (!(f > 0) || !(v > 0)) return []

  const midDist = DEFAULT_WAVE_CHAIN_LENGTH / 2
  const raw: RawCriticalPoint[] = []
  if (mode === 0) {
    const T = computeWavePeriod(f)
    if (T > 0) {
      raw.push({ rawTime: T, align: 'nearest', label: '波源完成 1 个周期 T（形成首波长 λ）', variant: 'info', autoPause: false })
    }
    raw.push({ rawTime: midDist / v, align: 'after', label: '波前抵达追踪质点 P（x=2m）', variant: 'warning', autoPause: false })
    raw.push({ rawTime: DEFAULT_WAVE_CHAIN_LENGTH / v, align: 'after', label: '⚡ 波前抵达介质链末端', variant: 'critical', autoPause: false })
  } else {
    raw.push({ rawTime: DEFAULT_PULSE_CENTER, align: 'nearest', label: '波源发出单脉冲波峰', variant: 'info', autoPause: false })
    raw.push({ rawTime: midDist / v + DEFAULT_PULSE_CENTER, align: 'nearest', label: '单脉冲中心经过质点 P', variant: 'warning', autoPause: false })
    raw.push({ rawTime: DEFAULT_WAVE_CHAIN_LENGTH / v + DEFAULT_PULSE_CENTER, align: 'after', label: '⚡ 单脉冲传至介质链末端', variant: 'critical', autoPause: false })
  }
  return finalizeCriticalPoints(raw, maxTime)
}

/**
 * 波的衍射（anim-wave-diffraction）临界时刻。
 */
export function getWaveDiffractionCriticalTimes(
  _params: Record<string, number>,
  maxTime = 60,
): CriticalTimePoint[] {
  const { slitX, screenDistance, waveSpeed } = WAVE_DIFFRACTION_SCENE_DEFAULTS
  return finalizeCriticalPoints(
    [
      { rawTime: slitX / waveSpeed, align: 'after', label: '⚡ 波前抵达狭缝（发生衍射）', variant: 'critical', autoPause: false },
      { rawTime: (slitX + screenDistance) / waveSpeed, align: 'after', label: '衍射波前抵达接收屏', variant: 'info', autoPause: false },
    ],
    maxTime,
  )
}

/**
 * 波的干涉（anim-wave-interference）临界时刻。
 */
export function getWaveInterferenceCriticalTimes(
  params: Record<string, number>,
  maxTime = 60,
): CriticalTimePoint[] {
  const aCm = params.a ?? 12
  const aM = aCm / 100
  const { screenDistance, waveSpeed } = WAVE_INTERFERENCE_SCENE_DEFAULTS
  const raw: RawCriticalPoint[] = []
  if (aM > 0) {
    raw.push({
      rawTime: (aM / 2) / waveSpeed,
      align: 'after',
      label: '⚡ 两相干波在中垂线相遇叠加',
      variant: 'critical',
      autoPause: false,
    })
  }
  raw.push({
    rawTime: Math.hypot(screenDistance, aM / 2) / waveSpeed,
    align: 'after',
    label: '干涉图样抵达接收屏',
    variant: 'info',
    autoPause: false,
  })
  return finalizeCriticalPoints(raw, maxTime)
}
