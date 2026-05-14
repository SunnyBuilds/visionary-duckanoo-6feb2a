import { Link } from '@tanstack/react-router'
import { Mountain, Menu, X } from 'lucide-react'
import { useState } from 'react'

const categories = [
  { label: 'Hiking', slug: 'Hiking' },
  { label: 'Camping', slug: 'Camping' },
  { label: 'Climbing', slug: 'Climbing' },
  { label: 'Water Sports', slug: 'Water Sports' },
  { label: 'Winter Sports', slug: 'Winter Sports' },
  { label: 'Gear Reviews', slug: 'Gear Reviews' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="bg-[#1b4332] text-white shadow-lg">
      {/* Top bar */}
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 no-underline group">
          <Mountain className="w-8 h-8 text-[#95d5b2]" />
          <div>
            <span className="block text-xl font-bold tracking-tight text-white">
              TrailBlaze Outdoors
            </span>
            <span className="block text-xs text-[#95d5b2] tracking-widest uppercase">
              Gear • Adventure • Nature
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              to="/category/$category"
              params={{ category: cat.slug }}
              className="text-sm text-[#d8f3dc] hover:text-white font-medium transition-colors no-underline"
            >
              {cat.label}
            </Link>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-1 text-[#95d5b2] hover:text-white"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#1b4332] border-t border-[#2d6a4f] px-4 pb-4">
          <nav className="flex flex-col gap-3 pt-3">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                to="/category/$category"
                params={{ category: cat.slug }}
                className="text-sm text-[#d8f3dc] hover:text-white font-medium no-underline"
                onClick={() => setMenuOpen(false)}
              >
                {cat.label}
              </Link>
            ))}
          </nav>
        </div>
      )}

      {/* Affiliate disclosure bar */}
      <div className="bg-[#2d6a4f] text-center py-1.5 px-4">
        <p className="text-xs text-[#b7e4c7]">
          This site contains Amazon affiliate links. We earn a small commission on purchases at no extra cost to you.
        </p>
      </div>
    </header>
  )
}
