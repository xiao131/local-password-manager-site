import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFileSync } from 'node:child_process'

const failures = []
const warnings = []

function fail(message) {
  failures.push(message)
}

function warn(message) {
  warnings.push(message)
}

function getGitRemote() {
  try {
    return execFileSync('git', ['remote', '-v'], { encoding: 'utf8' })
  } catch {
    return ''
  }
}

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
const nodeMajor = Number.parseInt(process.versions.node.split('.')[0], 10)

if (nodeMajor < 22 || nodeMajor >= 25) {
  fail(`Use Node.js >=22 <25 for deployment checks. Current version: ${process.versions.node}.`)
}

if (!siteUrl) {
  fail('Set NEXT_PUBLIC_SITE_URL to the production domain before deployment.')
} else if (!siteUrl.startsWith('https://')) {
  fail('NEXT_PUBLIC_SITE_URL must use https:// for production.')
}

const remote = getGitRemote()
if (!remote) {
  warn('No git remote detected.')
} else if (remote.includes('timlrx/tailwind-nextjs-starter-blog')) {
  fail('Git remote still points to the starter template repository.')
}

const vercelAuthPath = path.join(os.homedir(), '.vercel', 'auth.json')
if (!process.env.VERCEL_TOKEN && !fs.existsSync(vercelAuthPath)) {
  fail('No VERCEL_TOKEN or local Vercel login found. Run vercel login or configure VERCEL_TOKEN.')
}

for (const [name, label] of [
  ['NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION', 'Google Search Console'],
  ['NEXT_PUBLIC_BING_SITE_VERIFICATION', 'Bing Webmaster Tools'],
  ['NEXT_PUBLIC_BAIDU_SITE_VERIFICATION', 'Baidu Webmaster Tools'],
]) {
  if (!process.env[name]) {
    warn(`${label} verification token is not set. You can still deploy, but verification meta will be absent.`)
  }
}

for (const message of warnings) {
  console.warn(`Warning: ${message}`)
}

if (failures.length > 0) {
  console.error('Deployment readiness checks failed:')
  for (const failure of failures) {
    console.error(`- ${failure}`)
  }
  process.exit(1)
}

console.log('Deployment readiness checks passed.')
