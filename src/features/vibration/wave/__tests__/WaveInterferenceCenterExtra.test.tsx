import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { useAnimationStore } from '@/stores'

vi.mock('@/stores', () => ({
  useAnimationStore: vi.fn(),
}))

function mockStore(params: Record<string, number>, time = 1.5) {
  vi.mocked(useAnimationStore).mockImplementation((selector) => {
    const state = { params, time } as never
    return typeof selector === 'function' ? selector(state) : state
  })
}

describe('WaveInterferenceCenterExtra', () => {
  it('默认模式渲染探针 P 叠加振动 y(t) 图与状态标签', async () => {
    mockStore({
      chartMode: 0,
      phaseMode: 0,
      a: 12,
      lambda: 5,
      A1: 1,
      A2: 1,
      freqRatio: 1,
      probeX: 72,
      probeY: 0,
    })
    const { default: WaveInterferenceCenterExtra } = await import(
      '../WaveInterferenceCenterExtra'
    )
    render(<WaveInterferenceCenterExtra />)

    expect(screen.getByText(/探针 P 叠加振动 y\(t\)/)).toBeDefined()
    expect(screen.getByText(/加强点 \(A合 = A₁\+A₂\)/)).toBeDefined()
  })

  it('屏强模式下渲染双源干涉屏强 I(y) 标题与条纹提示', async () => {
    mockStore({
      chartMode: 1,
      phaseMode: 1,
      a: 12,
      lambda: 5,
      A1: 1,
      A2: 1,
      freqRatio: 1,
    })
    const { default: WaveInterferenceCenterExtra } = await import(
      '../WaveInterferenceCenterExtra'
    )
    render(<WaveInterferenceCenterExtra />)

    expect(screen.getByText(/双源干涉屏强 I\(y\)/)).toBeDefined()
    expect(screen.getByText(/反相: 中央为暗纹/)).toBeDefined()
  })
})
