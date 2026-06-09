/** @type {import("pliny/config").PlinyConfig } */
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://localpasswordmanager.app').replace(
  /\/$/,
  ''
)

const siteMetadata = {
  title: 'Local Password Manager｜本地离线 iPhone 密码管理器',
  author: 'Yu Liu',
  headerTitle: 'Local Password Manager',
  description:
    'Local Password Manager 是一款 iPhone 本地离线密码管理器，支持 AES-256 加密、分类标签、全文搜索和密码生成器。无需联网，隐私优先。',
  language: 'zh-cn',
  theme: 'system',
  siteUrl,
  siteRepo: '',
  siteLogo: `${process.env.BASE_PATH || ''}/static/images/logo.png`,
  socialBanner: `${process.env.BASE_PATH || ''}/static/images/twitter-card.png`,
  email: 'mimind996@gmail.com',
  github: '',
  locale: 'zh-CN',
  stickyNav: false,
  analytics: {
    umamiAnalytics: {
      umamiWebsiteId: process.env.NEXT_UMAMI_ID,
    },
  },
}

module.exports = siteMetadata
