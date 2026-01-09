---
sidebar_position: 2
---

# 安装 Claude Desktop 与环境准备

本文将详细指导你完成 Claude Desktop 的安装与必要环境的配置。

## 📥 第一步：下载 Claude Desktop

Claude Desktop 是 Anthropic 官方推出的桌面应用，目前支持 **macOS** 和 **Windows** 平台。

### 下载地址

👉 **官方下载页面：** [https://claude.ai/download](https://claude.ai/download)

### 系统要求

| 平台 | 最低要求 |
|------|---------|
| **macOS** | macOS 11 (Big Sur) 或更高版本 |
| **Windows** | Windows 10 (1809+) 或 Windows 11 |

:::info 关于 Linux 支持
目前官方尚未发布 Linux 版本，但社区正在开发非官方版本。建议 Linux 用户使用浏览器版本。
:::

### 安装步骤

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
  <TabItem value="mac" label="macOS" default>

1. 下载 `.dmg` 安装包
2. 双击打开，将 `Claude.app` 拖入 `Applications` 文件夹
3. 首次打开时，系统可能提示"无法验证开发者"，按以下步骤解决：
   - 打开 `系统设置` → `隐私与安全性`
   - 找到"仍要打开"按钮并点击
4. 使用你的 Claude 账户登录

  </TabItem>
  <TabItem value="windows" label="Windows">

1. 下载 `.exe` 安装程序
2. 双击运行安装向导
3. 选择安装路径（建议使用默认路径）
4. 完成安装后，从开始菜单启动 Claude
5. 使用你的 Claude 账户登录

:::tip Windows Defender 警告
如果 Windows Defender 弹出警告，点击"更多信息" → "仍要运行"即可。这是因为应用较新，尚未积累足够的下载量。
:::

  </TabItem>
</Tabs>

## 🔧 第二步：安装 Node.js（MCP 依赖环境）

大部分 MCP Servers 使用 `npx` 命令来运行，因此需要安装 **Node.js**。

### 为什么需要 Node.js?

虽然 Claude Desktop 本身不需要 Node.js，但你要安装的 **MCP Skills（如 Filesystem、GitHub 等）** 是用 JavaScript/TypeScript 编写的，需要 Node.js 运行环境。

:::info 类比理解
Node.js 之于 MCP Skills，就像 Python 解释器之于 Python 脚本。
:::

### 下载与安装

👉 **官方下载：** [https://nodejs.org/](https://nodejs.org/)

**建议下载 LTS（长期支持）版本**，目前是 `v20.x.x`。

<Tabs>
  <TabItem value="mac" label="macOS" default>

**方法 1：官方安装包**
1. 下载 `.pkg` 安装包
2. 双击安装，一路 "Continue"
3. 安装完成后打开 **终端 (Terminal)** 验证：
   ```bash
   node --version
   npm --version
   ```

**方法 2：使用 Homebrew（推荐给开发者）**
```bash
brew install node
```

  </TabItem>
  <TabItem value="windows" label="Windows">

1. 下载 `.msi` 安装包（注意选择对应你系统的 64-bit 或 32-bit 版本）
2. 双击安装
3. **重要：** 安装时确保勾选 **"Add to PATH"** 选项
4. 安装完成后，打开 **命令提示符 (cmd)** 或 **PowerShell** 验证：
   ```bash
   node --version
   npm --version
   ```

:::warning 常见问题：找不到命令
如果提示 `'node' 不是内部或外部命令`，说明环境变量未正确配置。

**解决方法：**
1. 搜索"环境变量" → 编辑系统环境变量
2. 在"系统变量"中找到 `Path`，点击编辑
3. 添加 Node.js 安装路径（通常是 `C:\Program Files\nodejs\`）
4. 重启命令提示符
:::

  </TabItem>
</Tabs>

### 验证安装

运行以下命令，如果显示版本号，说明安装成功：

```bash
node --version
# 预期输出: v20.10.0 (版本号可能不同)

npm --version
# 预期输出: 10.2.3 (版本号可能不同)
```

## 📁 第三步：找到配置文件位置

Claude Desktop 的所有 Skills 配置都保存在一个 JSON 文件中：`claude_desktop_config.json`

### 配置文件路径

<Tabs>
  <TabItem value="mac" label="macOS" default>

```
~/Library/Application Support/Claude/claude_desktop_config.json
```

**快速打开方法：**

**方法 1：使用终端**
```bash
open ~/Library/Application\ Support/Claude/
```

**方法 2：使用 Finder**
1. 打开 Finder
2. 按 `Cmd + Shift + G`（前往文件夹）
3. 粘贴路径：`~/Library/Application Support/Claude`

:::tip 如果文件不存在
直接在该目录下创建一个名为 `claude_desktop_config.json` 的空文件即可。
:::

  </TabItem>
  <TabItem value="windows" label="Windows">

```
%APPDATA%\Claude\claude_desktop_config.json
```

**快速打开方法：**

**方法 1：使用运行对话框**
1. 按 `Win + R`
2. 输入：`%APPDATA%\Claude`
3. 按回车

**方法 2：使用命令提示符**
```bash
explorer %APPDATA%\Claude
```

:::tip 如果文件不存在
右键 → 新建 → 文本文档，重命名为 `claude_desktop_config.json`（注意删除 `.txt` 后缀）。
:::

  </TabItem>
</Tabs>

### 初始化配置文件

如果这是你第一次配置，文件内容应该是这样的空结构：

```json
{
  "mcpServers": {}
}
```

:::info 文件格式说明
这是一个标准的 JSON 文件，所有的 Skills 配置都将写在 `mcpServers` 对象内。
:::

## ✅ 检查清单

在开始安装 Skills 之前，请确认：

- [x] Claude Desktop 已安装并能正常登录
- [x] Node.js 已安装（`node --version` 能输出版本号）
- [x] 找到了 `claude_desktop_config.json` 文件（或已创建）

## 🎉 下一步

恭喜！你已经完成了所有准备工作。现在可以开始安装你的第一个 Skill 了！

👉 [学习 JSON 配置基础](/docs/getting-started/config-basics)

或者直接跳到：

👉 [安装 Filesystem Skill（推荐新手）](/docs/mcp-directory/filesystem)

---

:::tip 遇到问题？
如果安装过程中遇到任何问题，请查阅 [故障排查指南](/docs/troubleshooting/common-errors)。
:::
