<script setup lang="ts">
// "Was this helpful?" Nothing is tracked: a reaction opens a short GitHub issue for this page, or just says thanks.
import { ref } from 'vue'
import { useData } from 'vitepress'
const { page } = useData()
const done = ref('')
function react(kind: string) {
  done.value = kind
  if (kind !== 'yes') {
    const title = encodeURIComponent(`Docs: ${page.value.title} (${kind === 'no' ? 'not helpful' : 'unclear'})`)
    const body = encodeURIComponent(`Page: ${page.value.relativePath}\n\nWhat was missing or unclear?\n`)
    window.open(`https://github.com/anontzi/brainblox-docs/issues/new?title=${title}&body=${body}`, '_blank', 'noopener')
  }
}
</script>
<template>
  <div class="helpful">
    <div v-if="!done">Was this helpful?</div>
    <div v-else>Thanks{{ done === 'yes' ? '!' : ', tell us more on GitHub.' }}</div>
    <div class="row" v-if="!done">
      <button title="Yes" @click="react('yes')">🙂</button>
      <button title="Not sure" @click="react('unsure')">😐</button>
      <button title="No" @click="react('no')">🙁</button>
    </div>
  </div>
</template>
