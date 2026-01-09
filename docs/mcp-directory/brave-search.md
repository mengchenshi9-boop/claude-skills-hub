---
sidebar_position: 2
---

# 🔍 Brave Search - 网络搜索

<span className="badge badge--primary">官方</span> <span className="badge badge--warning">需要 API Key</span> <span className="difficulty-stars">⭐⭐ 中等</span>

让 Claude 拥有联网搜索能力，实时获取最新信息、查找资料、验证事实。

## 🎯 功能介绍

通过 Brave Search Skill，Claude 可以：

- 🌐 **实时网络搜索** - 获取最新新闻、技术文档、市场数据
- 📊 **信息验证** - 交叉对比多个来源
- 📈 **趋势分析** - 了解行业动态和热点话题
- 🔗 **深度研究** - 自动搜索并总结相关资料

:::info 为什么选择 Brave Search?
相比 Google API，Brave Search 提供**免费额度**（每月 2000 次查询），且无需复杂的认证流程。
:::

## 📦 安装配置

### 前置要求

- ✅ 已安装 Claude Desktop
- ✅ 已安装 Node.js
- 🔑 **Brave Search API Key**（见下文获取方法）

### 第一步：获取 Brave API Key

1. 访问 [Brave Search API 官网](https://brave.com/search/api/)
2. 点击 **"Get Started"** 或 **"Sign Up"**
3. 使用 Email 注册账户并验证
4. 登录后进入 **Dashboard**
5. 点击 **"Create API Key"**
6. 选择 **Free Plan**（每月 2,000 次免费查询）
7. 复制生成的 API Key（格式：`BSA-xxxxxxxxxx`）

:::tip 免费额度说明
- **Free Plan:** 2,000 queries/月，适合个人使用
- **Paid Plan:** 按需付费，$5/千次查询
- Dashboard 可实时查看已使用次数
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
    "brave-search": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-brave-search"
      ],
      "env": {
        "BRAVE_API_KEY": "BSA-你的API密钥"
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
    "brave-search": {
      "command": "npx.cmd",
      "args": [
        "-y",
        "@modelcontextprotocol/server-brave-search"
      ],
      "env": {
        "BRAVE_API_KEY": "BSA-你的API密钥"
      }
    }
  }
}
```

  </TabItem>
</Tabs>

:::danger API Key 安全
- 不要把 API Key 分享给他人
- 不要提交到公开的 Git 仓库
- 如果泄露，立即在 Brave Dashboard 中撤销并重新生成
:::

### 第三步：验证安装

1. 保存配置文件
2. 完全退出并重新打开 Claude Desktop
3. 点击输入框右侧的 🔌 图标
4. 确认 `brave-search` 显示为 **"Connected"**

## 🚀 使用示例

### 示例 1：获取最新新闻

**用户指令：**
> "搜索'2025 年 AI 行业最新突破'，总结前 5 条最重要的新闻。"

**Claude 的操作：**
1. 调用 Brave Search API 搜索关键词
2. 获取搜索结果（标题、摘要、URL）
3. 分析并筛选最相关的内容
4. 总结成结构化报告

**输出示例：**
```
2025 年 AI 行业最新突破

1. OpenAI 发布 GPT-5 - 推理能力提升 40%
   来源: techcrunch.com

2. Google DeepMind 攻克蛋白质折叠难题
   来源: nature.com

...
```

### 示例 2：技术文档查询

**用户指令：**
> "搜索 'React 19 新特性'，帮我整理成表格，包括特性名称、作用和文档链接。"

**Claude 的操作：**
1. 搜索 React 19 官方文档和技术博客
2. 提取新特性列表
3. 格式化为表格
4. 附上参考链接

### 示例 3：市场调研

**用户指令：**
> "搜索'电动汽车市场份额 2025'，对比特斯拉、比亚迪和其他主要厂商的数据。"

**Claude 的操作：**
1. 搜索市场报告和数据
2. 提取关键数字
3. 制作对比分析
4. 标注数据来源

### 示例 4：事实核查

**用户指令：**
> "验证一下：'Python 是世界上最流行的编程语言'这个说法是否准确？"

**Claude 的操作：**
1. 搜索权威编程语言排行榜（如 TIOBE、Stack Overflow Survey）
2. 获取最新数据
3. 给出事实判断和证据

## 🛠️ 进阶用法

### 组合技：Brave Search + Filesystem

结合搜索和本地文件操作，打造自动化研究流水线：

**场景：** 自动市场调研报告生成

**用户指令：**
> "搜索'AI Agent 市场趋势 2025'，总结关键发现，并保存为 `reports/ai-agent-research.md`。"

**前提：** 同时配置了 `brave-search` 和 `filesystem` Skills

**Claude 的操作：**
1. 使用 Brave Search 搜索资料
2. 分析并总结信息
3. 使用 Filesystem 将报告写入本地文件

**配置示例：**
```json
{
  "mcpServers": {
    "brave-search": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-brave-search"],
      "env": {
        "BRAVE_API_KEY": "BSA-xxx"
      }
    },
    "filesystem": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "/Users/name/research"
      ]
    }
  }
}
```

## 📊 优化搜索质量

### 编写高质量搜索 Prompt

为了让 Claude 更好地使用搜索功能，建议在 Prompt 中明确要求：

**❌ 模糊指令：**
> "帮我查一下 AI 的信息"

**✅ 清晰指令：**
> "搜索'Transformer 架构原理'，找到最权威的学术论文或技术博客，总结核心机制，并提供论文 DOI 或 arXiv 链接。"

### 使用搜索修饰符

在指令中加入这些关键词可以提高搜索精度：

- **"最新"** - 优先返回近期内容
- **"官方文档"** - 聚焦权威来源
- **"教程"、"指南"** - 获取实操内容
- **"对比"、"评测"** - 获取分析类文章

## ⚠️ 使用限制与注意事项

### API 配额管理

免费计划每月 2,000 次查询，相当于每天约 66 次。

**节省配额技巧：**
1. 合并相关查询（一次搜索多个关键词）
2. 缓存常用信息（让 Claude 保存在 Projects 中）
3. 监控 Dashboard 使用情况

### 搜索结果准确性

虽然 Brave Search 提供实时信息，但仍需注意：

- ⚠️ **交叉验证** - 重要信息应对比多个来源
- ⚠️ **时效性** - 搜索结果可能有延迟（通常几小时到几天）
- ⚠️ **偏见性** - AI 总结可能受到搜索结果的影响

:::tip 建议的 System Prompt
在 Claude Projects 中添加以下指令：

> "当使用 Brave Search 时，务必注明信息来源和搜索时间。对于重要事实，请搜索至少 2-3 个不同来源进行验证。"
:::

## 🔧 常见问题

### Q1: 显示 "API Key Invalid"

**原因：**
- API Key 填写错误（多余空格、换行）
- API Key 已过期或被撤销

**解决方法：**
1. 检查配置文件中 `BRAVE_API_KEY` 的值，确保格式为 `BSA-xxxxxx`
2. 登录 Brave Dashboard 验证 Key 是否有效
3. 如有必要，重新生成 API Key

### Q2: 搜索结果质量不佳

**可能原因：**
- 搜索关键词过于宽泛
- 语言设置问题（默认英文搜索）

**优化方法：**
- 使用更具体的关键词
- 在指令中加入 "中文资料" 或 "中文搜索"
- 指定网站范围（如 "site:github.com 搜索 MCP"）

### Q3: 配额用完了怎么办？

**选项：**
1. 等待下个月自动重置
2. 升级到付费计划（$5/千次查询）
3. 注册多个免费账号（不推荐）

## 📚 相关资源

- [Brave Search API 官方文档](https://brave.com/search/api/)
- [GitHub 仓库](https://github.com/modelcontextprotocol/servers/tree/main/src/brave-search)
- [MCP 官方文档](https://modelcontextprotocol.io)

## 🎓 下一步

添加 Brave Search 后，你可以：

- 📁 [结合 Filesystem](/docs/mcp-directory/filesystem) - 将搜索结果保存为文档
- 🐙 [结合 GitHub](/docs/mcp-directory/github) - 搜索开源项目和技术资料
- 🚀 [查看实战案例](/blog) - 学习如何打造自动化调研工作流

---

:::tip 推荐使用场景
Brave Search 特别适合：技术研究、竞品分析、内容创作、学术调研。如果你的工作涉及大量信息搜集，这是必装 Skill！
:::
