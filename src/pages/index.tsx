import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/getting-started/intro">
            🚀 开始探索 - 5分钟上手
          </Link>
        </div>
      </div>
    </header>
  );
}

type FeatureItem = {
  title: string;
  emoji: string;
  description: JSX.Element;
};

const FeatureList: FeatureItem[] = [
  {
    title: '🎯 精选 Skills 目录',
    emoji: '📦',
    description: (
      <>
        收录官方与社区优质 MCP Servers，从文件管理到数据库操作，
        从代码审查到网络搜索，一站式发现 Claude 的无限可能。
      </>
    ),
  },
  {
    title: '🛠️ 保姆级配置教程',
    emoji: '📖',
    description: (
      <>
        详细的安装与配置指南，从零开始教你如何编辑 JSON 配置文件、
        申请 API Keys，以及解决 Windows/Mac 路径问题。
      </>
    ),
  },
  {
    title: '🚀 实战工作流案例',
    emoji: '💡',
    description: (
      <>
        学习如何组合多个 Skills 打造自动化工作流：自动市场调研、
        代码重构助手、数据分析管道...释放 AI 的真正生产力。
      </>
    ),
  },
];

function Feature({title, emoji, description}: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <span style={{fontSize: '4rem'}}>{emoji}</span>
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

function HomepageFeatures(): JSX.Element {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}

function WhatIsMCP(): JSX.Element {
  return (
    <section className={styles.mcpSection}>
      <div className="container">
        <div className="row">
          <div className="col col--8 col--offset-2">
            <Heading as="h2" className="text--center margin-bottom--lg">
              什么是 MCP (Model Context Protocol)?
            </Heading>
            <div className="card">
              <div className="card__body">
                <p className="text--center" style={{fontSize: '1.1rem'}}>
                  <strong>MCP</strong> 是 Anthropic 在 2024 年底推出的开放标准协议，
                  用于连接 AI 助手与外部数据系统。
                </p>
                <p className="text--center">
                  通过 MCP，Claude Desktop 不再局限于对话框内的文本交互，
                  而是可以直接访问你的本地文件、查询数据库、调用 API、
                  连接 Google Drive、GitHub 等服务。
                </p>
                <p className="text--center" style={{fontSize: '1.2rem', marginTop: '1.5rem'}}>
                  <strong>简单来说：MCP = Claude 的"插件系统"</strong>
                </p>
                <div className="text--center margin-top--lg">
                  <Link
                    className="button button--primary button--lg"
                    to="/docs/getting-started/intro">
                    了解更多 →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function QuickStart(): JSX.Element {
  return (
    <section className={styles.quickStart}>
      <div className="container">
        <Heading as="h2" className="text--center margin-bottom--lg">
          ⚡ 快速开始：3 步让 Claude 拥有第一个技能
        </Heading>
        <div className="row">
          <div className="col col--4">
            <div className="card">
              <div className="card__header">
                <Heading as="h3">1️⃣ 下载 Claude Desktop</Heading>
              </div>
              <div className="card__body">
                <p>前往 <a href="https://claude.ai/download" target="_blank">claude.ai/download</a> 下载并安装桌面版应用。</p>
              </div>
            </div>
          </div>
          <div className="col col--4">
            <div className="card">
              <div className="card__header">
                <Heading as="h3">2️⃣ 编辑配置文件</Heading>
              </div>
              <div className="card__body">
                <p>找到 <code>claude_desktop_config.json</code>，添加你想要的 Skill 配置代码。</p>
              </div>
            </div>
          </div>
          <div className="col col--4">
            <div className="card">
              <div className="card__header">
                <Heading as="h3">3️⃣ 重启 Claude</Heading>
              </div>
              <div className="card__body">
                <p>完全退出并重新打开应用，即可看到新增的 Skill 连接成功！</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home(): JSX.Element {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`欢迎使用 ${siteConfig.title}`}
      description="Claude Skills Hub - 最全面的 MCP (Model Context Protocol) 技能知识库，帮助你解锁 Claude Desktop 的全部潜力">
      <HomepageHeader />
      <main>
        <HomepageFeatures />
        <WhatIsMCP />
        <QuickStart />
      </main>
    </Layout>
  );
}
