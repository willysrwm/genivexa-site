import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import ToolCard from '../components/ToolCard'
import { tools } from '../data/tools'

const categoryLabels = {
  Tous: 'All categories',
  Automatisation: 'Automation',
  Productivité: 'Productivity',
  Création: 'Content creation',
  'Création de contenu': 'Content creation',
  Gestion: 'Management',
  Marketing: 'Marketing',
  Communication: 'Communication',
  Design: 'Design',
  Vidéo: 'Video',
  Audio: 'Audio',
  SEO: 'SEO',
  'Réseaux sociaux': 'Social media',
}

export default function Tools() {
  const [selectedCategory, setSelectedCategory] = useState('Tous')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortOrder, setSortOrder] = useState('default')
  const categories = ['Tous', ...new Set(tools.map(tool => tool.category))]

  let filteredTools = selectedCategory === 'Tous'
    ? tools
    : tools.filter(tool => tool.category === selectedCategory)

  if (searchQuery.trim()) {
    filteredTools = filteredTools.filter(tool =>
      tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }

  if (sortOrder === 'az') filteredTools = [...filteredTools].sort((a, b) => a.name.localeCompare(b.name))
  if (sortOrder === 'za') filteredTools = [...filteredTools].sort((a, b) => b.name.localeCompare(a.name))

  return (
    <div className="py-12">
      <Helmet>
        <html lang="en" />
        <title>Explore practical AI and business tools | GeniVexa</title>
        <meta name="description" content="Explore tools for productivity, content creation, marketing, and automation. Compare features and pricing to find options that fit your needs." />
      </Helmet>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Explore tools & solutions</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Compare available tools, understand what they offer, and explore options for your specific business needs.
          </p>
        </div>

        <div className="mb-8 flex flex-col md:flex-row gap-4 max-w-3xl mx-auto">
          <div className="flex-grow relative">
            <input
              type="text"
              placeholder="Search by tool name or description…"
              value={searchQuery}
              onChange={event => setSearchQuery(event.target.value)}
              aria-label="Search tools"
              className="w-full px-5 py-3 pl-12 rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:outline-none transition-colors text-gray-800"
            />
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" aria-hidden="true">🔍</span>
            {searchQuery && (
              <button type="button" onClick={() => setSearchQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600" aria-label="Clear search">
                ✕
              </button>
            )}
          </div>
          <select
            value={sortOrder}
            onChange={event => setSortOrder(event.target.value)}
            aria-label="Sort tools"
            className="px-5 py-3 rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:outline-none transition-colors bg-white font-medium"
          >
            <option value="default">Recommended order</option>
            <option value="az">Name (A to Z)</option>
            <option value="za">Name (Z to A)</option>
          </select>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-10" aria-label="Filter by category">
          {categories.map(category => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              aria-pressed={selectedCategory === category}
              className={`px-5 py-2 rounded-full font-medium transition-colors ${
                selectedCategory === category ? 'bg-primary-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {categoryLabels[category] || category}
            </button>
          ))}
        </div>

        <p className="text-center text-sm text-gray-500 mb-6" aria-live="polite">
          {filteredTools.length} {filteredTools.length === 1 ? 'tool found' : 'tools found'}
        </p>

        {filteredTools.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTools.map(tool => <ToolCard key={tool.id} tool={tool} />)}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-2xl text-gray-400 mb-2">😔</p>
            <p className="text-gray-600 font-medium">No tools match “{searchQuery}”.</p>
            <button
              type="button"
              onClick={() => { setSearchQuery(''); setSelectedCategory('Tous') }}
              className="mt-4 text-primary-600 hover:text-primary-700 font-semibold"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
