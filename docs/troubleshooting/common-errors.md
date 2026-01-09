---
sidebar_position: 1
---

# 常见问题与故障排查

本文汇总了 Claude Skills (MCP) 使用过程中最常见的问题及解决方案。

:::tip 快速诊断
如果你的 Skill 无法连接，请依次检查：
1. ✅ Claude Desktop 已完全重启
2. ✅ Node.js 已安装（运行 `node --version`）
3. ✅ JSON 配置文件格式正确（无语法错误）
4. ✅ 路径/API Key 填写正确
:::

## 🔴 问题 1：Skill 显示 "Disconnected"

### 症状描述

在 Claude 输入框右侧点击 🔌 图标后，看到某个 Skill 状态显示为 "Disconnected" 或红色错误标识。

### 可能原因与解决方案

#### 原因 A：Node.js 未安装或 npx 不可用

**验证方法：**
打开终端（Windows 用户打开 CMD 或 PowerShell），运行：
```bash
node --version
npx --version
```

**预期输出：**
```
v20.10.0
10.2.3
```

**如果显示"命令未找到"：**
- 👉 [安装 Node.js](/docs/getting-started/install#第二步安装-nodejs)
- Windows 用户确保安装时勾选了 "Add to PATH"

#### 原因 B：Windows 下需要使用 `npx.cmd`

Windows 系统在配置文件中使用 `npx` 可能无法识别，需要改为 `npx.cmd`。

**解决方法：**
```json
{
  "mcpServers": {
    "filesystem": {
      // highlight-next-line
      "command": "npx.cmd",  // ← 注意这里
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "C:/path"]
    }
  }
}
```

#### 原因 C：JSON 配置语法错误

最常见的 JSON 语法错误：

**错误 1：多余的逗号**
```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": ["..."]
    }, // ← 这里不应该有逗号，因为它是最后一项
  }
}
```

**错误 2：缺少引号**
```json
{
  mcpServers: {  // ❌ 应该是 "mcpServers"
    ...
  }
}
```

**错误 3：路径中的单反斜杠（Windows）**
```json
"args": ["C:\Users\Name"]  // ❌ 错误
"args": ["C:/Users/Name"]  // ✅ 正确
"args": ["C:\\Users\\Name"]  // ✅ 也正确
```

**解决方法：**
使用 JSON 验证工具检查语法：[https://jsonlint.com/](https://jsonlint.com/)

#### 原因 D：配置的路径不存在

如果 Filesystem Skill 配置的文件夹路径不存在，会导致连接失败。

**解决方法：**
1. 检查路径拼写（注意大小写）
2. 确保文件夹真实存在
3. 使用绝对路径而不是相对路径

**验证命令（macOS/Linux）：**
```bash
ls /your/configured/path
```

**验证命令（Windows）：**
```bash
dir C:\your\configured\path
```

#### 原因 E：首次启动需要下载 MCP Server

第一次使用某个 Skill 时，`npx` 会自动下载对应的包，这可能需要几秒到几分钟。

**解决方法：**
- 耐心等待（特别是网络较慢时）
- 可以在终端手动运行一次，观察下载进度：
  ```bash
  npx -y @modelcontextprotocol/server-filesystem /tmp
  ```

---

## 🔴 问题 2：修改配置文件后没有生效

### 症状描述

修改了 `claude_desktop_config.json` 并保存，但 Claude 中 Skill 的状态没有变化。

### 解决方案

**必须完全退出并重启 Claude Desktop！**

:::warning 重要提示
仅仅关闭 Claude 窗口是不够的，必须：
- **macOS:** 在菜单栏点击 Claude 图标 → Quit Claude
- **Windows:** 右键系统托盘中的 Claude 图标 → 退出
:::

**验证是否完全退出：**
- macOS: 在活动监视器中搜索 "Claude"，确保没有进程
- Windows: 在任务管理器中搜索 "Claude"，确保没有进程

---

## 🔴 问题 3：API Key 相关错误

### 症状 A："Bad credentials" 或 "Unauthorized"

**适用 Skills:** GitHub, Brave Search, Google Drive 等需要 API Key 的 Skills

**可能原因：**

1. **API Key 填写错误**
   - 多余的空格或换行符
   - 复制不完整

2. **API Key 已过期或被撤销**
   - GitHub Token 设置了过期时间
   - 在服务商后台手动撤销了

3. **权限不足**
   - 如 GitHub Token 没有勾选 `repo` 权限

**解决方法：**

**步骤 1：** 检查配置文件中的 API Key 格式

```json
// ❌ 错误：有多余空格
"GITHUB_PERSONAL_ACCESS_TOKEN": " ghp_xxxx "

// ✅ 正确
"GITHUB_PERSONAL_ACCESS_TOKEN": "ghp_xxxxxxxxxxxxxxxxxxxx"
```

**步骤 2：** 前往服务商网站验证 API Key

- **GitHub:** Settings → Developer settings → Personal access tokens
- **Brave:** [Brave API Dashboard](https://api.search.brave.com/app/dashboard)

**步骤 3：** 如有必要，重新生成 API Key 并更新配置

👉 [API Key 获取指南](/docs/getting-started/api-keys-guide)

### 症状 B："Rate limit exceeded"

**原因：**
API 调用次数超过限制。

**各服务的免费额度：**
- **Brave Search:** 2,000 次/月
- **GitHub API:** 5,000 次/小时（已认证）

**解决方法：**
- 等待额度重置（Brave 是每月 1 日，GitHub 是每小时重置）
- 升级到付费计划
- 优化 Prompt，减少不必要的 API 调用

---

## 🔴 问题 4：Claude 启动失败或崩溃

### 症状描述

修改配置文件后，Claude Desktop 无法启动、卡在启动画面，或启动后立即崩溃。

### 可能原因

**99% 的情况是 JSON 配置文件格式错误！**

### 解决方案

**步骤 1：** 备份当前配置文件

```bash
# macOS/Linux
cp ~/Library/Application\ Support/Claude/claude_desktop_config.json ~/Desktop/config_backup.json

# Windows
copy %APPDATA%\Claude\claude_desktop_config.json %USERPROFILE%\Desktop\config_backup.json
```

**步骤 2：** 恢复为空配置

将配置文件内容替换为：
```json
{
  "mcpServers": {}
}
```

**步骤 3：** 重启 Claude

如果现在能正常启动，说明确实是配置问题。

**步骤 4：** 逐个添加 Skill 配置

一次添加一个 Skill，每次添加后重启验证，直到找到问题配置。

**步骤 5：** 使用 JSON 验证工具

将备份的配置文件内容粘贴到 [JSONLint](https://jsonlint.com/)，查看具体的语法错误。

---

## 🔴 问题 5：找不到配置文件

### 症状描述

无法找到 `claude_desktop_config.json` 文件。

### 解决方案

#### macOS

**路径：**
```
~/Library/Application Support/Claude/claude_desktop_config.json
```

**快速打开方法：**
```bash
open ~/Library/Application\ Support/Claude/
```

:::tip 显示隐藏文件
如果 Finder 中看不到 `Library` 文件夹，按 `Cmd + Shift + .` 显示隐藏文件。
:::

#### Windows

**路径：**
```
%APPDATA%\Claude\claude_desktop_config.json
```

**快速打开方法：**
1. 按 `Win + R`
2. 输入：`%APPDATA%\Claude`
3. 按回车

#### 如果文件不存在

**手动创建：**
1. 在对应目录下创建新文件 `claude_desktop_config.json`
2. 填入初始内容：
   ```json
   {
     "mcpServers": {}
   }
   ```

---

## 🔴 问题 6：Skill 工作不稳定

### 症状描述

有时能连接，有时显示 Disconnected；或者偶尔调用失败。

### 可能原因与解决方案

#### 原因 A：网络问题

MCP Server 首次运行时需要从 npm 下载，网络不稳定会导致失败。

**解决方法：**
- 确保网络连接稳定
- 如果在国内，可能需要配置 npm 镜像源：
  ```bash
  npm config set registry https://registry.npmmirror.com
  ```

#### 原因 B：系统资源不足

如果同时运行多个 MCP Servers，可能消耗较多内存。

**解决方法：**
- 关闭不常用的 Skills（从配置文件中删除）
- 重启 Claude Desktop 释放资源

#### 原因 C：MCP Server 版本问题

偶尔官方会更新 MCP Server 修复 bug，但 `npx` 可能缓存了旧版本。

**解决方法：**
清除 npx 缓存并重新运行：
```bash
npx clear-npx-cache
```

或者在配置中指定版本（推荐使用最新版）：
```json
"args": ["-y", "@modelcontextprotocol/server-filesystem@latest", "/path"]
```

---

## 🛠️ 高级排查：查看日志

如果以上方法都无法解决问题，可以查看 Claude Desktop 的日志文件。

### 日志文件位置

**macOS:**
```
~/Library/Logs/Claude/
```

**Windows:**
```
%LOCALAPPDATA%\Claude\logs\
```

### 如何查看日志

```bash
# macOS/Linux
tail -f ~/Library/Logs/Claude/main.log

# Windows (PowerShell)
Get-Content "$env:LOCALAPPDATA\Claude\logs\main.log" -Wait -Tail 50
```

在日志中查找关键错误信息，如：
- `ENOENT` - 文件或路径不存在
- `EACCES` - 权限被拒绝
- `JSON parse error` - JSON 格式错误

---

## 📚 相关资源

- [MCP 官方文档](https://modelcontextprotocol.io)
- [MCP GitHub Issues](https://github.com/modelcontextprotocol/servers/issues)
- [Claude Code 社区](https://github.com/anthropics/claude-code)

---

## 💡 寻求帮助

如果本文档没有解决你的问题，可以：

1. **查看官方文档** - [modelcontextprotocol.io](https://modelcontextprotocol.io)
2. **搜索 GitHub Issues** - 可能有人遇到过同样的问题
3. **提交新 Issue** - 在对应 MCP Server 的 GitHub 仓库提交问题

提交 Issue 时，请附上：
- ✅ 操作系统版本（macOS 14.1 / Windows 11）
- ✅ Node.js 版本（`node --version` 输出）
- ✅ 配置文件内容（**删除敏感的 API Keys！**）
- ✅ 错误信息或日志片段
- ✅ 已尝试过的解决方法

---

:::tip 预防胜于治疗
建议每次修改配置文件前先备份，这样出问题时可以快速恢复：
```bash
cp claude_desktop_config.json claude_desktop_config.json.backup
```
:::
