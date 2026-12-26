import { computed } from 'vue'
import { useData } from 'vitepress'
import { LANGS, T, type Lang } from '../i18n'

// The current language and its labels, from the page's locale.
export function useLang() {
  const { localeIndex } = useData()
  const code = computed<Lang>(() => (localeIndex.value === 'root' ? 'en' : localeIndex.value) as Lang)
  const lang = computed(() => LANGS.find(l => l.code === code.value)!)
  const t = computed(() => T[code.value])
  return { code, lang, t }
}
