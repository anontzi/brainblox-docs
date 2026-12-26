<script setup lang="ts">
// A framed image or video with a caption. src is relative to /public.
import { withBase } from 'vitepress'
defineProps<{ src: string, caption?: string, alt?: string, small?: boolean, video?: boolean, poster?: string }>()
</script>
<template>
  <figure class="fig" :class="{ small }">
    <div class="frame">
      <video v-if="video" :src="withBase(src)" :poster="poster ? withBase(poster) : undefined" autoplay muted loop playsinline controls preload="metadata" />
      <img v-else :src="withBase(src)" :alt="alt || caption || ''" loading="lazy" />
    </div>
    <figcaption v-if="caption">{{ caption }}</figcaption>
  </figure>
</template>
