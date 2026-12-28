---
name: gaokao-pdf-extractor
description: 从 高考真题/ 目录的物理 PDF / .docx / .doc 试卷中通过视觉精读或跨源核对与独立验算准确提取新高考真题与官方答案
---

# 高考物理真题试卷提取与核验规范（PDF / .docx / .doc）

## 核心警告
1. `高考真题/**/*.pdf` 中的物理公式、角标、受力图与电路图大量以**图片或扫描件**嵌入，**纯文本提取会严重丢失公式与关键数值**。
2. **网络整理版 PDF 可能存在设问被篡改或遗漏关键条件**（真实案例：2025 湖北第 15 题本地 PDF 错改了第 3 问设问；2025 湖北第 14 题本地 PDF 漏印了“能回到 O 点”闭环条件并将 O 误印为 A）。**严禁盲抄 PDF 文字**，压轴题必须同时做**物理自洽性核查 + 多来源原卷文字交叉核对**。
3. **溯源标注红线**：本地网络整理版 PDF 不等同于考试院官方扫描原卷。未实际核对官方原卷图像时，**严禁**在 `answerAnchorNote` 中声称“已对照官方高清原图”，应如实写为“基于本地网络整理版 PDF 核阅 + 公开原卷交叉核对 + 独立物理验算”。
4. **`.docx` 优先原则**：`高考真题/` 下存在 `.docx` 时优先用 `.docx` 作主来源，并按环境分流：
   - **支持文档页面渲染的环境（如 Antigravity）**：用 `read_file` 的 `DocumentOptions.ContentLayers: ['page_image']` 逐页渲染读取；走此路径的题目，`answerAnchorNote` 统一写“经文档页面渲染逐页核阅本地 xxx.docx（P…）+ 公开原卷交叉核对 + 独立物理验算”，不写“高清/官方原卷”（本地 `.docx` 仍是网络收集版）；**该核验路径一旦确认，后续任何客户端不得擅自改写为“文本层抽读”**；
   - **无文档渲染能力的 CLI / WorkBuddy 环境**：用 `unzip -p <file>.docx word/document.xml`（Windows PowerShell 无 `unzip` 时可用 `System.IO.Compression.ZipFile`）提取文本层定位题干与设问；**必须预警**：该批 `.docx` 存在两种公式封装形态——`word/embeddings/*.bin`（OLE）+ `word/media/*.wmf` 预览 + `.png` 配图，或直接为 `word/media/*.jpeg` 位图，纯 XML 抽取会丢失公式（含其中上下标）与配图（普通正文上下标仅丢格式、字符仍在）；必要时可用 `unzip -j <docx> "word/media/*" -d <dir>` 查看 `.png`/`.jpeg` 单图（`.wmf` 需转换），但**抽看单图碎片不等于逐页看图**；
   - **核验红线**：无论哪种环境，网络收集版解析都必须用多来源公开原卷交叉核对并独立验算；未实际看页面图时，`answerAnchorNote` 只能写“基于本地 `.docx` 文本层抽读 + 公开原卷交叉核对 + 独立验算”（若抽看过配图可补充“抽图核阅了第 N 题配图”），严禁写“高清逐页核阅/高清原图”。注：“未实际看页面图”仅指作者所处环境确实无页面渲染能力，**不能因为自己所在客户端看不到页面图，就把他人已完成的页面渲染核阅记录降级改写成“文本层抽读”**。
5. **`.doc` 旧版二进制与省级目录处置**：`高考真题/` 已按 6 省分目录归档 38 套新高考自主命题解析卷（`湖北` / `广东` / `湖南` / `山东` / `江苏` / `浙江`），其中含 2021 年鄂/粤/湘/鲁/苏共 **5 份** Word 97-2003 二进制 `.doc` 文件（`unzip` 与 `workbuddy-pdf` 均无法读取）：
   - Antigravity 环境可直接用 `read_file`（`DocumentOptions`）读取 `.doc` 页面；
   - 无渲染能力的 CLI / WorkBuddy 环境须先用 LibreOffice（`soffice --headless --convert-to docx` 或 `pdf`）转换，或降级为“多来源公开原卷交叉核对 + 独立物理验算”（本机 WorkBuddy 环境 PATH 中无 `soffice` / `libreoffice`，该转换实测不可用，直接走降级路径）；
   - 当前卷库已统一为 2021–2026 新高考自主命题卷，优先推进湖北卷。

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
