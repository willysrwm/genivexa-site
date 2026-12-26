import { useMemo } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { challenges } from '../data/challenges'
import { tools } from '../data/tools'
import { toolTranslations } from '../data/toolTranslations'

export default function ChallengeDetail() {
  const { challengeId } = useParams()
  const challenge = challenges.find(item => item.id === challengeId)

  const matchingTools = useMemo(() => {
    if (!challenge) return []
    return tools.filter(tool => challenge.categories.includes(tool.category)).slice(0, 9)
  }, [challenge])

  if (!challenge) return <Navigate to="/outils" replace />

  return (
    <main className="py-12 sm:py-16">
      <Helmet>
        <html lang="en" />
        <title>{challenge.title} | GeniVexa Tools</title>
        <meta name="description" content={challenge.shortDescription} />
      </Helmet>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="text-sm text-slate-500 mb-8">
          <Link to="/" className="hover:text-emerald-700">Home</Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <Link to="/outils" className="hover:text-emerald-700">Tools</Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <span className="text-slate-800 font-semibold" aria-current="page">{challenge.title}</span>
        </nav>

        <header className="relative overflow-hidden rounded-3xl bg-slate-950 px-6 py-12 sm:px-10 sm:py-16 text-white shadow-xl">
          <div className="absolute -right-12 -top-16 text-[13rem] leading-none opacity-[0.08]" aria-hidden="true">{challenge.icon}</div>
          <div className="relative max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-300 mb-4">Challenge {challenge.number} · Your Challenges. Our Solutions.</p>
            <div className="text-4xl mb-4" aria-hidden="true">{challenge.icon}</div>
            <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight">{challenge.title}</h1>
            <p className="mt-5 text-lg sm:text-xl leading-relaxed text-slate-200">{challenge.intro}</p>
            <Link to={`/solution-finder?challenge=${challenge.id}`} className="inline-flex mt-8 items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-slate-900 transition-colors hover:bg-cyan-100 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-300">
              Build a plan for this challenge <span aria-hidden="true">→</span>
            </Link>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-widest text-rose-600 mb-3">01 · Recognise the problem</p>
            <h2 className="text-2xl font-extrabold text-slate-900 mb-5">Common challenges</h2>
            <ul className="space-y-3">
              {challenge.painPoints.map(point => (
                <li key={point} className="flex gap-3 text-slate-700 leading-relaxed">
                  <span className="mt-1 text-rose-500" aria-hidden="true">●</span>{point}
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-6 sm:p-8 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 mb-3">02 · A practical route</p>
            <h2 className="text-2xl font-extrabold text-slate-900 mb-5">How to move forward</h2>
            <ol className="space-y-3">
              {challenge.approach.map((step, index) => (
                <li key={step} className="flex gap-3 text-slate-700 leading-relaxed">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-xs font-extrabold text-white">{index + 1}</span>{step}
                </li>
              ))}
            </ol>
          </section>
        </div>

        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-700 mb-3">03 · Choose with care</p>
          <h2 className="text-2xl font-extrabold text-slate-900 mb-5">What to check before choosing a tool</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {challenge.evaluate.map((item, index) => (
              <div key={item} className="flex gap-3 rounded-xl bg-slate-50 p-4">
                <span className="text-lg font-black text-emerald-600" aria-hidden="true">✓</span>
                <p className="text-sm leading-relaxed text-slate-700">{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-700">04 · Explore the directory</p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">Tools to investigate</h2>
              <p className="text-slate-600 mt-2 max-w-2xl">These are category matches from the GeniVexa directory, offered as research starting points — not a tested ranking or endorsement.</p>
            </div>
            <Link to="/outils" className="font-bold text-emerald-700 hover:text-emerald-900">Browse all tools →</Link>
          </div>

          {matchingTools.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {matchingTools.map(tool => {
                const translation = toolTranslations[tool.id]
                const description = translation?.[0] || tool.description
                return (
                  <article key={tool.id} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-lg">
                    <div className="flex items-start justify-between gap-3">
                      <span className="text-3xl" aria-hidden="true">{tool.icon}</span>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{tool.category}</span>
                    </div>
                    <h3 className="mt-4 text-lg font-extrabold text-slate-900">{tool.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 flex-grow">{description}</p>
                    <p className="mt-4 text-xs font-semibold text-amber-700">Directory match · Independent testing pending</p>
                    <a href={tool.affiliateLink} target="_blank" rel={tool.isAffiliate ? 'noopener noreferrer sponsored' : 'noopener noreferrer'} className="mt-4 inline-flex items-center justify-between border-t border-slate-100 pt-4 text-sm font-bold text-emerald-700 hover:text-emerald-900">
                      <span>{tool.isAffiliate ? 'Affiliate link · Visit provider' : 'Visit provider website'}</span><span aria-hidden="true">↗</span>
                    </a>
                  </article>
                )
              })}
            </div>
          ) : (
            <p className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-slate-600">There are no directory matches mapped to this challenge yet.</p>
          )}
          <p className="mt-5 text-xs leading-relaxed text-slate-500">Descriptions are editorial summaries, not independent product tests. Features, availability, data practices and pricing can change; confirm current details with each provider. Some links may earn GeniVexa a commission at no extra cost to you. Commercial relationships do not determine the order or evidence status of listings.</p>
        </section>

        <section className="mt-12 rounded-2xl bg-slate-900 p-7 sm:p-9 text-white">
          <h2 className="text-2xl font-extrabold">Want to compare all six challenge areas?</h2>
          <p className="mt-2 text-slate-300">Return to the overview and choose another path that fits what you need to solve.</p>
          <Link to="/solution-finder" className="inline-flex mt-5 rounded-xl bg-emerald-400 px-5 py-3 font-extrabold text-slate-950 hover:bg-emerald-300">Back to Solution Finder →</Link>
        </section>
      </div>
    </main>
  )
}
