<script setup lang="ts">
import { ref } from 'vue'

const tab = ref('recent')
const tabs = [
  { value: 'recent', title: 'Recientes', icon: 'phone', text: 'Llamadas recientes: aquí aparecen las últimas personas con las que hablaste, ordenadas de la más nueva a la más antigua.' },
  { value: 'favorites', title: 'Favoritos', icon: 'heart', text: 'Favoritos: los contactos que marcaste con un corazón para encontrarlos más rápido.' },
  { value: 'nearby', title: 'Cercanos', icon: 'contact', text: 'Cercanos: contactos que comparten su ubicación y están cerca de ti en este momento.' },
]
</script>

<template>
  <VTabs v-model="tab" stacked grow>
    <VTab v-for="t in tabs" :key="t.value" :value="t.value">
      <VIcon :icon="t.icon" class="mb-2" />
      {{ t.title }}
    </VTab>
  </VTabs>
  <VWindow v-model="tab" class="mt-5">
    <VWindowItem v-for="t in tabs" :key="t.value" :value="t.value">{{ t.text }}</VWindowItem>
  </VWindow>
</template>
