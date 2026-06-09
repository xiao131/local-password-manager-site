import { APP_NAME } from '@/lib/constants'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: '用户协议',
  description: 'Local Password Manager 用户协议，说明本地离线使用、数据责任、备份和免责声明。',
  path: '/terms',
})

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 sm:py-24 lg:px-8">
      <article className="prose dark:prose-invert prose-primary lg:prose-lg max-w-none">
        <h1>用户协议 (Terms of Service)</h1>
        <p className="lead">使用 {APP_NAME} 前，请仔细阅读以下条款。</p>
        <p>最后更新日期：2026年06月</p>

        <h2>1. 接受条款</h2>
        <p>
          通过下载、安装或使用 {APP_NAME}
          （以下简称“本应用”），即表示您同意受本条款的约束。如果您不同意这些条款的任何部分，请勿使用本应用。
        </p>

        <h2>2. 服务说明</h2>
        <p>
          {APP_NAME} 是一款为 iOS
          设备提供的本地离线密码管理工具。本应用提供本地数据的加密存储、分类、密码生成等功能。本应用
          <strong>不提供</strong>云端备份、多设备同步或密码找回服务。
        </p>

        <h2>3. 数据的责任与风险</h2>
        <p>
          <strong>由于本应用完全离线运行，所有数据均加密保存在您的设备本地。</strong>
          您需要对以下事项自行承担责任：
        </p>
        <ul>
          <li>
            <strong>主密码的保管：</strong>
            如果您忘记了主密码（或丢失了解锁凭证），您将无法访问您的任何数据。我们无法协助您找回或重置密码。
          </li>
          <li>
            <strong>设备的安全：</strong>请妥善保管您的设备并设置设备锁。
          </li>
          <li>
            <strong>数据备份：</strong>
            由于没有云端同步，如果您的设备损坏、丢失或应用被意外卸载，未自行备份的数据可能会永久丢失。请根据自己的设备使用习惯妥善备份重要信息。
          </li>
        </ul>

        <h2>4. 免责声明</h2>
        <p>
          本应用按“现状”和“可获得性”提供。我们在合理的商业范围内尽最大努力保证软件的安全性和稳定性（采用
          AES-256
          等加密技术保护本地数据），但不保证应用不会出现任何缺陷。对于因使用或无法使用本应用而导致的任何直接或间接的损失（包括但不限于数据丢失），开发者不承担法律责任。
        </p>

        <h2>5. 知识产权</h2>
        <p>
          本应用及其包含的界面设计、标识、代码等均受版权及其他知识产权法律保护。未经授权，禁止逆向工程、反编译或将软件用于任何非法目的。
        </p>
      </article>
    </div>
  )
}
