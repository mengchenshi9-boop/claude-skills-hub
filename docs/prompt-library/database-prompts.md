---
sidebar_position: 1
---

# 数据库操作 Prompt 模板

当使用 SQLite、PostgreSQL 等数据库 Skills 时，合理的 Prompt 能显著提升 Claude 的操作准确性和安全性。

## 🎯 推荐 System Prompt

建议在 Claude Projects 中添加以下 System Instructions：

```
当使用数据库工具时，你必须遵守以下规则：

1. 安全第一
   - 严禁执行 DROP、DELETE、TRUNCATE 操作，除非用户明确且重复地要求
   - 在执行任何修改操作前，向用户确认

2. 查询前探索
   - 在查询数据前，先使用 SHOW TABLES 或 schema 命令了解表结构
   - 查看表的列名、数据类型后再编写 SQL

3. 限制结果数量
   - 所有 SELECT 查询默认加上 LIMIT 10
   - 避免一次性拉取大量数据导致性能问题

4. 清晰的输出
   - 查询结果以 Markdown 表格形式展示
   - 注明查询的 SQL 语句和执行时间（如果可用）

5. 错误处理
   - 如果 SQL 执行失败，解释错误原因
   - 提供修复建议
```

## 📝 常用 Prompt 模板

### 模板 1：探索数据库结构

```
请帮我了解这个数据库的结构：

1. 列出所有表名
2. 对每个表，显示列名和数据类型
3. 识别主键和外键关系
4. 用一段话总结这个数据库的用途
```

### 模板 2：安全的数据查询

```
我需要查询 [表名] 中的数据，要求：

- 筛选条件：[描述条件]
- 只显示前 20 条结果
- 按 [字段名] 排序
- 结果以表格形式展示

在执行前，请先向我展示你将使用的 SQL 语句。
```

### 模板 3：数据分析

```
请分析 [表名] 表中的数据：

- 统计 [字段] 的分布情况（如出现频率）
- 计算 [数值字段] 的平均值、最大值、最小值
- 识别异常数据（如空值、重复值）
- 生成总结报告

注意：使用聚合函数，避免扫描全表。
```

### 模板 4：生成报表

```
从 [表名] 表中提取数据，生成一份报表：

报表需求：
- 标题：[报表标题]
- 内容：[描述需要的数据]
- 格式：Markdown 表格
- 额外要求：[如添加图表描述]

步骤：
1. 先向我展示 SQL 查询语句
2. 执行查询
3. 格式化结果为 Markdown
4. 如果配置了 Filesystem Skill，保存为 `/reports/[报表名].md`
```

## 🛡️ 安全操作指南

### 只读模式（推荐）

如果你只需要查询数据，不需要修改，建议创建只读用户：

**PostgreSQL 示例：**
```sql
CREATE USER claude_readonly WITH PASSWORD 'secure_password';
GRANT CONNECT ON DATABASE your_db TO claude_readonly;
GRANT USAGE ON SCHEMA public TO claude_readonly;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO claude_readonly;
```

然后在 MCP 配置中使用只读用户的连接字符串。

### 数据修改前的确认流程

当需要执行 INSERT、UPDATE 操作时，使用此 Prompt 模板：

```
我需要更新数据库中的记录。

操作：[描述要做什么]

请按以下步骤执行：
1. 先用 SELECT 查询展示受影响的记录（当前状态）
2. 向我展示将要执行的 SQL 语句
3. 等待我的确认
4. 执行操作
5. 再次 SELECT 验证修改结果
```

## 💡 高级用法

### 组合技：数据库 + Filesystem

将查询结果保存为文件：

```
查询 [表名] 中 [条件] 的数据，生成 CSV 格式，保存为 `/data/export.csv`
```

### 组合技：数据库 + Brave Search

结合实时信息和历史数据：

```
1. 从数据库中查询我们产品的历史销售数据（最近 3 个月）
2. 使用 Brave Search 搜索行业最新趋势
3. 结合两者生成一份趋势分析报告
```

## 📚 相关 Skills

- [SQLite Skill](/docs/mcp-directory/sqlite)
- [PostgreSQL Skill](/docs/mcp-directory/postgresql)
- [Filesystem Skill](/docs/mcp-directory/filesystem)

---

:::tip 贡献你的 Prompt
如果你有更好的数据库操作 Prompt 模板，欢迎提交 PR 分享！
:::
