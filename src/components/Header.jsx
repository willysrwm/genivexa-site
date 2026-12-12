import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'

const translationLanguages = [
  { code: 'fr', label: 'French' },
  { code: 'mg', label: 'Malagasy' },
  { code: 'es', label: 'Spanish' },
  { code: 'pt', label: 'Portuguese' },
  { code: 'de', label: 'German' },
  { code: 'ar', label: 'Arabic' },
  { code: 'hi', label: 'Hindi' },
  { code: 'zh-CN', label: 'Chinese (Simplified)' },
  { code: 'ja', label: 'Japanese' },
  { code: 'sw', label: 'Swahili' },
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [translateLanguage, setTranslateLanguage] = useState('fr')
  const location = useLocation()
  const selectedLanguage = translationLanguages.find(language => language.code === translateLanguage)
  // Google no longer offers its old embedded Website Translator to most sites.
  // Open the supported Translate interface with the chosen language; visitors
  // then select "Websites" and paste the current page URL.
  const translateUrl = `https://translate.google.com/?sl=en&tl=${encodeURIComponent(translateLanguage)}`

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/outils', label: 'Solutions' },
    { to: '/solution-finder', label: 'Solution Finder' },
    { to: '/blog', label: 'Insights' },
    { to: '/a-propos', label: 'About' },
  ]

  const isActive = path => location.pathname === path

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex justify-between items-center min-h-20 gap-4">
          <Link to="/" className="flex items-center space-x-3 group shrink-0" aria-label="GeniVexa home">
            <img
              src="https://res.cloudinary.com/roq3tbxs/image/upload/v1789481875/Logo-Icon.png"
              alt=""
              className="h-14 md:h-16 w-auto transition-transform group-hover:scale-105"
            />
            <span
              className="text-2xl md:text-3xl font-black tracking-tight bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 bg-clip-text text-transparent"
              style={{ fontFamily: 'Poppins, sans-serif', letterSpacing: '-0.02em' }}
            >
              GeniVexa
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-3 py-2 rounded-lg font-semibold transition-colors ${
                  isActive(link.to) ? 'text-emerald-700 bg-emerald-50' : 'text-gray-600 hover:text-emerald-700 hover:bg-emerald-50'
                }`}
                aria-current={isActive(link.to) ? 'page' : undefined}
              >
                {link.label}
              </Link>
            ))}
            <label className="ml-2 flex items-center gap-2 text-sm text-gray-700">
              <span>Language</span>
              <select
                value={translateLanguage}
                onChange={event => setTranslateLanguage(event.target.value)}
                className="max-w-36 rounded-lg border border-gray-300 bg-white px-2 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                aria-label="Choose the language for Google Translate"
              >
                {translationLanguages.map(language => (
                  <option key={language.code} value={language.code}>{language.label}</option>
                ))}
              </select>
            </label>
            <span className="sr-only" aria-live="polite">
              Translation language selected: {selectedLanguage?.label || 'French'}
            </span>
            <a
              href={translateUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Open Google Translate, choose Websites, then paste the current page address"
              aria-label={`Open Google Translate for ${selectedLanguage?.label || 'French'}`}
              className="ml-1 px-3 py-2 rounded-lg border border-emerald-200 bg-emerald-50 text-sm font-semibold text-emerald-800 hover:bg-emerald-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              Translate
            </a>
          </div>

          <button
            type="button"
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setIsOpen(value => !value)}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              {isOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>

        {isOpen && (
          <div id="mobile-navigation" className="md:hidden py-4 border-t">
            <div className="flex flex-col gap-2">
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsOpen(false)}
                  className={`px-4 py-3 rounded-lg font-semibold transition-colors ${
                    isActive(link.to) ? 'text-emerald-700 bg-emerald-50' : 'text-gray-600 hover:text-emerald-700 hover:bg-emerald-50'
                  }`}
                  aria-current={isActive(link.to) ? 'page' : undefined}
                >
                  {link.label}
                </Link>
              ))}
              <label className="px-4 py-2 flex items-center justify-between gap-3 text-sm text-gray-700">
                <span>Translate into</span>
                <select
                  value={translateLanguage}
                  onChange={event => setTranslateLanguage(event.target.value)}
                  className="max-w-48 rounded-lg border border-gray-300 bg-white px-3 py-2 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  aria-label="Choose the language for Google Translate"
                >
                  {translationLanguages.map(language => (
                    <option key={language.code} value={language.code}>{language.label}</option>
                  ))}
                </select>
              </label>
              <p className="px-4 text-xs text-gray-500" aria-live="polite">
                Selected language: {selectedLanguage?.label || 'French'}
              </p>
              <a
                href={translateUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Open Google Translate, choose Websites, then paste the current page address"
                className="mx-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 font-semibold text-emerald-800 hover:bg-emerald-100"
                onClick={() => setIsOpen(false)}
              >
                Open Google Translate
              </a>
              <p className="px-4 text-xs text-gray-500">
                In Google Translate, choose Websites and paste the page address.
              </p>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
