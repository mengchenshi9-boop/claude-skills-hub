---
sidebar_position: 1
---

# 欢迎来到 Claude Skills Hub

让我们用 **不到 5 分钟** 的时间，了解如何让 Claude 变得更强大。

## 🎯 这是什么?

**Claude Skills Hub** 是一个全面的 MCP (Model Context Protocol) 技能知识库，旨在帮助你：

- 📦 **发现优质 Skills** - 浏览精选的 MCP Servers 目录
- 🛠️ **快速配置** - 跟随保姆级教程完成安装
- 🚀 **实战应用** - 学习如何组合 Skills 打造自动化工作流
- 🔧 **解决问题** - 查阅常见错误排查指南

## 什么是 MCP (Model Context Protocol)?

:::info 核心概念
**MCP** 是 Anthropic 在 2024 年底推出的 **开放标准协议**，用于连接 AI 助手（如 Claude）与外部数据系统。
:::

### 通俗解释

想象一下：

- **以前的 Claude** = 一个聪明但"手脚被绑"的助手，只能通过你复制粘贴文本来了解世界
- **安装 MCP 后的 Claude** = 拥有"手"和"眼"的助手，可以：
  - 📁 直接读取你电脑上的文件
  - 🔍 联网搜索最新信息
  - 💾 查询数据库
  - 🐙 访问你的 GitHub 仓库
  - 📊 连接 Google Drive、Slack 等服务

### MCP = Claude 的"插件系统"

就像 Chrome 有扩展插件、VS Code 有 Extensions 一样，**MCP Skills 就是 Claude 的能力扩展包**。

每一个 MCP Server 都是一个 **"Skill"（技能）**，赋予 Claude 特定的能力：

| Skill 名称 | 赋予的能力 |
|-----------|----------|
| `filesystem` | 读写本地文件 |
| `github` | 访问 GitHub 仓库 |
| `brave-search` | 联网搜索 |
| `sqlite` | 查询数据库 |

## 🚀 快速上手路线图

```mermaid
graph LR
    A[下载 Claude Desktop] --> B[编辑配置文件]
    B --> C[添加第一个 Skill]
    C --> D[重启 Claude]
    D --> E[🎉 开始使用!]
```

### 第一步：确认环境

你需要：

1. ✅ **Claude Desktop 应用** - [点击下载](https://claude.ai/download)
2. ✅ **Node.js 环境** - 大部分 MCP Servers 依赖此环境 ([下载 LTS 版本](https://nodejs.org/))

:::tip 检查 Node.js 是否已安装
打开终端（Windows 用户按 `Win+R` 输入 `cmd`），运行：
```bash
node --version
```
如果显示版本号（如 `v20.10.0`），说明已安装成功。
:::

### 第二步：选择你的第一个 Skill

我们推荐从 **Filesystem** 开始，因为它：

- 🟢 无需 API Key
- 🟢 配置简单
- 🟢 功能强大且直观

👉 [前往 Filesystem 安装教程](/docs/mcp-directory/filesystem)

### 第三步：体验自动化魔法

安装完第一个 Skill 后，你可以尝试：

- 📝 **"帮我分析 `/my-project` 文件夹下的 Python 代码，找出所有 TODO 注释"**
- 🔄 **"把 `data.csv` 转换成 Markdown 表格并保存"**
- 🧹 **"整理我的桌面文件夹，按文件类型分类"**

## 📚 下一步

<div className="row">
  <div className="col col--6">
    <div className="card">
      <div className="card__header">
        <h3>🎓 新手教程</h3>
      </div>
      <div className="card__body">
        <p>从零开始学习如何安装和配置 Claude Desktop，编辑 JSON 配置文件</p>
        <a href="/docs/getting-started/install" className="button button--primary button--block">开始学习</a>
      </div>
    </div>
  </div>

  <div className="col col--6">
    <div className="card">
      <div className="card__header">
        <h3>📦 浏览 Skills</h3>
      </div>
      <div className="card__body">
        <p>探索完整的 MCP Skills 目录，找到适合你需求的工具</p>
        <a href="/docs/mcp-directory/filesystem" className="button button--secondary button--block">查看目录</a>
      </div>
    </div>
  </div>
</div>

## 🌟 为什么选择 Claude Skills Hub?

这个知识库与其他教程的区别在于：

✨ **经过验证的配置** - 所有代码片段都经过实际测试
✨ **双平台支持** - 详细区分 Windows 和 macOS 的配置差异
✨ **中文优先** - 目前中文互联网上最全面的 MCP 资源
✨ **持续更新** - 跟随 Anthropic 官方动态及时更新内容

---

:::tip 加入社区
如果你发现错误或有改进建议，欢迎通过 GitHub 提交 Issue 或 Pull Request！
:::
