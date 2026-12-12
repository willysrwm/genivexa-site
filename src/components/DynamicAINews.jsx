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
  const days = Math.floor(hours / 24)
  return `${days}d ago`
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

  return (
    <section className="py-16 bg-blue-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="bg-blue-100 text-blue-700 font-bold px-4 py-2 rounded-full text-sm mb-4 inline-block">
            AI NEWS
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What's happening in <span className="text-blue-600">AI</span>
          </h2>
          <p className="text-gray-600">Recent developments selected from established technology publications.</p>
        </div>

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
                className="group bg-white rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 overflow-hidden flex flex-col border border-gray-100"
              >
                <div className={`h-1.5 w-full ${index === 0 ? 'bg-blue-500' : index === 1 ? 'bg-purple-500' : index === 2 ? 'bg-teal-500' : 'bg-cyan-500'}`} />
                <div className="p-5 flex flex-col flex-grow">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="bg-blue-50 text-blue-700 text-xs font-bold px-2 py-1 rounded-md">AI UPDATE</span>
                    <time className="text-xs text-gray-400" dateTime={item.pubDate}>{relativeDate(item.pubDate)}</time>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-3 line-clamp-3 leading-tight group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 line-clamp-3 flex-grow">
                    {item.description.slice(0, 150)}{item.description.length > 150 ? '…' : ''}
                  </p>
                  <span className="text-blue-600 font-semibold text-sm mt-4">Read article →</span>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
