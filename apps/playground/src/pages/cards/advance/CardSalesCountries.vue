<script setup lang="ts">
const rows = [
  { country: 'Colombia', sales: '18.879', pct: 15, up: false },
  { country: 'Perú', sales: '10.357', pct: 85, up: true },
  { country: 'Chile', sales: '4.860', pct: 48, up: true },
  { country: 'Ecuador', sales: '899', pct: 16, up: false },
  { country: 'Bolivia', sales: '43', pct: 35, up: true },
  { country: 'Argentina', sales: '18', pct: 12, up: true },
]
</script>

<template>
  <ZCard title="Más ventas por país" :more="['Últimos 28 días', 'Último mes', 'Último año']" class="h-100">
    <VCardText>
      <div class="d-flex align-center ga-3 mb-1">
        <span class="z-big-number text-high-emphasis">$22.842</span>
        <VChip size="small" color="success" variant="tonal">+42%</VChip>
      </div>
      <p class="text-body-2 mb-4">Ventas de los últimos 90 días</p>
    </VCardText>
    <VTable density="comfortable" class="mb-2">
      <tbody>
        <tr v-for="r in rows" :key="r.country">
          <td>{{ r.country }}</td>
          <td class="text-end text-high-emphasis">{{ r.sales }}</td>
          <td class="text-end">{{ r.pct }}%</td>
          <td class="text-end"><VIcon :icon="r.up ? 'chevron-up' : 'chevron-down'" :color="r.up ? 'success' : 'error'" size="20" /></td>
        </tr>
      </tbody>
    </VTable>
  </ZCard>
</template>

<style scoped>
.z-big-number { font-size: 46px; font-weight: 500; line-height: 56px; }
</style>
