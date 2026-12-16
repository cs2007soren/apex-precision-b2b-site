# 视觉规范与 Figma 高保真 UI 还原指南

> **所属模块**：任务二 —— 视觉设计与官网开发上线（30分）  

---

## 1. 工业制造品牌视觉规范（Design System）

### 1.1 色彩规范（Color Tokens）
面向欧美制造业采购工程师与供应链经理，采用**深海工业蓝 + 精密钢灰 + 工程高亮蓝**建立理性、可靠、精密的第一印象：

| 角色 | 名称 | Hex 色值 | 使用场景 |
| :--- | :--- | :--- | :--- |
| **品牌主色** | Deep Navy Steel | `#0F172A` | 顶栏、Hero 背景、主标题文字、页脚 |
| **辅助工业蓝** | Precision Slate Blue | `#1E3A5F` | 副导航、工业横幅渐变、参数角标 |
| **核心交互 CTA** | Engineering Cobalt | `#2563EB` | “Request Quote”、筛选主按钮、重要数值指标 |
| **悬停状态色** | Cobalt Hover | `#1D4ED8` | 主按钮 Hover、链接激活态 |
| **中性背景白** | Workshop White | `#FFFFFF` | 卡片背景、页面底色 |
| **技术灰背景** | Technical Surface | `#F8FAFC` | 指标栏、参数表表头、交替区块底色 |
| **精密分割线** | Precision Border | `#E2E8F0` | 卡片描边、规格表格分割线 |
| **成功反馈色** | QA Pass Emerald | `#059669` | RFQ 表单提交成功回执提示框 |

### 1.2 字体与排版规范（Typography）
- **英文无衬线正文/标题**：`Inter` / `Segoe UI` / `Roboto`（干净现代，欧美 B2B 工业站主流字体）
  - `H1`（Hero 主标题）：`44px–46px` / ExtraBold (800) / 行高 `1.15`
  - `H2`（区块标题）：`28px–32px` / ExtraBold (800) / 行高 `1.25`
  - `H3`（卡片标题）：`18px` / Bold (700)
  - `Body`（正文）：`16px` / Regular (400) / 行高 `1.6`
- **工程参数专用等宽字体**：`JetBrains Mono` / `Consolas`
  - 用于 **SKU 编号（`APX-CNC-501`）、公差数值（`±0.005 mm`）、认证标签（`AS9100D`）**，增强工业严谨感。

### 1.3 栅格与响应式断点
- **桌面端容器最大宽度**：`1200px`，左右安全边距 `20px`，卡片采用 4 列 / 3 列 CSS Grid。
- **平板断点（`≤1024px`）**：筛选栏切换为 2 列，详情页与表单页自动堆叠为单列。
- **移动端断点（`≤768px`）**：导航收起为汉堡菜单；参数表格支持横向滑动不挤压变形；底部常驻 `Sticky Mobile Quote Bar`（方便手机访客随时发起询盘）。

---

## 2. 10 分钟生成 Figma 高保真设计稿（免手画实操法）

为了避免从零手工绘制数十个页面元素，推荐直接使用 Figma 社区最常用的免费导入插件 **`html.to.design`** 将已开发好的高保真网页逆向生成可编辑的 Figma 图层：

1. 打开 Figma 新建一个文件，命名为 `ApexPrecision-B2B-Website-UI`。
2. 点击插件菜单搜索并运行 **`html.to.design`**（或输入已部署好的 GitHub Pages 网址 / 本地预览地址）。
3. 依次导入以下 **4 个核心页面**的桌面端（`1440px`）与移动端（`390px`）视图：
   - 首页 (`index.html`)
   - 产品多维筛选页 (`products.html`)
   - 参数详情与 PDF 下载页 (`product-detail.html`)
   - 技术询盘 RFQ 页 (`contact.html`)
4. 在画板最左侧新建一页 `Style Guide (视觉规范)`，按本文档第 1 节拉出 6 个色块、字体层级样板与按钮/标签组件展示框。
5. 开启 Figma Share 链接（设为 `Anyone with the link can view`），同时导出 1 张全览拼接长图放进汇报 PPT 中与“任务一 HTML 黑白原型”做前后演进对比。
