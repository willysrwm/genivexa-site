// Language metadata is centralized here so the selector, document metadata and
// future locale coverage checks share one source of truth.
export const locales = [
  { code: 'en', label: 'English', nativeLabel: 'English', dir: 'ltr', status: 'ready' },
  { code: 'fr', label: 'French', nativeLabel: 'Français', dir: 'ltr', status: 'planned' },
  { code: 'mg', label: 'Malagasy', nativeLabel: 'Malagasy', dir: 'ltr', status: 'planned' },
  { code: 'ru', label: 'Russian', nativeLabel: 'Русский', dir: 'ltr', status: 'planned' },
  { code: 'es', label: 'Spanish', nativeLabel: 'Español', dir: 'ltr', status: 'planned' },
  { code: 'pt', label: 'Portuguese', nativeLabel: 'Português', dir: 'ltr', status: 'planned' },
  { code: 'de', label: 'German', nativeLabel: 'Deutsch', dir: 'ltr', status: 'planned' },
  { code: 'ar', label: 'Arabic', nativeLabel: 'العربية', dir: 'rtl', status: 'planned' },
  { code: 'hi', label: 'Hindi', nativeLabel: 'हिन्दी', dir: 'ltr', status: 'planned' },
  { code: 'zh-CN', label: 'Chinese (Simplified)', nativeLabel: '简体中文', dir: 'ltr', status: 'planned' },
  { code: 'ja', label: 'Japanese', nativeLabel: '日本語', dir: 'ltr', status: 'planned' },
  { code: 'sw', label: 'Swahili', nativeLabel: 'Kiswahili', dir: 'ltr', status: 'planned' },
]

export const defaultLocale = 'en'
export const localeStorageKey = 'genivexa:locale'

export function getLocale(code) {
  return locales.find(locale => locale.code === code) || locales[0]
}

export function isLocaleReady(code) {
  return locales.some(locale => locale.code === code && locale.status === 'ready')
}
