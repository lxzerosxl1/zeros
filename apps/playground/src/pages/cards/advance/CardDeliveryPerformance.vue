<script setup lang="ts">
const rows = [
  { title: 'Paquetes en tránsito', change: 25.8, value: '10k', icon: 'gift', color: 'primary' },
  { title: 'Paquetes en reparto', change: 4.3, value: '5k', icon: 'truck', color: 'info' },
  { title: 'Paquetes entregados', change: -12.5, value: '15k', icon: 'check', color: 'success' },
  { title: 'Tasa de entrega exitosa', change: 35.6, value: '95%', icon: 'house', color: 'warning' },
  { title: 'Tiempo promedio de entrega', change: -2.15, value: '2.5 días', icon: 'timer', color: 'secondary' },
  { title: 'Satisfacción del cliente', change: 5.7, value: '4.5/5', icon: 'user', color: 'error' },
]
</script>

<template>
  <ZCard title="Rendimiento de entregas" subtitle="12% más este mes" :more="['Actualizar', 'Compartir', 'Eliminar']" class="h-100">
    <VCardText>
      <VList class="z-card-list z-card-list--dense">
        <VListItem v-for="r in rows" :key="r.title">
          <template #prepend>
            <VAvatar rounded variant="tonal" :color="r.color" size="38"><VIcon :icon="r.icon" size="20" /></VAvatar>
          </template>
          <VListItemTitle class="font-weight-regular text-body-1">{{ r.title }}</VListItemTitle>
          <VListItemSubtitle :class="r.change > 0 ? 'text-success' : 'text-error'" class="d-flex align-center text-body-2">
            <VIcon :icon="r.change > 0 ? 'chevron-up' : 'chevron-down'" size="18" />{{ r.change }}%
          </VListItemSubtitle>
          <template #append>
            <span class="text-high-emphasis font-weight-medium">{{ r.value }}</span>
          </template>
        </VListItem>
      </VList>
    </VCardText>
  </ZCard>
</template>
