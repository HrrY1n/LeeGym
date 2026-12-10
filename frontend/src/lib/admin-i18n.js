import { getLang } from './i18n-core.js'
import it from '../admin-locales/it.js'
import zh from '../admin-locales/zh.js'

const locales = { it, zh }

export function adminT(source, ...args) {
  let value = locales[getLang()]?.[source] || source
  for (let i = 0; i < args.length; i++) value = value.replaceAll('{' + i + '}', () => String(args[i]))
  return value
}
