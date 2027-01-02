#!/usr/bin/env python3
"""从高考教师版 PDF 中提取题干配图（Form XObject）为独立 SVG/PNG。

用法:
    python scripts/extract-pdf-diagrams.py <pdf路径> --out <输出目录> [--zoom 3]

原理:
    教师版 PDF（LaTeX 排版）中的题图大多是独立的矢量 Form XObject（自带精确 BBox、
    自带 Resources），本脚本:
      1. 逐页扫描 `page.get_xobjects()`，筛选页面直接引用的 `Fm*` 对象（invoker==0），
         包装层(Im0/fzFrm0/fullpage)与内容层自动区分；
      2. 用小解释器解析页面内容流（q/Q/cm/Do），还原每个 Fm 的页面放置矩形；
      3. 在同一文档内嵌一个 BBox 尺寸的新页，内容流只画该 Fm，导出矢量 SVG + 位图 PNG
         （全程内存操作，不改动原 PDF）；
      4. 依据放置矩形上方最近的题号文本猜测归属题号，连同邻近文本写入 manifest.json，
         供人工快速核对（教师版答案内嵌、无独立答案区，题图归属最终以人工核对为准）。
    尺寸过小且过扁的对象（如 143x12pt 的公式横条）会被标记为 formula 并跳过导出。
"""

from __future__ import annotations

import argparse
import json
import re
from pathlib import Path

import pymupdf

# 内容流正规解释器(仅 q/Q/cm/Do)所需 token 模式
_STR_RE = re.compile(rb"\((?:[^()\\]|\\.|\([^()]*\))*\)|<[0-9A-Fa-f\s]*>")
_TOK_RE = re.compile(rb"/([A-Za-z0-9]+)\s+Do|([A-Za-z][A-Za-z0-9]*)|(-?(?:\d+(?:\.\d+)?|\.\d+))")
# 题号行: "4. " / "4．" / "12、" — 点号后必须跟空白, 避免误匹配 1.02 这类小数
QNUM_RE = re.compile(r"^\s*(\d{1,2})\s*[.．、]\s+\S+")


def parse_placements(page: pymupdf.Page) -> dict[str, pymupdf.Matrix]:
    """正规内容流解释器, 返回 {Do名称: 该对象被绘制时的CTM(PDF底左坐标)}。

    先剥离字符串/十六进制字面量避免数字污染, 再逐 token 处理:
    cm 按 PDF 语义复合(CTM' = M x CTM_old, 覆盖流首全局变换), q/Q 压栈弹栈。
    """
    stream = _STR_RE.sub(b" ", page.read_contents())
    ctm = pymupdf.Matrix(1, 0, 0, 1, 0, 0)
    stack: list[pymupdf.Matrix] = []
    nums: list[float] = []
    placements: dict[str, pymupdf.Matrix] = {}
    for tok in _TOK_RE.finditer(stream):
        do_name, op, num = tok.groups()
        if do_name:
            placements[do_name.decode()] = ctm
            nums = []
        elif op == b"q":
            stack.append(ctm)
        elif op == b"Q":
            if stack:
                ctm = stack.pop()
        elif op == b"cm" and len(nums) >= 6:
            ctm = pymupdf.Matrix(*nums[-6:]) * ctm  # 先应用 M, 再接原 CTM
            nums = []
        elif num is not None:
            nums.append(float(num))
        else:  # 其他算子(Tf/Td/TJ/RG...)清空数字缓冲
            nums = []
    return placements


def map_bbox(matrix: pymupdf.Matrix, bbox: pymupdf.Rect, page_h: float) -> pymupdf.Rect:
    """CTM 映射 BBox 四角, 并从 PDF 底左坐标转换为页面顶左坐标矩形。"""
    corners = [
        pymupdf.Point(bbox.x0, bbox.y0) * matrix,
        pymupdf.Point(bbox.x1, bbox.y0) * matrix,
        pymupdf.Point(bbox.x0, bbox.y1) * matrix,
        pymupdf.Point(bbox.x1, bbox.y1) * matrix,
    ]
    xs = [p.x for p in corners]
    ys = [page_h - p.y for p in corners]
    return pymupdf.Rect(min(xs), min(ys), max(xs), max(ys))


def question_lines(page: pymupdf.Page) -> list[tuple[int, float]]:
    """返回 [(题号, 行顶部y), ...], 用于归属猜测。"""
    out = []
    for line_text, spans in extract_lines(page):
        m = QNUM_RE.match(line_text)
        if m:
            out.append((int(m.group(1)), spans))
    return out


def extract_lines(page: pymupdf.Page) -> list[tuple[str, float]]:
    lines = []
    d = page.get_text("dict")
    for block in d.get("blocks", []):
        for line in block.get("lines", []):
            text = "".join(s["text"] for s in line.get("spans", [])).strip()
            if text:
                lines.append((text, line["bbox"][1]))
    return lines


def extract_figure(doc: pymupdf.Document, xref: int, name: str, bbox: pymupdf.Rect,
                   zoom: int = 3) -> tuple[str, bytes]:
    """在同一文档内嵌一个 BBox 尺寸的新页, 只画该 Fm, 返回 (svg文本, png字节)。"""
    w, h = bbox.width, bbox.height
    new_page = doc.new_page(width=w, height=h)
    stream = f"q 1 0 0 1 0 0 cm /{name} Do Q".encode()
    sx = doc.get_new_xref()
    doc.update_object(sx, f"<< /Length {len(stream)} >>")
    doc.update_stream(sx, stream)
    doc.xref_set_key(new_page.xref, "Contents", f"{sx} 0 R")
    doc.xref_set_key(new_page.xref, "Resources", f"<< /XObject << /{name} {xref} 0 R >> >>")
    svg = new_page.get_svg_image()
    png = new_page.get_pixmap(matrix=pymupdf.Matrix(zoom, zoom), alpha=False).tobytes(output="png")
    # 还原文档: 删除追加的页与临时对象
    doc.delete_page(doc.page_count - 1)
    return svg, png


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("pdf", type=Path, help="教师版 PDF 路径")
    ap.add_argument("--out", type=Path, required=True, help="输出目录")
    ap.add_argument("--zoom", type=int, default=3, help="PNG 放大倍数(默认3x=216dpi)")
    ap.add_argument("--stem-color", default=None, help="可选: 将 SVG 纯黑替换为该色值, 如 currentColor")
    args = ap.parse_args()

    doc = pymupdf.open(args.pdf)
    args.out.mkdir(parents=True, exist_ok=True)

    # 阶段1: 收集元数据(先完成所有只读扫描, 再进入追加页面的提取阶段)
    figs: list[dict] = []
    last_q = None  # 跨页记忆: 题干起于上一页的图, 归属延续上一页最后的题号
    seen_img_xrefs: set[int] = set()
    for pno in range(doc.page_count):
        page = doc[pno]
        page_h = page.rect.height
        xobjs = [xo for xo in page.get_xobjects() if xo[2] == 0]  # invoker==0: 页面直接引用
        # 位图仪器照片等 Image XObject: 同一 xref 可能被多页引用, 按 xref 去重
        img_entries = []
        for img in page.get_images(full=True):
            xref = img[0]
            if xref in seen_img_xrefs:
                continue
            rects = page.get_image_rects(xref)
            if rects:
                seen_img_xrefs.add(xref)
                img_entries.append((xref, rects[0]))
        if not xobjs and not img_entries:
            continue
        placements = parse_placements(page)
        qlines = question_lines(page)
        lines = extract_lines(page)
        for xref, name, _inv, bb in xobjs:
            bbox = pymupdf.Rect(bb)
            mat = placements.get(name)
            rect = map_bbox(mat, bbox, page_h) if mat else None
            # 归属猜测: 放置矩形上方最近的题号(含跨页延续)
            guess_q, prev_texts = None, []
            if rect:
                fig_top = rect.y0
                above = [q for q, y in qlines if y <= fig_top + 6]
                guess_q = max(above) if above else last_q
                prev_texts = [t for t, y in lines if y <= fig_top and y >= fig_top - 120]
            else:
                guess_q = last_q
            is_formula = bbox.height < 25 and bbox.width > 100
            figs.append(
                dict(kind="form", name=name, xref=xref, page=pno,
                     bbox=[round(v, 1) for v in bbox],
                     rect=[round(v, 1) for v in rect] if rect else None,
                     guessed_question=guess_q, is_formula=is_formula,
                     nearby_text=[t[:60] for t in prev_texts[-4:]],
                     page_height=round(page_h, 1))
            )
        for xref, irect in img_entries:
            fig_top = irect.y0
            above = [q for q, y in qlines if y <= fig_top + 6]
            guess_q = max(above) if above else last_q
            prev_texts = [t for t, y in lines if y <= fig_top and y >= fig_top - 120]
            figs.append(
                dict(kind="image", name=f"Im{xref}", xref=xref, page=pno,
                     bbox=[round(v, 1) for v in irect],
                     rect=[round(v, 1) for v in irect],
                     guessed_question=guess_q, is_formula=False,
                     nearby_text=[t[:60] for t in prev_texts[-4:]],
                     page_height=round(page_h, 1))
            )
        if qlines:
            last_q = max(q for q, _ in qlines)

    # 阶段2: 逐图提取(此阶段会向内存文档追加临时页)
    manifest = []
    counters: dict[int, int] = {}
    for fig in figs:
        note = "疑似公式横条, 人工复核" if fig["is_formula"] else None
        q = fig["guessed_question"]
        key = q if q is not None else -1
        counters[key] = counters.get(key, 0) + 1
        stem = f"q{q:02d}" if q is not None else f"p{fig['page']}x{fig['xref']}"
        suffix = "img" if fig["kind"] == "image" else "fig"
        fname = f"{stem}_{suffix}{counters[key]}"
        if fig["kind"] == "image":
            info = doc.extract_image(fig["xref"])
            data, ext = info["image"], info["ext"]
            if ext not in ("png", "jpg", "jpeg"):
                pix = pymupdf.Pixmap(doc, fig["xref"])
                if pix.alpha:
                    pix = pymupdf.Pixmap(pix, 0)
                data, ext = pix.tobytes(output="png"), "png"
            (args.out / f"{fname}.{ext}").write_bytes(data)
            manifest.append({**fig, "exported": True, "file": f"{fname}.{ext}"})
            continue
        svg, png = extract_figure(doc, fig["xref"], fig["name"],
                                  pymupdf.Rect(*fig["bbox"]), zoom=args.zoom)
        if args.stem_color:
            svg = re.sub(r'fill:\s*rgb\(0\.000000%,0\.000000%,0\.000000%\)',
                         f"fill:{args.stem_color}", svg)
        (args.out / f"{fname}.svg").write_text(svg, encoding="utf-8")
        (args.out / f"{fname}.png").write_bytes(png)
        manifest.append({**fig, "exported": True, "file": fname, **({"note": note} if note else {})})

    (args.out / "manifest.json").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    n_ok = sum(1 for m in manifest if m.get("exported"))
    print(f"完成: 共 {len(figs)} 个 Fm 对象, 导出 {n_ok} 幅 SVG+PNG -> {args.out}")
    for m in manifest:
        tag = "公式?" if m.get("is_formula") else (f"Q{m['guessed_question']}" if m.get("guessed_question") else "题号?")
        print(f"  {m['file'] if m.get('exported') else '(跳过)':<14} p{m['page']} {tag:<6} bbox={m['bbox']}")


if __name__ == "__main__":
    main()
