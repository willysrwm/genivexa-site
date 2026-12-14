import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const UNSPLASH_KEY = '2QIJ9l8c85933XyIakeAjUISNUIQvo3eEHxrRO9AQJY'

export default function DynamicGallery() {
  const [images, setImages] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [loading, setLoading] = useState(true)
  const [paused, setPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotionPreference = () => setReducedMotion(mediaQuery.matches)
    updateMotionPreference()
    mediaQuery.addEventListener?.('change', updateMotionPreference)

    const controller = new AbortController()
    const randomPage = Math.floor(Math.random() * 10) + 1
    fetch(`https://api.unsplash.com/search/photos?query=artificial-intelligence,technology,robot&per_page=8&page=${randomPage}&orientation=landscape&client_id=${UNSPLASH_KEY}`, {
      signal: controller.signal,
    })
      .then(response => {
        if (!response.ok) throw new Error(`Unsplash returned ${response.status}`)
        return response.json()
      })
      .then(data => setImages(Array.isArray(data.results) ? data.results : []))
      .catch(error => {
        if (error.name !== 'AbortError') console.error('Hero gallery unavailable:', error)
      })
      .finally(() => setLoading(false))

    return () => {
      controller.abort()
      mediaQuery.removeEventListener?.('change', updateMotionPreference)
    }
  }, [])

  useEffect(() => {
    if (images.length < 2 || paused || reducedMotion) return undefined
    const interval = window.setInterval(() => {
      setCurrentIndex(index => (index + 1) % images.length)
    }, 3000)
    return () => window.clearInterval(interval)
  }, [images.length, paused, reducedMotion])

  const showNext = () => {
    if (images.length > 1) setCurrentIndex(index => (index + 1) % images.length)
  }

  return (
    <section
      className="relative w-full min-h-[620px] md:min-h-[680px] flex items-center justify-center overflow-hidden bg-slate-950"
      aria-label="GeniVexa introduction"
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {images.map((image, index) => (
        <div
          key={image.id || index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`}
          aria-hidden="true"
        >
          <img
            src={image.urls.small}
            srcSet={`${image.urls.small} 640w, ${image.urls.regular} 1080w`}
            sizes="100vw"
            alt=""
            loading={index === 0 ? 'eager' : 'lazy'}
            className="w-full h-full object-cover"
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/40" />

      <div className="relative z-10 text-center px-5 py-24 max-w-5xl mx-auto">
        <span className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-2xl border border-cyan-200/60 bg-gradient-to-r from-slate-950/80 via-cyan-950/75 to-slate-950/80 px-6 py-3.5 text-base font-extrabold tracking-wide text-cyan-100 shadow-lg shadow-cyan-950/30 backdrop-blur-md sm:text-lg md:text-xl mb-7">
          <span className="text-cyan-300" aria-hidden="true">✦</span>
          <span>Practical AI &amp; Automation for Growing Businesses</span>
          <span className="text-cyan-300" aria-hidden="true">✦</span>
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
          Your Challenges.<br />
          <span className="text-cyan-300">Our Solutions.</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-200 mb-9 max-w-3xl mx-auto leading-relaxed">
          We start with your real-world needs, research the options, and help you choose practical solutions that fit your goals, budget, and skills.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/outils" className="btn-primary">
            Explore solutions
          </Link>
          <Link to="/blog" className="btn-secondary">
            Read our guides
          </Link>
        </div>
        <p className="text-slate-300 text-sm mt-7">Powered by intelligent technology. Driven by real-world solutions.</p>
      </div>

      {images.length > 1 && (
        <div className="absolute bottom-6 right-6 z-20 flex items-center gap-3">
          <button
            type="button"
            onClick={() => setPaused(value => !value)}
            disabled={reducedMotion}
            className="rounded-full bg-black/50 text-white border border-white/30 px-3 py-2 text-xs hover:bg-black/70 focus:outline-none focus:ring-2 focus:ring-white"
            aria-pressed={paused || reducedMotion}
            aria-label={reducedMotion ? 'Slideshow paused because reduced motion is enabled' : paused ? 'Resume slideshow' : 'Pause slideshow'}
          >
            {reducedMotion ? 'Motion reduced' : paused ? 'Resume slideshow' : 'Pause slideshow'}
          </button>
          <button
            type="button"
            onClick={showNext}
            className="rounded-full bg-black/50 text-white border border-white/30 w-10 h-10 hover:bg-black/70 focus:outline-none focus:ring-2 focus:ring-white"
            aria-label="Show next background image"
          >
            →
          </button>
        </div>
      )}
      {images.length > 1 && (
        <nav className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2" aria-label="Choose hero background image">
          {images.map((image, index) => (
            <button
              key={image.id || index}
              type="button"
              onClick={() => setCurrentIndex(index)}
              className={`h-2.5 rounded-full border border-white/80 transition-all focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-slate-950 ${index === currentIndex ? 'w-7 bg-white' : 'w-2.5 bg-white/40 hover:bg-white/80'}`}
              aria-label={`Show background image ${index + 1} of ${images.length}`}
              aria-current={index === currentIndex ? 'true' : undefined}
            />
          ))}
        </nav>
      )}
      {loading && <span className="sr-only">Loading background images</span>}
    </section>
  )
}
