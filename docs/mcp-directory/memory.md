---
sidebar_position: 3
---

# 💭 Memory - 记忆图谱

<span className="badge badge--primary">官方</span> <span className="badge badge--warning">实验性</span> <span className="difficulty-stars">⭐⭐⭐ 高级</span>

让 Claude 拥有结构化的记忆能力，记住你的偏好、项目背景和工作习惯。

:::info 文档状态
本页面正在完善中。Memory MCP Server 是一个实验性功能，API 可能会发生变化。
:::

## 🎯 功能介绍

Memory Skill 基于知识图谱技术，让 Claude 能够：

- 🧠 **记住用户信息** - 你的编码风格、项目偏好
- 🔗 **建立关联** - 将项目、文件、概念关联起来
- 📈 **持续学习** - 随着对话积累知识
- 🎯 **个性化响应** - 根据历史互动调整回答

## 📦 安装配置

### 基本配置

```json
{
  "mcpServers": {
    "memory": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-memory"]
    }
  }
}
```

## 🚀 使用示例

（即将补充）

## 📚 相关资源

- [GitHub 仓库](https://github.com/modelcontextprotocol/servers/tree/main/src/memory)
- [MCP 官方文档](https://modelcontextprotocol.io)

---

:::tip 贡献
如果你已经使用过 Memory Skill，欢迎通过 PR 补充本文档！
:::
