# WordPress 搭建与静态导出部署指南（用于作业任务二截图与 GitHub Pages 上线）

> **重要说明**：GitHub Pages 仅支持托管静态网页（HTML/CSS/JS），无法直接运行 WordPress 所需的 PHP + MySQL 环境。  
> 本项目采用工业界常见的 **“WordPress 后台开发 + Simply Static 静态导出上 GitHub Pages”** 混合方案，既能保留真实 WordPress 后台截图（用于作业报告与答辩 PPT），又能 0 成本永久部署至 GitHub Pages 公网访问。

---

## 一、 在本地 5 分钟运行 WordPress 后台（用于截后台图）

1. 下载并安装免费软件 **[LocalWP](https://localwp.com/)**。
2. 新建站点，站点名填写 `apexprecision`，使用默认 PHP 8.x + MySQL 环境一键启动。
3. 将本项目根目录中的 `wordpress-theme/` 文件夹复制到 LocalWP 站点的 `app/public/wp-content/themes/apexprecision/`，并把根目录下 `css/styles.css`、`js/data.js`、`js/main.js` 复制到该主题的 `assets/` 子文件夹中。
4. 登录 WordPress 后台（`/wp-admin`）启用主题，并安装以下免费插件（截图留存放进 PPT）：
   - **Rank Math SEO** 或 **Yoast SEO**：配置英文 TDK、Sitemap 与 Schema 标记。
   - **WPForms Lite** 或 **Contact Form 7**：展示后台询盘表单配置界面。
   - **Simply Static**：用于一键将 WordPress 站点导出为静态 HTML 压缩包。
5. **必截 4 张图**（放进任务二测试报告和任务三 PPT）：
   - WordPress 仪表盘与 `CNC Products` 自定义文章类型列表截图；
   - Rank Math / Yoast SEO 页面关键词评分截图；
   - 主题与移动端响应式预览截图；
   - Simply Static 静态生成导出成功截图。

---

## 二、 为什么项目根目录已经可以直接部署到 GitHub Pages？

为了让客户验收和 GitHub Pages 上线零门槛、功能 100% 流畅，根目录（`index.html`、`products.html`、`product-detail.html`、`capabilities.html`、`resources.html`、`about.html`、`contact.html`）已完成静态编译与功能加固：
- **产品筛选**：由静态兼容的前端 JS 引擎驱动，不依赖远程 PHP 数据库即可多维实时过滤；
- **技术资料**：内含 11 份由工程脚本生成的真实 PDF 规格书与能力手册；
- **技术询盘（RFQ）**：支持带参跳转、自动生成工单号，并预留了 Formspree / Web3Forms `data-endpoint` 接口，填入免费 Key 即可收邮件。
