import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { tools } from '../data/tools'
import { articles } from '../data/articles'
import FeaturedTools from '../components/FeaturedTools'
import DynamicGallery from '../components/DynamicGallery'
import BrevoForm from '../components/BrevoForm'
import ChallengeCards from '../components/ChallengeCards'
import DynamicAINews from '../components/DynamicAINews'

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

      <section className="py-16 bg-slate-50">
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

      <section className="py-16 bg-white">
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

      <section className="py-16 bg-gray-50">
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

      <section className="py-16 bg-gradient-to-br from-primary-600 to-emerald-500">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-white/20 backdrop-blur text-white font-bold px-4 py-2 rounded-full text-sm mb-4">
            FREE PRACTICAL RESOURCES
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Get your free AI starter guide</h2>
          <p className="text-primary-50 mb-8 text-lg max-w-xl mx-auto">
            Join the list for practical prompts, useful workflows, and clear advice on choosing tools that fit your business.
          </p>
          <div className="bg-white rounded-2xl p-4 shadow-2xl max-w-xl mx-auto">
            <BrevoForm />
          </div>
        </div>
      </section>
    </div>
  )
}
