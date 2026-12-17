# SEO 与 GEO 优化实施说明及测试修复记录

> **所属模块**：任务二 —— 视觉设计与官网开发上线（30分）  

---

## 1. SEO（搜索引擎优化）实施清单

| 优化维度 | 本项目落地实现 | 验证位置 |
| :--- | :--- | :--- |
| **英文关键词策略** | 聚焦高意向 B2B 长尾词：`custom CNC machining China`、`5-axis CNC milling supplier`、`±0.005mm precision aluminum parts`、`ISO 13485 titanium medical turning` | 各页面 `<title>`、`<h1>` 与 `meta description` |
| **独立 TDK 配置** | 全部 7 个核心英文页面均配置差异化 `<title>` 与 `<meta name="description">`，以及 Open Graph 社交分享标签 | `index.html` ~ `contact.html` `<head>` |
| **语义化 HTML 结构** | 严格使用 `<header>`、`<nav>`、`<main>`、`<section>`、`<article>`、`<footer>` 且每页仅一个主 `<h1>` | 全站 HTML 结构 |
| **图片 Alt 与懒加载** | 全部工业产品图、CMM 质检图均编写含材质/工艺关键词的 `alt` 描述，非首屏图片启用 `loading="lazy"` | `js/main.js` & HTML 页面 |
| **爬虫引导文件** | 提供标准 `sitemap.xml`、`robots.txt` 与全站 `<link rel="canonical">` 绝对公网路径声明 | 根目录 `sitemap.xml`、`robots.txt` 与各页面 `<head>` |
| **统计与转化埋点** | 统一加载 `js/analytics.js`（只需填入 1 处 GA4 `G-XXXXXXXXXX` 编号即可全站采集访问、筛选、下载与 RFQ 转化事件） | `js/analytics.js`、`js/main.js` |

---

## 2. GEO（生成式引擎优化）专项亮点

针对海外采购商越来越多通过 **ChatGPT、Perplexity、Google AI Overviews** 寻找中国精密制造供应商的趋势，本站在传统 SEO 基础上新增 **4 项 GEO 优化措施**：

1. **`llms.txt` AI 摘要索引文件**：在网站根目录部署 `llms.txt`（参照 LLM 索引规范），用清晰的事实要点列出认证体系、公差能力（`±0.005 mm`）、MOQ、交期及代表 SKU，方便大模型快速抓取并准确引用。
2. **`robots.txt` 显式放行 AI 爬虫**：明确允许 `GPTBot`、`PerplexityBot`、`Google-Extended`、`ClaudeBot` 收录工厂公开参数与认证信息。
3. **JSON-LD 结构化数据（Schema.org）**：
   - `index.html` 部署 `Organization` 与 `FAQPage` Schema；
   - `product-detail.html` 动态注入每个产品的 `Product` Schema（含 `sku`、`material`、`manufacturer`）；
   - `resources.html` 部署 `FAQPage` 工程采购问答 Schema。
4. **结构化参数表与问答内容**：大量使用明确数值、单位（`mm`、`µm`、`bar`、`pcs`）和问答式 FAQ 段落，提升被 AI 搜索引擎提取为答案来源的概率。

---

## 3. 上线测试与 Bug 修复记录（可用于测试报告与 PPT）

| 测试编号 | 测试模块 | 测试场景与操作 | 预期结果 | 修复前发现问题 / 优化项 | 修复措施与复测结果 |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **TC-01** | 产品多维筛选 | 在 `products.html` 组合选择 `5-Axis CNC Milling` + `Aluminum 7075-T6` + `±0.005 mm` | 实时筛选出 `APX-CNC-501` 与 `APX-ROB-112` | 初期从首页点击行业卡片跳转至 `products.html?industry=...` 时未自动勾选下拉框 | 在 `initProductsCatalog()` 增加 URLSearchParams 自动读取与预选逻辑，**复测通过** |
| **TC-02** | 参数详情跳转 | 点击商品卡 `Specs & PDF` 进入 `product-detail.html?id=APX-MED-204` | 动态渲染钛合金参数表、ISO 13485 标签及对应 PDF 链接 | 未传参直接访问 `product-detail.html` 时需兜底显示默认产品，避免空白报错 | 增加默认兜底 `APX-CNC-501` 逻辑与动态 `<title>` 更新，**复测通过** |
| **TC-03** | PDF 技术资料下载 | 点击详情页与 `resources.html` 中 11 份 PDF 下载链接 | 浏览器正常下载或打开对应 PDF 工程文档 | 空链接或纯占位文字无法通过真机验收 | 使用 Python `reportlab` 生成 11 份真实可读的工程 PDF 文件，**实测全部正常打开** |
| **TC-04** | RFQ 技术询盘闭环 | 点击产品页 `Request Quote` 进入 `contact.html` 提交表单 | 自动带入 SKU 与材料，校验邮箱并生成工单号回执 | 静态部署至 GitHub Pages 无 PHP 邮件服务 | 预留 Formspree/Web3Forms 远程接口，同时提供本地即时生成 `RFQ-2026-XXXX` 回执与 `.txt` 下载，**复测通过** |
| **TC-05** | 移动端响应式适配 | 使用 `390×844` 手机视口访问全站 | 菜单折叠为汉堡按钮，参数表不撑破屏幕，底部显示 Sticky CTA | 窄屏下 `spec-table` 表格宽度可能溢出视口 | 为表格外层统一包裹 `.table-wrap { overflow-x: auto; }` 并增加移动端底部快捷报价栏，**复测通过** |
| **TC-06** | 资源与死链校验 | 检查全站图片路径、JS、CSS、PDF、Proto 链接 | 全站无 404 死链、控制台无 JS 报错 | 需确保相对路径兼容 GitHub Pages 子路径部署 | 全部使用相对路径（如 `assets/...`、`./`），通过静态服务器全量校验，**无 404** |
| **TC-07** | 详情页网格视口撑宽 | Playwright `390×844` 手机实测 `product-detail.html` | 手机端视口宽度严格保持 `390px` | `.detail-grid` 子项未设 `min-width: 0`，导致内嵌表格将整页撑宽至 `562px` | 在 `css/styles.css` 为 Grid 子项统一加 `min-width: 0` 并移除移动端表格写死宽度的限制，**复测 `390px` 通过（`f4f8698`）** |
| **TC-08** | 安卓真机顶栏与按钮折行 | 安卓真机实拍窄屏首页（含 `EN \| 中文` 切换） | 品牌名称不出界，`中文`/`Menu ☰`/底部按钮均保持单行 | 顶栏写死 `height: 72px` 且未设 `white-space: nowrap`，导致真机品牌词溢出行外、按钮竖排折行 | 顶栏改为自适应 `min-height: 60px`，`≤480px` 隐藏副标题，所有按钮增加 `white-space: nowrap` 与 `flex-shrink: 0`，**经 `320/360/390px` 中英文双测通过（`86b2dd8`）** |
| **TC-09** | 公网 SEO 规范路径 | 部署 GitHub Pages 后审查 `sitemap.xml`、`robots.txt` 与 `canonical` | 全部指向正式 HTTPS 公网路径 | 初始上线使用相对路径 `./`，不符合 Sitemap 绝对 URL 规范 | 全部替换为 `https://cs2007soren.github.io/apex-precision-b2b-site/...` 绝对地址并更新 `lastmod` 为 `2026-12-17`，**复测通过** |
