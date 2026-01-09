---
slug: code-review-automation
title: 实战案例：打造智能代码审查助手
authors: [claude-skills-hub]
tags: [workflow, github, filesystem, code-review, automation]
---

# 实战案例：打造智能代码审查助手

在这个案例中，我们将展示如何组合 **GitHub** 和 **Filesystem** Skills，让 Claude 成为你的私人代码审查助手，自动化日常的代码审查工作。

<!--truncate-->

## 🎯 场景描述

**需求：** 你是一名技术负责人或资深开发者，每天需要审查团队成员提交的 Pull Requests。传统的代码审查流程耗时且容易遗漏问题。

**传统流程的痛点：**
- ⏱️ **耗时长** - 每个 PR 需要 20-30 分钟
- 👀 **易遗漏** - 细节问题可能被忽视
- 📝 **重复劳动** - 常见问题反复出现
- 🧠 **脑力消耗** - 需要高度集中注意力

**使用 Claude Skills 后：**
- ⚡ **5-10 分钟** 完成初步审查
- 🤖 **自动化检查** 常见问题（命名、安全、性能等）
- 📊 **结构化报告** 清晰展示问题
- 💡 **改进建议** 不仅指出问题，还提供解决方案

## 🛠️ 所需 Skills

### 1. GitHub
- **作用：** 访问 PR 内容、代码变更
- **配置难度：** ⭐⭐（需要 Token）
- 👉 [查看 GitHub 配置教程](/docs/mcp-directory/github)

### 2. Filesystem
- **作用：** 生成审查报告、保存建议
- **配置难度：** ⭐（无需 API Key）
- 👉 [查看 Filesystem 配置教程](/docs/mcp-directory/filesystem)

## 📋 配置示例

```json title="claude_desktop_config.json"
{
  "mcpServers": {
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": {
        "GITHUB_PERSONAL_ACCESS_TOKEN": "ghp_你的Token"
      }
    },
    "filesystem": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-filesystem",
        "/Users/yourname/code-reviews"
      ]
    }
  }
}
```

## 🚀 实战操作

### 第一步：快速审查单个 PR

在 Claude 中输入以下 Prompt：

```
请审查 GitHub 仓库 [owner/repo] 的 PR #123。

审查要点：
1. 代码质量
   - 命名是否清晰
   - 是否有重复代码
   - 函数是否过长（超过 50 行）

2. 安全性
   - 是否有 SQL 注入风险
   - 是否有 XSS 漏洞
   - 敏感信息是否泄露

3. 性能
   - 是否有不必要的循环
   - 数据库查询是否优化
   - 是否有内存泄漏风险

4. 最佳实践
   - 错误处理是否充分
   - 日志记录是否合理
   - 注释是否必要且准确

输出格式：
- 问题清单（按严重程度分级：严重/中等/轻微）
- 每个问题的代码位置（文件名:行号）
- 改进建议
```

### 第二步：Claude 的自动化流程

```mermaid
graph TD
    A[接收 PR 编号] --> B[调用 GitHub API]
    B --> C[获取 PR 详情]
    C --> D[读取变更文件列表]
    D --> E[逐个分析文件]
    E --> F{发现问题?}
    F -->|是| G[记录问题详情]
    F -->|否| H[继续下一个文件]
    G --> H
    H --> I{还有文件?}
    I -->|是| E
    I -->|否| J[生成审查报告]
    J --> K[调用 Filesystem]
    K --> L[保存报告到本地]
    L --> M[审查完成]
```

### 第三步：查看生成的报告

Claude 会自动生成一份 Markdown 格式的审查报告：

```markdown title="review-pr-123-2025-01-09.md"
# Code Review Report - PR #123

**仓库：** owner/repo
**PR 标题：** Add user authentication feature
**作者：** @developer_name
**审查时间：** 2025-01-09 14:30

---

## ⚠️ 严重问题 (Critical)

### 1. SQL 注入风险
**文件：** `src/auth/login.js:42`

**问题代码：**
```javascript
const query = `SELECT * FROM users WHERE username = '${username}'`;
```

**问题描述：**
直接将用户输入拼接到 SQL 查询中，存在严重的 SQL 注入风险。

**改进建议：**
```javascript
const query = 'SELECT * FROM users WHERE username = ?';
db.execute(query, [username]);
```

---

## 🟡 中等问题 (Medium)

### 2. 缺少错误处理
**文件：** `src/auth/login.js:55-60`

**问题代码：**
```javascript
const user = await db.query(query);
return user;
```

**问题描述：**
数据库查询没有 try-catch 包裹，查询失败会导致程序崩溃。

**改进建议：**
```javascript
try {
  const user = await db.query(query);
  return user;
} catch (error) {
  logger.error('Database query failed:', error);
  throw new DatabaseError('Failed to fetch user');
}
```

---

## 🟢 轻微问题 (Minor)

### 3. 函数命名不清晰
**文件：** `src/utils/helpers.js:12`

**问题代码：**
```javascript
function proc(data) { ... }
```

**问题描述：**
函数名 `proc` 过于简略，不能清楚表达功能。

**改进建议：**
重命名为 `processUserData` 或 `validateUserInput`。

---

## ✅ 优点 (Good Practices)

1. ✓ 单元测试覆盖率达到 85%
2. ✓ 使用了 async/await 而不是回调
3. ✓ 代码格式符合项目规范

---

## 📊 统计信息

- **变更文件数：** 8
- **新增代码行：** +245
- **删除代码行：** -32
- **发现问题数：** 3 (严重: 1, 中等: 1, 轻微: 1)

---

## 🎯 总体评价

**建议：** ⚠️ 需要修改后再合并

**理由：** 存在严重的 SQL 注入漏洞，必须修复后才能合并到主分支。其他问题建议在后续迭代中改进。

---

**审查人：** Claude (AI Assistant)
**报告生成：** 2025-01-09 14:35
```

## 🎨 进阶优化

### 优化 1：批量审查多个 PR

```
请审查仓库 [owner/repo] 中所有状态为 "open" 的 PR。

对每个 PR 生成简要报告，包括：
- PR 标题和编号
- 严重问题数量
- 建议优先级（高/中/低）

将汇总报告保存为 `/code-reviews/weekly-review-summary.md`
```

### 优化 2：自定义审查规则

创建一个审查配置文件 `review-rules.md`：

```markdown
# Code Review Rules

## 安全规则
- 禁止使用 `eval()`
- 禁止明文存储密码
- API 密钥必须使用环境变量

## 性能规则
- 循环内不允许进行数据库查询
- 大数据量处理必须分批

## 代码风格
- 函数不超过 50 行
- 圈复杂度不超过 10
- 必须有单元测试
```

然后在 Prompt 中引用：

```
根据 `/code-reviews/review-rules.md` 中的规则审查 PR #123
```

### 优化 3：自动化周报

```
汇总本周（2025-01-06 至 2025-01-12）我审查过的所有 PR：

统计内容：
- 审查的 PR 总数
- 发现的问题总数（按类型分类）
- 最常见的问题类型
- 改进建议

生成图表（文字描述）显示问题分布，保存为周报。
```

## 💡 实用技巧

### 技巧 1：增量审查（只看新提交）

```
PR #123 有新的提交（commit abc123），只审查这次提交的变更，
不要重复审查之前已经看过的部分。
```

### 技巧 2：对比审查

```
对比 PR #123 和 PR #124，它们都修改了 auth 模块。
分析哪个方案更好，给出详细对比。
```

### 技巧 3：安全专项审查

```
对 PR #123 进行专项安全审查，重点关注：
- OWASP Top 10 漏洞
- 依赖包安全
- 敏感数据处理

生成安全审查报告。
```

## 📊 效果对比

| 维度 | 人工审查 | Claude 辅助审查 |
|-----|---------|----------------|
| **审查时间** | 20-30 分钟 | 5-10 分钟 |
| **遗漏率** | 约 15% | 约 5% |
| **报告生成** | 手动整理 | 自动生成 |
| **可重复性** | 依赖个人状态 | 标准一致 |
| **学习成本** | 高（新人慢） | 低（规则标准化） |

## 🔄 完整工作流示例

### 场景：团队 Lead 的一天

**早上 9:00 - 查看待审查 PR**
```
列出仓库 [team/project] 中所有待审查的 PR（状态：open，标签：ready-for-review）
```

**9:15 - 快速筛选**
```
对这些 PR 进行快速扫描，识别哪些可能有严重问题，按优先级排序
```

**9:30 - 深度审查第一个 PR**
```
详细审查 PR #145，生成完整报告
```

**10:00 - 在 GitHub 上提交审查意见**
```
将刚才的审查报告转换为 GitHub Comment 格式，我会手动复制到 PR 中
```

**下午 3:00 - 生成日报**
```
汇总今天审查的所有 PR，生成日报：
- 审查了哪些 PR
- 发现的主要问题
- 给团队的改进建议

保存为 `/reports/daily-review-2025-01-09.md`
```

## ✅ 总结

通过组合 **GitHub** 和 **Filesystem** Skills，我们成功将代码审查时间从 **30 分钟压缩到 10 分钟**，同时提高了审查质量和一致性。

### 关键要点

1. **标准化审查流程** - 用 Prompt 模板化审查规则
2. **自动化报告生成** - 节省文档整理时间
3. **持续改进** - 收集常见问题，优化审查规则
4. **团队协作** - 审查报告可以作为团队学习资料

### 下一步

- 👉 [探索更多 GitHub 用法](/docs/mcp-directory/github)
- 👉 [学习 Prompt 优化技巧](/docs/prompt-library/github-prompts)
- 👉 [查看数据库审查案例](/blog) - 如何审查 SQL 查询

---

:::tip 分享你的经验
如果你基于这个案例优化了自己的代码审查流程，欢迎在评论区分享！
:::
