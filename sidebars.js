/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */

// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  tutorialSidebar: [
    {
      type: 'category',
      label: '🎯 快速开始',
      collapsed: false,
      items: [
        'getting-started/intro',
        'getting-started/install',
        'getting-started/config-basics',
        'getting-started/api-keys-guide',
      ],
    },
    {
      type: 'category',
      label: '📦 MCP Skills 目录',
      collapsed: false,
      items: [
        {
          type: 'category',
          label: '⚡ 基础能力',
          items: [
            'mcp-directory/filesystem',
            'mcp-directory/brave-search',
            'mcp-directory/memory',
          ],
        },
        {
          type: 'category',
          label: '👨‍💻 开发者工具',
          items: [
            'mcp-directory/github',
            'mcp-directory/sqlite',
            'mcp-directory/postgresql',
            'mcp-directory/puppeteer',
          ],
        },
        {
          type: 'category',
          label: '🎨 生产力工具',
          items: [
            'mcp-directory/google-drive',
            'mcp-directory/slack',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: '💡 Prompt 提示词库',
      items: [
        'prompt-library/database-prompts',
        'prompt-library/filesystem-prompts',
        'prompt-library/github-prompts',
      ],
    },
    {
      type: 'category',
      label: '🔧 故障排查',
      items: [
        'troubleshooting/common-errors',
        'troubleshooting/windows-specific',
        'troubleshooting/mac-specific',
      ],
    },
  ],
};

module.exports = sidebars;
