import Link from '@/components/Link'
import { genPageMetadata } from 'app/seo'
import { allBlogs } from 'contentlayer/generated'
import { allCoreContent, sortPosts } from 'pliny/utils/contentlayer'
import { formatDate } from 'pliny/utils/formatDate'

export const metadata = genPageMetadata({
  title: 'Password Security Articles',
  description:
    'English articles about offline password managers, local password storage, and safer ways to manage passwords on iPhone.',
  path: '/en/blog',
  locale: 'en_US',
})

export default function EnglishBlogPage() {
  const posts = allCoreContent(
    sortPosts(allBlogs.filter((post) => post.path.startsWith('en/blog/')))
  )

  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
            Password Security Articles
          </h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Practical guides for people who prefer local, offline password management.
          </p>
        </div>

        <ul className="divide-y divide-gray-200 dark:divide-gray-800">
          {posts.map((post) => (
            <li key={post.path} className="py-8">
              <article>
                <time className="text-sm text-gray-500 dark:text-gray-400" dateTime={post.date}>
                  {formatDate(post.date, 'en-US')}
                </time>
                <h2 className="mt-3 text-2xl font-bold tracking-tight">
                  <Link href={`/${post.path}`} className="text-gray-900 dark:text-gray-100">
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-3 text-gray-600 dark:text-gray-400">{post.summary}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
