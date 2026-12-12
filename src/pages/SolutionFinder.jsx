import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { tools } from '../data/tools'
import { toolTranslations } from '../data/toolTranslations'

const challenges = [
  {
    id: 'time',
    title: 'Save time and automate repetitive work',
    description: 'Reduce manual tasks, connect workflows and organise everyday work.',
    categories: ['Productivité', 'Automatisation'],
  },
  {
    id: 'customers',
    title: 'Find customers and improve sales',
    description: 'Explore options for outreach, customer relationships, marketing and visibility.',
    categories: ['Marketing & Vente', 'SEO & Contenu'],
  },
  {
    id: 'content',
    title: 'Create better content and visuals',
    description: 'Find options for writing, design, images, audio and video production.',
    categories: ['Rédaction IA', 'Design & Image', 'Vidéo & Audio'],
  },
  {
    id: 'research',
    title: 'Research, learn and understand information',
    description: 'Explore assistants and research tools for reading, analysis and knowledge work.',
    categories: ['Chatbots & Assistants', 'Éducation'],
  },
  {
    id: 'build',
    title: 'Build a website, app or digital product',
    description: 'Explore development and design tools that may support your project.',
    categories: ['Code & Développement', 'Design & Image'],
  },
  {
    id: 'operations',
    title: 'Manage business operations',
    description: 'Explore tools for planning, productivity, finance and connected workflows.',
    categories: ['Finance & Compta', 'Productivité', 'Automatisation'],
  },
]

export default function SolutionFinder() {
  const [selectedChallenge, setSelectedChallenge] = useState('time')
  const activeChallenge = challenges.find(item => item.id === selectedChallenge)

  const candidates = useMemo(() => {
    if (!activeChallenge) return []
    return tools
      .filter(tool => activeChallenge.categories.includes(tool.category))
      .slice(0, 6)
  }, [activeChallenge])

  return (
    <main className="py-12">
      <Helmet>
        <html lang="en" />
        <title>Guided Solution Finder | GeniVexa</title>
        <meta name="description" content="Choose a business challenge and explore relevant technology options with GeniVexa's transparent guided solution finder." />
      </Helmet>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center max-w-3xl mx-auto mb-10">
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-700 mb-3">Your Challenges. Our Solutions.</p>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">Find a starting point for your challenge</h1>
          <p className="text-gray-600 text-lg">
            Tell us what you are trying to achieve. We will show you relevant tools from our directory so you can investigate possible ways forward.
          </p>
        </header>

        <section aria-labelledby="finder-question" className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 sm:p-8">
          <h2 id="finder-question" className="text-xl font-bold text-gray-900 mb-2">What would you like to solve?</h2>
          <p className="text-sm text-gray-600 mb-6">Choose the challenge that best describes your current priority.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {challenges.map(challenge => (
              <button
                key={challenge.id}
                type="button"
                onClick={() => setSelectedChallenge(challenge.id)}
                aria-pressed={selectedChallenge === challenge.id}
                className={`text-left rounded-xl border-2 p-4 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 ${
                  selectedChallenge === challenge.id
                    ? 'border-emerald-600 bg-emerald-50'
                    : 'border-gray-200 hover:border-emerald-300 bg-white'
                }`}
              >
                <span className="block font-semibold text-gray-900 mb-1">{challenge.title}</span>
                <span className="block text-sm text-gray-600">{challenge.description}</span>
              </button>
            ))}
          </div>
        </section>

        <section aria-labelledby="candidate-heading" className="mt-10">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-5">
            <div>
              <p className="text-sm font-semibold text-emerald-700 uppercase tracking-wide">Your starting shortlist</p>
              <h2 id="candidate-heading" className="text-2xl font-bold text-gray-900 mt-1">Options to investigate</h2>
              <p className="text-sm text-gray-600 mt-1">{activeChallenge?.title}</p>
            </div>
            <Link to="/outils" className="text-sm font-semibold text-emerald-700 hover:text-emerald-800">
              Browse the full directory →
            </Link>
          </div>

          {candidates.length ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {candidates.map(tool => {
                const translation = toolTranslations[tool.id]
                const description = translation?.[0] || tool.description
                const features = translation?.[1] || tool.features || []
                return (
                  <article key={tool.id} className="bg-white rounded-xl border border-gray-200 p-5 flex flex-col shadow-sm">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <span className="text-2xl" aria-hidden="true">{tool.icon}</span>
                      <span className="text-xs font-medium rounded-full bg-gray-100 text-gray-600 px-3 py-1">{tool.category}</span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">{tool.name}</h3>
                    <p className="text-xs font-semibold text-amber-700 mt-2">Directory match · Independent testing pending</p>
                    <p className="text-sm text-gray-600 mt-2 flex-grow">{description}</p>
                    {features.length > 0 && (
                      <ul className="mt-4 flex flex-wrap gap-2" aria-label={`Listed features for ${tool.name}`}>
                        {features.slice(0, 3).map(feature => (
                          <li key={feature} className="text-xs rounded bg-gray-100 text-gray-600 px-2 py-1">{feature}</li>
                        ))}
                      </ul>
                    )}
                    <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
                      {tool.isAffiliate
                        ? <span className="text-xs text-gray-500">Affiliate link</span>
                        : <span className="text-xs text-gray-500">Provider website</span>}
                      <a
                        href={tool.affiliateLink}
                        target="_blank"
                        rel={tool.isAffiliate ? 'noopener noreferrer sponsored' : 'noopener noreferrer'}
                        className="text-sm font-semibold text-emerald-700 hover:text-emerald-900"
                      >
                        Visit provider ↗
                      </a>
                    </div>
                  </article>
                )
              })}
            </div>
          ) : (
            <p className="rounded-xl bg-gray-50 p-6 text-gray-600">No directory entries are currently mapped to this challenge. Please browse the full directory.</p>
          )}
        </section>

        <section aria-labelledby="evidence-heading" className="mt-10 rounded-xl bg-gray-50 border border-gray-200 p-5 sm:p-6">
          <h2 id="evidence-heading" className="font-bold text-gray-900 text-lg mb-2">Our evidence standard</h2>
          <p className="text-sm text-gray-600 mb-4">
            We distinguish discovery from evaluation. A tool only earns a tested or validated label after documented practical checks; commercial partnerships never buy a higher evidence status.
          </p>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <li className="rounded-lg bg-white border border-gray-200 p-3"><strong className="block text-gray-900">1. Listed</strong><span className="text-gray-600">Identified and recorded in our directory.</span></li>
            <li className="rounded-lg bg-white border border-gray-200 p-3"><strong className="block text-gray-900">2. Evaluated</strong><span className="text-gray-600">Features, pricing, terms and limitations reviewed.</span></li>
            <li className="rounded-lg bg-white border border-gray-200 p-3"><strong className="block text-gray-900">3. Tested</strong><span className="text-gray-600">Practical tests performed and documented under stated conditions.</span></li>
            <li className="rounded-lg bg-white border border-gray-200 p-3"><strong className="block text-gray-900">4. Validated</strong><span className="text-gray-600">Results checked against a defined use case and success criteria.</span></li>
          </ol>
          <p className="text-xs text-gray-500 mt-4">
            The entries shown above are preliminary directory matches. Independent testing has not yet been established for these listings. This finder is a guided category shortlist, not an AI diagnosis or a tested ranking. Verify current features, prices, availability, data practices and suitability with each provider.
          </p>
          <p className="text-xs text-gray-500 mt-2">
            Some links may earn GeniVexa a commission at no extra cost to you. Commercial relationships do not determine evidence status or shortlist placement.
          </p>
          <p className="text-sm mt-4">
            <Link to="/testing-methodology" className="font-semibold text-emerald-700 hover:text-emerald-900">
              Read our full testing methodology and evidence requirements →
            </Link>
          </p>
        </section>
      </div>
    </main>
  )
}
