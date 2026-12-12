import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { defaultLocale, getLocale, isLocaleReady, localeStorageKey } from './locales'

const I18nContext = createContext(null)

function readSavedLocale() {
  try {
    const saved = window.localStorage.getItem(localeStorageKey)
    return saved && isLocaleReady(saved) ? saved : defaultLocale
  } catch {
    return defaultLocale
  }
}

export function I18nProvider({ children }) {
  const [locale, setLocaleState] = useState(readSavedLocale)

  useEffect(() => {
    const selected = getLocale(locale)
    document.documentElement.lang = selected.code
    document.documentElement.dir = selected.dir
    try {
      window.localStorage.setItem(localeStorageKey, selected.code)
    } catch {
      // Private browsing or storage restrictions must not break language switching.
    }
  }, [locale])

  const setLocale = useCallback(nextLocale => {
    if (isLocaleReady(nextLocale)) setLocaleState(nextLocale)
  }, [])

  const value = useMemo(() => ({
    locale,
    setLocale,
    // Missing keys intentionally fall back to the English source string.
    // This makes incremental migration safe, but a locale must not be marked
    // ready until its complete public-content coverage has been reviewed.
    t: (key, fallback = key) => fallback,
  }), [locale, setLocale])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const context = useContext(I18nContext)
  if (!context) throw new Error('useI18n must be used inside I18nProvider')
  return context
}
