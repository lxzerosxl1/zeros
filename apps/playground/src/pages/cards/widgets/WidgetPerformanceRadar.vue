<script setup lang="ts">
import { computed } from 'vue'
import { useChartColors, type EChartsOption } from '@zeros/ui'

const colors = useChartColors()
const option = computed<EChartsOption>(() => {
  const c = colors.value
  return {
    tooltip: {},
    legend: { bottom: 0, data: ['Ingresos', 'Patrimonio'] },
    radar: {
      center: ['50%', '46%'],
      radius: '66%',
      indicator: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'].map(name => ({ name, max: 120 })),
      axisName: { color: c.textMuted, fontSize: 13 },
      splitLine: { lineStyle: { color: c.border } },
      splitArea: { show: false },
      axisLine: { lineStyle: { color: c.border } },
    },
    series: [{
      type: 'radar',
      symbol: 'none',
      data: [
        { name: 'Ingresos', value: [70, 90, 80, 95, 75, 90], itemStyle: { color: c.warning }, areaStyle: { color: c.alpha(c.warning, 0.85) }, lineStyle: { width: 0 } },
        { name: 'Patrimonio', value: [110, 72, 62, 65, 100, 75], itemStyle: { color: c.primary }, areaStyle: { color: c.alpha(c.primary, 0.85) }, lineStyle: { width: 0 } },
      ],
    }],
  }
})
</script>

<template>
  <ZCard title="Rendimiento" :more="['Actualizar', 'Compartir']" class="h-100">
    <VCardText><ZChart :option="option" :height="290" /></VCardText>
  </ZCard>
</template>
