import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import fr from './fr.json'
import en from './en.json'
import wo from './wo.json'

export type SupportedLang = 'fr' | 'en' | 'wo'

const resources = {
  fr: { translation: fr },
  en: { translation: en },
  wo: { translation: wo },
}

export function initI18n(lang: SupportedLang = 'fr') {
  i18n.use(initReactI18next).init({
    resources,
    lng: lang,
    fallbackLng: 'fr',
    interpolation: { escapeValue: false },
    compatibilityJSON: 'v4',
  })
}

export function changeLanguage(lang: SupportedLang) {
  i18n.changeLanguage(lang)
}
