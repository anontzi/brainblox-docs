<script setup lang="ts">
// Home hero: title on the left, a small field of byte blocks on the right that fills in piece by piece,
// the way the game rebuilds a model from its on-chain pieces. Colours follow the game's byte palette:
// the first hex digit picks the hue, the second the lightness.
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { withBase } from 'vitepress'

const N = 12 * 9
const bytes = ref<number[]>(Array.from({ length: N }, (_, i) => (i * 97 + 31) % 256))
const shown = ref<boolean[]>(Array(N).fill(false))
const color = (b: number) => b === 0 ? '#c9c6d6' : `hsl(${(b >> 4) * 22.5} 62% ${34 + (b & 15) * 2.6}%)`
let t: ReturnType<typeof setInterval> | undefined
onMounted(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce) { shown.value = shown.value.map(() => true); return }
  let k = 0
  t = setInterval(() => {
    if (k < N) { const s = shown.value.slice(); s[(k * 37) % N] = true; shown.value = s; k++ }
    else {
      // once full, keep a few bytes changing, like new pieces arriving
      const b = bytes.value.slice(); const i = Math.floor(Math.random() * N); b[i] = Math.floor(Math.random() * 256); bytes.value = b
    }
  }, 45)
})
onBeforeUnmount(() => t && clearInterval(t))
const openSearch = () => (document.querySelector('.DocSearch-Button') as HTMLElement | null)?.click()
</script>

<template>
  <section class="hh">
    <div class="txt">
      <p class="hand">one block = one byte</p>
      <h1>Brainblox <em>Docs</em></h1>
      <p class="sub">Everything about Brainblox: the game where every block is one byte of a real AI on Solana, your post-quantum ML-DSA key, the bunker, the open relay vault and the tools for developers.</p>
      <button class="ask" @click="openSearch"><span>🔎</span> Search the docs… <kbd>Ctrl K</kbd></button>
      <div class="btns">
        <a class="b brand" :href="withBase('/start/')">Get started</a>
        <a class="b alt" href="https://brainblox.world/play.html">Play now ↗</a>
        <a class="b alt" :href="withBase('/openrelay/')">Open relay</a>
      </div>
    </div>
    <div class="art" aria-hidden="true">
      <img class="cube" :src="withBase('/img/favicon.svg')" alt="" />
      <div class="field">
        <i v-for="(b, i) in bytes" :key="i" :class="{ on: shown[i] }" :style="{ background: color(b) }" />
      </div>
      <p class="cap">a model, rebuilt piece by piece</p>
    </div>
  </section>
</template>

<style scoped>
.hh { display: grid; grid-template-columns: 1.15fr 1fr; gap: 40px; align-items: center; padding: 56px 0 10px }
.hand { font: 700 24px Caveat, cursive; color: var(--vp-c-brand-1); margin: 0 }
h1 { font: 400 64px/1 'Jersey 10', sans-serif; margin: 2px 0 12px; color: var(--vp-c-text-1) }
h1 em { font-style: normal; color: var(--vp-c-brand-1) }
.sub { font-size: 17px; line-height: 1.55; color: var(--vp-c-text-2); margin: 0 0 18px; max-width: 560px }
.ask { display: flex; align-items: center; gap: 10px; width: 100%; max-width: 520px; padding: 11px 14px; border: 2px solid var(--vp-c-border); border-radius: 999px; background: var(--vp-c-bg-elv); color: var(--vp-c-text-3); font-size: 15px; box-shadow: var(--shadow) }
.ask kbd { margin-left: auto; font: 12px 'JetBrains Mono', monospace; border: 1px solid var(--vp-c-divider); border-radius: 6px; padding: 1px 6px }
.btns { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 18px }
.b { font: 600 15px Inter, sans-serif; padding: 10px 18px; border-radius: 999px; border: 2px solid var(--ink); box-shadow: 3px 3px 0 var(--ink); text-decoration: none; transition: transform .15s }
.b:hover { transform: translate(-1px, -1px) }
.b.brand { background: var(--vio); color: #fff }
.b.alt { background: #fff; color: var(--ink) }
:global(.dark) .b.alt { background: #211B47; color: #ECE9FF; border-color: #9b8cff; box-shadow: 3px 3px 0 #6F63F0 }
.art { position: relative; justify-self: center; width: 100%; max-width: 440px }
.field { display: grid; grid-template-columns: repeat(12, 1fr); gap: 4px; padding: 14px; border: 2.5px solid var(--vp-c-border); border-radius: 18px; background: var(--vp-c-bg-elv); box-shadow: 6px 6px 0 var(--ink); transform: perspective(900px) rotateX(14deg) rotateZ(-6deg) }
:global(.dark) .field { box-shadow: 6px 6px 0 #6F63F0 }
.field i { aspect-ratio: 1; border-radius: 4px; opacity: 0; transform: translateY(-14px) scale(.6); transition: opacity .35s, transform .35s cubic-bezier(.2, 1.6, .4, 1), background .6s; box-shadow: inset 0 -3px 0 rgba(0,0,0,.18) }
.field i.on { opacity: 1; transform: none }
.cube { position: absolute; width: 74px; top: -40px; right: -6px; z-index: 2; animation: float 3.2s ease-in-out infinite; filter: drop-shadow(3px 4px 0 rgba(30,22,80,.25)) }
@keyframes float { 50% { transform: translateY(-10px) rotate(4deg) } }
.cap { text-align: center; font: 700 18px Caveat, cursive; color: var(--vp-c-brand-1); margin: 22px 0 0 }
@media (max-width: 860px) { .hh { grid-template-columns: 1fr; padding-top: 28px } h1 { font-size: 50px } .art { max-width: 360px } }
@media (prefers-reduced-motion: reduce) { .cube { animation: none } }
</style>
