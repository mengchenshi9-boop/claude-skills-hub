---
sidebar_position: 1
---

# 📂 Filesystem - 本地文件系统

<span className="badge badge--primary">官方</span> <span className="badge badge--success">入门必备</span> <span className="difficulty-stars">⭐ 简单</span>

让 Claude 拥有读取、写入和管理本地文件的能力。这是最基础但最强大的 Skill 之一。

## 🎯 功能介绍

通过 Filesystem Skill，Claude 可以：

- 📖 **读取文件内容** - 分析代码、文档、日志等
- ✍️ **创建和编辑文件** - 生成代码、撰写文档
- 📁 **列出目录结构** - 了解项目架构
- 🔄 **批量处理文件** - 重命名、格式转换、内容提取

:::info 安全机制
Claude 只能访问你在配置中明确指定的文件夹及其子目录，无法访问系统其他位置。
:::

## 📦 安装配置

### 前置要求

- ✅ 已安装 Claude Desktop
- ✅ 已安装 Node.js（运行 `node --version` 验证）

### 配置步骤

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
  <TabItem value="mac" label="macOS / Linux" default>

1. 打开配置文件：`~/Library/Application Support/Claude/claude_desktop_config.json`
2. 添加以下配置：

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "/Users/你的用户名/Documents/my-project"
      ]
    }
  }
}
```

**路径说明：**

将 `/Users/你的用户名/Documents/my-project` 替换为你实际想让 Claude 访问的文件夹路径。可以使用多个路径（见进阶配置）。

  </TabItem>
  <TabItem value="windows" label="Windows">

1. 打开配置文件：`%APPDATA%\Claude\claude_desktop_config.json`
2. 添加以下配置：

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx.cmd",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "C:/Users/你的用户名/Documents/my-project"
      ]
    }
  }
}
```

**Windows 特别注意：**

⚠️ 使用 `npx.cmd` 而不是 `npx`

⚠️ 路径使用 **正斜杠 `/`** 或 **双反斜杠 `\\`**

❌ 错误：`"C:\Users\Name"` （会导致 JSON 解析失败）

✅ 正确：`"C:/Users/Name"` 或 `"C:\\Users\\Name"`

  </TabItem>
</Tabs>

### 验证安装

1. **保存** 配置文件
2. **完全退出** Claude Desktop（检查系统托盘/菜单栏）
3. **重新打开** Claude
4. 在输入框右侧点击 **🔌 图标**
5. 确认 `filesystem` 显示为 **"Connected"** 状态

## 🚀 使用示例

### 示例 1：分析项目结构

**用户指令：**
> "请分析 `/my-project` 文件夹的目录结构，告诉我这是什么类型的项目。"

**Claude 可能的操作：**
1. 列出根目录文件
2. 识别 `package.json` → 这是一个 Node.js 项目
3. 读取 `README.md` 了解项目描述
4. 总结项目类型和主要依赖

### 示例 2：代码审查

**用户指令：**
> "检查 `src` 目录下的所有 `.js` 文件，找出所有的 `TODO` 注释并列出来。"

**Claude 可能的操作：**
1. 遍历 `src` 目录
2. 读取每个 `.js` 文件
3. 搜索包含 `TODO` 的行
4. 整理成清单返回给你

### 示例 3：批量文件处理

**用户指令：**
> "把 `data` 文件夹里的所有 `.csv` 文件转换成 Markdown 表格，保存在 `reports` 文件夹中。"

**Claude 可能的操作：**
1. 读取 `data` 目录中的 CSV 文件
2. 解析 CSV 内容
3. 转换为 Markdown 表格格式
4. 在 `reports` 目录创建对应的 `.md` 文件

### 示例 4：自动化文档生成

**用户指令：**
> "为 `src` 目录下的所有 Python 文件生成 API 文档，保存为 `docs/api.md`。"

**Claude 可能的操作：**
1. 遍历 Python 文件
2. 解析函数定义和文档字符串（docstrings）
3. 生成结构化的 Markdown 文档
4. 写入 `docs/api.md`

## 🛠️ 进阶配置

### 配置多个文件夹

如果你希望 Claude 访问多个不同的文件夹，可以在 `args` 中添加多个路径：

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "/Users/name/Projects/project-A",
        "/Users/name/Documents/notes",
        "/Users/name/Desktop/temp"
      ]
    }
  }
}
```

:::tip 路径管理建议
如果需要访问的文件夹很多，建议将它们集中放在一个父目录下，只配置父目录路径。
:::

### 配置多个 Filesystem 实例

如果你需要为不同的项目创建隔离的访问权限，可以配置多个 Skill 实例：

```json
{
  "mcpServers": {
    "work-files": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "/Users/name/Work"
      ]
    },
    "personal-files": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "/Users/name/Personal"
      ]
    }
  }
}
```

这样你可以清楚地知道 Claude 当前在操作哪个区域的文件。

## ⚠️ 安全注意事项

### ❌ 不建议配置的路径

- **系统根目录** - `/` (Linux/Mac) 或 `C:/` (Windows)
- **用户主目录** - 范围过大，可能包含敏感文件
- **系统文件夹** - 如 `/System`、`C:/Windows`

### ✅ 推荐配置的路径

- **项目文件夹** - 如 `/Users/name/Projects/my-app`
- **文档文件夹** - 如 `/Users/name/Documents/work-notes`
- **临时工作目录** - 如 `/Users/name/Desktop/claude-workspace`

### 权限说明

Filesystem Skill 具有**完全读写权限**，这意味着：

- ✅ Claude 可以读取配置路径下的任何文件
- ✅ Claude 可以创建、修改、删除文件

:::danger 重要提醒
- 不要配置包含敏感信息的目录（如 `.ssh`、密码管理器数据库等）
- 在要求 Claude 删除文件前，务必确认操作
- 建议定期备份重要数据
:::

## 🔧 常见问题

### Q1: Claude 说"找不到文件"，但文件确实存在

**可能原因：**
1. 文件路径不在配置的目录范围内
2. 路径拼写错误（区分大小写）
3. Windows 路径格式问题（使用了单个 `\`）

**解决方法：**
- 检查配置文件中的路径是否包含该文件所在的父目录
- 使用绝对路径而不是相对路径

### Q2: Filesystem 显示 "Disconnected"

**可能原因：**
- Node.js 未正确安装或 `npx` 命令不可用
- 配置的路径不存在
- Windows 下需要使用 `npx.cmd`

**排查步骤：**
1. 打开终端，运行 `npx --version` 确认命令可用
2. 检查配置的文件夹路径是否真实存在
3. Windows 用户尝试将 `npx` 改为 `npx.cmd`

### Q3: 如何限制 Claude 只能读取不能写入？

**当前限制：**
官方 Filesystem MCP Server 目前不支持细粒度权限控制（只读模式）。

**替代方案：**
1. 配置路径指向文件的副本而不是原件
2. 使用明确的 Prompt 指令：
   > "你只能读取文件，不允许修改或删除任何内容。"

## 📚 相关资源

- [GitHub 仓库](https://github.com/modelcontextprotocol/servers/tree/main/src/filesystem)
- [MCP 官方文档](https://modelcontextprotocol.io)

## 🎓 下一步

掌握 Filesystem Skill 后，你可以：

- 🔗 [添加 GitHub Skill](/docs/mcp-directory/github) - 结合代码仓库访问
- 🔍 [添加 Brave Search](/docs/mcp-directory/brave-search) - 联网搜索 + 本地文件分析
- 🚀 [学习工作流组合](/blog) - 打造自动化流水线

---

:::tip 实战建议
建议先创建一个专门的"Claude 工作区"文件夹（如 `~/claude-workspace`），将需要处理的文件放在这里，避免配置过于宽泛的路径。
:::
