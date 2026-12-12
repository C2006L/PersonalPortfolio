export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  runtimeConfig: { public: { notesSiteUrl: '', walineServerUrl: '' } },
  routeRules: { '/writing': { redirect: { to: '/notes', statusCode: 301 } } },
  hooks: {
    'nitro:config'(config) {
      // Wrangler publishes generated HTML and assets directly on Cloudflare.
      if (config.static && !config.preset) config.preset = 'static'
    }
  },
  app: { head: {
    title: 'NakiTong · The Long Run',
    htmlAttrs: { lang: 'zh-CN' },
    meta: [{ name: 'theme-color', content: '#0a0909' }, { name: 'description', content: 'NakiTong 的个人博客，收录项目、跑步与技术笔记。' }],
    link: [
      { rel: 'icon', type: 'image/png', href: '/nakitong-owl-favicon.png' },
      { rel: 'stylesheet', href: '/styles.css' }
    ]
  } }
})
