import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')

const failures = []

function fail(message) {
  failures.push(message)
}

function assertExists(relativePath) {
  if (!fs.existsSync(path.join(root, relativePath))) {
    fail(`Missing required path: ${relativePath}`)
  }
}

function assertMissing(relativePath) {
  if (fs.existsSync(path.join(root, relativePath))) {
    fail(`Remove unused starter asset: ${relativePath}`)
  }
}

function read(relativePath) {
  const filePath = path.join(root, relativePath)
  if (!fs.existsSync(filePath)) {
    fail(`Missing required path: ${relativePath}`)
    return ''
  }
  return fs.readFileSync(filePath, 'utf8')
}

function listMdx(relativeDir) {
  const dir = path.join(root, relativeDir)
  if (!fs.existsSync(dir)) return []
  return fs.readdirSync(dir).filter((name) => name.endsWith('.mdx'))
}

const requiredPaths = [
  'app/page.tsx',
  'app/en/page.tsx',
  'app/en/blog/page.tsx',
  'app/en/blog/[...slug]/page.tsx',
  'app/download/page.tsx',
  'app/blog/page.tsx',
  'app/blog/[...slug]/page.tsx',
  'app/tools/page.tsx',
  'app/tools/password-generator/page.tsx',
  'app/tools/password-strength-checker/page.tsx',
  'app/tools/account-security-checklist/page.tsx',
  'app/compare/page.tsx',
  'app/compare/local-password-manager-vs-notes/page.tsx',
  'app/compare/local-password-manager-vs-browser-password-manager/page.tsx',
  'app/compare/offline-password-manager-vs-cloud-password-manager/page.tsx',
  'app/privacy/page.tsx',
  'app/terms/page.tsx',
  'app/about/page.tsx',
  'app/sitemap.ts',
  'app/robots.ts',
  'scripts/check-deploy.mjs',
  'components/AppStoreButton.tsx',
  'components/AppScreenshotGallery.tsx',
  'components/BlogCTA.tsx',
  'components/Breadcrumbs.tsx',
  'components/HeaderNav.tsx',
  'components/StructuredData.tsx',
  'data/appScreenshots.ts',
  'lib/analytics.ts',
  'lib/constants.ts',
  'lib/structuredData.ts',
  '.env.example',
  '.nvmrc',
  '.github/workflows/site-check.yml',
  'vercel.json',
  'public/localpass/privacy.html',
  'public/static/images/app-screenshot-folder-management.webp',
  'public/static/images/app-screenshot-folders.webp',
  'public/static/images/app-screenshot-icons.webp',
  'public/static/images/app-screenshot-password-generator.webp',
  'public/static/images/app-screenshot-password-management.webp',
  'public/static/images/app-screenshot-tags.webp',
]

requiredPaths.forEach(assertExists)

const removedStarterAssets = [
  'public/static/images/avatar.png',
  'public/static/images/github-traffic.png',
  'public/static/images/google.png',
  'public/static/images/ocean.jpeg',
  'public/static/images/sparrowhawk-avatar.jpg',
  'public/static/images/time-machine.jpg',
  'public/static/images/canada',
]

removedStarterAssets.forEach(assertMissing)

const zhPosts = listMdx('data/blog')
const enPosts = listMdx('data/en-blog')

if (zhPosts.length < 12) fail(`Expected at least 12 Chinese posts, found ${zhPosts.length}`)
if (enPosts.length < 3) fail(`Expected at least 3 English posts, found ${enPosts.length}`)

const sourceExtensions = new Set(['.ts', '.tsx', '.js', '.md', '.mdx', '.html'])
const blockedCopyPatterns = [
  '绝对安全',
  '0 风险',
  '零风险',
  '最安全',
  '极致安全',
  '金融级',
  '一次性买断',
  '数据导出',
  '完全断网',
  '100% 安全',
  'unparalleled',
  'impossible for hackers',
  'safest choice',
  'absolutely no telemetry',
]

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (['.git', '.next', 'node_modules', '.contentlayer'].includes(entry.name)) return []
      return walk(fullPath)
    }
    return [fullPath]
  })
}

for (const file of walk(root)) {
  if (!sourceExtensions.has(path.extname(file))) continue
  const relativePath = path.relative(root, file)
  const content = fs.readFileSync(file, 'utf8')
  for (const pattern of blockedCopyPatterns) {
    if (content.includes(pattern)) {
      fail(`Blocked copy "${pattern}" found in ${relativePath}`)
    }
  }
}

const generator = read('app/tools/password-generator/page.tsx')
if (!generator.includes('crypto.getRandomValues')) {
  fail('Password generator must use crypto.getRandomValues')
}
if (!generator.includes('excludeAmbiguous')) {
  fail('Password generator must support excluding ambiguous characters')
}

const strengthChecker = read('app/tools/password-strength-checker/page.tsx')
for (const label of ['弱', '中等', '强', '非常强']) {
  if (!strengthChecker.includes(label)) fail(`Password strength checker missing label: ${label}`)
}

const checklist = read('app/tools/account-security-checklist/page.tsx')
for (const risk of ['低风险', '中等风险', '高风险']) {
  if (!checklist.includes(risk)) fail(`Security checklist missing risk level: ${risk}`)
}

const appStoreButton = read('components/AppStoreButton.tsx')
const screenshotGallery = read('components/AppScreenshotGallery.tsx')
const blogCta = read('components/BlogCTA.tsx')
const analytics = read('lib/analytics.ts')
const analyticsEvents = [
  ['app_store_click', appStoreButton],
  ['blog_cta_click', blogCta],
  ['password_generate', generator],
  ['password_strength_check', strengthChecker],
  ['security_checklist_complete', checklist],
]

if (!analytics.includes('trackEvent')) fail('Missing trackEvent helper')
for (const [eventName, content] of analyticsEvents) {
  if (!content.includes(eventName)) fail(`Missing analytics event: ${eventName}`)
}

if (!screenshotGallery.includes('appScreenshots')) {
  fail('Screenshot gallery must render App Store screenshot data')
}

const sitemap = read('app/sitemap.ts')
const robots = read('app/robots.ts')
for (const route of [
  'download',
  'tools/password-generator',
  'tools/password-strength-checker',
  'tools/account-security-checklist',
  'compare/local-password-manager-vs-notes',
  'compare/local-password-manager-vs-browser-password-manager',
  'compare/offline-password-manager-vs-cloud-password-manager',
  'localpass/privacy.html',
  'en/blog',
]) {
  if (!sitemap.includes(route)) fail(`Sitemap missing route: ${route}`)
}

if (!robots.includes('new URL(siteMetadata.siteUrl).origin')) {
  fail('robots.ts must use the site origin for the Host directive')
}

const manifest = JSON.parse(read('public/static/favicons/site.webmanifest'))
if (manifest.name !== 'Local Password Manager') fail('Web manifest must use the product name')
if (manifest.short_name !== 'LocalPass') fail('Web manifest must use a short product name')
for (const icon of manifest.icons || []) {
  if (!icon.src.startsWith('/static/favicons/')) {
    fail(`Web manifest icon must point to /static/favicons/: ${icon.src}`)
  }
}

const browserConfig = read('public/static/favicons/browserconfig.xml')
if (!browserConfig.includes('/static/favicons/mstile-150x150.png')) {
  fail('browserconfig.xml must point to the shipped mstile asset')
}

const envExample = read('.env.example')
for (const requiredEnv of [
  'NEXT_PUBLIC_SITE_URL',
  'NEXT_UMAMI_ID',
  'NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION',
  'NEXT_PUBLIC_BING_SITE_VERIFICATION',
  'NEXT_PUBLIC_BAIDU_SITE_VERIFICATION',
  'BASE_PATH',
]) {
  if (!envExample.includes(requiredEnv)) fail(`.env.example missing ${requiredEnv}`)
}
for (const removedEnv of ['GISCUS', 'MAILCHIMP', 'CONVERTKIT', 'KLAVIYO', 'REVUE']) {
  if (envExample.includes(removedEnv))
    fail(`.env.example still contains template env: ${removedEnv}`)
}

const siteMetadata = read('data/siteMetadata.js')
if (!siteMetadata.includes('NEXT_PUBLIC_SITE_URL')) {
  fail('siteMetadata must read NEXT_PUBLIC_SITE_URL for deployment canonical URLs')
}

const vercelConfig = JSON.parse(read('vercel.json'))
if (vercelConfig.framework !== 'nextjs') fail('vercel.json must set framework to nextjs')
if (vercelConfig.buildCommand !== 'npm run build') fail('vercel.json must use npm run build')

const workflow = read('.github/workflows/site-check.yml')
for (const workflowCommand of ['npm ci', 'npm run check:site', 'npm run build']) {
  if (!workflow.includes(workflowCommand)) {
    fail(`Site check workflow missing command: ${workflowCommand}`)
  }
}
if (!workflow.includes('node-version-file: .nvmrc')) {
  fail('Site check workflow must read Node.js version from .nvmrc')
}
if (fs.existsSync(path.join(root, '.github/workflows/pages.yml'))) {
  fail('Remove legacy GitHub Pages workflow; the deployment path is Vercel with npm')
}

const nodeVersion = read('.nvmrc').trim()
if (nodeVersion !== '22') fail('.nvmrc must pin Node.js 22')

const packageJson = JSON.parse(read('package.json'))
if (packageJson.engines?.node !== '>=22 <25') {
  fail('package.json must declare the supported Node.js engine range')
}

const layout = read('app/layout.tsx')
for (const verificationEnv of [
  'NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION',
  'NEXT_PUBLIC_BING_SITE_VERIFICATION',
  'NEXT_PUBLIC_BAIDU_SITE_VERIFICATION',
]) {
  if (!layout.includes(verificationEnv)) {
    fail(`layout.tsx missing webmaster verification env: ${verificationEnv}`)
  }
}
for (const verificationMeta of ['msvalidate.01', 'baidu-site-verification']) {
  if (!layout.includes(verificationMeta)) {
    fail(`layout.tsx missing webmaster verification meta: ${verificationMeta}`)
  }
}

const structuredData = read('lib/structuredData.ts')
const structuredDataComponent = read('components/StructuredData.tsx')
for (const requiredStructuredDataCode of [
  'buildFaqPageJsonLd',
  'buildWebApplicationJsonLd',
  'buildBreadcrumbListJsonLd',
]) {
  if (!structuredData.includes(requiredStructuredDataCode)) {
    fail(`Structured data helper missing: ${requiredStructuredDataCode}`)
  }
}
if (!structuredDataComponent.includes('application/ld+json')) {
  fail('StructuredData component must render application/ld+json script tags')
}

const home = read('app/page.tsx')
for (const requiredHomeStructuredData of ['StructuredData', 'buildFaqPageJsonLd', 'FAQPage']) {
  if (!home.includes(requiredHomeStructuredData)) {
    fail(`Homepage missing FAQ structured data: ${requiredHomeStructuredData}`)
  }
}

for (const toolPage of [
  'app/tools/password-generator/layout.tsx',
  'app/tools/password-strength-checker/layout.tsx',
  'app/tools/account-security-checklist/layout.tsx',
]) {
  const content = read(toolPage)
  for (const requiredToolStructuredData of ['StructuredData', 'buildWebApplicationJsonLd']) {
    if (!content.includes(requiredToolStructuredData)) {
      fail(`${toolPage} missing WebApplication structured data: ${requiredToolStructuredData}`)
    }
  }
}

for (const comparePage of [
  'app/compare/local-password-manager-vs-notes/page.tsx',
  'app/compare/local-password-manager-vs-browser-password-manager/page.tsx',
  'app/compare/offline-password-manager-vs-cloud-password-manager/page.tsx',
]) {
  const content = read(comparePage)
  for (const requiredBreadcrumbCode of ['Breadcrumbs', 'buildBreadcrumbListJsonLd']) {
    if (!content.includes(requiredBreadcrumbCode)) {
      fail(`${comparePage} missing breadcrumb structured data: ${requiredBreadcrumbCode}`)
    }
  }
}

const headerNavLinks = read('data/headerNavLinks.ts')
for (const requiredNavCopy of ['Tools', 'Articles', 'Compare', 'Download', 'About']) {
  if (!headerNavLinks.includes(requiredNavCopy)) {
    fail(`Header navigation missing English label: ${requiredNavCopy}`)
  }
}
for (const requiredNavCode of [
  'getHeaderLocale',
  'getHeaderNavLinks',
  'getLanguageSwitchLink',
  '/en/blog',
]) {
  if (!headerNavLinks.includes(requiredNavCode)) {
    fail(`Header navigation missing locale support: ${requiredNavCode}`)
  }
}

const header = read('components/Header.tsx')
const headerNav = read('components/HeaderNav.tsx')
const mobileNav = read('components/MobileNav.tsx')
if (!header.includes('HeaderNav')) fail('Header must render the locale-aware HeaderNav component')
for (const requiredHeaderNavCode of ['usePathname', 'getHeaderLocale', 'getLanguageSwitchLink']) {
  if (!headerNav.includes(requiredHeaderNavCode)) {
    fail(`HeaderNav missing locale-aware behavior: ${requiredHeaderNavCode}`)
  }
}
if (!mobileNav.includes('languageSwitch')) {
  fail('Mobile navigation must include the language switch link')
}

const staticPrivacy = read('public/localpass/privacy.html')
if (staticPrivacy.includes('{{') || staticPrivacy.includes('}}')) {
  fail('Static App Store privacy page must not contain template placeholders')
}
for (const requiredCopy of [
  'App Store 隐私信息显示开发者不收集用户数据',
  '网站免费工具不会将用户输入的密码发送到服务器',
  '不记录用户输入检测的密码',
]) {
  if (!staticPrivacy.includes(requiredCopy)) {
    fail(`Static privacy page missing copy: ${requiredCopy}`)
  }
}

if (failures.length > 0) {
  console.error('Site checks failed:')
  for (const failure of failures) {
    console.error(`- ${failure}`)
  }
  process.exit(1)
}

console.log('Site checks passed.')
console.log(`Chinese posts: ${zhPosts.length}`)
console.log(`English posts: ${enPosts.length}`)
