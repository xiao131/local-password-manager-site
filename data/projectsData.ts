interface Project {
  title: string
  description: string
  href?: string
  imgSrc?: string
}

const projectsData: Project[] = [
  {
    title: '密码生成器',
    description: '在浏览器本地生成高强度随机密码，支持自定义长度、字符类型，使用 crypto.getRandomValues() 安全生成。',
    href: '/tools/password-generator',
  },
  {
    title: '密码强度检测',
    description: '在前端本地检测密码强度，评估长度、字符复杂度和常见弱密码模式。不会上传你的密码。',
    href: '/tools/password-strength-checker',
  },
  {
    title: '账号安全自测清单',
    description: '通过简单的问卷评估你的账号安全等级，获取针对性的安全建议。',
    href: '/tools/account-security-checklist',
  },
]

export default projectsData
