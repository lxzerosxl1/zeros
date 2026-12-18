<script setup lang="ts">
const stats = [
  { value: '8.458', title: 'Clientes', icon: 'user', color: 'primary' },
  { value: '$28.5k', title: 'Ganancia total', icon: 'chart-pie', color: 'warning' },
  { value: '2.450k', title: 'Transacciones', icon: 'arrow-left-right', color: 'info' },
]
</script>

<template>
  <ZCard title="Resumen de ventas" :more="['Actualizar', 'Compartir']">
    <template #subtitle>
      Total 42.5k ventas <ZTrend :value="18" class="text-body-2 font-weight-medium" />
    </template>
    <VCardText>
      <div class="d-flex justify-space-between flex-wrap ga-4">
        <div v-for="s in stats" :key="s.title" class="d-flex align-center ga-3">
          <VAvatar rounded variant="tonal" :color="s.color" size="40"><VIcon :icon="s.icon" size="24" /></VAvatar>
          <div>
            <h6 class="text-h6">{{ s.value }}</h6>
            <div class="text-body-2">{{ s.title }}</div>
          </div>
        </div>
      </div>
    </VCardText>
  </ZCard>
</template>
