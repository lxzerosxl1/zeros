<script setup lang="ts">
import { computed } from 'vue'
import { useChartColors, type EChartsOption } from '@zeros/ui'

const colors = useChartColors()
const data = [
  { name: 'Colombia', value: 13 },
  { name: 'Perú', value: 18 },
  { name: 'Chile', value: 18 },
  { name: 'Argentina', value: 24 },
  { name: 'Ecuador', value: 16 },
]

const option = computed<EChartsOption>(() => {
  const c = colors.value
  const w = c.warning
  return {
    tooltip: { trigger: 'item' },
    legend: { bottom: 0, itemGap: 16 },
    color: [w, c.alpha(w, 0.85), c.alpha(w, 0.65), c.alpha(w, 0.45), c.alpha(w, 0.25)],
    graphic: [
      { type: 'text', left: 'center', top: '38%', style: { text: '89k', fontSize: 28, fontWeight: 500, fill: c.text, fontFamily: 'Inter' } },
      { type: 'text', left: 'center', top: '52%', style: { text: '2026', fontSize: 13, fill: c.textMuted, fontFamily: 'Inter' } },
    ],
    series: [{
      type: 'pie',
      radius: ['62%', '80%'],
      center: ['50%', '48%'],
      startAngle: 225,
      endAngle: -45,
      padAngle: 2,
      itemStyle: { borderRadius: 2 },
      label: { show: false },
      data,
    }],
  }
})
</script>

<template>
  <ZCard title="Sesiones orgánicas" :more="['Actualizar', 'Compartir']" class="h-100">
    <VCardText><ZChart :option="option" :height="270" /></VCardText>
  </ZCard>
</template>
