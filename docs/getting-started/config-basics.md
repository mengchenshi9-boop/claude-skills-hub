---
sidebar_position: 3
---

# JSON 配置文件基础

学会编辑 `claude_desktop_config.json` 是使用 MCP Skills 的核心技能。本文将教你如何安全且正确地编辑配置文件。

## 📖 配置文件结构详解

### 基本模板

一个标准的 MCP 配置文件结构如下：

```json
{
  "mcpServers": {
    "skill-name-1": {
      "command": "运行命令",
      "args": ["参数1", "参数2"],
      "env": {
        "环境变量名": "环境变量值"
      }
    },
    "skill-name-2": {
      "command": "另一个命令",
      "args": ["参数"]
    }
  }
}
```

### 字段说明

| 字段 | 必需? | 说明 | 示例 |
|-----|------|------|------|
| `mcpServers` | ✅ 必需 | 根对象，包含所有 Skills | `{}` |
| `skill-name` | ✅ 必需 | Skill 的唯一标识符（自定义） | `"filesystem"`, `"my-github"` |
| `command` | ✅ 必需 | 运行 MCP Server 的命令 | `"npx"`, `"python"`, `"docker"` |
| `args` | ✅ 必需 | 传递给命令的参数数组 | `["-y", "@modelcontextprotocol/server-filesystem"]` |
| `env` | ⭕ 可选 | 环境变量（用于 API Keys 等） | `{"GITHUB_TOKEN": "ghp_xxx"}` |

## 🎯 实战示例：从零添加一个 Skill

### 场景：添加 Filesystem Skill

假设你的配置文件当前是空的：

```json
{
  "mcpServers": {}
}
```

现在我们要添加 **Filesystem** Skill。

#### 步骤 1：确定 Skill 名称

你可以给这个 Skill 起任何名字，比如：
- `"filesystem"` ✅ 推荐：简洁明了
- `"local-files"` ✅ 也可以
- `"我的文件管理器"` ⚠️ 建议使用英文，避免编码问题

我们使用 `filesystem`。

#### 步骤 2：填写配置

在 `mcpServers` 内添加配置块：

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "/path/to/your/folder"
      ]
    }
  }
}
```

:::warning 注意路径格式
`/path/to/your/folder` 需要替换为你电脑上的实际路径！不同系统的写法不同（见下文）。
:::

#### 步骤 3：保存并重启

1. **保存** 配置文件（确保没有语法错误）
2. **完全退出** Claude Desktop（Windows 用户注意检查系统托盘）
3. **重新打开** Claude Desktop

#### 步骤 4：验证

打开 Claude，观察输入框右侧：

- ✅ 如果看到 **🔌 图标**，点击它，应该能看到 `filesystem` 显示为"Connected"
- ❌ 如果显示"Disconnected"或没有图标，说明配置有误，参考 [故障排查](/docs/troubleshooting/common-errors)

## 🛠️ 平台特定配置要点

### Windows 路径陷阱

Windows 的文件路径使用反斜杠 `\`，但在 JSON 中，`\` 是转义字符，必须写成 `\\` 或改用正斜杠 `/`。

**❌ 错误写法：**
```json
"args": ["C:\Users\Name\Desktop\project"]
```
> 会导致解析错误！

**✅ 正确写法 1（推荐）：**
```json
"args": ["C:/Users/Name/Desktop/project"]
```

**✅ 正确写法 2：**
```json
"args": ["C:\\Users\\Name\\Desktop\\project"]
```

### Windows 命令差异

在 Windows 上运行 `npx` 时，有时需要明确使用 `npx.cmd`：

```json
{
  "command": "npx.cmd",
  "args": ["-y", "@modelcontextprotocol/server-filesystem", "C:/path"]
}
```

:::tip 如何判断是否需要 `.cmd`?
如果配置后 Claude 显示"Disconnected"，尝试把 `npx` 改为 `npx.cmd`。
:::

### macOS/Linux 路径写法

macOS 和 Linux 使用正斜杠 `/`，路径写法相对简单：

```json
"args": ["/Users/username/Desktop/my-project"]
```

**特殊路径符号：**
- `~` 代表用户主目录，例如 `~/Documents` 等价于 `/Users/username/Documents`
- **但在 JSON 中，某些 MCP Servers 可能不支持 `~`，建议写完整路径**

## 📝 添加多个 Skills

当你需要安装多个 Skills 时，只需在 `mcpServers` 内并列添加：

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "/path"]
    },
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "ghp_your_token_here"
      }
    },
    "brave-search": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-brave-search"],
      "env": {
        "BRAVE_API_KEY": "your_api_key"
      }
    }
  }
}
```

:::warning JSON 语法提醒
- 每个配置块之间用 **逗号 `,`** 分隔
- 最后一个配置块后面 **不加逗号**
- 所有的键（key）必须用 **双引号 `""`**，不能用单引号
:::

## ⚠️ 常见错误与排查

### 错误 1：语法错误导致 Claude 无法启动

**症状：** 修改配置后，Claude 启动时卡住或闪退

**原因：** JSON 格式错误（多余的逗号、缺少引号、括号不匹配等）

**解决方法：**
1. 使用 JSON 验证工具检查语法：[https://jsonlint.com/](https://jsonlint.com/)
2. 使用支持 JSON 语法高亮的编辑器（如 VS Code、Sublime Text）

### 错误 2：Skill 显示 "Disconnected"

**可能原因：**
- ❌ `command` 命令不存在（如 Node.js 未安装）
- ❌ `args` 参数错误（如路径不存在）
- ❌ Windows 路径格式错误（使用了单个 `\`）

**排查步骤：**
1. 打开终端，手动运行 `command` 命令测试：
   ```bash
   npx -y @modelcontextprotocol/server-filesystem /your/path
   ```
2. 检查路径是否真实存在
3. 查看 Claude Desktop 的日志文件（见故障排查章节）

### 错误 3：环境变量未生效

**症状：** 配置了 `env` 但 API 调用失败（如 GitHub Skill 无法连接）

**原因：** API Key 填写错误或格式有误

**解决方法：**
- 确保 API Key 两侧没有多余的空格或引号
- 验证 API Key 是否有效（去对应服务的网站检查）

## 🧪 配置文件模板

### 纯本地 Skills（无需 API Key）

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "/your/project/path"
      ]
    }
  }
}
```

### 包含 API Key 的 Skills

```json
{
  "mcpServers": {
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "ghp_xxxxxxxxxxxx"
      }
    },
    "brave-search": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-brave-search"],
      "env": {
        "BRAVE_API_KEY": "BSA-xxxxx"
      }
    }
  }
}
```

## ✅ 最佳实践

1. **逐个添加 Skills** - 不要一次性添加多个，方便排查问题
2. **备份配置文件** - 每次修改前复制一份 `claude_desktop_config.json.backup`
3. **使用 JSON 编辑器** - VS Code、Notepad++ 等支持语法检查的工具
4. **不要在配置文件中写注释** - 标准 JSON 不支持 `//` 或 `/* */` 注释

## 🎓 下一步

掌握了 JSON 配置基础后，你可以：

👉 [学习如何获取和配置 API Keys](/docs/getting-started/api-keys-guide)

或者直接开始安装你的第一个 Skill：

👉 [安装 Filesystem Skill](/docs/mcp-directory/filesystem)

---

:::tip 配置文件位置提醒
- **macOS:** `~/Library/Application Support/Claude/claude_desktop_config.json`
- **Windows:** `%APPDATA%\Claude\claude_desktop_config.json`
:::
