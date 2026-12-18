<script setup lang="ts">
const rows = [
  { title: 'Sitio web', kind: 'Visitas directas', value: '12.348', change: 12, icon: 'globe', color: 'primary' },
  { title: 'Comunidad', kind: 'Foro', value: '8.450', change: 32, icon: 'users', color: 'error' },
  { title: 'Correo', kind: 'Campañas', value: '350', change: -18, icon: 'mail', color: 'info' },
  { title: 'Video', kind: 'Canal propio', value: '25.566', change: 45, icon: 'circle-play', color: 'warning' },
  { title: 'Blog', kind: 'Artículos', value: '1.456', change: 8, icon: 'newspaper', color: 'success' },
]
</script>

<template>
  <ZCard title="Visitas por canal" :more="['Actualizar', 'Compartir', 'Eliminar']" class="h-100">
    <VCardText>
      <div class="d-flex align-center ga-1">
        <span class="text-h4 text-high-emphasis">$24.895</span>
        <span class="text-success d-flex align-center"><VIcon icon="chevron-up" size="20" />62%</span>
      </div>
      <p class="text-body-2 mb-6">Visitas del último año</p>
      <VList class="z-card-list z-card-list--dense">
        <VListItem v-for="r in rows" :key="r.title">
          <template #prepend>
            <VAvatar variant="tonal" :color="r.color" size="38"><VIcon :icon="r.icon" size="20" /></VAvatar>
          </template>
          <VListItemTitle>{{ r.title }}</VListItemTitle>
          <VListItemSubtitle class="text-body-2">{{ r.kind }}</VListItemSubtitle>
          <template #append>
            <div class="d-flex align-center ga-3">
              <span class="text-high-emphasis">{{ r.value }}</span>
              <VChip size="small" :color="r.change > 0 ? 'success' : 'error'" variant="tonal">{{ r.change > 0 ? '+' : '' }}{{ r.change }}%</VChip>
            </div>
          </template>
        </VListItem>
      </VList>
    </VCardText>
  </ZCard>
</template>
