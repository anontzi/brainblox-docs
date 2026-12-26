<script setup lang="ts">
// "Was this helpful?" Nothing is tracked: a reaction opens a short GitHub issue for this page, or just says thanks.
import { ref } from 'vue'
import { useData } from 'vitepress'
import { useLang } from '../lang'
const { page } = useData()
const { t, lang } = useLang()
const done = ref('')
function react(kind: string) {
  done.value = kind
  if (kind !== 'yes') {
    const q = new URLSearchParams({
      template: 'page.yml',
      title: `[${lang.value.short}] ${page.value.title} (${kind === 'no' ? 'not helpful' : 'unclear'})`,
      page: `docs/${page.value.relativePath}`,
      language: lang.value.label,
    })
    window.open(`https://github.com/anontzi/brainblox-docs/issues/new?${q}`, '_blank', 'noopener')
  }
}
</script>
<template>
  <div class="helpful">
    <div v-if="!done">{{ t.helpful.q }}</div>
    <div v-else>{{ done === 'yes' ? t.helpful.thanks : t.helpful.more }}</div>
    <div class="row" v-if="!done">
      <button :title="t.helpful.yes" @click="react('yes')">🙂</button>
      <button :title="t.helpful.unsure" @click="react('unsure')">😐</button>
      <button :title="t.helpful.no" @click="react('no')">🙁</button>
    </div>
  </div>
</template>
