import { APP_NAME } from '@/lib/constants'

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 sm:py-24 lg:px-8">
      <article className="prose dark:prose-invert prose-primary lg:prose-lg max-w-none">
        <h1>隐私政策</h1>
        <p className="lead">您的数据，您的掌控。</p>
        <p>最后更新日期：2026年06月</p>

        <h2>🔒 隐私保护承诺</h2>
        <p>
          {APP_NAME} 是一款<strong>完全本地化</strong>
          的密码管理应用。我们深知隐私对您的重要性，因此我们承诺：
        </p>
        <ul>
          <li>
            <strong>绝不收集</strong>您的任何个人信息或密码数据
          </li>
          <li>
            <strong>绝不上传</strong>您的数据到任何服务器或云端
          </li>
          <li>
            <strong>绝不分析</strong>您的使用习惯或行为数据
          </li>
          <li>
            <strong>绝不分享</strong>您的信息给任何第三方
          </li>
        </ul>

        <h2>📱 数据收集声明</h2>
        <p>
          <strong>{APP_NAME} 不收集任何用户数据。</strong> App Store
          隐私信息显示开发者不收集用户数据。
        </p>
        <ul>
          <li>无需注册账号或登录</li>
          <li>不需要网络连接权限（完全离线使用）</li>
          <li>不获取设备识别信息</li>
          <li>不使用分析工具或第三方SDK</li>
        </ul>

        <h2>💾 数据存储与使用</h2>
        <p>我们采用完全本地化的数据存储方式：</p>
        <ul>
          <li>
            <strong>本地加密存储：</strong>所有密码数据使用 AES-256-GCM 加密算法存储在您的设备本地
          </li>
          <li>
            <strong>离线使用：</strong>应用完全离线运行，无需网络连接即可正常使用所有功能
          </li>
        </ul>

        <h2>🌐 网站隐私声明</h2>
        <p>
          本网站（{APP_NAME}{' '}
          官网）可能使用基础访问统计工具以优化访问体验。网站上提供的免费工具（如密码生成器和密码强度检测）均在浏览器本地运行，
          <strong>用户输入的密码不会上传到服务器</strong>。
        </p>

        <h2>📞 联系我们</h2>
        <p>如果您对隐私政策有任何疑问或建议，欢迎联系我们：</p>
        <p>
          技术支持与用户反馈：<a href="mailto:mimind996@gmail.com">mimind996@gmail.com</a>
        </p>
      </article>
    </div>
  )
}
