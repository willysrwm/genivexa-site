import { Link } from 'react-router-dom'
import { tools } from '../data/tools'

export default function FeaturedTools() {
  const featuredToolIds = [37, 51, 52]
  const featuredTools = featuredToolIds
    .map(id => tools.find(tool => tool.id === id))
    .filter(Boolean)

  if (featuredTools.length === 0) return null

  return (
    <section className="featured-tools-section py-16 bg-gradient-to-br from-emerald-50 via-white to-cyan-50 border-y-2 border-emerald-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold px-4 py-2 rounded-full text-sm mb-4 animate-pulse">
            💎 FEATURED PICKS
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Useful tools for <span className="text-emerald-700">real business needs</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            A starting point for exploring automation, communication, and online business workflows. The right choice depends on your needs and budget.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredTools.map((tool, index) => (
            <article
              key={tool.id}
              className="featured-tool-card group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-emerald-300 hover:border-emerald-500"
              style={{ animationDelay: `${index * 0.3}s` }}
            >
              <span className="absolute -top-3 -right-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-extrabold tracking-wide px-3 py-1.5 rounded-full shadow-lg featured-tool-badge">
                ⭐ FEATURED {String(index + 1).padStart(2, '0')}
              </span>

              <div className="featured-tool-icon w-16 h-16 bg-gradient-to-br from-emerald-100 to-cyan-100 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <span className="text-3xl" aria-hidden="true">{tool.icon}</span>
              </div>

              <span className="text-xs font-semibold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">{tool.category}</span>
              <h3 className="text-xl font-bold text-gray-900 mt-3 mb-2 group-hover:text-emerald-700 transition-colors">{tool.name}</h3>
              <p className="text-gray-600 text-sm mb-4 min-h-12">{tool.description}</p>

              <div className="flex flex-wrap gap-2 mb-5">
                {tool.features.slice(0, 2).map(feature => (
                  <span key={feature} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">{feature}</span>
                ))}
              </div>

              <div className="flex items-center justify-between gap-3 pt-4 border-t border-gray-100">
                <span className="text-sm font-semibold text-emerald-700">{tool.pricing}</span>
                <a
                  href={tool.affiliateLink}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-bold px-4 py-2 rounded-xl hover:shadow-lg transition-all transform hover:scale-105 text-sm"
                >
                  Visit provider →
                </a>
              </div>
              {tool.isAffiliate && (
                <p className="text-xs text-gray-500 mt-3">
                  Affiliate link: GeniVexa may earn a commission at no extra cost to you.
                </p>
              )}
            </article>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/outils" className="inline-block text-emerald-700 hover:text-emerald-800 font-bold">
            Explore all available tools →
          </Link>
        </div>
      </div>

      <style>{`
        @keyframes featuredToolGlow {
          from { box-shadow: 0 10px 25px rgba(16, 185, 129, 0.18); }
          to { box-shadow: 0 12px 36px rgba(6, 182, 212, 0.32); }
        }
        .featured-tool-card { animation: featuredToolGlow 2.8s ease-in-out infinite alternate; }
        .featured-tool-badge { animation: featuredBadgeFloat 2.4s ease-in-out infinite; }
        @keyframes featuredBadgeFloat {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-3px) rotate(-2deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          .featured-tool-card, .featured-tool-badge { animation: none !important; }
          .featured-tool-card { transition: none !important; }
        }
      `}</style>
    </section>
  )
}
