import { Link } from '@tanstack/react-router'
import { Mountain } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[#1b4332] text-[#b7e4c7] mt-16">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Mountain className="w-6 h-6 text-[#95d5b2]" />
              <span className="font-bold text-white text-lg">TrailBlaze Outdoors</span>
            </div>
            <p className="text-sm leading-relaxed">
              Honest gear reviews and outdoor adventure guides to help you explore the wild with confidence.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Categories</h4>
            <ul className="space-y-2 text-sm">
              {['Hiking', 'Camping', 'Climbing', 'Water Sports', 'Winter Sports', 'Gear Reviews'].map((cat) => (
                <li key={cat}>
                  <Link
                    to="/category/$category"
                    params={{ category: cat }}
                    className="hover:text-white transition-colors no-underline"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Disclosure</h4>
            <p className="text-sm leading-relaxed">
              TrailBlaze Outdoors is a participant in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com.
            </p>
          </div>
        </div>

        <div className="border-t border-[#2d6a4f] mt-8 pt-6 text-center text-xs text-[#74c69d]">
          © {new Date().getFullYear()} TrailBlaze Outdoors. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
