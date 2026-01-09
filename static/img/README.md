# 网站图标使用指南

## 📁 图标文件位置

- **Logo（导航栏）：** `static/img/logo.svg`
- **Favicon（浏览器标签页图标）：** `static/img/favicon.svg`

## 🎨 替换为你的精美设计

你提供的精美 C 字母设计（带电路纹理和书本）非常适合作为网站图标！

### 方法 1：直接替换 SVG 文件

1. 将你的设计图片保存为 PNG 格式
2. 替换以下文件：
   - `static/img/logo.svg` → `static/img/logo.png`
   - `static/img/favicon.svg` → `static/img/favicon.png`
3. 更新 `docusaurus.config.js`：
   ```javascript
   favicon: 'img/favicon.png',
   logo: {
     src: 'img/logo.png',
   }
   ```

### 方法 2：使用在线工具转换

推荐使用以下工具将你的图片转换为所需格式：

**生成 Favicon：**
- [Favicon.io](https://favicon.io/) - 上传图片自动生成多尺寸 favicon
- [RealFaviconGenerator](https://realfavicongenerator.net/) - 生成跨平台 favicon

**图片优化：**
- [TinyPNG](https://tinypng.com/) - 压缩 PNG 图片
- [SVGOMG](https://jakearchibald.github.io/svgomg/) - 优化 SVG 文件

### 方法 3：多尺寸图标（推荐）

为了最佳显示效果，建议准备以下尺寸：

```
static/img/
├── logo.svg              # 导航栏 Logo（推荐 SVG）
├── logo.png              # 备用 PNG（200x200 或更大）
├── favicon.svg           # 现代浏览器 favicon
├── favicon-16x16.png     # 小尺寸 favicon
├── favicon-32x32.png     # 标准尺寸
├── favicon-192x192.png   # Android Chrome
└── favicon-512x512.png   # PWA splash screen
```

## 🖼️ 你的设计特点

你的设计包含以下元素，非常适合 Claude Skills Hub：

- ✅ **C 字母** - 代表 Claude
- ✅ **书本图标** - 象征知识库
- ✅ **电路纹理** - 体现技术感和 MCP 连接性
- ✅ **暖色调** - 与网站主题色（#d97757）完美契合

## 🚀 快速替换步骤

1. **保存你的设计图片** 到 `static/img/` 目录，命名为 `logo.png`

2. **生成 favicon**：
   - 访问 https://favicon.io/
   - 上传你的图片
   - 下载生成的 favicon 包
   - 将 `favicon.ico` 复制到 `static/img/`

3. **更新配置**（如果使用 PNG）：
   编辑 `docusaurus.config.js`：
   ```javascript
   favicon: 'img/favicon.ico',
   // ...
   logo: {
     src: 'img/logo.png',
   }
   ```

4. **重启开发服务器** 查看效果

## 💡 设计建议

基于你的设计，建议：

- **Logo（导航栏）：** 使用原始高清图（200x200px 或更大）
- **Favicon：** 简化版本（去掉细节，保留核心元素）
- **背景：** 保持透明背景以适应不同主题

## 📝 注意事项

- SVG 格式最适合 Logo（可无限缩放）
- Favicon 建议使用 ICO 或 PNG 格式（兼容性更好）
- 图片文件建议压缩后再使用（提高加载速度）
- 深色背景设计在浅色主题下可能需要调整

---

**当前状态：**
- ✅ 已创建临时占位 SVG 图标
- 🔄 等待替换为你的精美设计
- ✅ 配置文件已更新

替换完成后，网站将自动刷新显示新图标！
