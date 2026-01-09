# 部署指南

本文档说明如何将 Claude Skills Hub 部署到各种托管平台。

## 🚀 推荐部署方案

### 1. Vercel (推荐)

**优势：**
- ✅ 完全免费
- ✅ 自动 CI/CD（Git 集成）
- ✅ 全球 CDN
- ✅ 零配置支持 Docusaurus

**步骤：**

1. **注册 Vercel 账户**
   - 访问 [vercel.com](https://vercel.com)
   - 使用 GitHub 账户登录

2. **导入项目**
   - 点击 "New Project"
   - 选择你的 GitHub 仓库 `claude-skills-hub`
   - Vercel 会自动检测 Docusaurus 项目

3. **配置构建设置**
   - Framework Preset: **Docusaurus 2**
   - Build Command: `npm run build`
   - Output Directory: `build`
   - 点击 **Deploy**

4. **自定义域名（可选）**
   - 在项目设置中添加自定义域名
   - 配置 DNS 记录

**环境变量（如需要）：**
```
NODE_VERSION=18
```

---

### 2. Netlify

**优势：**
- ✅ 免费额度充足
- ✅ 表单处理功能
- ✅ 支持 Netlify Functions

**步骤：**

1. **注册 Netlify 账户**
   - 访问 [netlify.com](https://netlify.com)
   - 使用 GitHub 登录

2. **新建站点**
   - 点击 "Add new site" → "Import an existing project"
   - 连接 GitHub 仓库

3. **构建配置**
   - Build command: `npm run build`
   - Publish directory: `build`
   - 点击 **Deploy site**

**netlify.toml 配置文件（可选）：**

```toml
[build]
  command = "npm run build"
  publish = "build"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

### 3. GitHub Pages

**优势：**
- ✅ 完全免费
- ✅ 与 GitHub 仓库集成

**缺点：**
- ⚠️ 需要手动配置 CI/CD
- ⚠️ 不支持服务端功能

**步骤：**

1. **修改 docusaurus.config.js**

```javascript
module.exports = {
  // ...
  url: 'https://your-username.github.io',
  baseUrl: '/claude-skills-hub/',
  organizationName: 'your-username',
  projectName: 'claude-skills-hub',
  // ...
};
```

2. **添加部署脚本到 package.json**

```json
{
  "scripts": {
    "deploy": "docusaurus deploy"
  }
}
```

3. **设置 Git 配置**

```bash
git config --global user.email "you@example.com"
git config --global user.name "Your Name"
```

4. **部署**

```bash
USE_SSH=true npm run deploy
```

或者使用 HTTPS：

```bash
GIT_USER=<Your GitHub username> npm run deploy
```

---

### 4. Cloudflare Pages

**优势：**
- ✅ 免费且快速
- ✅ 全球 CDN
- ✅ 无限带宽

**步骤：**

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. 进入 **Pages** → **Create a project**
3. 连接 GitHub 仓库
4. 配置：
   - Framework preset: **Docusaurus**
   - Build command: `npm run build`
   - Build output directory: `build`
5. 点击 **Save and Deploy**

---

## 🔄 自动化 CI/CD

### GitHub Actions 工作流

创建 `.github/workflows/deploy.yml`：

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches:
      - main

permissions:
  contents: write

jobs:
  deploy:
    name: Deploy to GitHub Pages
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 18
          cache: npm

      - name: Install dependencies
        run: npm ci
      - name: Build website
        run: npm run build

      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./build
          user_name: github-actions[bot]
          user_email: github-actions[bot]@users.noreply.github.com
```

---

## 🔧 优化建议

### 1. 启用搜索功能（Algolia DocSearch）

Docusaurus 支持 Algolia 免费搜索服务（适用于开源文档）。

**申请步骤：**
1. 访问 [docsearch.algolia.com](https://docsearch.algolia.com/apply/)
2. 填写申请表（需要公开的文档站点 URL）
3. 等待审核通过（通常 1-2 周）
4. 收到配置信息后，更新 `docusaurus.config.js`：

```javascript
themeConfig: {
  algolia: {
    appId: 'YOUR_APP_ID',
    apiKey: 'YOUR_SEARCH_API_KEY',
    indexName: 'claude-skills',
  },
}
```

### 2. 性能优化

**图片优化：**
- 使用 WebP 格式
- 压缩图片文件
- 使用 CDN 托管大文件

**代码分割：**
- Docusaurus 默认已启用
- 按需加载页面

### 3. SEO 优化

在 `docusaurus.config.js` 中配置：

```javascript
module.exports = {
  // ...
  metadata: [
    {name: 'keywords', content: 'Claude, MCP, Model Context Protocol, AI, Skills'},
    {name: 'description', content: '最全面的 Claude MCP 技能知识库'},
  ],
  // ...
};
```

在每个 Markdown 文件顶部添加 metadata：

```markdown
---
title: 页面标题
description: 页面描述（用于搜索引擎）
keywords: [关键词1, 关键词2]
---
```

---

## 📊 监控与分析

### Google Analytics

在 `docusaurus.config.js` 中添加：

```javascript
module.exports = {
  presets: [
    [
      '@docusaurus/preset-classic',
      {
        gtag: {
          trackingID: 'G-XXXXXXXXXX',
          anonymizeIP: true,
        },
      },
    ],
  ],
};
```

---

## 🛠️ 故障排查

### 构建失败

**常见问题：**
- Node.js 版本不匹配 → 确保使用 Node 18+
- 依赖安装失败 → 删除 `node_modules` 和 `package-lock.json` 后重新安装
- 内存不足 → 增加构建环境的内存限制

### 部署后页面空白

**检查项：**
- `baseUrl` 配置是否正确
- 检查浏览器控制台是否有 404 错误
- 确认静态资源路径是否正确

---

## 📚 相关资源

- [Docusaurus 部署文档](https://docusaurus.io/docs/deployment)
- [Vercel 文档](https://vercel.com/docs)
- [Netlify 文档](https://docs.netlify.com/)
- [GitHub Pages 文档](https://docs.github.com/en/pages)

---

## 💡 下一步

部署完成后：
1. 在 README.md 中更新站点 URL
2. 配置自定义域名（如果有）
3. 提交到搜索引擎（Google Search Console、Bing Webmaster）
4. 分享到社区！
