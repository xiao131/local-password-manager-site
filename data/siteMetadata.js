/** @type {import("pliny/config").PlinyConfig } */
const siteMetadata = {
  title: 'Local Password Manager｜本地离线 iPhone 密码管理器',
  author: 'Yu Liu',
  headerTitle: 'Local Password Manager',
  description:
    'Local Password Manager 是一款 iPhone 本地离线密码管理器，支持 AES-256 加密、分类标签、全文搜索和密码生成器。无需联网，隐私优先。',
  language: 'zh-cn',
  theme: 'system', // system, dark or light
  siteUrl: 'https://localpasswordmanager.app',
  siteRepo: '',
  siteLogo: `${process.env.BASE_PATH || ''}/static/images/logo.png`,
  socialBanner: `${process.env.BASE_PATH || ''}/static/images/twitter-card.png`,
  email: 'mimind996@gmail.com',
  github: '',
  locale: 'zh-CN',
  // set to true if you want a navbar fixed to the top
  stickyNav: false,
  analytics: {
    // If you want to use an analytics provider you have to add it to the
    // content security policy in the `next.config.js` file.
    // supports Plausible, Simple Analytics, Umami, Posthog or Google Analytics.
    umamiAnalytics: {
      umamiWebsiteId: process.env.NEXT_UMAMI_ID,
    },
    // plausibleAnalytics: {
    //   plausibleDataDomain: '', // e.g. tailwind-nextjs-starter-blog.vercel.app
    // },
    // googleAnalytics: {
    //   googleAnalyticsId: '', // e.g. G-XXXXXXX
    // },
  },
  newsletter: {
    // 不使用 newsletter，第一版不需要
    provider: '',
  },
  comments: {
    // 不使用评论系统，第一版不需要
    provider: '',
  },
  search: {
    provider: 'kbar', // kbar or algolia
    kbarConfig: {
      searchDocumentsPath: `${process.env.BASE_PATH || ''}/search.json`,
    },
  },
}

module.exports = siteMetadata
