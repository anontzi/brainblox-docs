<script setup lang="ts">
// Language button: the current language's flag; the dropdown lists only the other languages
// and opens the same page in the one you pick.
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute, useData, withBase } from 'vitepress'
import { LANGS } from '../../i18n'
import { useLang } from '../lang'

const route = useRoute()
const { site } = useData()
const { lang } = useLang()
const open = ref(false)
const box = ref<HTMLElement>()
const others = computed(() => LANGS.filter(l => l.code !== lang.value.code))

// path of this page without the base and language prefix, e.g. "openrelay/sdk"
const rest = computed(() => {
  const base = site.value.base
  let p = route.path.startsWith(base) ? '/' + route.path.slice(base.length) : route.path
  const cur = lang.value.prefix
  if (cur !== '/' && p.startsWith(cur)) p = '/' + p.slice(cur.length)
  return p.replace(/^\//, '')
})
const href = (prefix: string) => withBase(prefix + rest.value)
const flag = (f: string) => withBase(`/flags/${f}.svg`)

watch(() => route.path, () => { open.value = false })
function away(e: MouseEvent) { if (box.value && !box.value.contains(e.target as Node)) open.value = false }
onMounted(() => document.addEventListener('click', away))
onBeforeUnmount(() => document.removeEventListener('click', away))
</script>
<template>
  <div class="lf" ref="box">
    <button class="cur" :aria-expanded="open" aria-haspopup="true" :aria-label="lang.label" @click="open = !open">
      <img :src="flag(lang.flag)" alt="" /><span>{{ lang.short }}</span><i>▾</i>
    </button>
    <ul v-if="open" class="menu">
      <li v-for="l in others" :key="l.code">
        <a :href="href(l.prefix)" :lang="l.html"><img :src="flag(l.flag)" alt="" />{{ l.label }}</a>
      </li>
    </ul>
  </div>
</template>
<style scoped>
.lf { position: relative; margin-left: 12px; display: flex; align-items: center }
.cur { display: flex; align-items: center; gap: 7px; padding: 5px 10px; border: 2px solid var(--vp-c-border); border-radius: 999px; background: var(--vp-c-bg-elv); font: 600 13px Inter, sans-serif; color: var(--vp-c-text-1); box-shadow: 2px 2px 0 var(--vp-c-border) }
.cur:hover { background: var(--vp-c-bg-soft) }
.cur img, .menu img { width: 22px; height: 15px; object-fit: cover; border-radius: 3px; box-shadow: 0 0 0 1px rgba(30,22,80,.18) }
.cur i { font-style: normal; font-size: 10px; color: var(--vp-c-text-2) }
.menu { position: absolute; top: calc(100% + 8px); right: 0; min-width: 190px; margin: 0; padding: 6px; list-style: none; background: var(--vp-c-bg-elv); border: 2px solid var(--vp-c-border); border-radius: 14px; box-shadow: 4px 4px 0 var(--vp-c-border); z-index: 100 }
.menu a { display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: 9px; font-size: 14px; color: var(--vp-c-text-1); text-decoration: none; white-space: nowrap }
.menu a:hover { background: var(--vp-c-bg-soft); color: var(--vp-c-brand-1) }
@media (max-width: 767px) { .lf { margin-left: 4px } .cur { padding: 4px 8px } .cur span { display: none } }
</style>
