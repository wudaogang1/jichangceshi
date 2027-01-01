const articleCategories = {
  '/posts/telegram-sms-fee': '工具指南',
  '/posts/telegram-login-code': '工具指南',
  '/posts/telegram-jisou': '工具指南',
  '/posts/airport-compare': '套餐对比',
  '/posts/airport-price-ranking': '套餐对比',
  '/posts/vpn': '概念指南',
  '/posts/airport-speed-test': '测速与安全',
  '/posts/subscription-security': '测速与安全',
  '/posts/clash-mi': '客户端教程',
  '/posts/v2rayn': '客户端教程',
  '/posts/shadowrocket': '客户端教程',
  '/posts/codex-mac': '客户端教程',
}

function articleDate(value) {
  if (!value) return ''

  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? '' : date.toISOString().slice(0, 10)
}

export default {
  name: 'editorial-news-updates',
  async onPrepared(app) {
    const updates = app.pages.flatMap(({ path, title, frontmatter }) => {
      if (!/^\/(posts|topics)\/[^/]+$/.test(path)) return []

      const published = articleDate(frontmatter.date)
      const updated = articleDate(frontmatter.updated) || published
      if (!updated) return []

      return [{
        path,
        title,
        description: frontmatter.description ?? '',
        category: path.startsWith('/topics/') ? '概念指南' : articleCategories[path] ?? '机场测评',
        published,
        updated,
      }]
    })

    updates.sort((a, b) => b.updated.localeCompare(a.updated) || a.title.localeCompare(b.title, 'zh-CN'))
    await app.writeTemp('editorial/news-updates.js', `export default ${JSON.stringify(updates)}\n`)
  },
}
