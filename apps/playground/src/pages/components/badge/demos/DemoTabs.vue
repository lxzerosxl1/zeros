<script setup lang="ts">
import { ref } from 'vue'

const tab = ref('inbox')
const tabs = [
  { value: 'inbox', title: 'Recibidos', count: 3 },
  { value: 'mentions', title: 'Menciones', count: 1 },
  { value: 'tasks', title: 'Tareas', count: 2 },
]
</script>

<template>
  <VTabs v-model="tab" grow>
    <VTab v-for="t in tabs" :key="t.value" :value="t.value">
      <ZBadge :content="t.count" color="primary" floating>{{ t.title }}</ZBadge>
    </VTab>
  </VTabs>
</template>
