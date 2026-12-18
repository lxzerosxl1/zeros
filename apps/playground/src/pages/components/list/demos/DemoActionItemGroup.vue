<script setup lang="ts">
import { ref } from 'vue'

const selected = ref<string[]>([])
const items = [
  { value: 'notifications', title: 'Notificaciones', subtitle: 'Avísame cuando haya novedades en los proyectos en los que participo' },
  { value: 'sound', title: 'Sonido', subtitle: 'Reproducir un sonido corto al recibir un mensaje nuevo' },
  { value: 'summary', title: 'Resumen semanal', subtitle: 'Enviarme cada lunes un correo con la actividad de la semana anterior' },
]
</script>

<template>
  <VList v-model:selected="selected" lines="three" select-strategy="leaf">
    <VListSubheader>General</VListSubheader>
    <VListItem v-for="item in items" :key="item.value" :value="item.value" :title="item.title" :subtitle="item.subtitle" :active="false">
      <template #prepend="{ isSelected }">
        <VListItemAction start>
          <ZCheckbox :model-value="isSelected" hide-details />
        </VListItemAction>
      </template>
    </VListItem>
  </VList>
</template>
