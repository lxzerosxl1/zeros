<script setup lang="ts">
const instructors = [
  { name: 'Jorge Esteban', course: 'Inteligencia de negocios', courses: 33, color: 'primary', initials: 'JE' },
  { name: 'Beatriz Molina', course: 'Marketing digital', courses: 52, color: 'success', initials: 'BM' },
  { name: 'Benito Rojas', course: 'Diseño UI/UX', courses: 12, color: 'warning', initials: 'BR' },
  { name: 'Valeria Cruz', course: 'Vue', courses: 8, color: 'info', initials: 'VC' },
]
</script>

<template>
  <ZCard title="Instructores populares" :more="['Actualizar', 'Compartir', 'Eliminar']" class="h-100">
    <div class="d-flex justify-space-between px-5 py-3 z-table-head z-head-row">
      <span>Instructores</span><span>Cursos</span>
    </div>
    <VCardText class="pt-4">
      <VList class="z-card-list z-card-list--dense">
        <VListItem v-for="i in instructors" :key="i.name">
          <template #prepend>
            <VAvatar :color="i.color" variant="tonal" size="34" class="text-caption">{{ i.initials }}</VAvatar>
          </template>
          <VListItemTitle>{{ i.name }}</VListItemTitle>
          <VListItemSubtitle class="text-body-2">{{ i.course }}</VListItemSubtitle>
          <template #append>
            <span class="text-high-emphasis font-weight-medium">{{ i.courses }}</span>
          </template>
        </VListItem>
      </VList>
    </VCardText>
  </ZCard>
</template>

<style scoped>
.z-head-row { border-block: 1px solid rgba(var(--v-theme-on-surface), .12); }
</style>
