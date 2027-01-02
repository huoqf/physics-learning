#!/usr/bin/env python3
"""将已完成人工视觉核审的 2024 湖北 + 2025 全系列(7卷) + 2026 全系列(5卷)
教师版 PDF 原图提取件迁移至 src/assets/gaokao-diagrams/，并生成分层注册表组件：
  - Gaokao2024ExtractedDiagrams.tsx（保留既有 2024 苏/粤/湘/鲁 + 新增 2024 鄂；修复 粤12/鲁08 行序）
  - Gaokao2025ExtractedDiagrams.tsx（2025 鄂/粤/湘/鲁/苏/浙1月/浙6月）
  - Gaokao2026ExtractedDiagrams.tsx（2026 鄂/粤/湘/鲁/苏）

同时执行确定性去剧透/勘误修补：
  1. 去除教师版 PDF 正确选项图上的浅绿高亮底色 RGB(232,241,238) -> 纯白(255,255,255)
  2. 互换 2025 广东第 13 题重绘图上的 h₂（上方铸型室）与 h₁（下方气室液面）标签
"""

from __future__ import annotations

import json
from pathlib import Path
from PIL import Image

ROOT = Path(r'D:/code/physic/physics-learning')
EX = ROOT / 'scripts/extracted'
ASSETS = ROOT / 'src/assets/gaokao-diagrams'
DIAGRAMS_DIR = ROOT / 'src/components/Physics/ProblemDiagrams'

SUFFIXES = 'abcdefghijkl'

# 已知含浅绿答案高亮背景 RGB(232,241,238) 的正确选项图
STRIP_MINT_BG = {
    ('guangdong-2025', 'q07_fig2.png'),
    ('guangdong-2026', 'q07_fig3.png'),
    ('shandong-2026', 'q11_fig2.png'),
    ('zhejiang-2025-01', 'q09_fig2.png'),
    ('zhejiang-2025-06', 'q05_fig5.png'),
}

# ── 2024 湖北新增（既有苏/粤/湘/鲁资产原地保留，仅在此登记引用）──
HUBEI_2024: dict[str, tuple[str, list[tuple[str, str, str | None]], list[list[int]]]] = {
    'prob-2024-hubei-03': ('2024 湖北第 3 题题干示意图', [('hubei-2024', 'q03_fig1.png', None)], [[0]]),
    'prob-2024-hubei-04': ('2024 湖北第 4 题题干示意图', [('hubei-2024', 'q04_fig1.png', None)], [[0]]),
    'prob-2024-hubei-05': ('2024 湖北第 5 题题干示意图', [('hubei-2024', 'q05_fig1.png', None)], [[0]]),
    'prob-2024-hubei-06': ('2024 湖北第 6 题题干示意图', [('hubei-2024', 'q06_fig1.png', None)], [[0]]),
    'prob-2024-hubei-07': ('2024 湖北第 7 题题干示意图', [('hubei-2024', 'q07_fig1.png', None)], [[0]]),
    'prob-2024-hubei-09': ('2024 湖北第 9 题题干示意图', [('hubei-2024', 'q09_fig1.png', None)], [[0]]),
    'prob-2024-hubei-10': ('2024 湖北第 10 题题干示意图', [('hubei-2024', 'q10_fig1.png', None)], [[0]]),
    'prob-2024-hubei-11': ('2024 湖北第 11 题题干示意图', [('hubei-2024', 'q10_img2.png', '图 a'), ('hubei-2024', 'q10_img3.png', '图 b')], [[0, 1]]),
    'prob-2024-hubei-12': ('2024 湖北第 12 题题干示意图', [('hubei-2024', 'q12_img1.png', '图 a'), ('hubei-2024', 'q12_img2.png', '图 b')], [[0, 1]]),
    'prob-2024-hubei-13': ('2024 湖北第 13 题题干示意图', [('hubei-2024', 'q13_fig1.png', None)], [[0]]),
    'prob-2024-hubei-14': ('2024 湖北第 14 题题干示意图', [('hubei-2024', 'q14_fig1.png', None)], [[0]]),
    'prob-2024-hubei-15': ('2024 湖北第 15 题题干示意图', [('hubei-2024', 'q15_fig1.png', None)], [[0]]),
}

# ── 2025 全系列（7 卷）──
MAP_2025: dict[str, tuple[str, list[tuple[str, str, str | None]], list[list[int]]]] = {
    # 湖北
    'prob-2025-hubei-03': ('2025 湖北第 3 题题干示意图', [('hubei-2025', 'p1x31_img1.png', None)], [[0]]),
    'prob-2025-hubei-04': ('2025 湖北第 4 题题干示意图', [('hubei-2025', 'q04_img1.png', None)], [[0]]),
    'prob-2025-hubei-05': ('2025 湖北第 5 题题干示意图', [('hubei-2025', 'q05_img1.png', '图 a'), ('hubei-2025', 'q05_img2.png', '图 b')], [[0, 1]]),
    'prob-2025-hubei-07': ('2025 湖北第 7 题题干示意图', [('hubei-2025', 'q07_img1.png', '图 a'), ('hubei-2025', 'q07_img2.png', '图 b')], [[0, 1]]),
    'prob-2025-hubei-08': ('2025 湖北第 8 题题干示意图', [('hubei-2025', 'q08_img1.png', None)], [[0]]),
    'prob-2025-hubei-09': ('2025 湖北第 9 题题干示意图', [('hubei-2025', 'q09_img1.png', None)], [[0]]),
    'prob-2025-hubei-10': ('2025 湖北第 10 题题干示意图', [('hubei-2025', 'q10_img1.png', None)], [[0]]),
    'prob-2025-hubei-11': ('2025 湖北第 11 题题干示意图', [('hubei-2025', 'q11_img1.png', '图 a'), ('hubei-2025', 'q11_img2.png', '图 b')], [[0, 1]]),
    'prob-2025-hubei-12': ('2025 湖北第 12 题题干示意图', [('hubei-2025', 'q12_img1.png', '图 a'), ('hubei-2025', 'q12_img2.png', '图 b')], [[0, 1]]),
    'prob-2025-hubei-13': ('2025 湖北第 13 题题干示意图', [('hubei-2025', 'q13_img1.png', None)], [[0]]),
    'prob-2025-hubei-14': ('2025 湖北第 14 题题干示意图', [('hubei-2025', 'q14_img1.png', None)], [[0]]),
    'prob-2025-hubei-15': ('2025 湖北第 15 题题干示意图', [('hubei-2025', 'q15_img1.png', None)], [[0]]),
    # 广东
    'prob-2025-guangdong-02': ('2025 广东第 2 题题干示意图', [('guangdong-2025', 'q02_fig1.png', None)], [[0]]),
    'prob-2025-guangdong-04': ('2025 广东第 4 题题干示意图', [('guangdong-2025', 'q04_fig1.png', None)], [[0]]),
    'prob-2025-guangdong-06': ('2025 广东第 6 题题干示意图', [('guangdong-2025', 'q04_fig3.png', None)], [[0]]),
    'prob-2025-guangdong-07': ('2025 广东第 7 题题干示意图', [
        ('guangdong-2025', 'q07_fig1.png', None),
        ('guangdong-2025', 'q07_fig2.png', 'A'),
        ('guangdong-2025', 'q07_fig3.png', 'B'),
        ('guangdong-2025', 'q07_fig4.png', 'C'),
        ('guangdong-2025', 'q07_fig5.png', 'D'),
    ], [[0], [1, 2], [3, 4]]),
    'prob-2025-guangdong-08': ('2025 广东第 8 题题干示意图', [('guangdong-2025', 'q08_fig1.png', None)], [[0]]),
    'prob-2025-guangdong-09': ('2025 广东第 9 题题干示意图', [('guangdong-2025', 'q09_img1.png', None)], [[0]]),
    'prob-2025-guangdong-10': ('2025 广东第 10 题题干示意图', [('guangdong-2025', 'q10_fig1.png', None)], [[0]]),
    'prob-2025-guangdong-11': ('2025 广东第 11 题题干示意图', [
        ('guangdong-2025', 'q10_fig3.png', '图 a'),
        ('guangdong-2025', 'q10_fig4.png', '图 b'),
    ], [[0, 1]]),
    'prob-2025-guangdong-12': ('2025 广东第 12 题题干示意图', [
        ('guangdong-2025', 'q12_fig1.png', '图 a'),
        ('guangdong-2025', 'q12_fig2.png', '图 b'),
        ('guangdong-2025', 'q12_fig3.png', '图 c'),
        ('guangdong-2025', 'q12_fig4.png', '图 d'),
    ], [[0, 1], [2, 3]]),
    'prob-2025-guangdong-13': ('2025 广东第 13 题题干示意图', [('guangdong-2025', 'q13_fig1.png', None)], [[0]]),
    'prob-2025-guangdong-14': ('2025 广东第 14 题题干示意图', [
        ('guangdong-2025', 'q13_fig2.png', '图 a'),
        ('guangdong-2025', 'q13_fig3.png', '图 b'),
    ], [[0, 1]]),
    'prob-2025-guangdong-15': ('2025 广东第 15 题题干示意图', [('guangdong-2025', 'q15_fig1.png', None)], [[0]]),
    # 湖南
    'prob-2025-hunan-02': ('2025 湖南第 2 题题干示意图', [
        ('hunan-2025', 'q02_fig1.png', None),
        ('hunan-2025', 'q02_img2.png', 'A'),
        ('hunan-2025', 'q02_img3.png', 'B'),
        ('hunan-2025', 'q02_img4.png', 'C'),
        ('hunan-2025', 'q02_img5.png', 'D'),
    ], [[0], [1, 2], [3, 4]]),
    'prob-2025-hunan-03': ('2025 湖南第 3 题题干示意图', [('hunan-2025', 'q03_fig1.png', None)], [[0]]),
    'prob-2025-hunan-05': ('2025 湖南第 5 题题干示意图', [('hunan-2025', 'q05_img1.png', None)], [[0]]),
    'prob-2025-hunan-06': ('2025 湖南第 6 题题干示意图', [('hunan-2025', 'q06_img1.png', None)], [[0]]),
    'prob-2025-hunan-07': ('2025 湖南第 7 题题干示意图', [('hunan-2025', 'q07_img1.png', None)], [[0]]),
    'prob-2025-hunan-08': ('2025 湖南第 8 题题干示意图', [('hunan-2025', 'q08_img1.png', None)], [[0]]),
    'prob-2025-hunan-09': ('2025 湖南第 9 题题干示意图', [('hunan-2025', 'q09_img1.png', None)], [[0]]),
    'prob-2025-hunan-10': ('2025 湖南第 10 题题干示意图', [('hunan-2025', 'q10_fig1.png', None)], [[0]]),
    'prob-2025-hunan-11': ('2025 湖南第 11 题题干示意图', [
        ('hunan-2025', 'q11_img1.png', '图 1'),
        ('hunan-2025', 'q11_img2.png', '图 2'),
    ], [[0, 1]]),
    'prob-2025-hunan-12': ('2025 湖南第 12 题题干示意图', [
        ('hunan-2025', 'q12_img1.png', '图 1'),
        ('hunan-2025', 'q12_img2.png', '图 2'),
        ('hunan-2025', 'q12_img3.png', '图 3'),
        ('hunan-2025', 'q12_img4.png', '图 4'),
    ], [[0, 1], [2, 3]]),
    'prob-2025-hunan-13': ('2025 湖南第 13 题题干示意图', [('hunan-2025', 'q13_img1.png', None)], [[0]]),
    'prob-2025-hunan-14': ('2025 湖南第 14 题题干示意图', [('hunan-2025', 'q14_img1.png', None)], [[0]]),
    'prob-2025-hunan-15': ('2025 湖南第 15 题题干示意图', [('hunan-2025', 'q14_img2.png', None)], [[0]]),
    # 山东
    'prob-2025-shandong-01': ('2025 山东第 1 题题干示意图', [('shandong-2025', 'q01_fig1.png', None)], [[0]]),
    'prob-2025-shandong-02': ('2025 山东第 2 题题干示意图', [('shandong-2025', 'q02_fig1.png', None)], [[0]]),
    'prob-2025-shandong-03': ('2025 山东第 3 题题干示意图', [('shandong-2025', 'q03_fig1.png', None)], [[0]]),
    'prob-2025-shandong-06': ('2025 山东第 6 题题干示意图', [('shandong-2025', 'q06_img1.png', None)], [[0]]),
    'prob-2025-shandong-07': ('2025 山东第 7 题题干示意图', [('shandong-2025', 'q07_fig1.png', None)], [[0]]),
    'prob-2025-shandong-08': ('2025 山东第 8 题题干示意图', [('shandong-2025', 'q08_fig1.png', None)], [[0]]),
    'prob-2025-shandong-09': ('2025 山东第 9 题题干示意图', [('shandong-2025', 'q09_fig1.png', None)], [[0]]),
    'prob-2025-shandong-10': ('2025 山东第 10 题题干示意图', [('shandong-2025', 'q10_fig1.png', None)], [[0]]),
    'prob-2025-shandong-11': ('2025 山东第 11 题题干示意图', [('shandong-2025', 'q11_fig1.png', None)], [[0]]),
    'prob-2025-shandong-12': ('2025 山东第 12 题题干示意图', [
        ('shandong-2025', 'q12_fig1.png', '图甲'),
        ('shandong-2025', 'q12_fig2.png', '图乙'),
    ], [[0, 1]]),
    'prob-2025-shandong-13': ('2025 山东第 13 题题干示意图', [
        ('shandong-2025', 'q13_fig1.png', '图甲'),
        ('shandong-2025', 'q13_fig2.png', '图乙'),
    ], [[0, 1]]),
    'prob-2025-shandong-14': ('2025 山东第 14 题题干示意图', [
        ('shandong-2025', 'q14_fig1.png', '图甲'),
        ('shandong-2025', 'q14_fig2.png', '图乙'),
        ('shandong-2025', 'q14_fig3.png', '图丙'),
    ], [[0, 1], [2]]),
    'prob-2025-shandong-15': ('2025 山东第 15 题题干示意图', [('shandong-2025', 'q15_fig1.png', None)], [[0]]),
    'prob-2025-shandong-16': ('2025 山东第 16 题题干示意图', [('shandong-2025', 'q16_fig1.png', None)], [[0]]),
    'prob-2025-shandong-17': ('2025 山东第 17 题题干示意图', [('shandong-2025', 'q17_fig1.png', None)], [[0]]),
    'prob-2025-shandong-18': ('2025 山东第 18 题题干示意图', [('shandong-2025', 'q18_fig1.png', None)], [[0]]),
    # 江苏
    'prob-2025-jiangsu-02': ('2025 江苏第 2 题题干示意图', [('jiangsu-2025', 'q02_img1.png', None)], [[0]]),
    'prob-2025-jiangsu-03': ('2025 江苏第 3 题题干示意图', [('jiangsu-2025', 'q03_img1.png', None)], [[0]]),
    'prob-2025-jiangsu-04': ('2025 江苏第 4 题题干示意图', [('jiangsu-2025', 'q04_fig1.png', None)], [[0]]),
    'prob-2025-jiangsu-05': ('2025 江苏第 5 题题干示意图', [
        ('jiangsu-2025', 'q05_img1.png', None),
        ('jiangsu-2025', 'q05_img2.png', 'A'),
        ('jiangsu-2025', 'q05_img3.png', 'B'),
        ('jiangsu-2025', 'q05_img4.png', 'C'),
        ('jiangsu-2025', 'q05_img5.png', 'D'),
    ], [[0], [1, 2], [3, 4]]),
    'prob-2025-jiangsu-06': ('2025 江苏第 6 题题干示意图', [('jiangsu-2025', 'q06_img1.png', None)], [[0]]),
    'prob-2025-jiangsu-07': ('2025 江苏第 7 题题干示意图', [('jiangsu-2025', 'q07_img1.png', None)], [[0]]),
    'prob-2025-jiangsu-08': ('2025 江苏第 8 题题干示意图', [('jiangsu-2025', 'q08_img1.png', None)], [[0]]),
    'prob-2025-jiangsu-09': ('2025 江苏第 9 题题干示意图', [('jiangsu-2025', 'q09_img1.png', None)], [[0]]),
    'prob-2025-jiangsu-10': ('2025 江苏第 10 题题干示意图', [('jiangsu-2025', 'q10_img1.png', None)], [[0]]),
    'prob-2025-jiangsu-11': ('2025 江苏第 11 题题干示意图', [
        ('jiangsu-2025', 'q11_img1.png', '装置图'),
        ('jiangsu-2025', 'q11_img2.png', '图甲'),
        ('jiangsu-2025', 'q11_img3.png', '图乙'),
        ('jiangsu-2025', 'q11_img4.png', '图丙'),
    ], [[0, 3], [1, 2]]),
    'prob-2025-jiangsu-13': ('2025 江苏第 13 题题干示意图', [('jiangsu-2025', 'q13_img1.png', None)], [[0]]),
    'prob-2025-jiangsu-14': ('2025 江苏第 14 题题干示意图', [('jiangsu-2025', 'q14_img1.png', None)], [[0]]),
    'prob-2025-jiangsu-15': ('2025 江苏第 15 题题干示意图', [
        ('jiangsu-2025', 'q15_img1.png', '图甲'),
        ('jiangsu-2025', 'q15_img2.png', '图乙'),
    ], [[0, 1]]),
    # 浙江（1月）
    'prob-2025-zhejiang-01-02': ('2025 浙江(1月)第 2 题题干示意图', [('zhejiang-2025-01', 'q02_img1.png', None)], [[0]]),
    'prob-2025-zhejiang-01-03': ('2025 浙江(1月)第 3 题题干示意图', [('zhejiang-2025-01', 'q03_img1.png', None)], [[0]]),
    'prob-2025-zhejiang-01-04': ('2025 浙江(1月)第 4 题题干示意图', [('zhejiang-2025-01', 'q04_fig1.png', None)], [[0]]),
    'prob-2025-zhejiang-01-06': ('2025 浙江(1月)第 6 题题干示意图', [('zhejiang-2025-01', 'q06_img1.png', None)], [[0]]),
    'prob-2025-zhejiang-01-07': ('2025 浙江(1月)第 7 题题干示意图', [
        ('zhejiang-2025-01', 'q07_fig1.png', '图 1'),
        ('zhejiang-2025-01', 'q07_fig2.png', '图 2'),
        ('zhejiang-2025-01', 'q07_fig3.png', '图 3'),
        ('zhejiang-2025-01', 'q07_fig4.png', '图 4'),
    ], [[0, 1], [2, 3]]),
    'prob-2025-zhejiang-01-08': ('2025 浙江(1月)第 8 题题干示意图', [('zhejiang-2025-01', 'q08_fig1.png', None)], [[0]]),
    'prob-2025-zhejiang-01-09': ('2025 浙江(1月)第 9 题题干示意图', [
        ('zhejiang-2025-01', 'q09_fig1.png', 'A'),
        ('zhejiang-2025-01', 'q09_fig2.png', 'B'),
        ('zhejiang-2025-01', 'q09_fig3.png', 'C'),
        ('zhejiang-2025-01', 'q09_fig4.png', 'D'),
    ], [[0, 1], [2, 3]]),
    'prob-2025-zhejiang-01-10': ('2025 浙江(1月)第 10 题题干示意图', [
        ('zhejiang-2025-01', 'q10_fig1.png', '图 1'),
        ('zhejiang-2025-01', 'q10_fig2.png', '图 2'),
    ], [[0, 1]]),
    'prob-2025-zhejiang-01-11': ('2025 浙江(1月)第 11 题题干示意图', [
        ('zhejiang-2025-01', 'q11_fig1.png', '图 1'),
        ('zhejiang-2025-01', 'q11_fig2.png', '图 2'),
    ], [[0, 1]]),
    'prob-2025-zhejiang-01-12': ('2025 浙江(1月)第 12 题题干示意图', [
        ('zhejiang-2025-01', 'q12_fig1.png', '图 1'),
        ('zhejiang-2025-01', 'q12_fig2.png', '图 2'),
    ], [[0, 1]]),
    'prob-2025-zhejiang-01-13': ('2025 浙江(1月)第 13 题题干示意图', [
        ('zhejiang-2025-01', 'q12_fig3.png', '图 1'),
        ('zhejiang-2025-01', 'q12_fig4.png', '图 2'),
    ], [[0, 1]]),
    'prob-2025-zhejiang-01-14': ('2025 浙江(1月)第 14 题题干示意图', [
        ('zhejiang-2025-01', 'q12_fig5.png', '装置图'),
        ('zhejiang-2025-01', 'q12_fig6.png', '纸带图'),
        ('zhejiang-2025-01', 'q12_fig7.png', '图 1'),
        ('zhejiang-2025-01', 'q12_img8.png', '图 2'),
    ], [[0, 1], [2, 3]]),
    'prob-2025-zhejiang-01-15': ('2025 浙江(1月)第 15 题题干示意图', [('zhejiang-2025-01', 'q12_img9.png', None)], [[0]]),
    'prob-2025-zhejiang-01-16': ('2025 浙江(1月)第 16 题题干示意图', [('zhejiang-2025-01', 'q16_fig1.png', None)], [[0]]),
    'prob-2025-zhejiang-01-17': ('2025 浙江(1月)第 17 题题干示意图', [('zhejiang-2025-01', 'q17_fig1.png', None)], [[0]]),
    'prob-2025-zhejiang-01-18': ('2025 浙江(1月)第 18 题题干示意图', [('zhejiang-2025-01', 'q18_fig1.png', None)], [[0]]),
    'prob-2025-zhejiang-01-19': ('2025 浙江(1月)第 19 题题干示意图', [('zhejiang-2025-01', 'q19_img1.png', None)], [[0]]),
    'prob-2025-zhejiang-01-20': ('2025 浙江(1月)第 20 题题干示意图', [
        ('zhejiang-2025-01', 'q19_fig2.png', '图 1'),
        ('zhejiang-2025-01', 'q19_fig3.png', '图 2'),
    ], [[0, 1]]),
    # 浙江（6月）
    'prob-2025-zhejiang-06-03': ('2025 浙江(6月)第 3 题题干示意图', [('zhejiang-2025-06', 'q03_fig1.png', None)], [[0]]),
    'prob-2025-zhejiang-06-04': ('2025 浙江(6月)第 4 题题干示意图', [('zhejiang-2025-06', 'q04_img1.png', None)], [[0]]),
    'prob-2025-zhejiang-06-05': ('2025 浙江(6月)第 5 题题干示意图', [
        ('zhejiang-2025-06', 'q05_fig1.png', None),
        ('zhejiang-2025-06', 'q05_fig2.png', 'A'),
        ('zhejiang-2025-06', 'q05_fig3.png', 'B'),
        ('zhejiang-2025-06', 'q05_fig4.png', 'C'),
        ('zhejiang-2025-06', 'q05_fig5.png', 'D'),
    ], [[0], [1, 2], [3, 4]]),
    'prob-2025-zhejiang-06-06': ('2025 浙江(6月)第 6 题题干示意图', [('zhejiang-2025-06', 'q06_fig1.png', None)], [[0]]),
    'prob-2025-zhejiang-06-07': ('2025 浙江(6月)第 7 题题干示意图', [('zhejiang-2025-06', 'q07_img1.png', None)], [[0]]),
    'prob-2025-zhejiang-06-08': ('2025 浙江(6月)第 8 题题干示意图', [('zhejiang-2025-06', 'q08_fig1.png', None)], [[0]]),
    'prob-2025-zhejiang-06-10': ('2025 浙江(6月)第 10 题题干示意图', [('zhejiang-2025-06', 'q10_img1.png', None)], [[0]]),
    'prob-2025-zhejiang-06-12': ('2025 浙江(6月)第 12 题题干示意图', [('zhejiang-2025-06', 'q12_img1.png', None)], [[0]]),
    'prob-2025-zhejiang-06-13': ('2025 浙江(6月)第 13 题题干示意图', [('zhejiang-2025-06', 'q13_fig1.png', None)], [[0]]),
    'prob-2025-zhejiang-06-14': ('2025 浙江(6月)第 14 题题干示意图', [
        ('zhejiang-2025-06', 'q13_img4.png', None),
        ('zhejiang-2025-06', 'q13_img5.png', None),
    ], [[0], [1]]),
    'prob-2025-zhejiang-06-15': ('2025 浙江(6月)第 15 题题干示意图', [('zhejiang-2025-06', 'q13_img7.png', None)], [[0]]),
    'prob-2025-zhejiang-06-16': ('2025 浙江(6月)第 16 题题干示意图', [('zhejiang-2025-06', 'q16_fig1.png', None)], [[0]]),
    'prob-2025-zhejiang-06-17': ('2025 浙江(6月)第 17 题题干示意图', [('zhejiang-2025-06', 'q17_img1.png', None)], [[0]]),
    'prob-2025-zhejiang-06-18': ('2025 浙江(6月)第 18 题题干示意图', [('zhejiang-2025-06', 'q17_img2.png', None)], [[0]]),
}

# ── 2026 全系列（5 卷）──
MAP_2026: dict[str, tuple[str, list[tuple[str, str, str | None]], list[list[int]]]] = {
    # 湖北
    'prob-2026-hubei-04': ('2026 湖北第 4 题题干示意图', [('hubei-2026', 'q04_fig1.png', None)], [[0]]),
    'prob-2026-hubei-05': ('2026 湖北第 5 题题干示意图', [('hubei-2026', 'q05_fig1.png', None)], [[0]]),
    'prob-2026-hubei-07': ('2026 湖北第 7 题题干示意图', [('hubei-2026', 'q07_fig1.png', None)], [[0]]),
    'prob-2026-hubei-08': ('2026 湖北第 8 题题干示意图', [('hubei-2026', 'q08_fig1.png', None)], [[0]]),
    'prob-2026-hubei-09': ('2026 湖北第 9 题题干示意图', [('hubei-2026', 'q09_fig1.png', None)], [[0]]),
    'prob-2026-hubei-10': ('2026 湖北第 10 题题干示意图', [('hubei-2026', 'q10_fig1.png', None)], [[0]]),
    'prob-2026-hubei-11': ('2026 湖北第 11 题题干示意图', [
        ('hubei-2026', 'q11_fig1.png', '图 a'),
        ('hubei-2026', 'q11_fig2.png', '图 b'),
        ('hubei-2026', 'q11_fig3.png', '图 c'),
    ], [[0, 1], [2]]),
    'prob-2026-hubei-12': ('2026 湖北第 12 题题干示意图', [('hubei-2026', 'q12_fig1.png', None)], [[0]]),
    'prob-2026-hubei-13': ('2026 湖北第 13 题题干示意图', [('hubei-2026', 'q13_fig1.png', None)], [[0]]),
    'prob-2026-hubei-14': ('2026 湖北第 14 题题干示意图', [('hubei-2026', 'q14_fig1.png', None)], [[0]]),
    'prob-2026-hubei-15': ('2026 湖北第 15 题题干示意图', [('hubei-2026', 'q15_fig1.png', None)], [[0]]),
    # 广东
    'prob-2026-guangdong-02': ('2026 广东第 2 题题干示意图', [('guangdong-2026', 'q02_fig1.png', None)], [[0]]),
    'prob-2026-guangdong-03': ('2026 广东第 3 题题干示意图', [('guangdong-2026', 'q03_fig1.png', None)], [[0]]),
    'prob-2026-guangdong-05': ('2026 广东第 5 题题干示意图', [('guangdong-2026', 'q05_fig1.png', None)], [[0]]),
    'prob-2026-guangdong-06': ('2026 广东第 6 题题干示意图', [('guangdong-2026', 'q06_fig1.png', None)], [[0]]),
    'prob-2026-guangdong-07': ('2026 广东第 7 题题干示意图', [
        ('guangdong-2026', 'q07_fig1.png', '图 a'),
        ('guangdong-2026', 'q07_fig2.png', '图 b'),
        ('guangdong-2026', 'q07_fig3.png', 'A'),
        ('guangdong-2026', 'q07_fig4.png', 'B'),
        ('guangdong-2026', 'q07_fig5.png', 'C'),
        ('guangdong-2026', 'q07_fig6.png', 'D'),
    ], [[0, 1], [2, 3], [4, 5]]),
    'prob-2026-guangdong-08': ('2026 广东第 8 题题干示意图', [('guangdong-2026', 'q08_img1.png', None)], [[0]]),
    'prob-2026-guangdong-09': ('2026 广东第 9 题题干示意图', [('guangdong-2026', 'q09_fig1.png', None)], [[0]]),
    'prob-2026-guangdong-10': ('2026 广东第 10 题题干示意图', [('guangdong-2026', 'q10_fig1.png', None)], [[0]]),
    'prob-2026-guangdong-11': ('2026 广东第 11 题题干示意图', [
        ('guangdong-2026', 'q11_fig1.png', '图 a'),
        ('guangdong-2026', 'q11_fig2.png', '图 b'),
        ('guangdong-2026', 'q11_fig3.png', '图 c'),
    ], [[0, 1], [2]]),
    'prob-2026-guangdong-12': ('2026 广东第 12 题题干示意图', [
        ('guangdong-2026', 'q12_fig1.png', '图 a'),
        ('guangdong-2026', 'q12_fig2.png', '图 b'),
        ('guangdong-2026', 'q12_fig3.png', '图 c'),
        ('guangdong-2026', 'q12_fig4.png', '图 d'),
    ], [[0, 1], [2, 3]]),
    'prob-2026-guangdong-13': ('2026 广东第 13 题题干示意图', [
        ('guangdong-2026', 'q13_img3.png', '图 a'),
        ('guangdong-2026', 'q13_fig1.png', '图 b'),
        ('guangdong-2026', 'q13_fig2.png', '图 c'),
    ], [[0], [1, 2]]),
    'prob-2026-guangdong-14': ('2026 广东第 14 题题干示意图', [('guangdong-2026', 'q14_fig1.png', None)], [[0]]),
    'prob-2026-guangdong-15': ('2026 广东第 15 题题干示意图', [
        ('guangdong-2026', 'q15_fig1.png', '图 a'),
        ('guangdong-2026', 'q15_fig2.png', '图 b'),
    ], [[0, 1]]),
    # 湖南
    'prob-2026-hunan-01': ('2026 湖南第 1 题题干示意图', [('hunan-2026', 'q01_fig1.png', None)], [[0]]),
    'prob-2026-hunan-04': ('2026 湖南第 4 题题干示意图', [('hunan-2026', 'q04_fig1.png', None)], [[0]]),
    'prob-2026-hunan-05': ('2026 湖南第 5 题题干示意图', [('hunan-2026', 'q05_fig1.png', None)], [[0]]),
    'prob-2026-hunan-06': ('2026 湖南第 6 题题干示意图', [('hunan-2026', 'q06_fig1.png', None)], [[0]]),
    'prob-2026-hunan-07': ('2026 湖南第 7 题题干示意图', [('hunan-2026', 'q07_fig1.png', None)], [[0]]),
    'prob-2026-hunan-08': ('2026 湖南第 8 题题干示意图', [('hunan-2026', 'q08_fig1.png', None)], [[0]]),
    'prob-2026-hunan-09': ('2026 湖南第 9 题题干示意图', [('hunan-2026', 'q09_fig1.png', None)], [[0]]),
    'prob-2026-hunan-10': ('2026 湖南第 10 题题干示意图', [('hunan-2026', 'q10_fig1.png', None)], [[0]]),
    'prob-2026-hunan-11': ('2026 湖南第 11 题题干示意图', [
        ('hunan-2026', 'q11_fig1.png', None),
        ('hunan-2026', 'q11_fig2.png', None),
    ], [[0, 1]]),
    'prob-2026-hunan-12': ('2026 湖南第 12 题题干示意图', [
        ('hunan-2026', 'q12_fig1.png', None),
        ('hunan-2026', 'q12_fig2.png', None),
        ('hunan-2026', 'q12_fig3.png', None),
        ('hunan-2026', 'q12_fig4.png', None),
        ('hunan-2026', 'q12_fig5.png', None),
    ], [[0, 1], [2, 3], [4]]),
    'prob-2026-hunan-13': ('2026 湖南第 13 题题干示意图', [('hunan-2026', 'q13_fig1.png', None)], [[0]]),
    'prob-2026-hunan-14': ('2026 湖南第 14 题题干示意图', [('hunan-2026', 'q14_fig1.png', None)], [[0]]),
    'prob-2026-hunan-15': ('2026 湖南第 15 题题干示意图', [('hunan-2026', 'q15_fig1.png', None)], [[0]]),
    # 山东
    'prob-2026-shandong-02': ('2026 山东第 2 题题干示意图', [
        ('shandong-2026', 'q02_img2.png', '图甲'),
        ('shandong-2026', 'q02_fig1.png', '图乙'),
    ], [[0, 1]]),
    'prob-2026-shandong-03': ('2026 山东第 3 题题干示意图', [('shandong-2026', 'q03_fig1.png', None)], [[0]]),
    'prob-2026-shandong-05': ('2026 山东第 5 题题干示意图', [('shandong-2026', 'q05_fig1.png', None)], [[0]]),
    'prob-2026-shandong-06': ('2026 山东第 6 题题干示意图', [('shandong-2026', 'q05_fig3.png', None)], [[0]]),
    'prob-2026-shandong-07': ('2026 山东第 7 题题干示意图', [
        ('shandong-2026', 'q07_fig1.png', '图甲'),
        ('shandong-2026', 'q07_fig2.png', '图乙'),
    ], [[0, 1]]),
    'prob-2026-shandong-08': ('2026 山东第 8 题题干示意图', [('shandong-2026', 'q08_fig1.png', None)], [[0]]),
    'prob-2026-shandong-09': ('2026 山东第 9 题题干示意图', [('shandong-2026', 'q09_fig1.png', None)], [[0]]),
    'prob-2026-shandong-10': ('2026 山东第 10 题题干示意图', [('shandong-2026', 'q10_fig1.png', None)], [[0]]),
    'prob-2026-shandong-11': ('2026 山东第 11 题题干示意图', [
        ('shandong-2026', 'q11_fig1.png', None),
        ('shandong-2026', 'q11_fig2.png', 'A'),
        ('shandong-2026', 'q11_fig3.png', 'B'),
        ('shandong-2026', 'q11_fig4.png', 'C'),
        ('shandong-2026', 'q11_fig5.png', 'D'),
    ], [[0], [1, 2], [3, 4]]),
    'prob-2026-shandong-12': ('2026 山东第 12 题题干示意图', [('shandong-2026', 'q12_fig1.png', None)], [[0]]),
    'prob-2026-shandong-13': ('2026 山东第 13 题题干示意图', [
        ('shandong-2026', 'q13_fig1.png', '图甲'),
        ('shandong-2026', 'q13_fig2.png', '图乙'),
    ], [[0, 1]]),
    'prob-2026-shandong-14': ('2026 山东第 14 题题干示意图', [
        ('shandong-2026', 'q14_fig1.png', '图甲'),
        ('shandong-2026', 'q14_fig2.png', '图乙'),
    ], [[0, 1]]),
    'prob-2026-shandong-15': ('2026 山东第 15 题题干示意图', [('shandong-2026', 'q15_img1.png', None)], [[0]]),
    'prob-2026-shandong-16': ('2026 山东第 16 题题干示意图', [('shandong-2026', 'q16_fig1.png', None)], [[0]]),
    'prob-2026-shandong-17': ('2026 山东第 17 题题干示意图', [
        ('shandong-2026', 'q17_fig1.png', '图甲'),
        ('shandong-2026', 'q17_fig2.png', '图乙'),
    ], [[0, 1]]),
    'prob-2026-shandong-18': ('2026 山东第 18 题题干示意图', [('shandong-2026', 'q17_fig3.png', None)], [[0]]),
    # 江苏
    'prob-2026-jiangsu-01': ('2026 江苏第 1 题题干示意图', [('jiangsu-2026', 'q01_img1.png', None)], [[0]]),
    'prob-2026-jiangsu-04': ('2026 江苏第 4 题题干示意图', [('jiangsu-2026', 'q04_img1.png', None)], [[0]]),
    'prob-2026-jiangsu-05': ('2026 江苏第 5 题题干示意图', [
        ('jiangsu-2026', 'q05_img1.png', 'A'),
        ('jiangsu-2026', 'q05_img2.png', 'B'),
        ('jiangsu-2026', 'q05_img3.png', 'C'),
        ('jiangsu-2026', 'q05_img4.png', 'D'),
    ], [[0, 1], [2, 3]]),
    'prob-2026-jiangsu-06': ('2026 江苏第 6 题题干示意图', [('jiangsu-2026', 'q06_img1.png', None)], [[0]]),
    'prob-2026-jiangsu-07': ('2026 江苏第 7 题题干示意图', [('jiangsu-2026', 'q07_fig1.png', None)], [[0]]),
    'prob-2026-jiangsu-08': ('2026 江苏第 8 题题干示意图', [('jiangsu-2026', 'q08_img1.png', None)], [[0]]),
    'prob-2026-jiangsu-09': ('2026 江苏第 9 题题干示意图', [
        ('jiangsu-2026', 'q09_img1.png', '甲'),
        ('jiangsu-2026', 'q09_img2.png', '乙'),
    ], [[0, 1]]),
    'prob-2026-jiangsu-11': ('2026 江苏第 11 题题干示意图', [('jiangsu-2026', 'q11_img1.png', None)], [[0]]),
    'prob-2026-jiangsu-12': ('2026 江苏第 12 题题干示意图', [
        ('jiangsu-2026', 'q12_img1.png', '图 1'),
        ('jiangsu-2026', 'q12_img2.png', '图 2'),
        ('jiangsu-2026', 'q12_img3.png', '图 3'),
        ('jiangsu-2026', 'q12_img4.png', '图 4'),
    ], [[0, 1], [2, 3]]),
    'prob-2026-jiangsu-14': ('2026 江苏第 14 题题干示意图', [('jiangsu-2026', 'q12_img5.png', None)], [[0]]),
    'prob-2026-jiangsu-15': ('2026 江苏第 15 题题干示意图', [('jiangsu-2026', 'q15_img1.png', None)], [[0]]),
    'prob-2026-jiangsu-16': ('2026 江苏第 16 题题干示意图', [('jiangsu-2026', 'q16_img1.png', None)], [[0]]),
}


def strip_mint_bg(im: Image.Image) -> Image.Image:
    """将教师版 PDF 正确选项浅绿底色 RGB(232,241,238) 还原为纯白(255,255,255)。"""
    px = im.load()
    w, h = im.size
    for y in range(h):
        for x in range(w):
            r, g, b = px[x, y]
            # 精确命中或浅绿抗锯齿像素
            if abs(r - 232) <= 10 and abs(g - 241) <= 10 and abs(b - 238) <= 10:
                px[x, y] = (255, 255, 255)
            elif r > 180 and g > r and b >= r and (g - r) >= 4:
                # 抗锯齿灰度按绿色通道亮度映射到白底黑字
                lum = int(round((r * 0.299 + g * 0.587 + b * 0.114) / 238.0 * 255.0))
                lum = max(0, min(255, lum))
                px[x, y] = (lum, lum, lum)
    return im


def swap_gd25_q13_labels(im: Image.Image) -> Image.Image:
    """修正 2025 广东第 13 题教师版 PDF 重绘图将 h₁/h₂ 标签互换的错误。"""
    # h2 bbox (upper right): (317, 76, 352, 121), h1 bbox (lower right): (410, 181, 451, 220)
    b_top = (316, 75, 353, 122)
    b_bot = (409, 180, 452, 221)
    top_crop = im.crop(b_top)
    bot_crop = im.crop(b_bot)
    # 擦除两处原区域为纯白
    white_top = Image.new('RGB', top_crop.size, (255, 255, 255))
    white_bot = Image.new('RGB', bot_crop.size, (255, 255, 255))
    im.paste(white_top, b_top[:2])
    im.paste(white_bot, b_bot[:2])
    # 居中互换粘贴
    tcx, tcy = (b_top[0] + b_top[2]) // 2, (b_top[1] + b_top[3]) // 2
    bcx, bcy = (b_bot[0] + b_bot[2]) // 2, (b_bot[1] + b_bot[3]) // 2
    im.paste(bot_crop, (tcx - bot_crop.width // 2, tcy - bot_crop.height // 2))
    im.paste(top_crop, (bcx - top_crop.width // 2, bcy - top_crop.height // 2))
    return im


def copy_and_process(mapping: dict) -> dict[str, dict]:
    ASSETS.mkdir(parents=True, exist_ok=True)
    specs = {}
    for did, (title, items, rows) in mapping.items():
        out_items = []
        for k, (slug, fname, label) in enumerate(items):
            src = EX / slug / fname
            assert src.exists(), f'Missing extracted file: {src}'
            im = Image.open(src).convert('RGB')
            if (slug, fname) in STRIP_MINT_BG:
                im = strip_mint_bg(im)
            if (slug, fname) == ('guangdong-2025', 'q13_fig1.png'):
                im = swap_gd25_q13_labels(im)
            dst_name = f'{did}.png' if len(items) == 1 else f'{did}-{SUFFIXES[k]}.png'
            im.save(ASSETS / dst_name, format='PNG', optimize=True)
            out_items.append(dict(file=dst_name, w=im.width, h=im.height, label=label))
        specs[did] = dict(title=title, items=out_items, rows=rows)
    return specs


def write_registry_tsx(out_path: Path, export_name: str, desc: str, specs: dict[str, dict], extra_imports: list[str] = [], extra_entries: list[str] = []) -> None:
    imports = list(extra_imports)
    entries = list(extra_entries)
    for did, spec in specs.items():
        vars_ = []
        for i, it in enumerate(spec['items']):
            v = f"{did.replace('-', '_')}_{SUFFIXES[i] if len(spec['items']) > 1 else 'src'}"
            imports.append(f"import {v} from '@/assets/gaokao-diagrams/{it['file']}'")
            vars_.append((v, it))
        items_code = ', '.join(
            f"{{ src: {v}, w: {it['w']}, h: {it['h']}"
            + (f", label: {json.dumps(it['label'], ensure_ascii=False)}" if it['label'] else '')
            + ' }'
            for v, it in vars_
        )
        rows_code = json.dumps(spec['rows'], separators=(',', ':'))
        entries.append(
            f"  '{did}': makeExtractedDiagram({{ title: {json.dumps(spec['title'], ensure_ascii=False)}, items: [{items_code}], rows: {rows_code} }}),"
        )

    tsx = f"""/**
 * @file src/components/Physics/ProblemDiagrams/{out_path.name}
 * @description {desc}
 * 本文件由 scripts/migrate-diagrams-2024-2026.py 生成，请勿手工编辑生成段。
 * 严格遵守项目规范：零硬编码 hex 颜色（公共工厂使用 theme TOKENS）。
 */

import React from 'react'
import type {{ ProblemDiagramProps }} from './GaokaoProblemDiagrams'
import {{ makeExtractedDiagram }} from './extractedDiagramFactory'

{chr(10).join(sorted(set(imports)))}

export const {export_name}: Record<string, React.FC<ProblemDiagramProps>> = {{
{chr(10).join(entries)}
}}
"""
    out_path.write_text(tsx, encoding='utf-8')


def main() -> None:
    # 1. 处理 2024 湖北并重建 Gaokao2024ExtractedDiagrams.tsx（保留原有 2024 苏/粤/湘/鲁 条目并修复布局）
    old_2024 = (DIAGRAMS_DIR / 'Gaokao2024ExtractedDiagrams.tsx').read_text(encoding='utf-8')
    extra_imports = [ln.strip() for ln in old_2024.splitlines() if ln.startswith("import prob_2024_")]
    extra_entries = []
    for ln in old_2024.splitlines():
        if ln.strip().startswith("'prob-2024-"):
            # 修复 粤12 顺序 (甲乙 / 丙) 与 鲁08 2×2 排布
            ln = ln.replace("'prob-2024-guangdong-12': makeExtractedDiagram(", "'prob-2024-guangdong-12': makeExtractedDiagram(")
            if "'prob-2024-guangdong-12':" in ln:
                ln = ln.replace('rows: [[0,2],[1]]', 'rows: [[0,1],[2]]')
            if "'prob-2024-shandong-08':" in ln:
                ln = ln.replace('rows: [[0],[1,2,3,4]]', 'rows: [[0],[1,2],[3,4]]')
            extra_entries.append(ln)

    specs_2024_hb = copy_and_process(HUBEI_2024)
    write_registry_tsx(
        DIAGRAMS_DIR / 'Gaokao2024ExtractedDiagrams.tsx',
        'prob2024ExtractedRegistry',
        '2024 江苏/广东/湖南/山东/湖北五省真题题干配图（全部取自零水印教师版 PDF 原图提取件）。',
        specs_2024_hb,
        extra_imports=extra_imports,
        extra_entries=extra_entries,
    )

    # 2. 处理 2025 全系列（7 卷）
    specs_2025 = copy_and_process(MAP_2025)
    write_registry_tsx(
        DIAGRAMS_DIR / 'Gaokao2025ExtractedDiagrams.tsx',
        'prob2025ExtractedRegistry',
        '2025 湖北/广东/湖南/山东/江苏/浙江(1月)/浙江(6月)七卷真题题干配图（全部取自零水印教师版 PDF 原图提取件）。',
        specs_2025,
    )

    # 3. 处理 2026 全系列（5 卷）
    specs_2026 = copy_and_process(MAP_2026)
    write_registry_tsx(
        DIAGRAMS_DIR / 'Gaokao2026ExtractedDiagrams.tsx',
        'prob2026ExtractedRegistry',
        '2026 湖北/广东/湖南/山东/江苏五卷真题题干配图（全部取自零水印教师版 PDF 原图提取件）。',
        specs_2026,
    )

    print(f'2024 Hubei added: {len(specs_2024_hb)} diagrams')
    print(f'2025 migrated: {len(specs_2025)} diagrams')
    print(f'2026 migrated: {len(specs_2026)} diagrams')


if __name__ == '__main__':
    main()
