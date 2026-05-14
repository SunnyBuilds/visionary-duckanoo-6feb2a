import { Link } from '@tanstack/react-router'
import { type Post } from 'content-collections'
import { Calendar, Tag, ArrowRight } from 'lucide-react'

const categoryColors: Record<string, string> = {
  Hiking: 'bg-emerald-100 text-emerald-800',
  Camping: 'bg-amber-100 text-amber-800',
  Climbing: 'bg-orange-100 text-orange-800',
  'Water Sports': 'bg-blue-100 text-blue-800',
  'Winter Sports': 'bg-sky-100 text-sky-800',
  'Gear Reviews': 'bg-purple-100 text-purple-800',
  'Beginners Guide': 'bg-teal-100 text-teal-800',
}

function CategoryBadge({ category }: { category: string }) {
  const color = categoryColors[category] ?? 'bg-gray-100 text-gray-700'
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${color}`}>
      <Tag className="w-3 h-3" />
      {category}
    </span>
  )
}

function PostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  return (
    <Link
      to="/posts/$slug"
      params={{ slug: post.slug }}
      className="group block no-underline"
    >
      <article
        className={`bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md hover:border-emerald-200 transition-all duration-200 ${featured ? 'flex flex-col md:flex-row' : ''}`}
      >
        {/* Image placeholder */}
        <div
          className={`bg-gradient-to-br from-[#2d6a4f] to-[#52b788] flex items-center justify-center ${featured ? 'md:w-2/5 min-h-[220px]' : 'h-48'}`}
        >
          <span className="text-6xl select-none">{getCategoryEmoji(post.categories[0])}</span>
        </div>

        <div className={`p-6 flex flex-col ${featured ? 'flex-1 justify-between' : ''}`}>
          <div>
            <div className="flex flex-wrap gap-2 mb-3">
              {post.categories.map((cat) => (
                <CategoryBadge key={cat} category={cat} />
              ))}
            </div>

            <h2 className={`font-bold text-gray-900 group-hover:text-[#2d6a4f] transition-colors leading-snug mb-2 ${featured ? 'text-2xl' : 'text-lg'}`}>
              {post.title}
            </h2>

            <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
              {post.summary}
            </p>
          </div>

          <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
            <span className="flex items-center gap-1.5 text-xs text-gray-400">
              <Calendar className="w-3.5 h-3.5" />
              {formatDate(post.date)}
            </span>
            <span className="flex items-center gap-1 text-sm font-semibold text-[#2d6a4f] group-hover:gap-2 transition-all">
              Read more <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </div>
      </article>
    </Link>
  )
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

export default function BlogPosts({
  title,
  posts,
  showHero = false,
}: {
  title: string
  posts: Post[]
  showHero?: boolean
}) {
  const featuredPosts = posts.filter((p) => p.featured)
  const regularPosts = posts.filter((p) => !p.featured)

  return (
    <div>
      {showHero && (
        <section className="bg-gradient-to-b from-[#1b4332] to-[#2d6a4f] text-white py-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              Gear Up for Your Next Adventure
            </h1>
            <p className="text-lg md:text-xl text-[#b7e4c7] max-w-2xl mx-auto">
              Expert gear reviews, trail guides, and outdoor tips to fuel your passion for the outdoors.
              All tested in the field, honestly reviewed.
            </p>
          </div>
        </section>
      )}

      <div className="max-w-6xl mx-auto px-4 py-10">
        {!showHero && (
          <h1 className="text-3xl font-bold text-gray-900 mb-8">{title}</h1>
        )}

        {showHero && featuredPosts.length > 0 && (
          <section className="mb-12">
            <h2 className="text-xl font-bold text-gray-700 mb-5 uppercase tracking-wide text-sm">
              ⭐ Featured Posts
            </h2>
            <div className="space-y-6">
              {featuredPosts.map((post) => (
                <PostCard key={post._meta.path} post={post} featured />
              ))}
            </div>
          </section>
        )}

        {showHero && regularPosts.length > 0 && (
          <section>
            <h2 className="text-xl font-bold text-gray-700 mb-5 uppercase tracking-wide text-sm">
              🌿 Latest Articles
            </h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {regularPosts.map((post) => (
                <PostCard key={post._meta.path} post={post} />
              ))}
            </div>
          </section>
        )}

        {!showHero && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post._meta.path} post={post} />
            ))}
          </div>
        )}

        {posts.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            <span className="text-5xl block mb-4">🌲</span>
            <p className="text-lg">No posts found in this category yet.</p>
          </div>
        )}
      </div>
    </div>
  )
}
