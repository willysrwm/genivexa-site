import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

export default function SolutionFinder() {
  return (
    <main className="py-12 sm:py-16">
      <Helmet>
        <html lang="en" />
        <title>How the GeniVexa Solution Finder Works</title>
        <meta name="description" content="A practical, transparent process for understanding a business challenge, comparing possible approaches and choosing tools that fit your needs." />
      </Helmet>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-700 mb-3">Your Challenges. Our Solutions.</p>
          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">A clearer way to find your solution</h1>
          <p className="text-gray-600 text-lg leading-relaxed">
            The right tool depends on the problem, your budget, your skills and the way your business works. GeniVexa helps you work through those decisions instead of starting with a product list.
          </p>
        </header>

        <section aria-label="How the Solution Finder works" className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800 font-extrabold">01</span>
            <h2 className="mt-5 text-xl font-extrabold text-slate-900">Understand the challenge</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">Start with the task or business outcome you want to improve. Our challenge guides explain common pain points and practical ways to approach them.</p>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-100 text-cyan-800 font-extrabold">02</span>
            <h2 className="mt-5 text-xl font-extrabold text-slate-900">Compare your options</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">Consider features, limitations, costs, learning curve and fit. A tool is not automatically the best answer; sometimes a simpler process works better.</p>
          </article>
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-800 font-extrabold">03</span>
            <h2 className="mt-5 text-xl font-extrabold text-slate-900">Choose a practical next step</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">Use the guide and directory to shortlist an option, verify current terms with its provider and test it against a real task before committing.</p>
          </article>
        </section>

        <section className="mt-10 rounded-3xl bg-slate-950 p-7 sm:p-10 text-center text-white">
          <h2 className="text-2xl sm:text-3xl font-extrabold">Ready to explore your challenge?</h2>
          <p className="mt-3 max-w-2xl mx-auto text-slate-300">Browse the challenge guides to understand your options, or go straight to the directory if you already know what you are looking for.</p>
          <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
            <Link to="/outils" className="inline-flex justify-center rounded-xl bg-emerald-400 px-5 py-3 font-extrabold text-slate-950 transition-colors hover:bg-emerald-300">Explore challenges & tools →</Link>
            <Link to="/testing-methodology" className="inline-flex justify-center rounded-xl border border-slate-500 px-5 py-3 font-bold text-white transition-colors hover:bg-white/10">How we evaluate tools</Link>
          </div>
        </section>

        <section aria-labelledby="evidence-heading" className="mt-10 rounded-xl bg-gray-50 border border-gray-200 p-5 sm:p-6">
          <h2 id="evidence-heading" className="font-bold text-gray-900 text-lg mb-2">Our evidence standard</h2>
          <p className="text-sm text-gray-600 mb-4">We distinguish discovery from evaluation. A tool only earns a tested or validated label after documented practical checks; commercial partnerships never buy a higher evidence status.</p>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <li className="rounded-lg bg-white border border-gray-200 p-3"><strong className="block text-gray-900">1. Listed</strong><span className="text-gray-600">Identified and recorded in our directory.</span></li>
            <li className="rounded-lg bg-white border border-gray-200 p-3"><strong className="block text-gray-900">2. Evaluated</strong><span className="text-gray-600">Features, pricing, terms and limitations reviewed.</span></li>
            <li className="rounded-lg bg-white border border-gray-200 p-3"><strong className="block text-gray-900">3. Tested</strong><span className="text-gray-600">Practical tests performed and documented under stated conditions.</span></li>
            <li className="rounded-lg bg-white border border-gray-200 p-3"><strong className="block text-gray-900">4. Validated</strong><span className="text-gray-600">Results checked against a defined use case and success criteria.</span></li>
          </ol>
          <p className="text-xs text-gray-500 mt-4">The finder is currently a guided research process, not an automated AI recommendation engine. Tools shown in the directory are not represented as independently tested unless a documented test says so. Verify current features, prices, availability and data practices with each provider.</p>
          <p className="text-xs text-gray-500 mt-2">Some links may earn GeniVexa a commission at no extra cost to you. Commercial relationships do not determine evidence status or shortlist placement.</p>
        </section>
      </div>
    </main>
  )
}
