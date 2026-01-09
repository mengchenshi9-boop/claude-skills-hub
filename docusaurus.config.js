// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const {themes} = require('prism-react-renderer');
const lightCodeTheme = themes.github;
const darkCodeTheme = themes.dracula;

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Claude Skills Hub',
  tagline: '解锁 Claude Desktop 的全部潜力 - MCP 技能知识库',
  favicon: 'img/favicon.svg',

  // Set the production url of your site here
  url: 'https://your-site.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  baseUrl: '/',

  // GitHub pages deployment config.
  organizationName: 'your-org',
  projectName: 'claude-skills-hub',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang.
  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          // Please change this to your repo.
          editUrl: 'https://github.com/your-repo/claude-skills-hub/edit/main/',
        },
        blog: {
          showReadingTime: true,
          blogTitle: '实战工作流',
          blogDescription: 'Claude MCP 自动化实战案例与最佳实践',
          postsPerPage: 10,
          blogSidebarTitle: '全部案例',
          blogSidebarCount: 'ALL',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: 'img/social-card.jpg',
      navbar: {
        title: 'Claude Skills Hub',
        logo: {
          alt: 'Claude Skills Hub Logo',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: '📚 Skills 目录',
          },
          {to: '/blog', label: '🚀 实战工作流', position: 'left'},
          {
            href: 'https://modelcontextprotocol.io',
            label: 'MCP 官方',
            position: 'right',
          },
          {
            href: 'https://github.com/modelcontextprotocol',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: '文档',
            items: [
              {
                label: '🎯 快速开始',
                to: '/docs/getting-started/intro',
              },
              {
                label: '📦 Skills 列表',
                to: '/docs/mcp-directory/filesystem',
              },
              {
                label: '🔧 故障排查',
                to: '/docs/troubleshooting/common-errors',
              },
            ],
          },
          {
            title: '社区',
            items: [
              {
                label: 'MCP 官方文档',
                href: 'https://modelcontextprotocol.io',
              },
              {
                label: 'Anthropic',
                href: 'https://anthropic.com',
              },
              {
                label: 'Claude Desktop',
                href: 'https://claude.ai/download',
              },
            ],
          },
          {
            title: '更多',
            items: [
              {
                label: '实战案例',
                to: '/blog',
              },
              {
                label: 'GitHub',
                href: 'https://github.com/modelcontextprotocol',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Claude Skills Hub. 使用 Docusaurus 构建。`,
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
        additionalLanguages: ['json', 'bash', 'python', 'typescript'],
      },
      colorMode: {
        defaultMode: 'light',
        disableSwitch: false,
        respectPrefersColorScheme: true,
      },
      // Algolia search configuration (optional, can be added later)
      // algolia: {
      //   appId: 'YOUR_APP_ID',
      //   apiKey: 'YOUR_SEARCH_API_KEY',
      //   indexName: 'claude-skills',
      // },
    }),
};

module.exports = config;
