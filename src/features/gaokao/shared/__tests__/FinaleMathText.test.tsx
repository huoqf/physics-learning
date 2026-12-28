import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { FinaleMathText } from '../FinaleMathText'

describe('FinaleMathText Markdown 表格渲染', () => {
  it('将连续 Markdown 表格行渲染为语义化 table，并保留前后段落与 KaTeX 公式', () => {
    const sample = [
      '实验数据如下表：',
      '',
      '| $\\beta$ | $0.04$ | $0.06$ | $0.08$ | $0.10$ |',
      '| --- | --- | --- | --- | --- |',
      '| $a/(\\text{m/s}^2)$ | $0.084$ | $0.281$ | $0.477$ | $0.673$ |',
      '',
      '据此求重力加速度 $g$。',
    ].join('\n')

    const { container } = render(<FinaleMathText text={sample} />)

    const table = container.querySelector('table')
    expect(table).not.toBeNull()
    expect(table?.querySelectorAll('thead th')).toHaveLength(5)
    expect(table?.querySelectorAll('tbody tr')).toHaveLength(1)
    expect(table?.querySelectorAll('tbody td')).toHaveLength(5)
    expect(table?.querySelectorAll('.katex').length).toBeGreaterThanOrEqual(5)

    const textContent = container.textContent ?? ''
    expect(textContent).not.toContain('---')
    expect(textContent).not.toContain('|')

    const paragraphs = Array.from(container.querySelectorAll('p')).map((p) => p.textContent ?? '')
    expect(paragraphs).toHaveLength(2)
    expect(paragraphs[0]).toContain('实验数据如下表：')
    expect(paragraphs[1]).toContain('据此求重力加速度')
  })

  it('单元格内含绝对值公式 $|x|$ 时不误拆列', () => {
    const sample = [
      '| 表达式 | 数值 |',
      '| --- | --- |',
      '| $|x|$ | $2$ |',
    ].join('\n')

    const { container } = render(<FinaleMathText text={sample} />)

    expect(container.querySelectorAll('thead th')).toHaveLength(2)
    expect(container.querySelectorAll('tbody td')).toHaveLength(2)
  })
})
