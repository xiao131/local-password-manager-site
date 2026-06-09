import { APP_NAME } from '@/lib/constants'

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
          。这是一款“复古”但极致安全的密码管理器。它砍掉了所有云同步、账号登录、共享等花哨功能，只保留最核心的密码管理能力。
        </p>
        <ul>
          <li>
            <strong>无云端：</strong>你的密码数据永远只存在于你的设备上。
          </li>
          <li>
            <strong>高加密：</strong>使用金融级的 AES-256-GCM 算法进行加密。
          </li>
          <li>
            <strong>纯净：</strong>不收集任何用户隐私数据，甚至不需要网络权限即可运行。
          </li>
        </ul>

        <h2>我们的愿景</h2>
        <p>
          我们希望为那些注重隐私、追求极简的个人用户，提供一款干净、纯粹、值得信赖的本地密码管理工具。在{' '}
          {APP_NAME} 里，你才是你数据的唯一主人。
        </p>
      </article>
    </div>
  )
}
