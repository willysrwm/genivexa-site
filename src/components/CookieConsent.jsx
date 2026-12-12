import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const CONSENT_KEY = 'genivexa_analytics_consent'
const GA_ID = 'G-GEXL36ZFXV'

function updateAnalyticsConsent(granted) {
  if (typeof window === 'undefined') return

  window.dataLayer = window.dataLayer || []
  window.gtag = window.gtag || function () {
    window.dataLayer.push(arguments)
  }

  if (!window.__genivexaGaInitialized) {
    window.gtag('consent', 'default', { analytics_storage: 'denied' })
    window.gtag('js', new Date())
    window.gtag('config', GA_ID, { anonymize_ip: true })
    window.__genivexaGaInitialized = true

    const script = document.createElement('script')
    script.id = 'genivexa-google-analytics'
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
    document.head.appendChild(script)
  }

  window.gtag('consent', 'update', {
    analytics_storage: granted ? 'granted' : 'denied',
  })
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let savedConsent = null
    try {
      savedConsent = window.localStorage.getItem(CONSENT_KEY)
    } catch {
      // If browser storage is unavailable, ask again during this visit.
    }

    if (savedConsent === 'accepted') {
      updateAnalyticsConsent(true)
    } else if (savedConsent !== 'refused') {
      setVisible(true)
    }

    const openSettings = () => setVisible(true)
    window.addEventListener('genivexa:cookie-settings', openSettings)
    return () => window.removeEventListener('genivexa:cookie-settings', openSettings)
  }, [])

  const choose = (accepted) => {
    try {
      window.localStorage.setItem(CONSENT_KEY, accepted ? 'accepted' : 'refused')
    } catch {
      // The choice still applies for the current page view.
    }
    if (accepted) updateAnalyticsConsent(true)
    else if (window.gtag) window.gtag('consent', 'update', { analytics_storage: 'denied' })
    setVisible(false)
  }

  if (!visible) return null

  return (
    <section
      role="dialog"
      aria-label="Préférences de cookies"
      aria-live="polite"
      className="fixed bottom-4 left-4 right-4 z-[100] mx-auto max-w-3xl rounded-2xl border border-gray-200 bg-white p-5 text-gray-800 shadow-2xl"
    >
      <h2 className="text-lg font-bold mb-2">Votre confidentialité compte</h2>
      <p className="text-sm leading-6 text-gray-600 mb-4">
        GeniVexa souhaite utiliser Google Analytics pour mesurer la fréquentation et améliorer le site.
        Cet outil reste désactivé tant que vous n’avez pas accepté. Vous pouvez refuser sans perdre l’accès au site.
        Consultez notre <Link to="/politique-de-confidentialite" className="text-blue-700 underline">politique de confidentialité</Link>.
      </p>
      <div className="flex flex-wrap justify-end gap-3">
        <button type="button" onClick={() => choose(false)} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold hover:bg-gray-50">
          Refuser
        </button>
        <button type="button" onClick={() => choose(true)} className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800">
          Accepter les statistiques
        </button>
      </div>
    </section>
  )
}
