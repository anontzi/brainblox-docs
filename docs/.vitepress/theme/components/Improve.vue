<script setup lang="ts">
// "Help improve this page" at the bottom of every page: edit it (a pull request) or report an issue.
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { useLang } from '../lang'

const { page } = useData()
const { t, lang } = useLang()
const repo = 'https://github.com/anontzi/brainblox-docs'
const edit = computed(() => `${repo}/edit/main/docs/${page.value.relativePath}`)
const issue = computed(() => {
  const q = new URLSearchParams({
    template: 'page.yml',
    title: `[${lang.value.short}] ${page.value.title}`,
    page: `docs/${page.value.relativePath}`,
    language: lang.value.label,
  })
  return `${repo}/issues/new?${q}`
})
const how = computed(() => withBase(lang.value.prefix + 'about/contribute'))
</script>
<template>
  <div class="improve">
    <div class="tx"><b>{{ t.improve.title }}</b><span>{{ t.improve.text }}</span></div>
    <div class="bt">
      <a class="b brand" :href="edit" target="_blank" rel="noopener">✏️ {{ t.improve.edit }}</a>
      <a class="b alt" :href="issue" target="_blank" rel="noopener">🐞 {{ t.improve.issue }}</a>
    </div>
    <a class="how" :href="how">{{ t.improve.how }} →</a>
  </div>
</template>
<style scoped>
.improve { margin: 48px 0 8px; padding: 18px 20px; border: 2px solid var(--vp-c-border); border-radius: 16px; background: var(--vp-c-bg-soft); box-shadow: 4px 4px 0 var(--vp-c-border) }
.tx b { display: block; font-size: 16px; color: var(--vp-c-text-1) }
.tx span { display: block; margin-top: 4px; font-size: 14px; color: var(--vp-c-text-2) }
.bt { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 14px }
.b { display: inline-flex; align-items: center; gap: 6px; padding: 8px 16px; border: 2px solid var(--vp-c-border); border-radius: 999px; font: 600 14px Inter, sans-serif; text-decoration: none; box-shadow: 3px 3px 0 var(--vp-c-border) }
.b.brand { background: var(--vp-c-brand-1); color: #fff }
.b.alt { background: var(--vp-c-bg-elv); color: var(--vp-c-text-1) }
.b:hover { transform: translate(-1px, -1px); box-shadow: 4px 4px 0 var(--vp-c-border) }
.how { display: inline-block; margin-top: 12px; font-size: 13px; color: var(--vp-c-brand-1) }
</style>
