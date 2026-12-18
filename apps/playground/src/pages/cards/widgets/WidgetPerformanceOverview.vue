<script setup lang="ts">
import { computed } from 'vue'
import { useChartColors, type EChartsOption } from '@zeros/ui'

const colors = useChartColors()
const option = computed<EChartsOption>(() => ({
  grid: { left: 0, right: 0, top: 10, bottom: 10 },
  tooltip: { trigger: 'axis' },
  xAxis: { type: 'category', show: false, data: ['1', '2', '3', '4', '5', '6', '7', '8', '9'] },
  yAxis: { type: 'value', show: false },
  series: [{ type: 'line', step: 'middle', data: [5, 30, 15, 35, 5, 40, 20, 30, 10], symbol: 'none', lineStyle: { width: 5, color: colors.value.warning } }],
}))
</script>

<template>
  <ZCard title="Resumen de rendimiento" :more="['Actualizar', 'Compartir']" class="h-100">
    <VCardText>
      <ZChart :option="option" :height="180" />
      <div class="d-flex align-center ga-2 mt-3 text-body-2">
        <VIcon icon="circle" color="warning" size="10" class="z-fill" />
        Costo promedio por interacción: $5,65
      </div>
    </VCardText>
  </ZCard>
</template>
