---
sidebar_position: 1
---

# 🐙 GitHub - 代码仓库管理

<span className="badge badge--primary">官方</span> <span className="badge badge--warning">需要 Token</span> <span className="difficulty-stars">⭐⭐ 中等</span>

让 Claude 直接访问你的 GitHub 仓库，查看代码、管理 Issues、审查 PR，成为你的代码助理。

## 🎯 功能介绍

通过 GitHub Skill，Claude 可以：

- 📂 **浏览仓库** - 查看文件结构、读取代码文件
- 🐛 **管理 Issues** - 搜索、创建、更新 Issue
- 🔀 **审查 Pull Requests** - 查看 PR 变更、评论
- 📊 **分析提交历史** - 了解项目演进过程
- 🔍 **搜索代码** - 跨仓库搜索函数、类、注释

:::info 适用场景
特别适合需要频繁查阅多个仓库代码、整理 Issue backlog、或进行代码审查的开发者。
:::

## 📦 安装配置

### 前置要求

- ✅ 已安装 Claude Desktop
- ✅ 已安装 Node.js
- 🔑 **GitHub Personal Access Token**（见下文）

### 第一步：创建 GitHub Token

1. 登录 GitHub，点击头像 → **Settings**
2. 左侧滑到底部 → **Developer settings**
3. 选择 **Personal access tokens** → **Tokens (classic)**
4. 点击 **Generate new token** → **Generate new token (classic)**

5. 填写配置：

| 字段 | 填写内容 |
|-----|---------|
| **Note** | `Claude MCP Access`（随意填写） |
| **Expiration** | 建议 `90 days` 或 `No expiration` |
| **Select scopes** | 勾选以下权限 ⬇️ |

**必需权限：**
- ✅ `repo` - 完整的仓库访问权限
  - ✅ `repo:status` - 访问提交状态
  - ✅ `repo_deployment` - 访问部署状态
  - ✅ `public_repo` - 访问公开仓库
  - ✅ `repo:invite` - 邀请协作者
  - ✅ `security_events` - 安全事件

- ✅ `user` - 读取用户信息
  - ✅ `read:user` - 读取用户资料
  - ✅ `user:email` - 读取 Email

**可选权限（根据需要）：**
- ⭕ `read:org` - 如果需要访问组织仓库

6. 点击页面底部 **Generate token**
7. **立即复制 Token！** 它以 `ghp_` 开头，离开页面后无法再次查看

:::danger Token 安全提示
- ⚠️ Token 拥有很高的权限，务必妥善保管
- ⚠️ 不要分享给他人或提交到 Git 仓库
- ⚠️ 如果泄露，立即前往 GitHub 设置页面撤销（Revoke）该 Token
:::

### 第二步：配置 Claude

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
  <TabItem value="mac" label="macOS / Linux" default>

打开配置文件：`~/Library/Application Support/Claude/claude_desktop_config.json`

```json
{
  "mcpServers": {
    "github": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-github"
      ],
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "ghp_你的Token"
      }
    }
  }
}
```

  </TabItem>
  <TabItem value="windows" label="Windows">

打开配置文件：`%APPDATA%\Claude\claude_desktop_config.json`

```json
{
  "mcpServers": {
    "github": {
      "command": "npx.cmd",
      "args": [
        "-y",
        "@modelcontextprotocol/server-github"
      ],
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "ghp_你的Token"
      }
    }
  }
}
```

  </TabItem>
</Tabs>

### 第三步：验证安装

1. 保存配置文件
2. 完全退出并重新打开 Claude Desktop
3. 点击输入框右侧的 🔌 图标
4. 确认 `github` 显示为 **"Connected"**

## 🚀 使用示例

### 示例 1：快速了解新项目

**用户指令：**
> "帮我分析一下 `facebook/react` 仓库的结构，告诉我主要的目录和核心文件。"

**Claude 的操作：**
1. 列出仓库根目录文件
2. 识别关键目录（如 `packages/`, `scripts/`）
3. 读取 `README.md` 和 `CONTRIBUTING.md`
4. 总结项目架构

### 示例 2：查找代码实现

**用户指令：**
> "在 `vercel/next.js` 仓库中搜索 `getServerSideProps` 的实现代码。"

**Claude 的操作：**
1. 使用 GitHub 搜索 API 查找函数定义
2. 定位到具体文件和行号
3. 读取相关代码片段
4. 展示并解释实现逻辑

### 示例 3：Issue 管理

**用户指令：**
> "列出我仓库 `my-org/my-project` 中所有标记为 `bug` 且未关闭的 Issue。"

**Claude 的操作：**
1. 调用 GitHub Issues API
2. 筛选 `label:bug` 且 `state:open`
3. 整理成清单（标题、编号、创建时间）

**进阶指令：**
> "根据这些 Bug 的描述，帮我创建一个优先级排序表，并为每个 Bug 生成一个可能的解决方案草稿。"

### 示例 4：PR 审查助手

**用户指令：**
> "查看仓库 `my-org/my-app` 的 PR #42，总结这次变更的内容，并检查是否有潜在的安全问题。"

**Claude 的操作：**
1. 获取 PR 的 diff（变更对比）
2. 分析修改了哪些文件和代码
3. 检查常见安全漏洞（如 SQL 注入、XSS）
4. 生成审查报告

## 🛠️ 进阶用法

### 组合技：GitHub + Filesystem

**场景：** 将远程仓库的代码下载到本地，然后让 Claude 进行深度分析

**前提条件：**
- 同时配置了 `github` 和 `filesystem` Skills
- 本地已 `git clone` 对应仓库

**用户指令：**
> "读取我本地 `/projects/my-app` 的代码，对比 GitHub 上的 `main` 分支，告诉我有哪些差异。"

**Claude 的操作：**
1. 使用 Filesystem 读取本地代码
2. 使用 GitHub API 获取远程 `main` 分支代码
3. 对比差异并生成报告

### 自动化 Issue 整理

**场景：** 定期整理 Issue backlog

**用户指令：**
> "查看仓库 `my-org/my-app` 中所有超过 30 天未更新的 Issue，将它们按优先级分类，并生成一份 Markdown 报告。"

**Claude 的操作：**
1. 获取所有 Issue
2. 筛选超过 30 天的
3. 分析标签和描述判断优先级
4. 生成结构化报告

## 📊 推荐 Prompt 模板

为了更好地使用 GitHub Skill，建议在 Claude Projects 中添加以下 System Prompt：

```
当使用 GitHub Skill 时：
1. 访问私有仓库前，先确认我是否有权限
2. 创建或修改 Issue/PR 前，务必向我确认
3. 展示代码时，注明文件路径和行号（如 `src/app.js:42-55`）
4. 如果搜索结果过多，优先展示最相关的前 5 条
```

## ⚠️ 权限与安全

### Token 权限范围

你创建的 Token 拥有你账户的相应权限，这意味着：

- ✅ Claude 可以读取你所有公开和私有仓库
- ✅ Claude 可以创建、编辑 Issue 和 PR
- ⚠️ Claude **不会** 自动执行任何修改操作，除非你明确指示

:::tip 最小权限原则
如果你只需要读取代码，可以在创建 Token 时只勾选 `public_repo` 和 `read:user`，降低风险。
:::

### 避免意外操作

为了防止 Claude 误操作，建议在 Prompt 中加入保护性指令：

> "在执行任何会修改 GitHub 内容的操作（如关闭 Issue、合并 PR、删除分支）前，必须向我二次确认。"

## 🔧 常见问题

### Q1: 显示 "Bad credentials" 或 "Unauthorized"

**原因：**
- Token 填写错误（多余空格、换行）
- Token 已过期或被撤销
- Token 权限不足

**解决方法：**
1. 检查配置文件中的 Token 格式，确保是 `ghp_` 开头的完整字符串
2. 前往 GitHub Settings → Developer settings → Personal access tokens 检查 Token 状态
3. 如有必要，重新生成 Token 并更新配置

### Q2: 无法访问组织（Organization）的仓库

**原因：**
组织可能启用了 SSO（Single Sign-On），需要额外授权。

**解决方法：**
1. 前往 GitHub Settings → Personal access tokens
2. 找到你的 Token，点击 **Configure SSO**
3. 为对应组织授权

### Q3: Claude 说"找不到仓库"

**可能原因：**
- 仓库名拼写错误（注意大小写）
- 仓库是私有的，但 Token 没有 `repo` 权限
- 仓库确实不存在

**解决方法：**
- 确认仓库全名格式：`owner/repo-name`（如 `facebook/react`）
- 检查 Token 权限是否包含 `repo`

## 📚 相关资源

- [GitHub REST API 文档](https://docs.github.com/en/rest)
- [MCP GitHub Server 仓库](https://github.com/modelcontextprotocol/servers/tree/main/src/github)
- [GitHub Token 权限说明](https://docs.github.com/en/developers/apps/building-oauth-apps/scopes-for-oauth-apps)

## 🎓 下一步

配置 GitHub Skill 后，你可以：

- 📁 [结合 Filesystem](/docs/mcp-directory/filesystem) - 分析本地 + 远程代码
- 🔍 [结合 Brave Search](/docs/mcp-directory/brave-search) - 搜索开源项目并分析
- 🚀 [查看实战案例](/blog) - 学习代码审查、Issue 自动化等工作流

---

:::tip 开发者必备
如果你是程序员，GitHub Skill 是除 Filesystem 外第二重要的 Skill。它能显著提升代码阅读、项目调研、Issue 管理的效率。
:::
