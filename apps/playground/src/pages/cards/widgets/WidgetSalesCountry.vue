<script setup lang="ts">
import { computed } from 'vue'
import { useChartColors, type EChartsOption } from '@zeros/ui'

const colors = useChartColors()
const rows: [string, number, string][] = [['CO', 17165, 'primary'], ['PE', 13850, 'success'], ['CL', 12375, 'warning'], ['AR', 9567, 'info'], ['EC', 7880, 'error']]

const option = computed<EChartsOption>(() => {
  const c = colors.value as unknown as Record<string, string>
  return {
    grid: { left: 0, right: 8, top: 0, bottom: 0, containLabel: true },
    tooltip: { trigger: 'item' },
    xAxis: { type: 'value', max: 20000, interval: 4000, axisLabel: { formatter: (v: number) => `${v / 1000}k` }, splitLine: { show: true, lineStyle: { type: 'dashed', color: c.border } } },
    yAxis: { type: 'category', inverse: true, data: rows.map(r => r[0]), axisLabel: { color: c.text, fontSize: 13 } },
    series: [{
      type: 'bar',
      barWidth: 22,
      data: rows.map(r => ({ value: r[1], itemStyle: { color: c[r[2]], borderRadius: 4 } })),
      label: { show: true, position: 'inside', color: '#fff', fontSize: 12, fontWeight: 500 },
    }],
  }
})
</script>

<template>
  <ZCard title="Ventas por país" subtitle="Total $42.580 en ventas" :more="['Actualizar', 'Compartir']" class="h-100">
    <VCardText><ZChart :option="option" :height="250" /></VCardText>
  </ZCard>
</template>
