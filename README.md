# Claude Skills Hub

[![Documentation](https://img.shields.io/badge/docs-latest-blue.svg)](https://your-site.com)
[![Built with Docusaurus](https://img.shields.io/badge/Built%20with-Docusaurus-green.svg)](https://docusaurus.io/)

> 最全面的 Claude MCP (Model Context Protocol) 技能知识库，帮助你解锁 Claude Desktop 的全部潜力

## 🌟 项目简介

**Claude Skills Hub** 是一个开源的知识库项目，致力于：

- 📦 **汇总优质 MCP Skills** - 收录官方与社区的 MCP Servers
- 🛠️ **提供详细教程** - 从安装到配置的保姆级指南
- 🚀 **分享实战案例** - 自动化工作流与最佳实践
- 🔧 **解决常见问题** - 完整的故障排查手册

## 什么是 MCP?

**Model Context Protocol (MCP)** 是 Anthropic 在 2024 年底推出的开放标准协议，用于连接 AI 助手与外部数据系统。

通过 MCP，Claude Desktop 可以：
- 📁 访问本地文件系统
- 🔍 进行网络搜索
- 💾 查询数据库
- 🐙 连接 GitHub、Google Drive 等服务

**简单来说：MCP = Claude 的"插件系统"**

## 🚀 快速开始

### 查看在线文档

访问我们的在线文档站点：[https://your-site.com](https://your-site.com)

### 本地运行（贡献者）

```bash
# 克隆仓库
git clone https://github.com/your-org/claude-skills-hub.git
cd claude-skills-hub

# 安装依赖
npm install

# 启动开发服务器
npm start
```

浏览器会自动打开 `http://localhost:3000`

### 构建生产版本

```bash
npm run build
```

生成的静态文件位于 `build/` 目录。

## 📚 主要内容

### 1. 入门教程

- [什么是 MCP?](docs/getting-started/intro.md)
- [安装 Claude Desktop 与环境准备](docs/getting-started/install.md)
- [JSON 配置文件基础](docs/getting-started/config-basics.md)
- [API Keys 配置指南](docs/getting-started/api-keys-guide.md)

### 2. Skills 目录

**基础能力：**
- [Filesystem - 本地文件系统](docs/mcp-directory/filesystem.md)
- [Brave Search - 网络搜索](docs/mcp-directory/brave-search.md)
- Memory - 记忆图谱（待补充）

**开发者工具：**
- [GitHub - 代码仓库管理](docs/mcp-directory/github.md)
- SQLite / PostgreSQL - 数据库（待补充）
- Puppeteer - 浏览器自动化（待补充）

**生产力工具：**
- Google Drive（待补充）
- Slack（待补充）

### 3. 实战工作流

- [全自动市场调研工作流](blog/2025-01-09-market-research-automation.md)
- 代码审查自动化（待补充）
- 数据分析流水线（待补充）

### 4. 故障排查

- [常见问题与解决方案](docs/troubleshooting/common-errors.md)
- Windows 特定问题（待补充）
- macOS 特定问题（待补充）

## 🤝 贡献指南

我们欢迎任何形式的贡献！

### 如何贡献

1. **Fork 本仓库**
2. **创建特性分支** (`git checkout -b feature/新功能`)
3. **提交更改** (`git commit -m 'Add: 新功能描述'`)
4. **推送到分支** (`git push origin feature/新功能`)
5. **提交 Pull Request**

### 贡献内容建议

- ✅ 添加新的 MCP Skill 文档
- ✅ 改进现有教程的清晰度
- ✅ 提交实战案例和工作流
- ✅ 翻译内容（英文版本）
- ✅ 修复错别字和格式问题

### 文档规范

- Skill 文档应包含：功能介绍、配置步骤、使用示例、常见问题
- 使用 Markdown 格式
- 代码块需标注语言（`json`, `bash`, `python` 等）
- 为 Windows 和 macOS 提供分别的说明（使用 Tabs 组件）

## 📄 许可证

本项目采用 [MIT License](LICENSE)

## 🙏 致谢

- [Anthropic](https://anthropic.com) - Claude 与 MCP 的创造者
- [Docusaurus](https://docusaurus.io/) - 强大的文档站点生成器
- [MCP Community](https://github.com/modelcontextprotocol) - 开源 MCP Servers

## 📧 联系我们

- 提交 Issue：[GitHub Issues](https://github.com/your-org/claude-skills-hub/issues)
- 讨论区：[GitHub Discussions](https://github.com/your-org/claude-skills-hub/discussions)
- Email: your-email@example.com

## 🌐 相关链接

- [MCP 官方文档](https://modelcontextprotocol.io)
- [Claude Desktop 下载](https://claude.ai/download)
- [Anthropic 官网](https://anthropic.com)

---

<p align="center">
  Made with ❤️ by the Claude community
</p>

<p align="center">
  <sub>如果这个项目对你有帮助，请给我们一个 ⭐️</sub>
</p>
