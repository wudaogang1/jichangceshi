import { viteBundler } from '@vuepress/bundler-vite'
import { defaultTheme } from '@vuepress/theme-default'
import { defineUserConfig } from 'vuepress'
import { readFile, writeFile } from 'node:fs/promises'
import { relative, sep } from 'node:path'
import { setLocalImageSize, socialImageMetadata } from './image-seo.js'
import newsUpdatesPlugin from './newsUpdatesPlugin.js'
import { reviewCatalog } from './components/reviewCatalog.js'
import { toolDirectory } from './components/toolDirectory.js'

const SITE_URL = 'https://jichangceshi.com'
const SITE_NAME = '机场测试'
const SITE_DESCRIPTION =
  '面向中文用户的机场测评、VPN 选择、翻墙术语、网络加速器区别、节点测速与客户端教程，强调可核对数据和短周期实测。'

const collectionPaths = new Set(['/posts/', '/topics/', '/rankings/', '/reports/', '/deals/', '/risks/', '/news/', '/tools/'])

const organization = {
  '@type': 'Organization',
  name: `${SITE_NAME}（jichangceshi.com）`,
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo.svg`,
}

const toIsoDate = (value) => {
  if (!value) return undefined

  const date = value instanceof Date ? value : new Date(value)
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString()
}

const pageUrl = (page) => `${SITE_URL}${page.path}`
const isNotFound = (page) => page.path === '/404.html'
const isArticle = (page) =>
  (page.path.startsWith('/posts/') && page.path !== '/posts/') ||
  (page.path.startsWith('/topics/') && page.path !== '/topics/')

const editorialDates = (page) => {
  const { date, time, updated } = page.frontmatter
  const published = toIsoDate(date ?? time)
  return { published, modified: toIsoDate(updated) ?? published }
}

const editorialMetadataPlugin = {
  name: 'editorial-metadata',
  alias: (app) => ({
    '@theme/VPPageMeta.vue': app.dir.source('.vuepress/components/EditorialPageMeta.vue'),
  }),
  extendsPage: (page) => {
    const notFound = isNotFound(page)
    if (notFound) page.frontmatter.seo = false
    else page.data.editorialDates = editorialDates(page)

    page.frontmatter.head = [
      ...(page.frontmatter.head ?? []),
      ['meta', {
        name: 'robots',
        content: notFound
          ? 'noindex, nofollow'
          : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      }],
    ]
  },
}

const pageKeywords = (page) => {
  const keywords = page.frontmatter.keywords

  if (Array.isArray(keywords)) return keywords.filter(Boolean).join(', ')
  return typeof keywords === 'string' ? keywords : undefined
}

const cleanUrlPlugin = {
  name: 'clean-url-paths',
  extendsPageOptions: (pageOptions, app) => {
    if (!pageOptions.filePath?.endsWith('.md')) return

    const sourceRelative = relative(app.dir.source(), pageOptions.filePath)
      .split(sep)
      .join('/')

    if (sourceRelative === 'README.md') {
      pageOptions.path = '/'
    } else if (sourceRelative.endsWith('/README.md')) {
      pageOptions.path = `/${sourceRelative.slice(0, -'README.md'.length)}`
    } else {
      pageOptions.path = `/${sourceRelative.slice(0, -'.md'.length)}`
    }
  },
}

const guangniantiLoadingPlugin = {
  name: 'vuepress-plugin-guangnianti-loading',
  async onGenerated(app) {
    const page = app.pages.find(({ path }) => path === '/posts/guangnianti')
    if (!page) return

    const html = await readFile(page.htmlFilePath, 'utf8')
    // The review is rendered in HTML. Let its styles load ahead of hydration.
    const updated = html
      .replace(/<link rel="modulepreload"[^>]*>/g, '')
      .replace('<script type="module" src=', '<script type="module" fetchpriority="low" src=')
    await writeFile(page.htmlFilePath, updated)
  },
}

const verificationHead = process.env.BING_SITE_VERIFICATION
  ? [
      [
        'meta',
        {
          name: 'msvalidate.01',
          content: process.env.BING_SITE_VERIFICATION,
        },
      ],
    ]
  : []

const ga4MeasurementId = process.env.GA4_MEASUREMENT_ID?.trim()

if (ga4MeasurementId && !/^G-[A-Z0-9]+$/u.test(ga4MeasurementId)) {
  throw new Error('GA4_MEASUREMENT_ID must be a GA4 measurement ID starting with G-.')
}

const analyticsHead = ga4MeasurementId
  ? [
      [
        'script',
        {
          async: true,
          src: `https://www.googletagmanager.com/gtag/js?id=${ga4MeasurementId}`,
        },
      ],
      [
        'script',
        {},
        `window.dataLayer = window.dataLayer || [];
function gtag() { window.dataLayer.push(arguments); }
gtag('js', new Date());
gtag('config', ${JSON.stringify(ga4MeasurementId)});
// One capture listener per event type, including before Vue hydration and after route changes.
(function () {
  function trackAffiliateClick(event) {
    if (event.button !== (event.type === 'auxclick' ? 1 : 0) || !(event.target instanceof Element)) return;
    const link = event.target.closest('a[rel~="sponsored"][href]');
    if (!link || !['http:', 'https:'].includes(link.protocol) || link.origin === location.origin) return;
    gtag('event', 'affiliate_click', {
      page_path: location.pathname,
      link_domain: link.hostname,
    });
  }
  document.addEventListener('click', trackAffiliateClick, true);
  document.addEventListener('auxclick', trackAffiliateClick, true);
})();`,
      ],
    ]
  : []

export default defineUserConfig({
  base: '/',
  lang: 'zh-CN',
  title: SITE_NAME,
  description: SITE_DESCRIPTION,
  head: [
    ...analyticsHead,
    ['meta', { name: 'theme-color', content: '#f3f7f7' }],
    ['link', { rel: 'icon', href: '/images/logo.svg', type: 'image/svg+xml' }],
    ...verificationHead,
  ],
  shouldPrefetch: false,
  bundler: viteBundler(),
  plugins: [
    cleanUrlPlugin,
    guangniantiLoadingPlugin,
    editorialMetadataPlugin,
    newsUpdatesPlugin,
  ],
  extendsMarkdown: (md) => {
    const renderImage =
      md.renderer.rules.image ??
      ((tokens, index, options, _env, renderer) =>
        renderer.renderToken(tokens, index, options))

    md.renderer.rules.image = (tokens, index, ...args) => {
      tokens[index].attrSet('loading', 'lazy')
      tokens[index].attrSet('decoding', 'async')
      setLocalImageSize(tokens[index])
      return renderImage(tokens, index, ...args)
    }
  },
  theme: defaultTheme({
    hostname: SITE_URL,
    logo: '/images/logo.svg',
    logoAlt: '机场测试',
    docsDir: 'docs',
    docsBranch: 'main',
    editLink: false,
    contributors: false,
    lastUpdated: false,
    navbarLabel: '站点导航',
    navbar: [
      { text: '首页', link: '/' },
      { text: '机场排行', link: '/rankings/' },
      { text: '月度报告', link: '/reports/' },
      { text: '优惠记录', link: '/deals/' },
      { text: '风险记录', link: '/risks/' },
      { text: '测评方法', link: '/about' },
      {
        text: '工具',
        prefix: '/tools/',
        children: [
          { text: '网络工具箱', link: '/tools/' },
          ...toolDirectory.map(({ name, path }) => ({ text: name, link: path })),
        ],
      },
      { text: '站内动态', link: '/news/' },
      { text: '提交测评', link: '/submit/' },
    ],
    sidebar: {
      '/topics/': [
        {
          text: '基础概念与区别',
          collapsible: false,
          children: [
            { text: '四类工具怎么区分', link: '/topics/' },
            { text: '机场是什么', link: '/topics/airport' },
            { text: '翻墙是什么', link: '/topics/fanqiang' },
            { text: 'VPN 与机场怎么选', link: '/posts/vpn' },
            { text: '加速器是什么', link: '/topics/accelerator' },
          ],
        },
        {
          text: '继续阅读',
          collapsible: false,
          children: [
            { text: '机场推荐与对比', link: '/posts/airport-compare' },
            { text: '机场测速方法', link: '/posts/airport-speed-test' },
            { text: '客户端教程目录', link: '/posts/' },
            { text: '订阅链接安全', link: '/posts/subscription-security' },
          ],
        },
      ],
      '/posts/': [
        {
          text: '选择与方法',
          collapsible: true,
          children: [
            { text: '全部内容', link: '/posts/' },
            { text: '机场排行与筛选', link: '/rankings/' },
            { text: '机场套餐价格榜', link: '/posts/airport-price-ranking' },
            { text: '机场、VPN 与加速器区别', link: '/topics/' },
            { text: '机场推荐与对比', link: '/posts/airport-compare' },
            { text: 'VPN 与机场怎么选', link: '/posts/vpn' },
            { text: '机场测速方法', link: '/posts/airport-speed-test' },
            {
              text: '订阅链接安全',
              link: '/posts/subscription-security',
            },
          ],
        },
        {
          text: '客户端教程',
          collapsible: true,
          children: [
            { text: 'Clash Mi', link: '/posts/clash-mi' },
            { text: 'V2RayN', link: '/posts/v2rayn' },
            { text: 'Shadowrocket', link: '/posts/shadowrocket' },
            { text: 'Codex Mac 桌面版', link: '/posts/codex-mac' },
          ],
        },
        {
          text: '单项测评',
          collapsible: true,
          children: [
            ...reviewCatalog.map(({ name, path }) => ({ text: name, link: path })),
            {
              text: `查看全部 ${reviewCatalog.length} 家机场测评`,
              link: '/posts/#单项测评',
            },
          ],
        },
      ],
      '/': false,
    },
    notFound: ['页面不存在或已经移动。'],
    backToHome: '返回首页',
    toggleColorMode: '切换配色',
    toggleSidebar: '切换目录',
    themePlugins: {
      activeHeaderLinks: false,
      git: { changelog: false },
      seo: {
        canonical: (page) => isNotFound(page) ? null : pageUrl(page),
        author: {
          name: `${SITE_NAME}（jichangceshi.com）`,
          url: SITE_URL,
        },
        isArticle,
        ogp: (ogp, page) => {
          const { published, modified } = editorialDates(page)

          return {
            ...ogp,
            ...socialImageMetadata(ogp),
            'og:updated_time': modified,
            ...(isArticle(page) ? {
              'article:published_time': published,
              'article:modified_time': modified,
            } : {}),
          }
        },
        jsonLd: (jsonLd, page) => {
          const url = pageUrl(page)
          const keywords = pageKeywords(page)

          if (page.frontmatter.home) {
            return {
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              '@id': `${SITE_URL}/#website`,
              url: SITE_URL,
              name: SITE_NAME,
              alternateName: 'jichangceshi.com',
              description: SITE_DESCRIPTION,
              ...(keywords ? { keywords } : {}),
              inLanguage: 'zh-CN',
              publisher: organization,
            }
          }

          if (!isArticle(page)) {
            return {
              ...jsonLd,
              '@type': collectionPaths.has(page.path) ? 'CollectionPage' : 'WebPage',
              '@id': `${url}#webpage`,
              url,
              description: page.frontmatter.description,
              ...(keywords ? { keywords } : {}),
              inLanguage: page.lang,
              isPartOf: { '@id': `${SITE_URL}/#website` },
            }
          }

          const { image, ...article } = jsonLd
          const images = Array.isArray(image)
            ? image.filter(Boolean)
            : image
              ? [image]
              : []
          const { published, modified } = editorialDates(page)

          return {
            ...article,
            '@type': 'Article',
            '@id': `${url}#article`,
            url,
            description: page.frontmatter.description,
            ...(keywords ? { keywords } : {}),
            ...(images.length ? { image: images } : {}),
            datePublished: published,
            dateModified: modified,
            inLanguage: page.lang,
            mainEntityOfPage: {
              '@type': 'WebPage',
              '@id': url,
            },
            author: organization,
            publisher: organization,
          }
        },
        customHead: (head, page) => {
          const faqs = Array.isArray(page.frontmatter.faqs)
            ? page.frontmatter.faqs.filter(
                (faq) => faq?.question && faq?.answer,
              )
            : []

          if (faqs.length) {
            head.push([
              'script',
              { type: 'application/ld+json' },
              JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: faqs.map((faq) => ({
                  '@type': 'Question',
                  name: faq.question,
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: faq.answer,
                  },
                })),
              }),
            ])
          }

          if (page.frontmatter.home) return

          const items = [
            {
              '@type': 'ListItem',
              position: 1,
              name: '首页',
              item: `${SITE_URL}/`,
            },
          ]

          if (
            page.path.startsWith('/topics/') &&
            page.path !== '/topics/'
          ) {
            items.push({
              '@type': 'ListItem',
              position: 2,
              name: '概念指南',
              item: `${SITE_URL}/topics/`,
            })
          } else if (isArticle(page)) {
            items.push({
              '@type': 'ListItem',
              position: 2,
              name: '内容目录',
              item: `${SITE_URL}/posts/`,
            })
          }

          items.push({
            '@type': 'ListItem',
            position: items.length + 1,
            name: page.title,
            item: pageUrl(page),
          })

          head.push([
            'script',
            { type: 'application/ld+json' },
            JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: items,
            }),
          ])
        },
      },
      sitemap: {
        changefreq: 'weekly',
        modifyTimeGetter: (page) => editorialDates(page).modified ?? '',
      },
    },
  }),
})
