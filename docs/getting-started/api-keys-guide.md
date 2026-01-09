---
sidebar_position: 4
---

# API Keys 配置完全指南

许多高级 MCP Skills（如 GitHub、Brave Search、Google Drive）需要连接第三方服务，这就需要使用 **API Keys** 作为身份验证凭证。

本文将详细教你如何获取、配置和保护 API Keys。

## 🔑 什么是 API Key?

### 通俗解释

**API Key** 就像是你给 Claude 的一张"通行证"，允许它代表你去访问某个服务。

类比理解：
- 你的**用户名密码** = 你本人的身份证明
- **API Key** = 你给助手的授权书，让它能代表你办事

### 为什么需要 API Key?

当 Claude 需要访问 GitHub、Google Drive 等服务时，这些服务需要验证"是谁在调用 API"。API Key 就是这个验证凭证。

## 📚 常用 Skills 的 API Key 获取指南

### 1. GitHub Personal Access Token

**用途：** 让 Claude 访问你的 GitHub 仓库、Issues、Pull Requests

#### 获取步骤

1. 登录 GitHub，点击头像 → **Settings**
2. 左侧菜单滑到底部 → **Developer settings**
3. 选择 **Personal access tokens** → **Tokens (classic)**
4. 点击 **Generate new token** → **Generate new token (classic)**
5. 填写配置：
   - **Note（备注）：** `Claude MCP Access`（随意填写）
   - **Expiration（过期时间）：** 建议选 `90 days` 或 `No expiration`（永不过期）
   - **Select scopes（权限范围）：** 勾选以下权限：
     - ✅ `repo`（完整的仓库权限）
     - ✅ `user`（读取用户信息）
     - ✅ `read:org`（读取组织信息，可选）
6. 点击页面底部 **Generate token**
7. **立即复制 Token！** 它以 `ghp_` 开头，**离开页面后无法再次查看**

#### 配置示例

```json
{
  "mcpServers": {
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "ghp_xxxxxxxxxxxxxxxxxxxx"
      }
    }
  }
}
```

:::danger 安全警告
- ⚠️ **不要把 Token 分享给任何人**
- ⚠️ **不要提交到 Git 仓库**（如果配置文件在项目里）
- ⚠️ **如果泄露，立即去 GitHub 撤销（Revoke）该 Token**
:::

---

### 2. Brave Search API Key

**用途：** 让 Claude 进行网络搜索，获取最新信息

#### 获取步骤

1. 访问 [Brave Search API 官网](https://brave.com/search/api/)
2. 点击 **Get Started** 注册账户
3. 登录后进入 Dashboard
4. 点击 **Create API Key**
5. 选择计划：
   - **Free Plan：** 每月 2,000 次免费查询（足够个人使用）
   - **Paid Plan：** 按需付费
6. 复制生成的 API Key（以 `BSA` 开头）

#### 配置示例

```json
{
  "mcpServers": {
    "brave-search": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-brave-search"],
      "env": {
        "BRAVE_API_KEY": "BSAxxxxxxxxxxxx"
      }
    }
  }
}
```

:::tip 免费额度监控
登录 Brave API Dashboard 可以实时查看已使用的查询次数。
:::

---

### 3. Google Drive API (OAuth 方式)

**用途：** 让 Claude 访问你的 Google Drive 文件

:::warning 复杂度提示
Google Drive 的配置比较复杂，需要在 Google Cloud Console 创建项目并配置 OAuth。建议有一定技术基础的用户尝试。
:::

#### 快速步骤概览

1. 访问 [Google Cloud Console](https://console.cloud.google.com/)
2. 创建新项目 → 启用 **Google Drive API**
3. 创建 **OAuth 2.0 客户端 ID**
4. 下载凭证 JSON 文件
5. 将凭证路径配置到 MCP

**详细教程：** 👉 [Google Drive Skill 配置页面](/docs/mcp-directory/google-drive)

---

## 🛡️ API Key 安全最佳实践

### ❌ 危险操作

1. **不要把 API Key 硬编码在公开的代码仓库里**
   - 如果你的项目在 GitHub 上，不要把 `claude_desktop_config.json` 提交到仓库

2. **不要在截图或视频中暴露 API Key**
   - 录制教程时务必打码

3. **不要使用别人分享的 API Key**
   - 可能被滥用或随时失效

### ✅ 安全建议

1. **定期轮换 API Keys**
   - 建议每 3-6 个月重新生成一次

2. **使用最小权限原则**
   - 只授予 Skill 必需的权限（如 GitHub Token 只给 `read` 权限，不给 `delete`）

3. **监控使用情况**
   - 定期检查 API Key 的调用记录（在各服务的 Dashboard 中）

4. **使用环境变量（高级）**
   - 对于开发者，可以把 API Key 存在系统环境变量中，配置文件引用变量名

## 🔧 常见问题排查

### Q1: 配置了 API Key 但 Skill 还是报错 "Unauthorized"

**可能原因：**
- API Key 填写错误（多余空格、换行符）
- API Key 已过期或被撤销
- API Key 权限不足

**解决方法：**
1. 检查配置文件中 API Key 两侧是否有空格：
   ```json
   "GITHUB_TOKEN": " ghp_xxx " ❌
   "GITHUB_TOKEN": "ghp_xxx" ✅
   ```
2. 去服务提供商网站验证 API Key 是否有效
3. 检查权限设置（如 GitHub Token 是否勾选了 `repo` 权限）

### Q2: 如何知道某个 Skill 需要哪些权限?

每个 Skill 的文档页面都会说明：
- 👉 [GitHub Skill](/docs/mcp-directory/github)
- 👉 [Brave Search Skill](/docs/mcp-directory/brave-search)

### Q3: API Key 泄露了怎么办?

**立即行动：**
1. 前往对应服务（如 GitHub、Brave）的设置页面
2. **撤销（Revoke）** 该 API Key
3. **重新生成** 新的 API Key
4. 更新配置文件中的 Key

## 🎓 进阶：使用系统环境变量（可选）

如果你担心 API Key 明文存储在配置文件中，可以使用系统环境变量。

### 设置环境变量

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
  <TabItem value="mac" label="macOS/Linux" default>

编辑 `~/.zshrc` 或 `~/.bashrc` 文件，添加：

```bash
export GITHUB_TOKEN="ghp_xxxxxxxxxxxx"
export BRAVE_API_KEY="BSAxxxxxxxxxxxxx"
```

然后运行：
```bash
source ~/.zshrc
```

  </TabItem>
  <TabItem value="windows" label="Windows">

1. 搜索"环境变量" → 编辑系统环境变量
2. 点击"环境变量"按钮
3. 在"用户变量"区域点击"新建"
4. 变量名：`GITHUB_TOKEN`，值：`ghp_xxx`
5. 重启命令提示符

  </TabItem>
</Tabs>

### 在配置文件中引用

:::warning 当前限制
大部分 MCP Servers 目前不支持直接在 JSON 中引用系统环境变量（如 `$GITHUB_TOKEN`）。

这个功能可能在未来版本中支持。目前仍需明文填写在 `env` 字段中。
:::

## 📖 配置模板速查

### 单个 Skill with API Key

```json
{
  "mcpServers": {
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "在这里填写你的 Token"
      }
    }
  }
}
```

### 多个 Skills with API Keys

```json
{
  "mcpServers": {
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "ghp_xxx"
      }
    },
    "brave-search": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-brave-search"],
      "env": {
        "BRAVE_API_KEY": "BSA_xxx"
      }
    },
    "filesystem": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "/path/to/folder"]
    }
  }
}
```

## 🎉 下一步

现在你已经掌握了 API Key 的配置方法！可以开始安装需要认证的高级 Skills：

- 👉 [GitHub Skill - 连接你的代码仓库](/docs/mcp-directory/github)
- 👉 [Brave Search - 让 Claude 联网搜索](/docs/mcp-directory/brave-search)
- 👉 [Skills 完整目录](/docs/mcp-directory/filesystem)

---

:::tip 需要帮助?
如果遇到 API Key 配置问题，请查阅 [故障排查指南](/docs/troubleshooting/common-errors)。
:::
