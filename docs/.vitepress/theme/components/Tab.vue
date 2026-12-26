<script setup lang="ts">
import { inject } from 'vue'
const t = inject('tabs') as { active: { value: number }, next: () => number }
const index = t.next()
</script>
<template><div v-show="t.active.value === index" role="tabpanel"><slot /></div></template>
