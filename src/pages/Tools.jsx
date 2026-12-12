import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import ToolCard from '../components/ToolCard'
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

const problemAreas = [
  {
    id: 'time',
    title: 'Save time & automate work',
    description: 'Reduce repetitive tasks and make everyday work more efficient.',
    categories: ['Productivité', 'Automatisation'],
  },
  {
    id: 'customers',
    title: 'Find & convert customers',
    description: 'Explore options for marketing, outreach, search visibility and sales.',
    categories: ['Marketing & Vente', 'SEO & Contenu'],
  },
  {
    id: 'content',
    title: 'Create content & visuals',
    description: 'Discover tools for writing, design, images, video and audio.',
    categories: ['Rédaction IA', 'Design & Image', 'Vidéo & Audio'],
  },
  {
    id: 'research',
    title: 'Research & understand information',
    description: 'Explore assistants and learning tools for research and knowledge work.',
    categories: ['Chatbots & Assistants', 'Éducation'],
  },
  {
    id: 'build',
    title: 'Build digital products',
    description: 'Find development and design tools for turning ideas into digital products.',
    categories: ['Code & Développement', 'Design & Image'],
  },
  {
    id: 'operations',
    title: 'Manage business operations',
    description: 'Explore tools for finance, planning, project work and connected workflows.',
    categories: ['Finance & Compta', 'Productivité', 'Automatisation'],
  },
]

export default function Tools() {
  const [selectedProblem, setSelectedProblem] = useState('all')
  const [selectedCategory, setSelectedCategory] = useState('Tous')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortOrder, setSortOrder] = useState('default')

  const categories = ['Tous', ...new Set(tools.map(tool => tool.category))]
  const activeProblem = problemAreas.find(problem => problem.id === selectedProblem)

  let filteredTools = tools

  if (activeProblem) {
    filteredTools = filteredTools.filter(tool => activeProblem.categories.includes(tool.category))
  }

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

  const chooseProblem = problemId => {
    setSelectedProblem(problemId)
    setSelectedCategory('Tous')
  }

  const chooseCategory = category => {
    setSelectedCategory(category)
    setSelectedProblem('all')
  }

  const clearFilters = () => {
    setSearchQuery('')
    setSelectedCategory('Tous')
    setSelectedProblem('all')
  }

  return (
    <div className="py-12">
      <Helmet>
        <html lang="en" />
        <title>Find tools for your business challenges | GeniVexa</title>
        <meta name="description" content="Start with the challenge you want to solve. Explore tools for productivity, customer growth, content, research, digital products and business operations." />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary-600 mb-3">Your Challenges. Our Solutions.</p>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What are you trying to solve?</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Start with your goal, not a product name. Explore relevant options, compare what they offer and decide what deserves a closer look.
          </p>
        </div>

        <section aria-labelledby="challenge-heading" className="mb-10">
          <h2 id="challenge-heading" className="text-xl font-bold text-gray-900 text-center mb-5">Choose your challenge</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {problemAreas.map(problem => (
              <button
                key={problem.id}
                type="button"
                onClick={() => chooseProblem(problem.id)}
                aria-pressed={selectedProblem === problem.id}
                className={`text-left p-5 rounded-xl border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 ${
                  selectedProblem === problem.id
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 bg-white hover:border-primary-300'
                }`}
              >
                <span className="block font-bold text-gray-900 mb-2">{problem.title}</span>
                <span className="block text-sm text-gray-600">{problem.description}</span>
              </button>
            ))}
          </div>
          {activeProblem && (
            <div className="text-center mt-4">
              <button type="button" onClick={() => chooseProblem('all')} className="text-sm font-semibold text-primary-600 hover:text-primary-700">
                Show all challenges
              </button>
            </div>
          )}
        </section>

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
              onClick={() => chooseCategory(category)}
              aria-pressed={selectedCategory === category && selectedProblem === 'all'}
              className={`px-4 py-2 rounded-full font-medium transition-colors ${
                selectedCategory === category && selectedProblem === 'all'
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
          {activeProblem ? ` for “${activeProblem.title}”` : ''}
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

        <p className="text-xs text-gray-500 text-center max-w-3xl mx-auto mt-10">
          Listings are starting points for research, not endorsements. Descriptions are editorial summaries, not independent product tests. Features, availability and pricing can change; displayed prices are unverified reference figures and must be confirmed with each provider. Some links may earn GeniVexa a commission at no extra cost to you.
        </p>
      </div>
    </div>
  )
}
