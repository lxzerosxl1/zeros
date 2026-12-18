<script setup lang="ts">
const projects = [
  { name: 'Ilustración 3D', tool: 'Blender', budget: '$6.500', color: 'error', icon: 'box' },
  { name: 'App financiera', tool: 'Figma UI Kit', budget: '$4.290', color: 'primary', icon: 'smartphone' },
  { name: 'App de inventario', tool: 'Android', budget: '$44.500', color: 'warning', icon: 'package' },
  { name: 'Panel de control', tool: 'Vue + Vuetify', budget: '$12.690', color: 'info', icon: 'layout-dashboard' },
  { name: 'Tienda en línea', tool: 'Vue + Laravel', budget: '$10.850', color: 'success', icon: 'shopping-bag' },
]
</script>

<template>
  <ZCard title="Estadísticas de proyectos" :more="['Actualizar', 'Compartir', 'Eliminar']" class="h-100">
    <div class="d-flex justify-space-between px-5 py-3 z-table-head z-head-row">
      <span>Nombre</span><span>Presupuesto</span>
    </div>
    <VCardText class="pt-4">
      <VList class="z-card-list">
        <VListItem v-for="p in projects" :key="p.name">
          <template #prepend>
            <VAvatar rounded variant="tonal" :color="p.color" size="38"><VIcon :icon="p.icon" size="20" /></VAvatar>
          </template>
          <VListItemTitle>{{ p.name }}</VListItemTitle>
          <VListItemSubtitle class="text-body-2">{{ p.tool }}</VListItemSubtitle>
          <template #append>
            <VChip size="small" color="primary" variant="tonal">{{ p.budget }}</VChip>
          </template>
        </VListItem>
      </VList>
    </VCardText>
  </ZCard>
</template>

<style scoped>
.z-head-row { border-block: 1px solid rgba(var(--v-theme-on-surface), .12); }
</style>
