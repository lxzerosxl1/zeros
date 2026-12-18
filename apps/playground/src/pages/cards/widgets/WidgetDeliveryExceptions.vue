<script setup lang="ts">
import { computed } from 'vue'
import { useChartColors, type EChartsOption } from '@zeros/ui'

const colors = useChartColors()
const option = computed<EChartsOption>(() => {
  const c = colors.value
  const s = c.success
  return {
    tooltip: { trigger: 'item', formatter: '{b}: {d}%' },
    legend: { bottom: 0, orient: 'vertical', left: 'center' },
    color: [s, c.alpha(s, 0.8), c.alpha(s, 0.6), c.alpha(s, 0.4)],
    graphic: [
      { type: 'text', left: 'center', top: '27%', style: { text: '30%', fontSize: 28, fontWeight: 500, fill: c.text, fontFamily: 'Inter' } },
      { type: 'text', left: 'center', top: '38%', style: { text: 'Promedio de excepciones', fontSize: 13, fill: c.textMuted, fontFamily: 'Inter' } },
    ],
    series: [{
      type: 'pie',
      radius: ['58%', '78%'],
      center: ['50%', '36%'],
      padAngle: 2,
      itemStyle: { borderRadius: 2 },
      label: { show: false },
      data: [
        { name: 'Dirección incorrecta', value: 13 },
        { name: 'Condiciones del clima', value: 25 },
        { name: 'Festivos', value: 22 },
        { name: 'Daños en el transporte', value: 40 },
      ],
    }],
  }
})
</script>

<template>
  <ZCard title="Excepciones de entrega" :more="['Actualizar', 'Compartir']" class="h-100">
    <VCardText><ZChart :option="option" :height="400" /></VCardText>
  </ZCard>
</template>
