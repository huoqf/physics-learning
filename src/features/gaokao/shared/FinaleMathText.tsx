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

function tokenize(raw: string): Token[] {
  const tokens: Token[] = []
  let lastIndex = 0

  for (const match of raw.matchAll(TOKEN_PATTERN)) {
    const start = match.index ?? 0
    if (start > lastIndex) {
      tokens.push({ kind: 'text', value: raw.slice(lastIndex, start) })
    }
    const segment = match[0]
    if (segment.startsWith('$$') && segment.endsWith('$$')) {
      tokens.push({ kind: 'display', value: segment.slice(2, -2) })
    } else if (segment.startsWith('$') && segment.endsWith('$')) {
      tokens.push({ kind: 'inline', value: segment.slice(1, -1) })
    } else if (segment.startsWith('**') && segment.endsWith('**')) {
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
          {tok.value}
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

export function FinaleMathText({
  text,
  className,
  inline = false,
}: FinaleMathTextProps) {
  if (inline) {
    return <span className={className}>{renderTokens(tokenize(text))}</span>
  }

  const lines = text.split('\n')

  return (
    <div className={className}>
      {lines.map((line, lineIdx) => {
        if (line.trim() === '') {
          return <div key={lineIdx} className="h-2" />
        }
        return (
          <p key={lineIdx} className="leading-relaxed">
            {renderTokens(tokenize(line))}
          </p>
        )
      })}
    </div>
  )
}
