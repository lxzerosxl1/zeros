<script setup lang="ts">
const rows = [
  { label: 'Ganancia', value: '$54.234', change: 85, color: 'primary' },
  { label: 'Ventas', value: '8.657', change: 42, color: 'warning' },
  { label: 'Usuarios', value: '16.456', change: -12, color: 'info' },
]
</script>

<template>
  <ZCard title="Estadísticas generales" :more="['Actualizar', 'Compartir', 'Eliminar']" class="h-100">
    <VCardText>
      <div class="d-flex align-center ga-4 mb-6">
        <VAvatar rounded variant="tonal" color="primary" size="54"><VIcon icon="wallet" size="28" /></VAvatar>
        <div>
          <div class="text-h4 text-high-emphasis">$89.522</div>
          <div class="text-body-2">Ganancia de los últimos 6 meses</div>
        </div>
      </div>
      <div class="d-flex justify-space-between text-body-2 text-high-emphasis mb-2">Actividad actual</div>
      <VProgressLinear :model-value="85" color="primary" rounded height="6" class="mb-4" />
      <VTable density="compact" class="z-stat-table">
        <tbody>
          <tr v-for="r in rows" :key="r.label">
            <td class="ps-0"><VIcon icon="circle" :color="r.color" size="10" class="me-2 z-fill" />{{ r.label }}</td>
            <td class="text-end text-high-emphasis">{{ r.value }}</td>
            <td class="text-end pe-0" :class="r.change > 0 ? 'text-success' : 'text-error'">
              {{ r.change > 0 ? '+' : '' }}{{ r.change }}%
              <VIcon :icon="r.change > 0 ? 'chevron-up' : 'chevron-down'" size="18" />
            </td>
          </tr>
        </tbody>
      </VTable>
    </VCardText>
  </ZCard>
</template>

<style scoped>
.z-stat-table :deep(td) { block-size: 46px !important; }
</style>
