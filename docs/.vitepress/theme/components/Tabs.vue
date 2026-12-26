<script setup lang="ts">
// Tabs: <Tabs :labels="['Browser','Terminal']"><Tab>…</Tab><Tab>…</Tab></Tabs>
import { ref, provide, computed } from 'vue'
const props = defineProps<{ labels: string[] }>()
const active = ref(0)
let count = 0
provide('tabs', { active, next: () => count++ })
const labels = computed(() => props.labels)
</script>
<template>
  <div class="tabs">
    <div class="bar" role="tablist">
      <button v-for="(l, i) in labels" :key="l" role="tab" :aria-selected="active === i" :class="{ on: active === i }" @click="active = i">{{ l }}</button>
    </div>
    <div class="panel"><slot /></div>
  </div>
</template>
