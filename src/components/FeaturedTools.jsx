import { Link } from 'react-router-dom'
import { tools } from '../data/tools'

export default function FeaturedTools() {
  const featuredToolIds = [37, 51, 52]
  const featuredTools = featuredToolIds
    .map(id => tools.find(tool => tool.id === id))
    .filter(Boolean)

  if (featuredTools.length === 0) return null

  return (
    <section className="py-16 bg-gradient-to-br from-emerald-50 via-white to-cyan-50 border-y border-emerald-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block bg-emerald-100 text-emerald-800 font-bold px-4 py-2 rounded-full text-sm mb-4">
            TOOLS TO EXPLORE
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Useful tools for <span className="text-emerald-700">real business needs</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            A starting point for exploring automation, communication, and online business workflows. The right choice depends on your needs and budget.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredTools.map(tool => (
            <article
              key={tool.id}
              className="group relative bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-shadow duration-200 border border-emerald-100"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-cyan-100 rounded-2xl flex items-center justify-center mb-4">
                <span className="text-3xl" aria-hidden="true">{tool.icon}</span>
              </div>
              <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full">{tool.category}</span>
              <h3 className="text-xl font-bold text-gray-900 mt-3 mb-2">{tool.name}</h3>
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
                  className="bg-emerald-600 text-white font-bold px-4 py-2 rounded-xl hover:bg-emerald-700 transition-colors text-sm"
                >
                  Visit website →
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
    </section>
  )
}
