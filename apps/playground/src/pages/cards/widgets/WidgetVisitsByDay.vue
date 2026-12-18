<script setup lang="ts">
import { computed } from 'vue'
import { useChartColors, type EChartsOption } from '@zeros/ui'

const colors = useChartColors()
const values = [38, 55, 48, 65, 80, 38, 48]
const strong = [1, 3, 4]

const option = computed<EChartsOption>(() => {
  const c = colors.value
  return {
    grid: { left: 0, right: 0, top: 10, bottom: 24 },
    tooltip: { trigger: 'axis', axisPointer: { type: 'none' } },
    xAxis: { type: 'category', data: ['D', 'L', 'M', 'M', 'J', 'V', 'S'] },
    yAxis: { type: 'value', show: false },
    series: [{
      type: 'bar',
      barWidth: '45%',
      data: values.map((v, i) => ({ value: v, itemStyle: { color: strong.includes(i) ? c.primary : c.alpha(c.primary, 0.16) } })),
      itemStyle: { borderRadius: 8 },
    }],
  }
})
</script>

<template>
  <ZCard title="Visitas por día" subtitle="Total 248.5k visitas" :more="['Actualizar', 'Compartir']" class="h-100">
    <VCardText>
      <ZChart :option="option" :height="210" />
      <div class="d-flex justify-space-between align-center mt-4">
        <div>
          <div class="text-high-emphasis font-weight-medium">Día con más visitas</div>
          <div class="text-body-2">Total 62.4k visitas el jueves</div>
        </div>
        <VBtn icon variant="tonal" size="small" rounded="lg"><VIcon icon="chevron-right" size="20" /></VBtn>
      </div>
    </VCardText>
  </ZCard>
</template>
