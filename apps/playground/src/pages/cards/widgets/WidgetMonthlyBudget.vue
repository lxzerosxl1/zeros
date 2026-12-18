<script setup lang="ts">
import { computed } from 'vue'
import { useChartColors, type EChartsOption } from '@zeros/ui'

const colors = useChartColors()
const data = [10, 30, 20, 52, 30, 64, 48, 88]

const option = computed<EChartsOption>(() => {
  const c = colors.value
  return {
    grid: { left: 0, right: 10, top: 12, bottom: 0 },
    tooltip: { trigger: 'axis' },
    xAxis: { type: 'category', show: false, boundaryGap: false, data: data.map((_, i) => String(i + 1)) },
    yAxis: { type: 'value', show: false },
    series: [{
      type: 'line',
      smooth: true,
      data: data.map((v, i) => (i === data.length - 1 ? { value: v, symbolSize: 12 } : v)),
      symbol: 'circle',
      symbolSize: 0,
      itemStyle: { color: c.surface, borderColor: c.success, borderWidth: 3 },
      lineStyle: { width: 4, color: c.success },
      areaStyle: {
        color: { type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: c.alpha(c.success, 0.25) }, { offset: 1, color: c.alpha(c.success, 0) }] },
      },
    }],
  }
})
</script>

<template>
  <ZCard title="Presupuesto mensual" :more="['Actualizar', 'Compartir']" class="h-100">
    <VCardText>
      <ZChart :option="option" :height="190" />
      <p class="text-body-2 mt-4 mb-0">El mes pasado tuviste $2,42 en gastos, 12 registros de ahorro y 4 facturas.</p>
    </VCardText>
  </ZCard>
</template>
