# Local Password Manager Site

Local Password Manager 的官网、内容站和免费工具站。项目基于 Next.js、Tailwind CSS 和 MDX，面向希望在 iPhone 本地离线管理密码的个人用户。

## 本地运行

PowerShell 如果拦截 `npm.ps1`，请使用 `npm.cmd`：

推荐使用 Node.js 22 LTS。项目包含 `.nvmrc`，CI 也会读取同一个版本文件。

```powershell
npm.cmd install
npm.cmd run dev
```

生产构建：

```powershell
npm.cmd run build
```

本地验收检查：

```powershell
npm.cmd run check:site
```

## 已实现页面

- `/` 中文首页
- `/en` 英文首页
- `/download` 下载页
- `/blog` 中文文章列表
- `/en/blog` 英文文章列表
- `/tools` 免费工具列表
- `/tools/password-generator` 密码生成器
- `/tools/password-strength-checker` 密码强度检测
- `/tools/account-security-checklist` 账号安全自测清单
- `/compare` 对比页列表
- `/privacy` 隐私政策
- `/terms` 用户协议
- `/about` 关于页
- `/localpass/privacy.html?language=` App Store 后台兼容隐私政策静态页

## 内容结构

- 中文文章：`data/blog`
- 英文文章：`data/en-blog`
- 作者信息：`data/authors`

当前内容满足第一版要求：

- 12 篇中文文章
- 3 篇英文文章

## 隐私原则

- 不做用户登录
- 不接数据库
- 不做云端密码存储
- 密码生成器和密码强度检测均在浏览器本地运行
- 埋点只记录事件和非敏感状态，不记录用户输入的密码
- `public/localpass/privacy.html` 用于兼容 App Store 后台的隐私政策链接

## 部署

推荐使用 Vercel 部署。部署配置见 `vercel.json`。

上线前先确认 git remote 已经指向你自己的项目仓库，而不是模板仓库：

```powershell
git remote -v
```

部署前先复制 `.env.example` 并设置生产域名：

```text
NEXT_PUBLIC_SITE_URL=https://你的正式域名
NEXT_UMAMI_ID=可选
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=可选
NEXT_PUBLIC_BING_SITE_VERIFICATION=可选
NEXT_PUBLIC_BAIDU_SITE_VERIFICATION=可选
```

本地确认：

```powershell
npm.cmd run check:site
npm.cmd run build
```

外部部署条件确认：

```powershell
npm.cmd run check:deploy
```

这个命令会检查生产域名、git remote、Vercel 登录/token，并提示站长平台验证 token 是否已设置。

仓库已包含 GitHub Actions 工作流 `.github/workflows/site-check.yml`，推送到 `main` 或提交 PR 时会自动执行同样的检查和构建。

Vercel 环境变量至少确认：

```text
NEXT_PUBLIC_SITE_URL
NEXT_UMAMI_ID（可选）
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION（Google Search Console 验证 token，可选）
NEXT_PUBLIC_BING_SITE_VERIFICATION（Bing Webmaster Tools 验证 token，可选）
NEXT_PUBLIC_BAIDU_SITE_VERIFICATION（百度站长平台验证 token，可选）
```

部署完成后访问 `/sitemap.xml`、`/robots.txt`、`/privacy` 和 `/localpass/privacy.html?language=`，再提交 Google Search Console、Bing Webmaster Tools、百度站长平台。

当前机器未检测到 Vercel 登录状态或 `VERCEL_TOKEN`。如果要用 CLI 部署，需要先执行 `vercel login`，或在 CI/Vercel 项目中配置 token 和环境变量。

## 后续优化

- 首页和下载页已使用 App Store 页面真实产品截图素材
- 本地 Lighthouse 已通过：Performance 91，SEO 100
- 已用 390px 移动端截图检查首页、下载页、工具页和密码生成器
- 提交 Google Search Console、Bing Webmaster Tools、百度站长平台
- 根据搜索数据继续扩展中文和英文文章
