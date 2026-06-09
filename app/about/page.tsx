import { APP_NAME } from '@/lib/constants'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: `关于 ${APP_NAME}`,
  description: '了解 Local Password Manager 为什么选择本地保存、离线使用和隐私优先的产品方向。',
  path: '/about',
})

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 sm:py-24 lg:px-8">
      <article className="prose dark:prose-invert prose-primary lg:prose-lg max-w-none text-center sm:text-left">
        <h1>关于 {APP_NAME}</h1>
        <p className="lead">为什么我们要开发这样一款本地密码管理器？</p>

        <p>
          在这个万物互联、数据上云的时代，密码管理变得前所未有的重要。云端密码管理器带来了多设备同步的便利，但也带来了集中式的单点风险。一旦云服务被攻破，或者遭遇数据泄露，后果不堪设想。
        </p>

        <p>
          我们发现，有很大一部分用户，他们仅仅需要在自己的手机上安全地记录一些账号密码。他们不想把密码交给任何第三方服务器，也不想为了高级功能支付昂贵的订阅费。
        </p>

        <p>
          他们想要的，只是一个<strong>安全的本地记事本</strong>。
        </p>

        <h2>回归纯粹：离线与本地</h2>
        <p>
          因此，我们打造了 {APP_NAME}
          。这是一款强调本地保存和离线使用的密码管理器。它砍掉了云同步、账号登录、共享等复杂功能，只保留最核心的密码管理能力。
        </p>
        <ul>
          <li>
            <strong>无云端密码库：</strong>你的密码数据主要保存在自己的设备本地。
          </li>
          <li>
            <strong>AES-256-GCM：</strong>使用 AES-256-GCM 算法对本地数据进行加密。
          </li>
          <li>
            <strong>隐私优先：</strong>App Store 隐私信息显示开发者不收集用户数据。
          </li>
        </ul>

        <h2>我们的愿景</h2>
        <p>
          我们希望为那些注重隐私、追求极简的个人用户，提供一款干净、纯粹、值得信赖的本地密码管理工具。在{' '}
          {APP_NAME} 里，你可以把密码数据保存在自己的 iPhone 本地。
        </p>
      </article>
    </div>
  )
}
