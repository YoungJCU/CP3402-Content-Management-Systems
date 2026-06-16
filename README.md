# CP3402-Content-Management-Systems

这是为作业 1 所创建的一个静态原型网站，用于演示你的购物软件创业项目 "ShopEase"。

网站内容

- 简洁的响应式静态站点，包含页面：`index.html`（首页）、`products.html`（产品目录）、`about.html`（关于/产品延伸）、`login.html`（登录）。
- 轻量交互：本地购物车计数（使用 localStorage）以模拟加入购物车的基本流程。

本地运行（开发）：

在 macOS / Linux 上，你可以使用 Python 内置的简单服务器运行站点：

```bash
cd "./"
python3 -m http.server 8000
# 然后在浏览器访问 http://localhost:8000
```

部署建议：

- GitHub Pages：将本仓库推送到 GitHub，启用 Pages（将 `main` 分支或 `docs/` 目录设为发布目录）。
- Netlify / Vercel：将网站目录作为静态站点部署，支持自定义域与自动构建。

提交说明（作业）：

- 提交：指向你上线后的站点 URL（例如 GitHub Pages 或 Netlify URL）。

备注

这是一个静态原型，设计时考虑了后续迁移到 CMS（如 Netlify CMS、Strapi）或与后端 API 集成的可扩展结构。
