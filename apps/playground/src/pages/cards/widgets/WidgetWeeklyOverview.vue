<script setup lang="ts">
import { computed } from 'vue'
import { useChartColors, type EChartsOption } from '@zeros/ui'

const colors = useChartColors()
const bars = [80, 60, 50, 55, 50, 90, 40]
const line = [60, 28, 22, 35, 36, 18, 12]

const option = computed<EChartsOption>(() => {
  const c = colors.value
  return {
    grid: { left: 0, right: 0, top: 10, bottom: 0, containLabel: true },
    tooltip: { trigger: 'axis', axisPointer: { type: 'none' } },
    xAxis: { type: 'category', show: false, data: ['L', 'M', 'M', 'J', 'V', 'S', 'D'] },
    yAxis: { type: 'value', max: 90, interval: 30, axisLabel: { formatter: (v: number) => `${v}k` } },
    series: [
      { type: 'bar', barWidth: 14, data: bars.map((v, i) => ({ value: v, itemStyle: { color: i === 5 ? c.primary : c.alpha(c.secondary, 0.16) } })), itemStyle: { borderRadius: 8 } },
      { type: 'line', data: line, symbolSize: 8, itemStyle: { color: c.primary, borderColor: c.surface, borderWidth: 2 }, lineStyle: { color: c.primary, width: 2 } },
    ],
  }
})
</script>

<template>
  <ZCard title="Resumen semanal" :more="['Actualizar', 'Compartir']" class="h-100">
    <VCardText>
      <ZChart :option="option" :height="200" />
      <div class="d-flex align-center ga-4 my-4">
        <span class="text-h4">62%</span>
        <span class="text-body-2">Tus ventas son un 35% 😎 mejores que el mes pasado</span>
      </div>
      <VBtn block>Detalles</VBtn>
    </VCardText>
  </ZCard>
</template>
