<script setup lang="ts">
import { ref } from 'vue'

/** Preguntas frecuentes en paneles plegables. */
defineProps<{ items: { q: string; a: string }[] }>()
const open = ref<number[]>([0])
</script>

<template>
  <VExpansionPanels v-model="open" multiple variant="accordion" class="z-faq">
    <VExpansionPanel v-for="(f, i) in items" :key="f.q" :value="i" :title="f.q" :text="f.a" />
  </VExpansionPanels>
</template>
