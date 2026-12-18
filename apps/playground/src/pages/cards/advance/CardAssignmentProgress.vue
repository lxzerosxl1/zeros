<script setup lang="ts">
const items = [
  { title: 'Diseño de experiencia de usuario', tasks: 120, progress: 72, color: 'primary' },
  { title: 'Fundamentos básicos', tasks: 32, progress: 48, color: 'success' },
  { title: 'Componentes de React Native', tasks: 182, progress: 15, color: 'error' },
  { title: 'Teoría musical básica', tasks: 56, progress: 24, color: 'info' },
]
</script>

<template>
  <ZCard title="Progreso de tareas" :more="['Actualizar', 'Compartir', 'Eliminar']" class="h-100">
    <VCardText>
      <VList class="z-card-list">
        <VListItem v-for="it in items" :key="it.title">
          <template #prepend>
            <VProgressCircular :model-value="it.progress" :color="it.color" size="54" width="4" class="me-4">
              <span class="text-body-2 text-high-emphasis">{{ it.progress }}%</span>
            </VProgressCircular>
          </template>
          <VListItemTitle class="text-truncate">{{ it.title }}</VListItemTitle>
          <VListItemSubtitle class="text-body-2">{{ it.tasks }} tareas</VListItemSubtitle>
          <template #append>
            <VBtn icon variant="tonal" color="secondary" size="small" rounded="lg"><VIcon icon="chevron-right" size="20" /></VBtn>
          </template>
        </VListItem>
      </VList>
    </VCardText>
  </ZCard>
</template>
