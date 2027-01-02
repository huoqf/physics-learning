#!/usr/bin/env python3
"""把 scripts/extracted/ 里已人工核对的 2024 四省提取图迁移进前端资产,
并生成 Gaokao2024ExtractedDiagrams.tsx(注册表组件)。

映射关系为人工终审结论(见 scripts/extracted/*-2024/manifest.json 与终审拼版图):
每个 diagramId 对应题干原图;解析重绘图不入库。
"""

from __future__ import annotations

import json
import shutil
from pathlib import Path

ROOT = Path(r'D:/code/physic/physics-learning')
EX = ROOT / 'scripts/extracted'
ASSETS = ROOT / 'src/assets/gaokao-diagrams'
OUT_TSX = ROOT / 'src/components/Physics/ProblemDiagrams/Gaokao2024ExtractedDiagrams.tsx'

PROV_DIR = {'jiangsu': 'jiangsu-2024', 'guangdong': 'guangdong-2024',
            'hunan': 'hunan-2024', 'shandong': 'shandong-2024'}
PROV_CN = {'jiangsu': '江苏', 'guangdong': '广东', 'hunan': '湖南', 'shandong': '山东'}

# diagramId 后缀 -> (省, 源文件, 可选标签)
M: dict[str, list[tuple[str, str, str | None]]] = {
    'prob-2024-jiangsu-01': [('jiangsu', 'q01_fig1.svg', None)],
    'prob-2024-jiangsu-04': [('jiangsu', 'q04_fig1.svg', None)],
    'prob-2024-jiangsu-05': [('jiangsu', 'q05_fig1.svg', None)],
    'prob-2024-jiangsu-06': [('jiangsu', 'q06_fig1.svg', '图甲'), ('jiangsu', 'q06_fig2.svg', '图乙')],
    'prob-2024-jiangsu-07': [('jiangsu', 'q07_fig1.svg', None)],
    'prob-2024-jiangsu-08': [('jiangsu', 'q08_fig1.svg', None)],
    'prob-2024-jiangsu-09': [('jiangsu', 'q09_fig1.svg', None)],
    'prob-2024-jiangsu-10': [('jiangsu', 'q10_fig1.svg', None)],
    'prob-2024-jiangsu-11': [('jiangsu', 'q11_fig1.svg', None)],
    'prob-2024-jiangsu-12': [('jiangsu', 'q12_fig1.svg', '图1'), ('jiangsu', 'q12_fig2.svg', '图2'),
                             ('jiangsu', 'q12_fig3.svg', '图3'), ('jiangsu', 'q12_fig4.svg', '图4')],
    'prob-2024-jiangsu-15': [('jiangsu', 'q15_fig1.svg', None)],
    'prob-2024-jiangsu-16': [('jiangsu', 'q16_fig1.svg', None)],
    'prob-2024-guangdong-01': [('guangdong', 'q01_fig1.svg', None)],
    'prob-2024-guangdong-03': [('guangdong', 'q03_fig1.svg', None)],
    'prob-2024-guangdong-04': [('guangdong', 'q04_img1.png', None)],
    'prob-2024-guangdong-05': [('guangdong', 'q05_fig1.svg', None)],
    'prob-2024-guangdong-06': [('guangdong', 'q06_fig1.svg', None)],
    'prob-2024-guangdong-07': [('guangdong', 'q07_fig1.svg', None), ('guangdong', 'q07_fig2.svg', 'A'),
                               ('guangdong', 'q07_fig3.svg', 'B'), ('guangdong', 'q07_fig4.svg', 'C'),
                               ('guangdong', 'q07_fig5.svg', 'D')],
    'prob-2024-guangdong-08': [('guangdong', 'q08_fig1.svg', None)],
    'prob-2024-guangdong-09': [('guangdong', 'q09_fig1.svg', None)],
    'prob-2024-guangdong-10': [('guangdong', 'q09_fig2.svg', None)],
    'prob-2024-guangdong-11': [('guangdong', 'q11_img2.png', None), ('guangdong', 'q11_fig1.svg', None)],
    'prob-2024-guangdong-12': [('guangdong', 'q12_fig1.svg', None), ('guangdong', 'q12_fig2.svg', None),
                               ('guangdong', 'q12_fig3.svg', None)],
    'prob-2024-guangdong-13': [('guangdong', 'q13_fig1.svg', None)],
    'prob-2024-guangdong-14': [('guangdong', 'q14_fig1.svg', None), ('guangdong', 'q14_img2.png', None)],
    'prob-2024-guangdong-15': [('guangdong', 'q15_img1.png', None)],
    'prob-2024-hunan-02': [('hunan', 'q02_fig1.svg', None)],
    'prob-2024-hunan-03': [('hunan', 'q03_fig1.svg', None)],
    'prob-2024-hunan-04': [('hunan', 'q04_fig1.svg', None)],
    'prob-2024-hunan-05': [('hunan', 'q05_fig1.svg', 'A'), ('hunan', 'q05_fig2.svg', 'B'),
                           ('hunan', 'q05_fig3.svg', 'C'), ('hunan', 'q05_fig4.svg', 'D')],
    'prob-2024-hunan-06': [('hunan', 'q06_fig1.svg', None)],
    'prob-2024-hunan-08': [('hunan', 'q08_img1.png', None)],
    'prob-2024-hunan-09': [('hunan', 'q08_fig2.svg', None)],
    'prob-2024-hunan-10': [('hunan', 'q10_fig1.svg', None)],
    'prob-2024-hunan-11': [('hunan', 'q11_fig1.svg', '图a'), ('hunan', 'q11_fig2.svg', '图b'),
                           ('hunan', 'q11_img4.png', '图c'), ('hunan', 'q11_fig3.svg', '图d')],
    'prob-2024-hunan-12': [('hunan', 'q12_fig1.svg', '图a'), ('hunan', 'q12_fig2.svg', '图b')],
    'prob-2024-hunan-14': [('hunan', 'q14_fig1.svg', None)],
    'prob-2024-hunan-15': [('hunan', 'q15_fig1.svg', None)],
    'prob-2024-shandong-02': [('shandong', 'q02_img1.png', None)],
    'prob-2024-shandong-03': [('shandong', 'q03_fig1.svg', None)],
    'prob-2024-shandong-04': [('shandong', 'q04_img1.png', None)],
    'prob-2024-shandong-06': [('shandong', 'q06_fig1.svg', None)],
    'prob-2024-shandong-07': [('shandong', 'q07_fig1.svg', None)],
    'prob-2024-shandong-08': [('shandong', 'q08_img5.png', None), ('shandong', 'q08_fig1.svg', 'A'),
                              ('shandong', 'q08_fig2.svg', 'B'), ('shandong', 'q08_fig3.svg', 'C'),
                              ('shandong', 'q08_fig4.svg', 'D')],
    'prob-2024-shandong-09': [('shandong', 'q09_fig1.svg', None)],
    'prob-2024-shandong-10': [('shandong', 'q10_fig1.svg', None)],
    'prob-2024-shandong-11': [('shandong', 'q11_fig1.svg', None)],
    'prob-2024-shandong-12': [('shandong', 'q12_fig1.svg', None)],
    'prob-2024-shandong-13': [('shandong', 'q12_img2.png', None)],
    'prob-2024-shandong-14': [('shandong', 'q14_img2.png', None), ('shandong', 'q14_fig1.svg', None)],
    'prob-2024-shandong-15': [('shandong', 'q15_fig1.svg', None)],
    'prob-2024-shandong-16': [('shandong', 'q16_img1.png', None)],
    'prob-2024-shandong-17': [('shandong', 'q17_img1.png', None)],
    'prob-2024-shandong-18': [('shandong', 'q18_fig1.svg', None)],
}

# 多图题的行布局(按 items 下标);未列出的单图题默认 [[0]]
ROWS: dict[str, list[list[int]]] = {
    'prob-2024-jiangsu-06': [[0, 1]],
    'prob-2024-jiangsu-12': [[0, 1], [2, 3]],
    'prob-2024-guangdong-07': [[0], [1, 2], [3, 4]],
    'prob-2024-guangdong-11': [[0], [1]],
    'prob-2024-guangdong-12': [[0, 2], [1]],
    'prob-2024-guangdong-14': [[0, 1]],
    'prob-2024-hunan-05': [[0, 1], [2, 3]],
    'prob-2024-hunan-11': [[0, 1], [2, 3]],
    'prob-2024-hunan-12': [[0], [1]],
    'prob-2024-shandong-08': [[0], [1, 2, 3, 4]],
    'prob-2024-shandong-14': [[0], [1]],
}

SUFFIXES = 'abcdefghijkl'


def load_dims() -> dict[str, dict]:
    dims = {}
    for prov, d in PROV_DIR.items():
        man = json.load(open(EX / d / 'manifest.json', encoding='utf-8'))
        for f in man:
            if f.get('exported'):
                bb = f['bbox']
                w, h = bb[2] - bb[0], bb[3] - bb[1]
                if f['kind'] == 'image':
                    r = f['rect']
                    w, h = r[2] - r[0], r[3] - r[1]
                dim = dict(w=round(w, 1), h=round(h, 1))
                dims[f'{prov}:{f["file"]}'] = dim
                dims[f'{prov}:{Path(f["file"]).stem}'] = dim
    return dims


def patch_svg(dst: Path) -> None:
    """对少数本地教师版 PDF 原图存在的印刷/重绘瑕疵做确定性 SVG 修补。"""
    name = dst.name
    if name == 'prob-2024-shandong-09.svg':
        # 修正横轴 x/cm 印错 -> x/m：删除字母 c 路径，将字母 m 左移 4.1pt
        lines = dst.read_text(encoding='utf-8').splitlines(keepends=True)
        out = []
        removed_c = False
        shifted_m = False
        for line in lines:
            if 'd="M162.483 30.108H162.579' in line:
                removed_c = True
                continue
            if 'd="M164.549 33.701V32.708' in line:
                target = 'transform="matrix(1,0,0,-1,0,86)"'
                assert target in line, f'{name}: 找不到 m 路径变换矩阵'
                line = line.replace(target, 'transform="matrix(1,0,0,-1,-4.1,86)"', 1)
                shifted_m = True
            out.append(line)
        assert removed_c, f'{name}: 找不到 c 路径'
        assert shifted_m, f'{name}: 找不到 m 路径'
        dst.write_text(''.join(out), encoding='utf-8')
    elif name == 'prob-2024-guangdong-07-b.svg':
        # 选项 A：修正原 PDF 暧昧重绘，使斜线零点清晰对齐 H 处（y=H 时 F=mg>0，明确错误）
        text = dst.read_text(encoding='utf-8')
        pairs = [
            ('d="M11.103 66.884H50.7"', 'd="M11.103 66.884H43.5"'),
            ('d="M50.7 66.884 71.054 2.862"', 'd="M43.5 66.884 79.0 2.862"'),
        ]
        for old, new in pairs:
            assert old in text, f'{name}: 未找到 {old}'
            text = text.replace(old, new, 1)
        dst.write_text(text, encoding='utf-8')
    elif name == 'prob-2024-guangdong-07-c.svg':
        # 选项 B：修正原 PDF 暧昧重绘，使虚线 H 明显位于拐点左侧（y>H 后仍恒为 mg，明确错误）
        lines = dst.read_text(encoding='utf-8').splitlines(keepends=True)
        out = []
        matched_h_line = False
        matched_slope = False
        matched_dash = False
        matched_H_glyph = False
        for line in lines:
            if 'd="M10.718 66.884H57.394"' in line:
                line = line.replace('d="M10.718 66.884H57.394"', 'd="M10.718 66.884H61.5"', 1)
                matched_h_line = True
            elif 'd="M57.394 66.884 77.747 2.862"' in line:
                line = line.replace('d="M57.394 66.884 77.747 2.862"', 'd="M61.5 66.884 81.85 2.862"', 1)
                matched_slope = True
            elif 'd="M54.087 55.823' in line:
                target = 'transform="matrix(1,0,0,-1,0,83)"'
                assert target in line, f'{name}: 找不到虚线变换矩阵'
                line = line.replace(target, 'transform="matrix(1,0,0,-1,-8.0,83)"', 1)
                matched_dash = True
            elif 'd="M55.5 53.306H58.055' in line:
                target = 'transform="matrix(1,0,0,-1,0,83)"'
                assert target in line, f'{name}: 找不到 H 变换矩阵'
                line = line.replace(target, 'transform="matrix(1,0,0,-1,-8.0,83)"', 1)
                matched_H_glyph = True
            out.append(line)
        assert matched_h_line and matched_slope and matched_dash and matched_H_glyph, (
            f'{name}: 修补断言失败 h={matched_h_line} slope={matched_slope} '
            f'dash={matched_dash} H={matched_H_glyph}'
        )
        dst.write_text(''.join(out), encoding='utf-8')


def main() -> None:
    ASSETS.mkdir(parents=True, exist_ok=True)
    dims = load_dims()
    specs = []
    for did, items in M.items():
        out_items = []
        for k, (prov, src, label) in enumerate(items):
            ext = Path(src).suffix
            name = did if len(items) == 1 else f'{did}-{SUFFIXES[k]}'
            dst = ASSETS / f'{name}{ext}'
            shutil.copyfile(EX / PROV_DIR[prov] / src, dst)
            if ext == '.svg':
                patch_svg(dst)
            dim = dims[f'{prov}:{Path(src).stem}']
            out_items.append(dict(src=f'{name}{ext}', **dim, label=label))
        qnum = int(did.rsplit('-', 1)[1])
        prov_cn = PROV_CN[did.split('-')[2]]
        specs.append(dict(
            key=did,
            title=f'2024 {prov_cn}第 {qnum} 题题干示意图',
            items=out_items,
            rows=ROWS.get(did, [[0]]),
        ))

    imports = []
    body = []
    for s in specs:
        imports.append(f"import {s['key'].replace('-', '_')}_src from '@/assets/gaokao-diagrams/{s['items'][0]['src']}'")
    # 逐条生成(多图题的 import 单独列)
    import_lines = []
    entry_lines = []
    for s in specs:
        src_names = []
        for i, it in enumerate(s['items']):
            var = f"{s['key'].replace('-', '_')}_{SUFFIXES[i] if len(s['items']) > 1 else 'src'}"
            import_lines.append(f"import {var} from '@/assets/gaokao-diagrams/{it['src']}'")
            src_names.append(var)
        items_code = ', '.join(
            f"{{ src: {v}, w: {it['w']}, h: {it['h']}"
            + (f', label: {json.dumps(it["label"], ensure_ascii=False)}' if it['label'] else '')
            + ' }'
            for v, it in zip(src_names, s['items']))
        rows_code = json.dumps(s['rows'], separators=(',', ':')).replace('"', '')
        key = s['key']
        entry_lines.append(
            f"  '{key}': makeExtractedDiagram({{ title: {json.dumps(s['title'], ensure_ascii=False)}, items: [{items_code}], rows: {rows_code} }}),"
        )

    tsx = f"""/**
 * @file src/components/Physics/ProblemDiagrams/Gaokao2024ExtractedDiagrams.tsx
 * @description 2024 江苏/广东/湖南/山东真题题干配图(直接取自教师版 PDF 原图提取的
 * 矢量 SVG 与位图, 由 scripts/extract-pdf-diagrams.py 提取、人工逐图核对归属后入库)。
 * 本文件由 scripts/migrate-diagrams-2024.py 生成, 请勿手工编辑生成段;
 * 调整布局请改脚本中的 ROWS/LABELS 后重新生成。
 * 严格遵守项目规范: 组件内零硬编码 hex 颜色(使用 theme TOKENS)。
 */

import React from 'react'
import {{ colors }} from '@/theme'
import type {{ ProblemDiagramProps }} from './GaokaoProblemDiagrams'

{chr(10).join(sorted(set(import_lines)))}

interface ExtractedSpec {{
  title: string
  items: {{ src: string; w: number; h: number; label?: string }}[]
  rows: number[][]
}}

const W = 560
const GAP = 14
const LABEL_H = 20
const MAX_ROW_H = 300

function makeExtractedDiagram(spec: ExtractedSpec): React.FC<ProblemDiagramProps> {{
  return function ExtractedDiagram() {{
    const rowHeights = spec.rows.map(idxs => {{
      const aspect = idxs.reduce((s, i) => s + spec.items[i].w / spec.items[i].h, 0)
      return Math.min(MAX_ROW_H, (W - GAP * (idxs.length - 1)) / aspect)
    }})
    const rowLabelPad = spec.rows.map(idxs => (idxs.some(i => spec.items[i].label) ? LABEL_H : 0))
    const heights = spec.rows.map((_, r) => rowHeights[r] + rowLabelPad[r])
    const H = heights.reduce((a, b) => a + b, 0) + GAP * (spec.rows.length - 1)
    let y = 0
    return (
      <svg
        role="img"
        aria-label={{spec.title}}
        viewBox={{`0 0 ${{W}} ${{H}}`}}
        className="mx-auto block w-full max-w-[560px] select-none"
      >
        <title>{{spec.title}}</title>
        {{spec.rows.map((idxs, r) => {{
          const rh = rowHeights[r]
          const totalW = idxs.reduce((s, i) => s + spec.items[i].w * (rh / spec.items[i].h), 0) + GAP * (idxs.length - 1)
          let x = (W - totalW) / 2
          const top = y + rowLabelPad[r]
          const nodes = idxs.map((i, k) => {{
            const it = spec.items[i]
            const w = it.w * (rh / it.h)
            const node = (
              <g key={{`${{r}}-${{k}}`}}>
                {{it.label && (
                  <text
                    x={{x + w / 2}}
                    y={{top - 6}}
                    textAnchor="middle"
                    fontSize={{13}}
                    fill={{colors.neutral[700]}}
                  >
                    {{it.label}}
                  </text>
                )}}
                <image href={{it.src}} x={{x}} y={{top}} width={{w}} height={{rh}} />
              </g>
            )
            x += w + GAP
            return node
          }})
          y += heights[r] + GAP
          return <g key={{r}}>{{nodes}}</g>
        }})}}
      </svg>
    )
  }}
}}

/**
 * 2024 四省真题题干配图注册表(覆盖手写 TSX 同名 diagramId)。
 */
export const prob2024ExtractedRegistry: Record<string, React.FC<ProblemDiagramProps>> = {{
{chr(10).join(entry_lines)}
}}
"""
    OUT_TSX.write_text(tsx, encoding='utf-8')
    print(f'assets: {sum(len(v) for v in M.values())} 个文件 -> {ASSETS}')
    print(f'registry: {len(M)} 个 diagramId -> {OUT_TSX}')


if __name__ == '__main__':
    main()
