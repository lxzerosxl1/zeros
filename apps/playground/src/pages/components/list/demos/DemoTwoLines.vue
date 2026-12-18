<script setup lang="ts">
const folders = [
  { title: 'Fotos', subtitle: '9 de enero de 2026' },
  { title: 'Recetas', subtitle: '17 de enero de 2026' },
  { title: 'Trabajo', subtitle: '28 de enero de 2026' },
]
const files = [
  { title: 'Itinerario de vacaciones', subtitle: '20 de enero de 2026', icon: 'clipboard' },
  { title: 'Remodelación de la cocina', subtitle: '10 de enero de 2026', icon: 'hard-drive' },
]
</script>

<template>
  <VList lines="two">
    <VListSubheader inset>Carpetas</VListSubheader>
    <VListItem v-for="f in folders" :key="f.title" :title="f.title" :subtitle="f.subtitle">
      <template #prepend>
        <VAvatar color="secondary" variant="tonal" icon="folder" />
      </template>
      <template #append>
        <VBtn icon="info" variant="text" color="default" />
      </template>
    </VListItem>

    <VDivider inset />

    <VListSubheader inset>Archivos</VListSubheader>
    <VListItem v-for="f in files" :key="f.title" :title="f.title" :subtitle="f.subtitle">
      <template #prepend>
        <VAvatar color="secondary" variant="tonal" :icon="f.icon" />
      </template>
      <template #append>
        <VBtn icon="info" variant="text" color="default" />
      </template>
    </VListItem>
  </VList>
</template>
