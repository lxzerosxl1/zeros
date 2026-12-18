<script setup lang="ts">
const rows = [
  { value: '84k', change: -24, title: 'Impresiones totales', icon: 'monitor', color: 'primary', progress: 75 },
  { value: '22k', change: 15, title: 'Pedidos totales', icon: 'shopping-bag', color: 'warning', progress: 60 },
]
</script>

<template>
  <VCard class="h-100">
    <template v-for="(r, i) in rows" :key="r.title">
      <VDivider v-if="i" />
      <VCardText class="d-flex align-center ga-4">
        <VProgressCircular :model-value="r.progress" :color="r.color" size="58" width="5">
          <VIcon :icon="r.icon" size="22" :color="r.color" />
        </VProgressCircular>
        <div>
          <div class="d-flex align-center ga-2">
            <h5 class="text-h5">{{ r.value }}</h5>
            <ZTrend :value="r.change" class="text-body-2" />
          </div>
          <div class="text-body-1">{{ r.title }}</div>
        </div>
      </VCardText>
    </template>
  </VCard>
</template>
