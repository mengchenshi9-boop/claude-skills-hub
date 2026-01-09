---
sidebar_position: 2
---

# 💾 SQLite - 轻量级数据库

<span className="badge badge--primary">官方</span> <span className="difficulty-stars">⭐⭐ 中等</span>

让 Claude 查询和分析本地 SQLite 数据库，适合个人项目、移动应用数据分析等场景。

## 🎯 功能介绍

通过 SQLite Skill，Claude 可以：

- 📊 **查询数据** - 执行 SELECT 语句获取数据
- 🔍 **分析表结构** - 查看数据库 schema
- 📈 **数据统计** - 聚合查询、趋势分析
- 📋 **生成报表** - 将查询结果格式化为 Markdown 表格

:::info SQLite 的优势
SQLite 是轻量级的单文件数据库，无需安装服务器，非常适合本地数据分析、原型开发、移动应用等场景。
:::

## 📦 安装配置

### 前置要求

- ✅ 已安装 Claude Desktop
- ✅ 已安装 Node.js
- 📁 有一个 `.db` 或 `.sqlite` 格式的数据库文件

### 配置步骤

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
  <TabItem value="mac" label="macOS / Linux" default>

打开配置文件：`~/Library/Application Support/Claude/claude_desktop_config.json`

```json
{
  "mcpServers": {
    "sqlite": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-sqlite",
        "/Users/yourname/data/myapp.db"
      ]
    }
  }
}
```

**路径说明：**

将 `/Users/yourname/data/myapp.db` 替换为你的数据库文件实际路径。

  </TabItem>
  <TabItem value="windows" label="Windows">

打开配置文件：`%APPDATA%\Claude\claude_desktop_config.json`

```json
{
  "mcpServers": {
    "sqlite": {
      "command": "npx.cmd",
      "args": [
        "-y",
        "@modelcontextprotocol/server-sqlite",
        "C:/Users/yourname/data/myapp.db"
      ]
    }
  }
}
```

**Windows 特别注意：**

使用正斜杠 `/` 或双反斜杠 `\\`。

  </TabItem>
</Tabs>

### 配置多个数据库

如果你有多个数据库文件，可以配置多个实例：

```json
{
  "mcpServers": {
    "users-db": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-sqlite",
        "/path/to/users.db"
      ]
    },
    "analytics-db": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-sqlite",
        "/path/to/analytics.db"
      ]
    }
  }
}
```

## 🚀 使用示例

### 示例 1：探索数据库结构

**用户指令：**
> "请分析这个 SQLite 数据库的结构，告诉我有哪些表，每个表的用途是什么。"

**Claude 的操作：**
1. 执行 `SELECT name FROM sqlite_master WHERE type='table'` 获取表名列表
2. 对每个表执行 `PRAGMA table_info(table_name)` 查看字段
3. 分析表名和字段推测业务逻辑
4. 生成结构化报告

### 示例 2：数据查询与分析

**用户指令：**
> "统计 orders 表中每个用户的订单数量和总金额，按总金额降序排列，只显示前 10 名。"

**Claude 会自动编写并执行 SQL 查询，然后格式化为表格。**

### 示例 3：时间序列分析

**用户指令：**
> "分析最近 30 天每天的订单数量趋势，生成日报表。"

### 示例 4：数据清洗建议

**用户指令：**
> "检查 users 表中是否有数据质量问题（如重复邮箱、空值等）。"

## 🛠️ 进阶用法

### 组合技：SQLite + Filesystem

自动生成 SQL 报表并保存：

**用户指令：**
> "查询 orders 表的月度销售统计（最近 12 个月），生成 Markdown 报表并保存为 `/reports/monthly-sales.md`。"

**前提：** 同时配置了 `sqlite` 和 `filesystem` Skills

## ⚠️ 注意事项

### 数据安全

SQLite Skill 默认具有完全读写权限。如果只需要查询，建议：

1. 使用数据库的只读副本
2. 在 Prompt 中明确禁止写操作
3. 定期备份数据库文件

### 常见错误

**错误 1：database is locked**

原因：另一个程序正在使用数据库

解决：关闭其他访问该数据库的程序

**错误 2：no such table**

原因：表名拼写错误或表不存在

解决：先查看所有表名

## 📚 相关资源

- [SQLite 官方文档](https://www.sqlite.org/docs.html)
- [GitHub 仓库](https://github.com/modelcontextprotocol/servers/tree/main/src/sqlite)
- [Prompt 模板库](/docs/prompt-library/database-prompts)

## 🎓 下一步

掌握 SQLite Skill 后，你可以：

- 🐘 [尝试 PostgreSQL Skill](/docs/mcp-directory/postgresql) - 适合更复杂的企业级数据库
- 📁 [结合 Filesystem](/docs/mcp-directory/filesystem) - 自动生成数据报表

---

:::tip 适用场景
SQLite Skill 特别适合：移动应用数据分析、个人项目数据管理、小型 Web 应用、数据原型验证。
:::
