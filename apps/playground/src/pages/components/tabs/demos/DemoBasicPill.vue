<script setup lang="ts">
import { ref } from 'vue'

const tab = ref('one')
const tabs = [
  { value: 'one', title: 'Pestaña uno' },
  { value: 'two', title: 'Pestaña dos' },
  { value: 'three', title: 'Pestaña tres' },
]
</script>

<template>
  <VTabs v-model="tab" class="z-tabs-pill">
    <VTab v-for="t in tabs" :key="t.value" :value="t.value">{{ t.title }}</VTab>
  </VTabs>
  <VWindow v-model="tab" class="mt-5">
    <VWindowItem v-for="t in tabs" :key="t.value" :value="t.value">
      {{ t.title }}: Organiza el contenido en pestañas para que el usuario vea solo una sección a la vez. Cada pestaña muestra su propio contenido sin recargar la página y el cambio entre ellas es inmediato.
    </VWindowItem>
  </VWindow>
</template>
