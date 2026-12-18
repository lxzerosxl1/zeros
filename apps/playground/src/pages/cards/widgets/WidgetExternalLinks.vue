<script setup lang="ts">
import { computed } from 'vue'
import { useChartColors, type EChartsOption } from '@zeros/ui'

const colors = useChartColors()
const option = computed<EChartsOption>(() => {
  const c = colors.value
  return {
    grid: { left: 0, right: 0, top: 10, bottom: 0 },
    tooltip: { trigger: 'axis', axisPointer: { type: 'none' } },
    xAxis: { type: 'category', show: false, data: ['1', '2', '3', '4', '5', '6', '7'] },
    yAxis: { type: 'value', show: true, axisLabel: { show: false }, splitLine: { lineStyle: { type: 'dashed', color: c.border } } },
    series: [
      { name: 'Buscadores', type: 'bar', stack: 'l', barWidth: 7, data: [16, 12, 20, 14, 10, 22, 15], itemStyle: { color: c.primary, borderRadius: 4 } },
      { name: 'Anuncios', type: 'bar', stack: 'l', barWidth: 7, data: [8, 18, 6, 10, 16, 6, 12], itemStyle: { color: c.secondary, borderRadius: 4, borderWidth: 2, borderColor: c.surface } },
    ],
  }
})

const rows = [
  { name: 'Buscadores', value: '$845k', pct: 82, up: true, color: 'primary' },
  { name: 'Anuncios', value: '$12.5k', pct: 52, up: false, color: 'secondary' },
]
</script>

<template>
  <ZCard title="Enlaces externos" :more="['Actualizar', 'Compartir']" class="h-100">
    <VCardText>
      <ZChart :option="option" :height="190" />
      <VTable density="compact" class="mt-3">
        <tbody>
          <tr v-for="r in rows" :key="r.name">
            <td class="ps-0"><VIcon icon="circle" :color="r.color" size="10" class="me-2 z-fill" /><span class="text-high-emphasis">{{ r.name }}</span></td>
            <td class="text-end">{{ r.value }}</td>
            <td class="text-end text-high-emphasis">{{ r.pct }}%</td>
            <td class="text-end pe-0"><VIcon :icon="r.up ? 'chevron-up' : 'chevron-down'" :color="r.up ? 'success' : 'error'" size="20" /></td>
          </tr>
        </tbody>
      </VTable>
    </VCardText>
  </ZCard>
</template>
