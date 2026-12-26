import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { tools } from '../data/tools'
import { articles } from '../data/articles'
import FeaturedTools from '../components/FeaturedTools'
import DynamicGallery from '../components/DynamicGallery'
import BrevoForm from '../components/BrevoForm'
import ChallengeCards from '../components/ChallengeCards'
import DynamicAINews from '../components/DynamicAINews'
import AIAdoptionCharts from '../components/AIAdoptionCharts'

export default function Home() {
  const categories = [...new Set(tools.map(tool => tool.category))]
  const latestArticles = [...articles].reverse().slice(0, 3)

  return (
    <div>
      <Helmet>
        <html lang="en" />
        <title>GeniVexa | Practical AI & Automation Solutions for Business</title>
        <meta name="description" content="Start with your business challenge. Explore practical AI and automation solutions researched for freelancers, entrepreneurs, and small businesses." />
      </Helmet>

      <DynamicGallery />
      <DynamicAINews />
      <FeaturedTools />

      <section className="decision-path-section relative overflow-hidden bg-slate-950 py-16 sm:py-20">
        <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-cyan-500/20 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-emerald-500/15 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.18em] text-cyan-200">
              A clearer path to the right solution
            </span>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              Less tool overload.<br className="hidden sm:block" /> More confident decisions.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              You do not need another list of trendy apps. Start with the work you need to improve, then explore options with practical criteria.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <Link
              to="/solution-finder"
              className="decision-path-card decision-path-card-sky group relative isolate overflow-hidden rounded-3xl border border-sky-200 bg-gradient-to-br from-cyan-100 via-sky-100 to-blue-200 p-7 shadow-xl shadow-sky-900/10 transition duration-500 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-2xl hover:shadow-cyan-500/20 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-200 motion-reduce:transform-none motion-reduce:transition-none"
            >
              <span className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/70 blur-2xl transition duration-700 group-hover:scale-150" aria-hidden="true" />
              <span className="pointer-events-none absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 bg-white/80 transition-transform duration-500 group-hover:scale-x-100" aria-hidden="true" />
              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-white/70 bg-white/65 text-3xl shadow-lg transition duration-500 group-hover:rotate-6 group-hover:scale-110" aria-hidden="true">🎯</div>
              <p className="relative mt-6 text-xs font-black uppercase tracking-[0.2em] text-sky-800">Step 01 · Discover</p>
              <h3 className="relative mt-2 text-2xl font-extrabold text-slate-900">Start with your challenge</h3>
              <p className="relative mt-3 min-h-20 text-sm leading-relaxed text-slate-700">Identify the task, bottleneck or business goal you want to address before choosing a tool.</p>
              <span className="relative mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-slate-900">Explore the Solution Finder <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-2">→</span></span>
            </Link>

            <Link
              to="/testing-methodology"
              className="decision-path-card decision-path-card-violet group relative isolate overflow-hidden rounded-3xl border border-violet-200 bg-gradient-to-br from-violet-100 via-purple-100 to-fuchsia-200 p-7 shadow-xl shadow-violet-900/10 transition duration-500 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-2xl hover:shadow-fuchsia-500/20 focus:outline-none focus-visible:ring-4 focus-visible:ring-fuchsia-200 motion-reduce:transform-none motion-reduce:transition-none"
            >
              <span className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/20 blur-2xl transition duration-700 group-hover:scale-150" aria-hidden="true" />
              <span className="pointer-events-none absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 bg-white/80 transition-transform duration-500 group-hover:scale-x-100" aria-hidden="true" />
              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-white/25 bg-white/15 text-3xl shadow-lg transition duration-500 group-hover:-rotate-6 group-hover:scale-110" aria-hidden="true">🔎</div>
              <p className="relative mt-6 text-xs font-black uppercase tracking-[0.2em] text-violet-800">Step 02 · Evaluate</p>
              <h3 className="relative mt-2 text-2xl font-extrabold text-slate-900">Compare what matters</h3>
              <p className="relative mt-3 min-h-20 text-sm leading-relaxed text-slate-700">See how we assess features, pricing, integrations, privacy and the effort needed to put each option to work.</p>
              <span className="relative mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-slate-900">See our evaluation method <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-2">→</span></span>
            </Link>

            <Link
              to="/services"
              className="decision-path-card decision-path-card-amber group relative isolate overflow-hidden rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-100 via-orange-100 to-rose-200 p-7 shadow-xl shadow-orange-900/10 transition duration-500 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-2xl hover:shadow-orange-500/20 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-200 motion-reduce:transform-none motion-reduce:transition-none"
            >
              <span className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/20 blur-2xl transition duration-700 group-hover:scale-150" aria-hidden="true" />
              <span className="pointer-events-none absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 bg-white/80 transition-transform duration-500 group-hover:scale-x-100" aria-hidden="true" />
              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-white/25 bg-white/15 text-3xl shadow-lg transition duration-500 group-hover:rotate-6 group-hover:scale-110" aria-hidden="true">🧭</div>
              <p className="relative mt-6 text-xs font-black uppercase tracking-[0.2em] text-amber-800">Step 03 · Take action</p>
              <h3 className="relative mt-2 text-2xl font-extrabold text-slate-900">Choose your next step</h3>
              <p className="relative mt-3 min-h-20 text-sm leading-relaxed text-slate-700">Explore tailored services and practical support to adapt tools, improve workflows or modernise your business.</p>
              <span className="relative mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-slate-900">Explore services <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-2">→</span></span>
            </Link>
          </div>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/solution-finder" className="inline-flex w-full items-center justify-center rounded-xl bg-emerald-400 px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-lg shadow-emerald-950/30 transition hover:-translate-y-0.5 hover:bg-emerald-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-200 sm:w-auto">
              Find your starting point <span className="ml-2" aria-hidden="true">→</span>
            </Link>
            <Link to="/testing-methodology" className="inline-flex w-full items-center justify-center rounded-xl border border-white/25 px-6 py-3.5 text-sm font-bold text-white transition hover:border-white/50 hover:bg-white/10 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-200 sm:w-auto">
              How we assess tools
            </Link>
          </div>
        </div>
      </section>

      <AIAdoptionCharts />

      <section className="challenge-section py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-9">
            <span className="text-sm font-bold tracking-widest text-emerald-700 uppercase">Start with your challenge</span>
            <h2 className="text-3xl font-bold text-gray-900 mt-3 mb-3">What would you like to solve?</h2>
            <p className="text-gray-600">Choose one of six practical paths. Each opens a guide with useful steps, decision criteria and relevant tools to explore.</p>
          </div>
          <ChallengeCards />
          <div className="text-center mt-8">
            <Link to="/solution-finder" className="inline-flex items-center font-semibold text-emerald-700 hover:text-emerald-900">
              Explore the guided Solution Finder →
            </Link>
          </div>
        </div>
      </section>

      <section className="categories-section py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-9">
            <span className="text-sm font-bold tracking-widest text-emerald-700 uppercase">Find a practical way forward</span>
            <h2 className="text-3xl font-bold text-gray-900 mt-3 mb-3">Explore solutions by category</h2>
            <p className="text-gray-600">Compare tools and approaches for the work you need to get done.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map(category => (
              <Link
                key={category}
                to="/outils"
                className="px-5 py-3 bg-primary-50 hover:bg-primary-100 text-primary-700 font-semibold rounded-full transition-colors"
              >
                {category}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-insights-section py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end gap-4 mb-8">
            <div>
              <span className="text-sm font-bold tracking-widest text-emerald-700 uppercase">Learn before you choose</span>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2 mb-2">Latest insights & guides</h2>
              <p className="text-gray-600">Practical explanations and comparisons to help you make informed decisions.</p>
            </div>
            <Link to="/blog" className="text-primary-600 hover:text-primary-700 font-semibold hidden md:block">
              View all articles →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestArticles.map(article => (
              <Link key={article.id} to={`/blog/${article.slug}`} className="article-card group">
                <div className="flex items-center gap-3 mb-4">
                  <span className="category-badge text-xs font-bold px-3 py-1 rounded-full">{article.category}</span>
                  <span className="article-meta text-xs">⏱️ {article.readTime}</span>
                </div>
                <h3 className="text-lg font-bold mb-3 transition-colors line-clamp-2">{article.title}</h3>
                <p className="text-sm mb-4 line-clamp-3">{article.excerpt}</p>
                <div className="article-footer flex items-center justify-between pt-4 border-t">
                  <span className="text-xs">📅 {article.date}</span>
                  <span className="read-more font-semibold text-sm">Read →</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-8 md:hidden">
            <Link to="/blog" className="text-primary-600 hover:text-primary-700 font-semibold">View all articles →</Link>
          </div>
        </div>
      </section>

      <section className="newsletter-section py-16 bg-gradient-to-br from-primary-600 to-emerald-500">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-white/20 backdrop-blur text-white font-bold px-4 py-2 rounded-full text-sm mb-4">
            FREE PRACTICAL RESOURCES
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Get your free AI starter guide</h2>
          <p className="text-primary-50 mb-8 text-lg max-w-xl mx-auto">
            Join the list for practical prompts, useful workflows, and clear advice on choosing tools that fit your business.
          </p>
          <div className="newsletter-form-shell bg-white rounded-2xl p-4 shadow-2xl max-w-xl mx-auto">
            <BrevoForm />
          </div>
        </div>
      </section>
    </div>
  )
}
