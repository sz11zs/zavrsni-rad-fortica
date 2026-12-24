import { createI18n } from 'vue-i18n'
import hr from './locales/hr.json'
import en from './locales/en.json'

const i18n = createI18n({
  legacy: false,      
  locale: localStorage.getItem('jezik') || 'hr',
  fallbackLocale: 'hr', // ako prijevod nedostaje, prikaži hrvatski
  messages: { hr, en }
})

export default i18n