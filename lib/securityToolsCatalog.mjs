const colorStyles = {
  blue: 'bg-blue-50 text-blue-700 ring-blue-600/20 dark:bg-blue-900/30 dark:text-blue-300 dark:ring-blue-400/20',
  green:
    'bg-green-50 text-green-700 ring-green-600/20 dark:bg-green-900/30 dark:text-green-300 dark:ring-green-400/20',
  purple:
    'bg-purple-50 text-purple-700 ring-purple-600/20 dark:bg-purple-900/30 dark:text-purple-300 dark:ring-purple-400/20',
  amber:
    'bg-amber-50 text-amber-700 ring-amber-600/20 dark:bg-amber-900/30 dark:text-amber-300 dark:ring-amber-400/20',
  rose: 'bg-rose-50 text-rose-700 ring-rose-600/20 dark:bg-rose-900/30 dark:text-rose-300 dark:ring-rose-400/20',
  cyan: 'bg-cyan-50 text-cyan-700 ring-cyan-600/20 dark:bg-cyan-900/30 dark:text-cyan-300 dark:ring-cyan-400/20',
  slate:
    'bg-slate-50 text-slate-700 ring-slate-600/20 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-400/20',
}

const categories = [
  {
    id: 'passwords',
    title: '密码生成与评估',
    description: '生成更安全的密码、PIN、Wi-Fi 密码，并估算复杂度与破解时间。',
  },
  {
    id: 'account-risk',
    title: '账号安全自查',
    description: '评估密码复用、账号优先级、两步验证和泄露后的处理顺序。',
  },
  {
    id: 'privacy',
    title: '隐私与防护习惯',
    description: '检查浏览器、备忘录、Apple ID 等常见保存方式里的隐私风险。',
  },
  {
    id: 'bitcoin',
    title: '比特币助记词安全',
    description: '学习 BIP39 助记词基础，检查保存方式，并规划离线备份和恢复演练。',
  },
  {
    id: 'migration',
    title: '迁移与恢复准备',
    description: '帮助你把分散的账号信息整理成更安全、可恢复的本地管理方式。',
  },
]

export const securityTools = [
  {
    slug: 'password-generator',
    name: '安全密码生成器',
    description: '在浏览器本地生成高强度、复杂的随机密码，支持自定义规则。',
    href: '/tools/password-generator',
    icon: '🔑',
    color: colorStyles.blue,
    category: 'passwords',
    toolType: 'passwordGenerator',
    dynamic: false,
  },
  {
    slug: 'passphrase-generator',
    name: '易记密码短语生成器',
    description: '用多个随机词组成更适合作为主密码的长密码短语。',
    href: '/tools/passphrase-generator',
    icon: '🧠',
    color: colorStyles.green,
    category: 'passwords',
    toolType: 'passphrase',
    privacyFeatures: ['纯本地生成', '适合主密码', '不上传内容'],
  },
  {
    slug: 'master-password-checker',
    name: '主密码强度检测',
    description: '专门检查主密码长度、随机性、个人信息和重复模式。',
    href: '/tools/master-password-checker',
    icon: '🧩',
    color: colorStyles.purple,
    category: 'passwords',
    toolType: 'masterPassword',
    privacyFeatures: ['本地检测', '不记录输入', '适合密码管理器'],
  },
  {
    slug: 'password-crack-time-estimator',
    name: '密码破解时间估算器',
    description: '根据长度和字符种类估算密码被离线暴力破解的大致难度。',
    href: '/tools/password-crack-time-estimator',
    icon: '⏱️',
    color: colorStyles.amber,
    category: 'passwords',
    toolType: 'crackTime',
    privacyFeatures: ['浏览器本地估算', '不上传密码'],
  },
  {
    slug: 'pin-generator',
    name: '安全 PIN 码生成器',
    description: '生成 4、6、8 或 12 位 PIN，并避开连续数字和重复数字。',
    href: '/tools/pin-generator',
    icon: '🔢',
    color: colorStyles.cyan,
    category: 'passwords',
    toolType: 'pin',
    privacyFeatures: ['本地随机数', '避开弱 PIN'],
  },
  {
    slug: 'wifi-password-generator',
    name: 'Wi-Fi 密码生成器',
    description: '生成适合路由器和家庭共享的高强度 Wi-Fi 密码。',
    href: '/tools/wifi-password-generator',
    icon: '📶',
    color: colorStyles.blue,
    category: 'passwords',
    toolType: 'wifi',
    privacyFeatures: ['本地生成', '便于分享', '不上传内容'],
  },
  {
    slug: 'security-answer-generator',
    name: '安全问题答案生成器',
    description: '用随机答案替代真实生日、姓名、学校等容易被猜到的信息。',
    href: '/tools/security-answer-generator',
    icon: '🎲',
    color: colorStyles.rose,
    category: 'passwords',
    toolType: 'securityAnswer',
    privacyFeatures: ['本地随机生成', '减少社工风险'],
  },
  {
    slug: 'password-strength-checker',
    name: '密码强度检测',
    description: '检测你的密码安全性，包含长度、字符种类及常见弱密码分析。',
    href: '/tools/password-strength-checker',
    icon: '🛡️',
    color: colorStyles.green,
    category: 'account-risk',
    toolType: 'strengthChecker',
    dynamic: false,
  },
  {
    slug: 'password-reuse-risk-calculator',
    name: '密码复用风险计算器',
    description: '输入复用账号数量，估算一个密码泄露后可能牵连多少账号。',
    href: '/tools/password-reuse-risk-calculator',
    icon: '🔁',
    color: colorStyles.amber,
    category: 'account-risk',
    toolType: 'reuseRisk',
    privacyFeatures: ['本地计算', '无需输入具体密码'],
  },
  {
    slug: 'account-priority-classifier',
    name: '账号优先级分类器',
    description: '判断邮箱、支付、社交、云盘等账号应该按什么顺序优先保护。',
    href: '/tools/account-priority-classifier',
    icon: '📌',
    color: colorStyles.purple,
    category: 'account-risk',
    toolType: 'accountPriority',
    privacyFeatures: ['本地判断', '不需要登录'],
  },
  {
    slug: 'account-security-checklist',
    name: '账号安全自测清单',
    description: '通过几个简单的问题，评估你目前的账号密码管理方式是否存在风险。',
    href: '/tools/account-security-checklist',
    icon: '✅',
    color: colorStyles.purple,
    category: 'account-risk',
    toolType: 'securityChecklist',
    dynamic: false,
  },
  {
    slug: 'two-factor-auth-checklist',
    name: '两步验证自查清单',
    description: '检查邮箱、Apple ID、支付、社交账号是否开启了足够可靠的两步验证。',
    href: '/tools/two-factor-auth-checklist',
    icon: '🔐',
    color: colorStyles.green,
    category: 'account-risk',
    toolType: 'checklist',
    checklist: [
      '主邮箱已开启两步验证',
      'Apple ID 或手机系统账号已开启两步验证',
      '支付、银行和购物账号已开启登录验证',
      '恢复码已离线保存，不只放在截图里',
      '移除了不认识的登录设备',
      '没有把短信验证码转发给任何人',
    ],
    privacyFeatures: ['本地勾选', '无需账号授权'],
  },
  {
    slug: 'breach-response-checklist',
    name: '密码泄露后处理清单',
    description: '按优先级完成改密码、退出设备、开启两步验证和检查资金风险。',
    href: '/tools/breach-response-checklist',
    icon: '🚨',
    color: colorStyles.rose,
    category: 'account-risk',
    toolType: 'checklist',
    checklist: [
      '先更换主邮箱密码',
      '更换支付、银行、购物平台密码',
      '退出所有陌生设备和旧会话',
      '开启或重新设置两步验证',
      '检查近期订单、转账、登录通知',
      '把复用过的其他账号密码逐个更换',
    ],
    privacyFeatures: ['本地清单', '不查询外部泄露库'],
  },
  {
    slug: 'apple-id-security-checklist',
    name: 'Apple ID 安全检查清单',
    description: '面向 iPhone 用户检查 Apple ID、受信任设备、恢复方式和购买安全。',
    href: '/tools/apple-id-security-checklist',
    icon: '🍎',
    color: colorStyles.slate,
    category: 'privacy',
    toolType: 'checklist',
    checklist: [
      'Apple ID 使用独立强密码',
      '受信任手机号仍然可用',
      '受信任设备列表没有陌生设备',
      '开启了双重认证',
      '恢复联系人或恢复密钥已妥善保存',
      '检查了订阅、付款方式和购买记录',
    ],
    privacyFeatures: ['本地清单', '适合 iPhone 用户'],
  },
  {
    slug: 'browser-password-risk-checker',
    name: '浏览器保存密码风险自测',
    description: '检查浏览器自动保存密码、共享电脑、同步账号和设备锁屏带来的风险。',
    href: '/tools/browser-password-risk-checker',
    icon: '🌐',
    color: colorStyles.cyan,
    category: 'privacy',
    toolType: 'checklist',
    checklist: [
      '电脑和手机都设置了锁屏密码',
      '浏览器同步账号已开启两步验证',
      '没有在共享电脑保存密码',
      '定期清理不再使用的网站密码',
      '重要账号没有只依赖浏览器保存',
      '离职、换机或维修前已退出同步账号',
    ],
    privacyFeatures: ['本地勾选', '无需读取浏览器数据'],
  },
  {
    slug: 'notes-password-risk-checker',
    name: '备忘录存密码风险自测',
    description: '判断把密码放在备忘录、截图、聊天记录里会带来哪些安全隐患。',
    href: '/tools/notes-password-risk-checker',
    icon: '📝',
    color: colorStyles.amber,
    category: 'privacy',
    toolType: 'checklist',
    checklist: [
      '没有在普通备忘录明文保存重要密码',
      '没有把密码截图放进相册',
      '没有通过聊天软件发送完整密码',
      '备忘录同步账号已开启两步验证',
      '已把重要账号迁移到专门的密码管理方式',
      '删除旧记录前确认已安全备份',
    ],
    privacyFeatures: ['本地自查', '不读取备忘录'],
  },
  {
    slug: 'password-manager-migration-checklist',
    name: '密码管理器迁移清单',
    description: '把分散在备忘录、浏览器和表格里的账号逐步整理到本地密码管理器。',
    href: '/tools/password-manager-migration-checklist',
    icon: '📦',
    color: colorStyles.blue,
    category: 'migration',
    toolType: 'checklist',
    checklist: [
      '先整理主邮箱、支付、社交等核心账号',
      '为核心账号生成独立强密码',
      '记录账号分类、绑定邮箱和恢复方式',
      '确认新密码能正常登录后再删除旧记录',
      '为密码管理器设置独立主密码',
      '准备离线备份或恢复方案',
    ],
    privacyFeatures: ['迁移清单', '本地完成'],
  },
  {
    slug: 'bitcoin-seed-phrase-security-checklist',
    name: '比特币助记词安全清单',
    description: '检查助记词是否离线保存、是否暴露在截图/云盘/聊天记录里，以及是否做过恢复演练。',
    href: '/tools/bitcoin-seed-phrase-security-checklist',
    icon: '₿',
    color: colorStyles.amber,
    category: 'bitcoin',
    toolType: 'checklist',
    checklist: [
      '助记词只在离线介质保存，没有放在截图、相册或网盘里',
      '没有把助记词发给任何人，也没有输入到陌生网页',
      '至少有一份纸质或金属备份',
      '备份存放位置防火、防水，并避免单点丢失',
      '知道助记词等同于钱包控制权，任何人拿到都可能转走资产',
      '做过小额或空钱包恢复演练，确认备份可用',
    ],
    privacyFeatures: ['本地清单', '不输入助记词', '不生成钱包'],
  },
  {
    slug: 'seed-phrase-storage-risk-checker',
    name: '助记词保存风险评估',
    description: '通过几个问题评估助记词是否可能因为截图、云同步、聊天记录或单点备份而暴露。',
    href: '/tools/seed-phrase-storage-risk-checker',
    icon: '🧯',
    color: colorStyles.rose,
    category: 'bitcoin',
    toolType: 'seedPhraseRisk',
    privacyFeatures: ['本地评估', '不输入助记词', '不联网查询'],
  },
  {
    slug: 'bip39-mnemonic-explainer',
    name: 'BIP39 助记词科普',
    description: '解释 12/24 个词、助记词、种子和钱包恢复之间的关系，以及为什么不要截图保存。',
    href: '/tools/bip39-mnemonic-explainer',
    icon: '📚',
    color: colorStyles.blue,
    category: 'bitcoin',
    toolType: 'education',
    privacyFeatures: ['安全科普', '不输入助记词', '不派生私钥'],
    warningTitle: '不要在网页里输入真实助记词',
    warningBody:
      '助记词可以恢复钱包控制权。这个页面只做科普，不会要求你输入助记词，也不会生成地址、私钥或派生路径。',
    sections: [
      {
        title: 'BIP39 是什么',
        body: 'BIP39 定义了如何用一组更容易抄写的词表示钱包种子。常见钱包会用 12、15、18、21 或 24 个词作为备份。',
      },
      {
        title: '为什么它很敏感',
        body: '助记词不是普通密码提示。任何人拿到完整助记词，通常就能在兼容钱包中恢复并控制对应资产。',
      },
      {
        title: '更安全的保存方式',
        body: '优先使用离线纸质或金属备份，避免截图、网盘、聊天记录、邮件草稿和不可信网页。',
      },
    ],
  },
  {
    slug: 'seed-phrase-backup-checklist',
    name: '助记词离线备份清单',
    description: '规划纸质/金属备份、存放位置、恢复演练和遗失应急流程。',
    href: '/tools/seed-phrase-backup-checklist',
    icon: '🧰',
    color: colorStyles.green,
    category: 'bitcoin',
    toolType: 'checklist',
    checklist: [
      '使用手写纸质或金属板备份，不依赖照片',
      '核对每个词的拼写和顺序',
      '至少准备两个安全位置，避免单点火灾、水灾或遗失',
      '备份位置不与硬件钱包长期放在一起',
      '用空钱包或小额钱包演练恢复流程',
      '为家人或继承场景准备清晰但不暴露助记词的说明',
    ],
    privacyFeatures: ['离线备份', '本地清单', '不接触资产'],
  },
  {
    slug: 'test-seed-phrase-demo',
    name: '测试助记词演示器',
    description: '展示公开测试样例，帮助理解助记词格式；仅用于学习演示，不能接收或保存资产。',
    href: '/tools/test-seed-phrase-demo',
    icon: '🧪',
    color: colorStyles.purple,
    category: 'bitcoin',
    toolType: 'testMnemonicDemo',
    privacyFeatures: ['公开测试样例', '不随机生成钱包', '不提供复制按钮'],
    demoPhrase:
      'abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about',
    warningTitle: '这是公开测试样例',
    warningBody:
      '这组词来自常见 BIP39 测试向量，很多人都知道。它只能用于学习格式，不能用于接收、保存或保护任何资产。',
  },
]

const categoryTranslations = {
  passwords: {
    title: 'Password Generation and Review',
    description:
      'Generate stronger passwords, PINs, Wi-Fi passwords, and estimate password strength.',
  },
  'account-risk': {
    title: 'Account Security Checks',
    description:
      'Review password reuse, account priority, two-factor authentication, and breach response.',
  },
  privacy: {
    title: 'Privacy and Safer Habits',
    description:
      'Check common risks in browsers, notes apps, Apple ID settings, and everyday storage habits.',
  },
  bitcoin: {
    title: 'Bitcoin Seed Phrase Safety',
    description:
      'Learn BIP39 basics, review seed phrase storage risks, and plan offline backups and recovery drills.',
  },
  migration: {
    title: 'Migration and Recovery Prep',
    description: 'Move scattered account details into a safer local password management routine.',
  },
}

const toolTranslations = {
  'password-generator': {
    name: 'Secure Password Generator',
    description:
      'Generate strong random passwords locally in your browser with customizable rules.',
    privacyFeatures: ['Runs locally', 'No uploads', 'Cryptographic random values'],
  },
  'passphrase-generator': {
    name: 'Memorable Passphrase Generator',
    description: 'Create a long passphrase from random words for a stronger master password.',
    privacyFeatures: ['Generated locally', 'Good for master passwords', 'No uploads'],
  },
  'master-password-checker': {
    name: 'Master Password Checker',
    description:
      'Review master password length, randomness, personal information, and repeated patterns.',
    privacyFeatures: ['Local check', 'No logging', 'Designed for password managers'],
  },
  'password-crack-time-estimator': {
    name: 'Password Crack Time Estimator',
    description:
      'Estimate offline brute-force difficulty from password length and character variety.',
    privacyFeatures: ['Browser-only estimate', 'No password upload'],
  },
  'pin-generator': {
    name: 'Secure PIN Generator',
    description:
      'Generate 4, 6, 8, or 12 digit PINs while avoiding obvious repeated or sequential numbers.',
    privacyFeatures: ['Local randomness', 'Avoids weak PINs'],
  },
  'wifi-password-generator': {
    name: 'Wi-Fi Password Generator',
    description: 'Generate a strong Wi-Fi password for your router or guest network.',
    privacyFeatures: ['Generated locally', 'Easy to share', 'No uploads'],
  },
  'security-answer-generator': {
    name: 'Security Answer Generator',
    description:
      'Use random answers instead of real birthdays, names, schools, or other guessable facts.',
    privacyFeatures: ['Generated locally', 'Reduces social engineering risk'],
  },
  'password-strength-checker': {
    name: 'Password Strength Checker',
    description:
      'Check password length, character variety, weak patterns, and common password risks locally.',
    privacyFeatures: ['Local calculation', 'Password stays in browser'],
  },
  'password-reuse-risk-calculator': {
    name: 'Password Reuse Risk Calculator',
    description: 'Estimate how many accounts may be exposed when one reused password leaks.',
    privacyFeatures: ['Local calculation', 'No exact password needed'],
  },
  'account-priority-classifier': {
    name: 'Account Priority Classifier',
    description:
      'Decide which email, payment, social, cloud, and shopping accounts to protect first.',
    privacyFeatures: ['Local guidance', 'No login required'],
  },
  'account-security-checklist': {
    name: 'Account Security Checklist',
    description: 'Answer a few questions to review your current password and account habits.',
    privacyFeatures: ['Runs locally', 'No account access'],
  },
  'two-factor-auth-checklist': {
    name: 'Two-Factor Authentication Checklist',
    description:
      'Check whether your email, Apple ID, payment, and social accounts use reliable two-factor authentication.',
    checklist: [
      'Main email has two-factor authentication enabled',
      'Apple ID or phone system account has two-factor authentication enabled',
      'Payment, banking, and shopping accounts require login verification',
      'Recovery codes are stored offline, not only as screenshots',
      'Unknown signed-in devices have been removed',
      'SMS codes are never forwarded to anyone',
    ],
    privacyFeatures: ['Local checklist', 'No account authorization'],
  },
  'breach-response-checklist': {
    name: 'Password Breach Response Checklist',
    description:
      'Prioritize password changes, device sign-outs, two-factor authentication, and financial checks after a leak.',
    checklist: [
      'Change the main email password first',
      'Change payment, banking, and shopping account passwords',
      'Sign out unknown devices and old sessions',
      'Enable or reset two-factor authentication',
      'Review recent orders, transfers, and login alerts',
      'Replace reused passwords on other accounts',
    ],
    privacyFeatures: ['Local checklist', 'No breach database lookup'],
  },
  'apple-id-security-checklist': {
    name: 'Apple ID Security Checklist',
    description:
      'Review Apple ID password, trusted devices, recovery options, and purchase safety for iPhone users.',
    checklist: [
      'Apple ID uses a unique strong password',
      'Trusted phone number is still available',
      'Trusted device list has no unknown devices',
      'Two-factor authentication is enabled',
      'Recovery contact or recovery key is safely stored',
      'Subscriptions, payment methods, and purchase history have been reviewed',
    ],
    privacyFeatures: ['Local checklist', 'Built for iPhone users'],
  },
  'browser-password-risk-checker': {
    name: 'Browser Password Risk Check',
    description:
      'Review risks from browser-saved passwords, shared computers, synced accounts, and device locks.',
    checklist: [
      'Computers and phones use screen locks',
      'Browser sync account has two-factor authentication enabled',
      'Passwords are not saved on shared computers',
      'Unused saved website passwords are reviewed regularly',
      'Important accounts are not protected only by the browser',
      'Sync accounts are signed out before device repair, replacement, or handoff',
    ],
    privacyFeatures: ['Local check', 'Does not read browser data'],
  },
  'notes-password-risk-checker': {
    name: 'Notes Password Risk Check',
    description:
      'Check the risks of keeping passwords in notes, screenshots, chats, or plain text records.',
    checklist: [
      'Important passwords are not stored in plain notes',
      'Password screenshots are not kept in the photo library',
      'Complete passwords are not sent through chat apps',
      'The notes sync account has two-factor authentication enabled',
      'Important accounts have been moved to a dedicated password management method',
      'Old records are deleted only after safe backup is confirmed',
    ],
    privacyFeatures: ['Local self-check', 'Does not read notes'],
  },
  'password-manager-migration-checklist': {
    name: 'Password Manager Migration Checklist',
    description:
      'Move accounts from notes, browsers, and spreadsheets into a safer local password manager.',
    checklist: [
      'Organize core accounts such as email, payment, and social accounts first',
      'Generate unique strong passwords for core accounts',
      'Record account category, linked email, and recovery method',
      'Confirm the new password works before deleting old records',
      'Set a unique master password for the password manager',
      'Prepare an offline backup or recovery plan',
    ],
    privacyFeatures: ['Migration checklist', 'Completed locally'],
  },
  'bitcoin-seed-phrase-security-checklist': {
    name: 'Bitcoin Seed Phrase Security Checklist',
    description:
      'Check whether a seed phrase is offline, exposed in screenshots, cloud drives, or chats, and recovery-tested.',
    checklist: [
      'The seed phrase is stored only offline, not in screenshots, photos, or cloud drives',
      'The seed phrase has never been sent to anyone or entered into an unknown website',
      'At least one paper or metal backup exists',
      'Backup locations are protected from fire, water, and single-location loss',
      'You understand that a seed phrase usually controls the wallet',
      'A recovery drill has been tested with a small or empty wallet',
    ],
    privacyFeatures: ['Local checklist', 'No seed phrase input', 'No wallet generation'],
  },
  'seed-phrase-storage-risk-checker': {
    name: 'Seed Phrase Storage Risk Check',
    description:
      'Estimate exposure risk from screenshots, cloud sync, chat records, or single-location backups.',
    privacyFeatures: ['Local assessment', 'No seed phrase input', 'No network lookup'],
  },
  'bip39-mnemonic-explainer': {
    name: 'BIP39 Seed Phrase Explainer',
    description:
      'Learn how 12 or 24 words relate to wallet recovery, seeds, and why screenshots are unsafe.',
    privacyFeatures: ['Security education', 'No seed phrase input', 'No private key derivation'],
    warningTitle: 'Never enter a real seed phrase into random websites',
    warningBody:
      'A seed phrase can recover wallet control. This page is educational only and does not ask for seed phrases, generate addresses, private keys, or derivation paths.',
    sections: [
      {
        title: 'What BIP39 means',
        body: 'BIP39 describes a way to represent wallet seed material as words that are easier to write down. Common wallets use 12, 15, 18, 21, or 24 words for backups.',
      },
      {
        title: 'Why it is sensitive',
        body: 'A seed phrase is not a password hint. Anyone with the complete phrase can often recover and control the corresponding wallet in a compatible app.',
      },
      {
        title: 'Safer storage habits',
        body: 'Prefer offline paper or metal backups. Avoid screenshots, cloud drives, chat records, email drafts, and untrusted websites.',
      },
    ],
  },
  'seed-phrase-backup-checklist': {
    name: 'Seed Phrase Offline Backup Checklist',
    description:
      'Plan paper or metal backups, storage locations, recovery drills, and loss response.',
    checklist: [
      'Use handwritten paper or metal backup, not photos',
      'Verify every word spelling and order',
      'Keep at least two safe locations to avoid fire, water, or single-location loss',
      'Do not store the backup in the same place as the hardware wallet long term',
      'Practice recovery with an empty or small-value wallet',
      'Prepare clear inheritance instructions without exposing the seed phrase',
    ],
    privacyFeatures: ['Offline backup', 'Local checklist', 'No asset access'],
  },
  'test-seed-phrase-demo': {
    name: 'Test Seed Phrase Demo',
    description:
      'Show a public test sample to explain seed phrase format; for learning only and not for receiving or storing assets.',
    privacyFeatures: ['Public test sample', 'No wallet randomness', 'No copy button'],
    warningTitle: 'This is a public test sample',
    warningBody:
      'This phrase is from a common BIP39 test vector and is known publicly. Use it only to understand the format, never to receive, store, or protect assets.',
    demoPhrase:
      'abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon abandon about',
  },
}

function localizeTool(tool, locale = 'zh') {
  if (locale !== 'en') return tool

  const translation = toolTranslations[tool.slug] || {}
  return {
    ...tool,
    ...translation,
    href: `/en${tool.href}`,
    privacyFeatures: translation.privacyFeatures || tool.privacyFeatures,
    checklist: translation.checklist || tool.checklist,
  }
}

export function getSecurityToolCategories(locale = 'zh') {
  return categories.map((category) => {
    const translation = locale === 'en' ? categoryTranslations[category.id] : undefined

    return {
      ...category,
      ...translation,
      tools: securityTools
        .filter((tool) => tool.category === category.id)
        .map((tool) => localizeTool(tool, locale)),
    }
  })
}

export const securityToolCategories = getSecurityToolCategories('zh')

export const dynamicSecurityTools = securityTools.filter((tool) => tool.dynamic !== false)

export function getSecurityTool(slug, locale = 'zh') {
  const tool = securityTools.find((item) => item.slug === slug)
  return tool ? localizeTool(tool, locale) : undefined
}
