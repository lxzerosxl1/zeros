<script setup lang="ts">
import { computed } from 'vue'
import { useChartColors } from '@zeros/ui'
import { sparkLine } from './useSpark'

const c = useChartColors()
const sales = computed(() => sparkLine([10, 22, 12, 28, 18, 34], c.value.warning, { smooth: true, endDot: true }))
const profit = computed(() => sparkLine([30, 12, 26, 8, 28, 14], c.value.error, { smooth: true, endDot: true }))
</script>

<template>
  <VCard class="h-100">
    <VCardText class="d-flex align-center justify-space-between">
      <div>
        <h5 class="text-h5">152k</h5>
        <ZTrend :value="18.2" class="text-body-2" />
        <div class="text-body-2">Ventas totales</div>
      </div>
      <ZChart :option="sales" :height="60" style="inline-size: 110px;" />
    </VCardText>
    <VDivider />
    <VCardText class="d-flex align-center justify-space-between">
      <div>
        <h5 class="text-h5">89.5k</h5>
        <ZTrend :value="-8" class="text-body-2" />
        <div class="text-body-2">Ganancia total</div>
      </div>
      <ZChart :option="profit" :height="60" style="inline-size: 110px;" />
    </VCardText>
  </VCard>
</template>
