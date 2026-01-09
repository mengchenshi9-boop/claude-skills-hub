---
sidebar_position: 3
---

# 🐘 PostgreSQL - 企业级数据库

<span className="badge badge--primary">官方</span> <span className="badge badge--warning">需要配置</span> <span className="difficulty-stars">⭐⭐⭐ 高级</span>

连接 PostgreSQL 数据库进行查询和分析。

:::info 文档状态
本页面正在完善中。PostgreSQL 配置需要数据库连接字符串。
:::

## 🎯 功能简介

- 连接本地或远程 PostgreSQL 数据库
- 执行 SQL 查询
- 数据分析和报表生成

## 📦 基本配置

```json
{
  "mcpServers": {
    "postgresql": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-postgresql"
      ],
      "env": {
        "DATABASE_URL": "postgresql://username:password@localhost:5432/dbname"
      }
    }
  }
}
```

## 🔒 安全建议

- 使用只读用户
- 不要在配置文件中明文存储生产环境密码
- 考虑使用环境变量

## 📚 相关资源

- [GitHub 仓库](https://github.com/modelcontextprotocol/servers/tree/main/src/postgresql)
- [Prompt 模板](/docs/prompt-library/database-prompts)

---

:::tip 贡献
欢迎补充 PostgreSQL 的实际使用案例和最佳实践！
:::
