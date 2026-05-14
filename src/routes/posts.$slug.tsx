import { createFileRoute, Link } from '@tanstack/react-router'
import { marked } from 'marked'
import { allPosts } from 'content-collections'
import { Calendar, Tag, ArrowLeft, ShoppingCart } from 'lucide-react'

export const Route = createFileRoute('/posts/$slug')({
  loader: async ({ params }) => {
    const post = allPosts.find((post) => post.slug === params.slug)
    if (!post) {
      throw new Error('Post not found')
    }
    // Get related posts (same category, excluding current)
    const related = allPosts
      .filter(
        (p) =>
          p.slug !== post.slug &&
          p.categories.some((c) => post.categories.includes(c)),
      )
      .slice(0, 3)
    return { post, related }
  },
  component: RouteComponent,
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.post.title} — TrailBlaze Outdoors` },
          { name: 'description', content: loaderData.post.summary },
        ]
      : [],
  }),
})

const categoryColors: Record<string, string> = {
  Hiking: 'bg-emerald-100 text-emerald-800',
  Camping: 'bg-amber-100 text-amber-800',
  Climbing: 'bg-orange-100 text-orange-800',
  'Water Sports': 'bg-blue-100 text-blue-800',
  'Winter Sports': 'bg-sky-100 text-sky-800',
  'Gear Reviews': 'bg-purple-100 text-purple-800',
  'Beginners Guide': 'bg-teal-100 text-teal-800',
}

function getCategoryEmoji(category?: string): string {
  const emojis: Record<string, string> = {
    Hiking: '🥾',
    Camping: '⛺',
    Climbing: '🧗',
    'Water Sports': '🛶',
    'Winter Sports': '❄️',
    'Gear Reviews': '🎒',
    'Beginners Guide': '📖',
    General: '🌲',
  }
  return emojis[category ?? 'General'] ?? '🌲'
}

function formatDate(dateStr: string): string {
  try {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  } catch {
    return dateStr
  }
}

function RouteComponent() {
  const { post, related } = Route.useLoaderData()

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex gap-8 flex-col lg:flex-row">
        {/* Main content */}
        <article className="flex-1 min-w-0">
          {/* Back link */}
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm text-[#2d6a4f] hover:text-[#1b4332] font-medium mb-6 no-underline"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to all posts
          </Link>

          {/* Hero image */}
          <div className="bg-gradient-to-br from-[#2d6a4f] to-[#52b788] rounded-2xl h-52 flex items-center justify-center mb-8">
            <span className="text-8xl">{getCategoryEmoji(post.categories[0])}</span>
          </div>

          {/* Categories */}
          <div className="flex flex-wrap gap-2 mb-4">
            {post.categories.map((cat) => {
              const color = categoryColors[cat] ?? 'bg-gray-100 text-gray-700'
              return (
                <Link
                  key={cat}
                  to="/category/$category"
                  params={{ category: cat }}
                  className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full no-underline ${color}`}
                >
                  <Tag className="w-3 h-3" />
                  {cat}
                </Link>
              )
            })}
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-3">
            {post.title}
          </h1>

          {/* Meta */}
          <div className="flex items-center gap-4 text-sm text-gray-500 mb-6 pb-6 border-b border-gray-200">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {formatDate(post.date)}
            </span>
          </div>

          {/* Summary */}
          <p className="text-lg text-gray-600 leading-relaxed mb-8 font-medium">
            {post.summary}
          </p>

          {/* Affiliate banner */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8 flex items-start gap-3">
            <ShoppingCart className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-amber-800">
              <strong>Affiliate Disclosure:</strong> This article contains Amazon affiliate links. When you click and purchase through these links, we may earn a small commission at no extra cost to you. We only recommend gear we genuinely believe in.
            </p>
          </div>

          {/* Post content */}
          <div
            className="prose max-w-none"
            dangerouslySetInnerHTML={{ __html: marked(post.content) as string }}
          />
        </article>

        {/* Sidebar */}
        <aside className="lg:w-72 flex-shrink-0">
          <div className="sticky top-6 space-y-6">
            {/* Quick buy box */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
              <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wide mb-3">
                🛒 Shop This Post
              </h3>
              <p className="text-xs text-gray-500 mb-3">
                All product links open on Amazon. We earn a commission on qualifying purchases.
              </p>
              <a
                href="https://www.amazon.com?tag=YOURTAG-20"
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="block w-full bg-[#ff9900] hover:bg-[#e88900] text-white text-center text-sm font-bold py-2.5 rounded-lg transition-colors no-underline"
              >
                Browse Amazon Outdoors →
              </a>
            </div>

            {/* Related posts */}
            {related.length > 0 && (
              <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
                <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wide mb-4">
                  Related Posts
                </h3>
                <div className="space-y-4">
                  {related.map((rel) => (
                    <Link
                      key={rel._meta.path}
                      to="/posts/$slug"
                      params={{ slug: rel.slug }}
                      className="block group no-underline"
                    >
                      <h4 className="text-sm font-semibold text-gray-800 group-hover:text-[#2d6a4f] transition-colors leading-snug">
                        {rel.title}
                      </h4>
                      <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                        {rel.summary}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Newsletter callout */}
            <div className="bg-[#1b4332] text-white rounded-2xl p-5">
              <h3 className="font-bold text-base mb-2">🏕️ Get Trail Tips</h3>
              <p className="text-sm text-[#b7e4c7] mb-3">
                Join our community for weekly gear reviews and adventure inspiration.
              </p>
              <a
                href="/"
                className="block w-full bg-[#52b788] hover:bg-[#74c69d] text-white text-center text-sm font-bold py-2.5 rounded-lg transition-colors no-underline"
              >
                Explore All Posts
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
