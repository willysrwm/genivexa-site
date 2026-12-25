import { useState, useEffect } from 'react'

const RSS_FEEDS = [
  'https://techcrunch.com/category/artificial-intelligence/feed/',
  'https://venturebeat.com/category/ai/feed/',
  'https://www.technologyreview.com/topic/artificial-intelligence/feed/',
  'https://openai.com/news/rss.xml',
]
const CACHE_KEY = 'genivexa-ai-news-v1'
const CACHE_TTL = 15 * 60 * 1000

async function fetchFeed(feedUrl) {
  const apiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feedUrl)}`
  const response = await fetch(apiUrl)
  if (!response.ok) throw new Error(`News provider returned ${response.status}`)
  const data = await response.json()
  if (data.status !== 'ok' || !Array.isArray(data.items)) {
    throw new Error('News provider returned an invalid feed')
  }
  return data.items
}

function cleanDescription(description = '') {
  return description.replace(/<[^>]*>?/gm, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim()
}

function relativeDate(value) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'Recently'
  const hours = Math.max(0, Math.floor((Date.now() - date.getTime()) / 3600000))
  if (hours < 1) return 'Less than 1 hour ago'
  if (hours < 24) return `${hours}h ago`
  return `${Math.floor(hours / 24)}d ago`
}

export default function DynamicAINews() {
  const [news, setNews] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    const loadNews = async () => {
      try {
        const cached = window.localStorage.getItem(CACHE_KEY)
        if (cached) {
          const parsed = JSON.parse(cached)
          if (parsed.timestamp && Date.now() - parsed.timestamp < CACHE_TTL && Array.isArray(parsed.items)) {
            if (active) {
              setNews(parsed.items)
              setLoading(false)
            }
            return
          }
        }
      } catch {
        // Ignore unavailable or malformed browser cache and refresh the feeds.
      }

      const settled = await Promise.allSettled(RSS_FEEDS.map(fetchFeed))
      const allItems = settled
        .filter(result => result.status === 'fulfilled')
        .flatMap(result => result.value)
        .filter(item => item && item.title && item.link)
      const uniqueItems = Array.from(new Map(allItems.map(item => [item.link, item])).values())
      uniqueItems.sort((a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime())
      const latest = uniqueItems.slice(0, 4).map(item => ({
        title: item.title,
        link: item.link,
        pubDate: item.pubDate,
        description: cleanDescription(item.description || item.content || ''),
      }))

      if (!active) return
      setNews(latest)
      setLoading(false)
      if (latest.length) {
        try {
          window.localStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp: Date.now(), items: latest }))
        } catch {
          // Storage may be disabled or full; the live feed remains usable.
        }
      }
    }

    loadNews().catch(error => {
      console.error('AI news could not be loaded:', error)
      if (active) setLoading(false)
    })

    return () => { active = false }
  }, [])

  const flashItems = news.slice(0, 4)

  return (
    <section className="ai-news-section py-16 bg-gradient-to-br from-blue-50 via-white to-purple-50 border-y border-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <span className="inline-block bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold px-4 py-2 rounded-full text-sm mb-4 animate-pulse">
            📰 AI NEWS — UPDATED
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            What's happening in <span className="text-blue-600">AI</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Recent developments selected from established technology publications.</p>
        </div>

        {!loading && flashItems.length > 0 && (
          <div className="info-flash-band flex items-stretch rounded-xl overflow-hidden shadow-lg mb-10 min-h-14">
            <div className="flex-shrink-0 flex items-center px-3 sm:px-4 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 z-10">
              <span className="text-xl sm:text-2xl mr-2 info-flash-bolt" aria-hidden="true">⚡</span>
              <span className="text-white font-black text-xs sm:text-sm uppercase tracking-wider whitespace-nowrap">Info Flash</span>
            </div>
            <div className="flex-grow overflow-hidden py-3 min-w-0 flex items-center" aria-label="Latest AI news headlines">
              <div className="info-flash-track flex items-center whitespace-nowrap">
                {[...flashItems, ...flashItems].map((item, index) => (
                  <a
                    key={`${item.link}-${index}`}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center mx-6 text-white text-xs sm:text-sm hover:underline focus:underline"
                  >
                    <span className="text-yellow-200 mr-2" aria-hidden="true">🔥</span>
                    <span className="font-bold mr-2">{item.title}</span>
                    <span className="text-yellow-100 italic">— {item.description.slice(0, 90)}</span>
                    <span className="mx-4 text-yellow-200 text-lg" aria-hidden="true">•</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}

        {loading ? (
          <p className="text-center py-8 text-gray-500" role="status">Loading the latest AI news…</p>
        ) : news.length === 0 ? (
          <div className="text-center py-8 text-gray-600 bg-white rounded-xl border border-gray-100">
            The news feed is temporarily unavailable. Please check back soon.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {news.map((item, index) => (
              <a
                key={item.link}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="news-card-animated group bg-white rounded-xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden flex flex-col border border-gray-100"
                style={{ animationDelay: `${index * 0.8}s` }}
              >
                <div className={`h-2 w-full ${index === 0 ? 'bg-blue-500' : index === 1 ? 'bg-purple-500' : index === 2 ? 'bg-teal-500' : 'bg-cyan-500'}`} />
                <div className="p-5 flex flex-col flex-grow">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="bg-blue-50 text-blue-700 text-xs font-bold px-2 py-1 rounded-md">🔥 AI UPDATE</span>
                    <time className="text-xs text-gray-400" dateTime={item.pubDate}>{relativeDate(item.pubDate)}</time>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-3 line-clamp-3 leading-tight group-hover:text-blue-600 transition-colors">{item.title}</h3>
                  <p className="text-sm text-gray-600 line-clamp-3 flex-grow">{item.description.slice(0, 150)}{item.description.length > 150 ? '…' : ''}</p>
                  <span className="text-blue-600 font-semibold text-sm mt-4">Read article →</span>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>

      <style>{`
        @keyframes infoFlashScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .info-flash-band {
          background: linear-gradient(90deg, #f97316, #ef4444, #ec4899, #8b5cf6, #f97316);
          background-size: 300% 100%;
          animation: infoFlashGradient 12s ease infinite;
        }
        @keyframes infoFlashGradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .info-flash-track { width: max-content; animation: infoFlashScroll 60s linear infinite; }
        .info-flash-band:hover .info-flash-track,
        .info-flash-band:focus-within .info-flash-track { animation-play-state: paused; }
        .info-flash-bolt { animation: infoFlashBolt 1.8s ease-in-out infinite; }
        @keyframes infoFlashBolt {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-2px) scale(1.12); }
        }
        /* Keep card motion decorative; surface colors belong to the active theme. */
        .news-card-animated { animation: newsCardShadowPulse 8s ease-in-out infinite; }
        @keyframes newsCardShadowPulse {
          0%, 100% { box-shadow: 0 1px 3px rgba(15, 23, 42, 0.06); }
          50% { box-shadow: 0 10px 24px rgba(15, 23, 42, 0.12); }
        }
        @media (prefers-reduced-motion: reduce) {
          .info-flash-band, .info-flash-track, .info-flash-bolt, .news-card-animated { animation: none !important; }
          .news-card-animated { transition: none !important; }
        }
      `}</style>
    </section>
  )
}
