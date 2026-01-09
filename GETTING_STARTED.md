# 快速启动指南

欢迎使用 Claude Skills Hub！本指南将帮助你在本地运行和开发这个项目。

## 📋 前置要求

- **Node.js** 18.0 或更高版本
- **npm** 或 **yarn** 包管理器
- **Git**

检查版本：
```bash
node --version  # 应该 >= 18.0
npm --version
```

## 🚀 快速开始

### 1. 克隆仓库

```bash
git clone https://github.com/your-org/claude-skills-hub.git
cd claude-skills-hub
```

### 2. 安装依赖

```bash
npm install
```

或使用 yarn：
```bash
yarn install
```

### 3. 启动开发服务器

```bash
npm start
```

或：
```bash
yarn start
```

浏览器会自动打开 `http://localhost:3000`

:::tip 热重载
开发服务器支持热重载，修改文件后会自动刷新浏览器。
:::

## 🏗️ 构建生产版本

```bash
npm run build
```

生成的静态文件位于 `build/` 目录。

### 本地预览构建结果

```bash
npm run serve
```

访问 `http://localhost:3000` 查看生产版本。

## 📁 项目结构

```
claude-skills-hub/
├── blog/                      # 博客文章（实战案例）
│   └── 2025-01-09-market-research-automation.md
├── docs/                      # 文档内容
│   ├── getting-started/       # 入门教程
│   ├── mcp-directory/         # Skills 目录
│   ├── prompt-library/        # Prompt 模板库
│   └── troubleshooting/       # 故障排查
├── src/                       # 源代码
│   ├── components/            # React 组件
│   ├── css/                   # 全局样式
│   └── pages/                 # 自定义页面
│       └── index.tsx          # 首页
├── static/                    # 静态资源
│   └── img/                   # 图片
├── docusaurus.config.js       # Docusaurus 配置
├── sidebars.js                # 侧边栏配置
└── package.json               # 项目依赖
```

## ✍️ 编写文档

### 添加新的 Skill 文档

1. 在 `docs/mcp-directory/` 下创建新文件，如 `my-skill.md`

2. 使用以下模板：

```markdown
---
sidebar_position: X
---

# Skill 名称

<span className="badge badge--primary">官方</span>

功能介绍...

## 📦 安装配置

配置步骤...

## 🚀 使用示例

使用示例...
```

3. 在 `sidebars.js` 中添加引用（如果需要）

### 添加博客文章

1. 在 `blog/` 下创建新文件，格式：`YYYY-MM-DD-title.md`

2. 使用以下模板：

```markdown
---
slug: url-slug
title: 文章标题
authors: [claude-skills-hub]
tags: [tag1, tag2]
---

文章摘要（会显示在列表页）

<!--truncate-->

文章正文...
```

## 🎨 自定义样式

编辑 `src/css/custom.css` 来修改全局样式。

主要 CSS 变量：
- `--ifm-color-primary` - 主色调
- `--ifm-background-color` - 背景色
- `--ifm-navbar-background-color` - 导航栏背景

## 🔧 常用命令

```bash
# 启动开发服务器
npm start

# 构建生产版本
npm run build

# 本地预览构建结果
npm run serve

# 清除缓存
npm run clear

# 格式化代码（如果配置了 Prettier）
npm run format

# 类型检查（如果使用 TypeScript）
npm run typecheck
```

## 🐛 遇到问题？

### 端口被占用

如果 3000 端口已被占用，可以指定其他端口：

```bash
npm start -- --port 3001
```

### 依赖安装失败

```bash
# 清除缓存
npm cache clean --force

# 删除 node_modules 和 lockfile
rm -rf node_modules package-lock.json

# 重新安装
npm install
```

### 构建错误

```bash
# 清除 Docusaurus 缓存
npm run clear

# 重新构建
npm run build
```

## 📚 更多资源

- [Docusaurus 官方文档](https://docusaurus.io/docs)
- [Markdown 语法指南](https://docusaurus.io/docs/markdown-features)
- [部署指南](./DEPLOYMENT.md)

## 🤝 贡献

请参考 [README.md](./README.md) 中的贡献指南。

---

Happy coding! 🎉
