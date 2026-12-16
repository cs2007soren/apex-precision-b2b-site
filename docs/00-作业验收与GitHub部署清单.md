# 期末作业全套交付与 GitHub Pages 部署验收清单

## 一、 本项目已生成的完整交付物对照

| 考核项 | 项目内对应文件/目录 | 状态 |
| :--- | :--- | :---: |
| **任务一：定位与 BRD/MRD/PRD、目录与功能清单、流程图** | `docs/01-需求策划与产品设计综合文档(BRD-MRD-PRD).md` | ✅ 已完成 |
| **任务一：HTML 黑白线框原型** | `prototype/index.html`、`products.html`、`product-detail.html`、`rfq.html` | ✅ 已完成 |
| **任务二：视觉规范与 Figma 还原指南** | `docs/02-视觉规范与Figma高保真还原指南.md` | ✅ 已完成 |
| **任务二：英文制造企业官网（含筛选/参数/PDF/询盘/移动适配）** | 根目录 `index.html` ~ `contact.html` + `css/` + `js/` + 11 份真实工程 `assets/docs/*.pdf` | ✅ 已完成 |
| **任务二：WordPress 主题包与后台截图操作指南** | `wordpress-theme/`（含 `style.css`、`functions.php`、`WORDPRESS_SETUP_GUIDE.md`） | ✅ 已完成 |
| **任务二：SEO/GEO 优化与测试修复记录** | `sitemap.xml`、`robots.txt`、`llms.txt` + `docs/03-SEO与GEO优化及测试修复记录.md` | ✅ 已完成 |
| **任务三：海外营销方案与 2 条英文短视频脚本** | `docs/04-海外采购获客营销方案与短视频脚本.md` | ✅ 已完成 |
| **任务三：14 页汇报论证 PPT 逐页大纲与演讲词** | `docs/05-官网策划建设及询盘转化论证PPT大纲.md` | ✅ 已完成 |

---

## 二、 验收后如何推送到 GitHub Pages 生成静态网址

当你检查完项目内容、确认满意后，只需按以下步骤（或让我直接帮你执行 Git 命令）即可获得公网静态网址：

1. 在 GitHub（账号 `cs2007soren`）新建一个公开仓库，例如 `apex-precision-b2b-site`。
2. 在项目根目录执行：
   ```powershell
   git init
   git add .
   git commit -m "feat: ApexPrecision B2B website, prototype, and final assignment docs"
   git branch -M main
   git remote add origin https://github.com/cs2007soren/apex-precision-b2b-site.git
   git push -u origin main
   ```
3. 打开 GitHub 仓库的 **Settings → Pages → Build and deployment**：
   - Source 选择 `Deploy from a branch`
   - Branch 选择 `main` / `/ (root)` → 点击 **Save**。
4. 等待约 1 分钟，即可获得两个可在线演示的公网网址：
   - **正式英文官网**：`https://cs2007soren.github.io/apex-precision-b2b-site/`
   - **任务一 HTML 黑白原型**：`https://cs2007soren.github.io/apex-precision-b2b-site/prototype/`
