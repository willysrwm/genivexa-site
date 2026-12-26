import { Link } from 'react-router-dom'
import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import ToolCard from '../components/ToolCard'
import ChallengeCards from '../components/ChallengeCards'
import { tools } from '../data/tools'
import { toolTranslations } from '../data/toolTranslations'

const categoryLabels = {
  Tous: 'All categories',
  'Code & Développement': 'Code & development',
  'Design & Image': 'Design & images',
  'Vidéo & Audio': 'Video & audio',
  'Chatbots & Assistants': 'AI assistants',
  'Marketing & Vente': 'Marketing & sales',
  'Rédaction IA': 'AI writing',
  Productivité: 'Productivity',
  'SEO & Contenu': 'SEO & content',
  Automatisation: 'Automation',
  'Finance & Compta': 'Finance & accounting',
  Éducation: 'Learning',
}

export default function Tools() {
  const [selectedCategory, setSelectedCategory] = useState('Tous')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortOrder, setSortOrder] = useState('default')

  const categories = ['Tous', ...new Set(tools.map(tool => tool.category))]
  let filteredTools = tools

  if (selectedCategory !== 'Tous') {
    filteredTools = filteredTools.filter(tool => tool.category === selectedCategory)
  }

  if (searchQuery.trim()) {
    const query = searchQuery.toLowerCase().trim()
    filteredTools = filteredTools.filter(tool => {
      const translation = toolTranslations[tool.id]
      const description = translation?.[0] || tool.description
      const features = translation?.[1] || tool.features
      return tool.name.toLowerCase().includes(query) ||
        description.toLowerCase().includes(query) ||
        features.some(feature => feature.toLowerCase().includes(query))
    })
  }

  if (sortOrder === 'az') filteredTools = [...filteredTools].sort((a, b) => a.name.localeCompare(b.name))
  if (sortOrder === 'za') filteredTools = [...filteredTools].sort((a, b) => b.name.localeCompare(a.name))

  const clearFilters = () => {
    setSearchQuery('')
    setSelectedCategory('Tous')
    setSortOrder('default')
  }

  return (
    <div className="py-12">
      <Helmet>
        <html lang="en" />
        <title>Find tools for your business challenges | GeniVexa</title>
        <meta name="description" content="Start with the challenge you want to solve. Explore practical guides and tools for productivity, customer growth, content, research, digital products and business operations." />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary-600 mb-3">Your Challenges. Our Solutions.</p>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What are you trying to solve?</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Start with your goal, not a product name. Explore a dedicated guide for your challenge, then compare relevant options and decide what deserves a closer look.
          </p>
        </div>

        <div className="mb-10 rounded-2xl border border-emerald-200 bg-emerald-50/70 px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <p className="font-bold text-slate-900">Not sure where to start?</p>
            <p className="text-sm text-slate-600">See how the GeniVexa Solution Finder helps you compare approaches before choosing a tool.</p>
          </div>
          <Link to="/solution-finder" className="inline-flex shrink-0 items-center font-bold text-emerald-800 hover:text-emerald-950">How the Solution Finder works →</Link>
        </div>

        <section aria-labelledby="challenge-heading" className="mb-12">
          <div className="text-center mb-6">
            <h2 id="challenge-heading" className="text-2xl sm:text-3xl font-extrabold text-gray-900">Choose your challenge</h2>
            <p className="mt-2 text-gray-600 max-w-2xl mx-auto">Each path opens a more detailed guide with common problems, practical steps, decision criteria and relevant tools to investigate.</p>
          </div>
          <ChallengeCards />
        </section>

        <section aria-labelledby="directory-heading" className="border-t border-gray-200 pt-10">
          <div className="text-center mb-7">
            <h2 id="directory-heading" className="text-2xl font-bold text-gray-900">Or browse the full tool directory</h2>
            <p className="text-gray-600 mt-2">Search and filter the directory when you already have a category or tool in mind.</p>
          </div>

          <div className="mb-8 flex flex-col md:flex-row gap-4 max-w-3xl mx-auto">
            <div className="flex-grow relative">
              <input
                type="text"
                placeholder="Search by tool, feature or keyword…"
                value={searchQuery}
                onChange={event => setSearchQuery(event.target.value)}
                aria-label="Search tools, features and keywords"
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
              <option value="default">Default order</option>
              <option value="az">Name (A to Z)</option>
              <option value="za">Name (Z to A)</option>
            </select>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-8" aria-label="Filter by category">
            {categories.map(category => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={selectedCategory === category}
                className={`px-4 py-2 rounded-full font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {categoryLabels[category] || category}
              </button>
            ))}
          </div>

          <p className="text-center text-sm text-gray-500 mb-6" aria-live="polite">
            {filteredTools.length} {filteredTools.length === 1 ? 'tool' : 'tools'} found
          </p>

          {filteredTools.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTools.map(tool => <ToolCard key={tool.id} tool={tool} />)}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-2xl text-gray-400 mb-2" aria-hidden="true">🔎</p>
              <p className="text-gray-600 font-medium">No tools match your current filters.</p>
              <button type="button" onClick={clearFilters} className="mt-4 text-primary-600 hover:text-primary-700 font-semibold">
                Clear filters
              </button>
            </div>
          )}
        </section>

        <p className="text-xs text-gray-500 text-center max-w-3xl mx-auto mt-10">
          Listings are starting points for research, not endorsements. Descriptions are editorial summaries, not independent product tests. Features, availability and pricing can change; displayed prices are unverified reference figures and must be confirmed with each provider. Some links may earn GeniVexa a commission at no extra cost to you.
        </p>
      </div>
    </div>
  )
}
