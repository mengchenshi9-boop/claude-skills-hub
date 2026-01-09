---
slug: market-research-automation
title: 实战案例：打造全自动市场调研工作流
authors: [claude-skills-hub]
tags: [workflow, brave-search, filesystem, automation]
---

# 实战案例：打造全自动市场调研工作流

在这个案例中，我们将展示如何组合 **Brave Search** 和 **Filesystem** 两个 Skills，让 Claude 自动完成从信息搜集到报告生成的全流程。

<!--truncate-->

## 🎯 场景描述

**需求：** 你是一名产品经理，需要定期调研 AI Agent 市场的最新动态，包括竞品分析、技术趋势、融资新闻等，并生成结构化的研报。

**传统流程的痛点：**
- ⏱️ 手动搜索耗时（Google 搜索 → 打开多个标签页 → 复制粘贴）
- 📝 信息整理繁琐（需要手动归类、格式化）
- 🔄 重复性高（每周/每月都要做同样的事）

**使用 Claude Skills 后：**
- ⚡ **一条指令** 完成搜索 + 整理 + 报告生成
- 📊 **自动化** 可重复执行
- 🎯 **标准化** 输出格式一致

## 🛠️ 所需 Skills

### 1. Brave Search
- **作用：** 联网搜索最新信息
- **配置难度：** ⭐⭐（需要 API Key）
- 👉 [查看 Brave Search 配置教程](/docs/mcp-directory/brave-search)

### 2. Filesystem
- **作用：** 将报告保存到本地文件
- **配置难度：** ⭐（无需 API Key）
- 👉 [查看 Filesystem 配置教程](/docs/mcp-directory/filesystem)

## 📋 配置示例

```json title="claude_desktop_config.json"
{
  "mcpServers": {
    "brave-search": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-brave-search"],
      "env": {
        "BRAVE_API_KEY": "你的_Brave_API_Key"
      }
    },
    "filesystem": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "/Users/yourname/Documents/market-research"
      ]
    }
  }
}
```

:::tip 路径说明
将 `/Users/yourname/Documents/market-research` 替换为你实际用来存放报告的文件夹路径。
:::

## 🚀 实战操作

### 第一步：执行搜索和生成指令

在 Claude 中输入以下 Prompt：

```
请帮我完成一份市场调研报告，主题是"AI Agent 市场动态 - 2025年1月"。

任务流程：
1. 使用 Brave Search 搜索以下关键词：
   - "AI Agent 融资 2025"
   - "AI Agent 竞品分析"
   - "Large Action Model 趋势"

2. 整理搜索结果，提取以下信息：
   - 融资新闻（公司名、金额、投资方、日期）
   - 主要竞品（产品名、核心功能、差异化）
   - 技术趋势（关键词、讨论热度）

3. 生成 Markdown 格式的报告，包含：
   - 执行摘要（3-5句话总结）
   - 融资动态表格
   - 竞品对比表格
   - 技术趋势分析
   - 参考来源链接

4. 将报告保存为 `/market-research/2025-01-ai-agent-report.md`

请开始执行。
```

### 第二步：Claude 的自动化流程

Claude 会自动执行以下步骤（无需你手动操作）：

```mermaid
graph LR
    A[接收指令] --> B[调用 Brave Search]
    B --> C[搜索关键词 1]
    B --> D[搜索关键词 2]
    B --> E[搜索关键词 3]
    C --> F[提取和分析数据]
    D --> F
    E --> F
    F --> G[生成 Markdown 报告]
    G --> H[调用 Filesystem]
    H --> I[保存到本地文件]
    I --> J[报告生成完成]
```

### 第三步：查看生成的报告

打开你配置的文件夹（如 `/market-research`），你会看到自动生成的报告：

```markdown title="2025-01-ai-agent-report.md"
# AI Agent 市场动态 - 2025年1月

## 执行摘要

本月 AI Agent 领域融资活跃，共有 5 家公司获得融资，总额超 2 亿美元。
竞品方面，LangChain 和 AutoGPT 持续领跑，新兴玩家 AgentGPT 增长迅速。
技术上，Large Action Model (LAM) 成为讨论热点...

## 融资动态

| 公司 | 金额 | 投资方 | 日期 | 来源 |
|-----|------|--------|------|------|
| AgentCo | $50M | a16z | 2025-01-05 | [TechCrunch](链接) |
| AutoAgent | $30M | Sequoia | 2025-01-10 | [VentureBeat](链接) |

## 竞品对比

| 产品 | 核心功能 | 差异化优势 | 市场定位 |
|-----|---------|-----------|---------|
| LangChain | 框架 + Agent | 生态丰富 | 开发者 |
| AutoGPT | 自主 Agent | 易用性 | 非技术用户 |

## 技术趋势

### 1. Large Action Model (LAM)
讨论热度：⭐⭐⭐⭐⭐
核心概念：专注于"行动"而非"语言"的模型...

## 参考来源

1. [TechCrunch: AI Agent Funding...](链接)
2. [VentureBeat: Top AI Agents...](链接)
3. [Hacker News: LAM Discussion](链接)

---
*报告生成时间：2025-01-09*
*数据来源：Brave Search API*
```

## 🎨 进阶优化

### 优化 1：添加时间戳和元数据

在 Prompt 中加入：
> "在报告开头添加生成时间、搜索范围（如'近 30 天'）和数据来源声明。"

### 优化 2：多轮迭代

如果首次生成的报告不够满意，可以追问：
> "报告中的融资数据有点少，请再搜索 '2025 AI 融资 startup' 并补充到表格中。"

Claude 会：
1. 进行额外搜索
2. 读取已有报告文件
3. 插入新数据
4. 更新文件

### 优化 3：自动化模板

创建一个 "研报模板.md"，然后指示 Claude：
> "根据 `/templates/report-template.md` 的格式生成报告。"

这样可以保证每次生成的报告格式一致。

## 💡 举一反三：其他应用场景

### 场景 1：竞品技术调研

**指令模板：**
```
搜索"竞品A的技术架构"、"竞品B的API文档"，总结它们的技术栈差异，
保存为 `/research/competitors-tech-stack.md`
```

### 场景 2：学术文献整理

**指令模板：**
```
搜索"Transformer 架构 论文"，找到最权威的 5 篇论文，
提取标题、作者、发表年份、核心贡献，整理成表格，
保存为 `/papers/transformer-papers.md`
```

### 场景 3：舆情监控

**指令模板：**
```
搜索"我们公司名 + 评价"，分析最近的舆论情绪（正面/负面/中性），
统计关键词频率，生成舆情报告 `/reports/sentiment-YYYY-MM.md`
```

## ⚙️ 实用技巧

### 技巧 1：使用 Claude Projects

将常用的研报生成 Prompt 保存在 Claude Projects 中，设置为 "Custom Instructions"：

```
当我说"生成市场研报"时，自动执行以下流程：
1. 询问我调研的主题和关键词
2. 使用 Brave Search 搜索
3. 生成 Markdown 报告
4. 保存到 /market-research/ 文件夹，文件名格式为 YYYY-MM-主题.md
```

### 技巧 2：批量处理

一次性生成多份报告：

```
请生成 3 份市场研报：
1. AI Agent 市场
2. LLM 开源模型动态
3. Prompt Engineering 工具

每份报告保存为单独的 Markdown 文件。
```

### 技巧 3：结合数据可视化（需额外工具）

如果你安装了 Python 环境和相关库，可以让 Claude 生成 Python 脚本，将数据可视化：

```
除了 Markdown 报告，额外生成一个 Python 脚本 `visualize.py`，
使用 matplotlib 将融资数据绘制成柱状图，保存为 PNG 图片。
```

## 📊 效果对比

| 维度 | 传统手动方式 | Claude 自动化 |
|-----|------------|---------------|
| **耗时** | 2-3 小时 | 5-10 分钟 |
| **信息源数量** | 5-10 个网站 | 20+ 个网站 |
| **报告格式** | 不统一 | 标准化 Markdown |
| **可复用性** | 低（每次重新做） | 高（保存 Prompt 即可） |
| **数据时效性** | 取决于搜索时间 | 实时（API 调用） |

## ✅ 总结

通过组合 **Brave Search** 和 **Filesystem** 两个 Skills，我们成功将一个耗时数小时的市场调研任务，压缩到了 **10 分钟以内**。

### 关键要点

1. **Prompt 设计是核心** - 清晰的指令能让 Claude 更准确地执行任务
2. **Skills 组合威力巨大** - 单个 Skill 有限，组合后能解锁无限可能
3. **标准化流程提升效率** - 将 Prompt 模板化，实现"一键生成"

### 下一步

- 👉 [探索更多 Skills](/docs/mcp-directory/filesystem) - 如 GitHub、PostgreSQL
- 👉 [学习 Prompt 优化技巧](/docs/prompt-library/database-prompts)
- 👉 [查看更多实战案例](/blog)

---

:::tip 分享你的工作流
如果你基于这个案例开发了新的自动化流程，欢迎在评论区分享！
:::
