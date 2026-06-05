import { createI18n } from 'vue-i18n'
import en from './en.json'
import cs from './cs.json'

export type MessageSchema = typeof en
export type Locale = 'en' | 'cs'

export const i18n = createI18n<[MessageSchema], Locale>({
  legacy: false,
  locale: 'en',
  fallbackLocale: 'en',
  messages: {
    en,
    cs,
  },
})
