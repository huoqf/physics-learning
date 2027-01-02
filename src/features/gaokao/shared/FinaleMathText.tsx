/**
 * @file src/features/gaokao/shared/FinaleMathText.tsx
 * @description 离线 KaTeX 混排渲染（行间/行内公式 + 粗体 + 行内代码）。
 * 在此按需引入 katex.min.css，避免 KaTeX 样式渗透首屏。
 */

import { Fragment } from 'react'
import katex from 'katex'
import 'katex/dist/katex.min.css'

interface FinaleMathTextProps {
  readonly text: string
  readonly className?: string
  readonly inline?: boolean
}

type Token =
  | { kind: 'display'; value: string }
  | { kind: 'inline'; value: string }
  | { kind: 'bold'; value: string }
  | { kind: 'code'; value: string }
  | { kind: 'text'; value: string }

const TOKEN_PATTERN =
  /(\$\$[\s\S]+?\$\$|\$(?!\$)[^$\n]+?\$|\*\*[^*\n]+?\*\*|`[^`\n]+?`)/g

function tokenize(raw: string, allowBold = true): Token[] {
  const tokens: Token[] = []
  let lastIndex = 0
  const pattern = allowBold
    ? TOKEN_PATTERN
    : /(\$\$[\s\S]+?\$\$|\$(?!\$)[^$\n]+?\$|`[^`\n]+?`)/g

  for (const match of raw.matchAll(pattern)) {
    const start = match.index ?? 0
    if (start > lastIndex) {
      tokens.push({ kind: 'text', value: raw.slice(lastIndex, start) })
    }
    const segment = match[0]
    if (segment.startsWith('$$') && segment.endsWith('$$')) {
      tokens.push({ kind: 'display', value: segment.slice(2, -2) })
    } else if (segment.startsWith('$') && segment.endsWith('$')) {
      tokens.push({ kind: 'inline', value: segment.slice(1, -1) })
    } else if (allowBold && segment.startsWith('**') && segment.endsWith('**')) {
      tokens.push({ kind: 'bold', value: segment.slice(2, -2) })
    } else if (segment.startsWith('`') && segment.endsWith('`')) {
      tokens.push({ kind: 'code', value: segment.slice(1, -1) })
    } else {
      tokens.push({ kind: 'text', value: segment })
    }
    lastIndex = start + segment.length
  }

  if (lastIndex < raw.length) {
    tokens.push({ kind: 'text', value: raw.slice(lastIndex) })
  }
  return tokens
}

function renderKatex(expr: string, displayMode: boolean): string {
  try {
    return katex.renderToString(expr.trim(), {
      displayMode,
      throwOnError: false,
      strict: 'ignore',
    })
  } catch {
    return expr
  }
}

function renderTokens(tokens: readonly Token[]) {
  return tokens.map((tok, tokIdx) => {
    if (tok.kind === 'display') {
      return (
        <span
          key={tokIdx}
          className="block my-3 overflow-x-auto"
          dangerouslySetInnerHTML={{
            __html: renderKatex(tok.value, true),
          }}
        />
      )
    }
    if (tok.kind === 'inline') {
      return (
        <span
          key={tokIdx}
          className="inline-block align-baseline mx-[2px]"
          dangerouslySetInnerHTML={{
            __html: renderKatex(tok.value, false),
          }}
        />
      )
    }
    if (tok.kind === 'bold') {
      return (
        <strong key={tokIdx} className="font-semibold text-neutral-900">
          {renderTokens(tokenize(tok.value, false))}
        </strong>
      )
    }
    if (tok.kind === 'code') {
      return (
        <code
          key={tokIdx}
          className="rounded bg-neutral-100 px-1.5 py-0.5 text-[0.9em] text-primary-700 border border-neutral-200"
        >
          {tok.value}
        </code>
      )
    }
    return <Fragment key={tokIdx}>{tok.value}</Fragment>
  })
}

type Block =
  | { kind: 'spacer' }
  | { kind: 'paragraph'; line: string }
  | { kind: 'table'; headers: string[]; rows: string[][] }

function isPipeRow(line: string): boolean {
  const trimmed = line.trim()
  return trimmed.startsWith('|') && trimmed.endsWith('|') && trimmed.length >= 3
}

function splitTableRow(line: string): string[] {
  const inner = line.trim().slice(1, -1)
  const cells: string[] = []
  let current = ''
  let inMath = false
  let i = 0

  while (i < inner.length) {
    const ch = inner[i]
    if (ch === '\\' && i + 1 < inner.length) {
      current += inner[i] + inner[i + 1]
      i += 2
      continue
    }
    if (ch === '$') {
      inMath = !inMath
      current += ch
      i += 1
      continue
    }
    if (ch === '|' && !inMath) {
      cells.push(current.trim())
      current = ''
      i += 1
      continue
    }
    current += ch
    i += 1
  }
  cells.push(current.trim())
  return cells
}

function isSeparatorRow(line: string): boolean {
  if (!isPipeRow(line)) return false
  const cells = splitTableRow(line)
  return cells.length > 0 && cells.every((cell) => /^:?-{3,}:?$/.test(cell))
}

function parseBlocks(text: string): Block[] {
  const lines = text.split('\n')
  const blocks: Block[] = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i]
    if (
      isPipeRow(line) &&
      i + 1 < lines.length &&
      isSeparatorRow(lines[i + 1])
    ) {
      const headers = splitTableRow(line)
      const rows: string[][] = []
      i += 2
      while (i < lines.length && isPipeRow(lines[i])) {
        rows.push(splitTableRow(lines[i]))
        i += 1
      }
      blocks.push({ kind: 'table', headers, rows })
      continue
    }

    if (line.trim() === '') {
      blocks.push({ kind: 'spacer' })
    } else {
      blocks.push({ kind: 'paragraph', line })
    }
    i += 1
  }

  return blocks
}

export function FinaleMathText({
  text,
  className,
  inline = false,
}: FinaleMathTextProps) {
  if (inline) {
    return <span className={className}>{renderTokens(tokenize(text))}</span>
  }

  const blocks = parseBlocks(text)

  return (
    <div className={className}>
      {blocks.map((block, blockIdx) => {
        if (block.kind === 'spacer') {
          return <div key={blockIdx} className="h-2" />
        }
        if (block.kind === 'table') {
          return (
            <div key={blockIdx} className="my-2.5 overflow-x-auto">
              <table className="w-full border-collapse text-sm border border-neutral-200">
                <thead>
                  <tr className="bg-neutral-50">
                    {block.headers.map((header, colIdx) => (
                      <th
                        key={colIdx}
                        className="border border-neutral-200 px-3 py-1.5 text-center font-medium text-neutral-800 whitespace-nowrap"
                      >
                        {renderTokens(tokenize(header))}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row, rowIdx) => (
                    <tr key={rowIdx}>
                      {row.map((cell, colIdx) => (
                        <td
                          key={colIdx}
                          className="border border-neutral-200 px-3 py-1.5 text-center text-neutral-700 whitespace-nowrap"
                        >
                          {renderTokens(tokenize(cell))}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        }
        return (
          <p key={blockIdx} className="leading-relaxed">
            {renderTokens(tokenize(block.line))}
          </p>
        )
      })}
    </div>
  )
}
