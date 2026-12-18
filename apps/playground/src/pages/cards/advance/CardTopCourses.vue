<script setup lang="ts">
const courses = [
  { title: 'Curso básico de videografía', views: '1.2k', icon: 'video', color: 'primary' },
  { title: 'Desarrollo front-end básico', views: '834', icon: 'code', color: 'info' },
  { title: 'Fundamentos de fotografía', views: '3.7k', icon: 'image', color: 'success' },
  { title: 'Diseño visual avanzado', views: '2.5k', icon: 'palette', color: 'warning' },
  { title: 'Tu primera clase de canto', views: '948', icon: 'headphones', color: 'error' },
]
</script>

<template>
  <ZCard title="Cursos destacados" :more="['Actualizar', 'Compartir', 'Eliminar']" class="h-100">
    <VCardText>
      <VList class="z-card-list">
        <VListItem v-for="c in courses" :key="c.title">
          <template #prepend>
            <VAvatar rounded variant="tonal" :color="c.color" size="38"><VIcon :icon="c.icon" size="20" /></VAvatar>
          </template>
          <VListItemTitle class="text-wrap me-2">{{ c.title }}</VListItemTitle>
          <template #append>
            <VChip size="small" variant="tonal">{{ c.views }} vistas</VChip>
          </template>
        </VListItem>
      </VList>
    </VCardText>
  </ZCard>
</template>
