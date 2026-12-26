---
name: gaokao-pdf-extractor
description: 从 高考真题/ 目录的物理 PDF 中通过高清视觉精读与联网核对准确提取新高考真题与官方答案
---

# 高考物理真题 PDF 视觉提取规范

## 核心警告
1. `高考真题/**/*.pdf` 中的物理公式、角标、受力图与电路图大量以**图片或扫描件**嵌入，**纯文本提取会严重丢失公式与关键数值**。
2. **网络整理版 PDF 可能存在设问被篡改或遗漏关键条件**（真实案例：2025 湖北第 15 题本地 PDF 错改了第 3 问设问；2025 湖北第 14 题本地 PDF 漏印了“能回到 O 点”闭环条件并将 O 误印为 A）。**严禁盲抄 PDF 文字**，压轴题必须同时做**物理自洽性核查 + 多来源原卷文字交叉核对**。
3. **溯源标注红线**：本地网络整理版 PDF 不等同于考试院官方扫描原卷。未实际核对官方原卷图像时，**严禁**在 `answerAnchorNote` 中声称“已对照官方高清原图”，应如实写为“基于本地网络整理版 PDF 核阅 + 公开原卷交叉核对 + 独立物理验算”。

## 标准操作流程
1. **先粗定位页码**（按所处客户端选择对应工具）：
   - **Antigravity 环境**：使用内置 `read_file` 的 `DocumentOptions.ContentLayers: ['page_text']` 快速确定目标真题（优先湖北卷压轴第 14/15 题与高频题）所在页码范围。
   - **其他支持 `workbuddy-pdf` CLI 的环境**：使用 `workbuddy-pdf --format txt` 提取文本定位页码。
2. **视觉精读（支持时优先）与无图降级口径**：
   - **Antigravity 环境**：若支持 PDF 页面图像渲染，使用 `read_file` 的 `DocumentOptions.ContentLayers: ['page_image']` + `MediaResolution: 'high'` 逐页精读题干、小问、分值、物理量符号、配图条件与参考答案；
   - **`workbuddy-pdf` CLI 环境**：先尝试图像渲染；注意本机对部分 PDF 执行 `--format png` / `--format jpg` 会报 `cannot read the input PDF`，此时**仅有 `--format txt` 可用**。
   - **失败降级红线**：只要所处工具链**不支持图像渲染或渲染失败**，必须立即降级为 `--format txt`（或文本层）+ **多来源公开原卷文字交叉核对 + 独立物理验算**，严禁假装已看图或声称“已核对高清原图”。
3. **联网核对 + 独立物理验算**：对网络收集版/解析版 PDF 的关键数值、正负号、矢量方向和临界边界独立推导验算一遍，严禁把待推导隐含条件擅自写进题干当作已知量。
4. **透明标注修正**：若发现 PDF 存在排版/OCR 笔误或漏条件，修正为真实原卷版本，将 `answerAnchorStatus` 设为 `'official_with_pdf_typo_fixed'`，并在 `answerAnchorNote` 中逐条说明原文失真点及核验依据。
5. **无官方答案时**：将 `answerAnchorStatus` 设为 `'self_verified_unanchored'`，界面顶部将自动显式提醒二次核对。
6. **同步卷库档案**：每录入一题，务必同步更新 `src/data/gaokao/archiveCatalog.ts` 中对应 PDF 的 `ingestedProblemIds` 与 `status`。
