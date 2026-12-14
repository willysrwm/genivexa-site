import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import ChallengeCards from '../components/ChallengeCards'

export default function SolutionFinder() {
  return (
    <main className="py-12 sm:py-16">
      <Helmet>
        <html lang="en" />
        <title>Guided Solution Finder | GeniVexa</title>
        <meta name="description" content="Choose a business challenge and open a practical guide with steps, decision criteria and relevant technology options." />
      </Helmet>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center max-w-3xl mx-auto mb-10">
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-700 mb-3">Your Challenges. Our Solutions.</p>
          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">Find a starting point for your challenge</h1>
          <p className="text-gray-600 text-lg leading-relaxed">
            Tell us what you are trying to achieve. Choose one of the six challenge areas to open a dedicated guide, understand your options and explore relevant tools.
          </p>
        </header>

        <section aria-labelledby="finder-question" className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-emerald-50/60 to-cyan-50/70 p-5 sm:p-9 shadow-sm">
          <div className="text-center mb-7">
            <span className="inline-flex rounded-full bg-emerald-100 px-4 py-2 text-xs font-extrabold uppercase tracking-widest text-emerald-800">Start with your goal</span>
            <h2 id="finder-question" className="mt-4 text-2xl sm:text-3xl font-extrabold text-slate-900">What would you like to solve?</h2>
            <p className="mt-2 text-slate-600 max-w-2xl mx-auto">Choose the description closest to your current priority. Each card opens its own detailed solution journey.</p>
          </div>
          <ChallengeCards compact />
        </section>

        <section className="mt-10 rounded-2xl bg-slate-950 p-7 sm:p-9 text-center text-white">
          <h2 className="text-2xl font-extrabold">Already know what kind of tool you need?</h2>
          <p className="mt-2 text-slate-300">You can also search, filter and browse the complete directory directly.</p>
          <Link to="/outils" className="inline-flex mt-5 rounded-xl bg-emerald-400 px-5 py-3 font-extrabold text-slate-950 transition-colors hover:bg-emerald-300">Browse the full directory →</Link>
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
            The tools currently shown on challenge pages are preliminary directory matches. Independent testing has not yet been established for these listings. The finder is a guided set of research paths, not an AI diagnosis or tested ranking. Verify current features, prices, availability, data practices and suitability with each provider.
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
