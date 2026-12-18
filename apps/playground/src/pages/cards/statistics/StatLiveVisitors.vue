<script setup lang="ts">
import { computed } from 'vue'
import { useChartColors, type EChartsOption } from '@zeros/ui'

const c = useChartColors()
const data = [70, 118, 92, 49, 19, 49, 23, 82, 65, 23, 49, 65, 65]

const option = computed<EChartsOption>(() => ({
  grid: { left: 0, right: 0, top: 10, bottom: 0 },
  tooltip: { trigger: 'axis', axisPointer: { type: 'none' } },
  xAxis: { type: 'category', show: false, data: data.map((_, i) => String(i)) },
  yAxis: { type: 'value', show: false },
  series: [{ type: 'bar', barWidth: '45%', data, itemStyle: { color: c.value.success, borderRadius: [4, 4, 0, 0] } }],
}))
</script>

<template>
  <VCard class="h-100">
    <VCardItem>
      <VCardTitle>Visitantes en vivo</VCardTitle>
      <VCardSubtitle>890 visitantes conectados ahora</VCardSubtitle>
      <template #append><ZTrend :value="78.2" class="text-body-1 font-weight-medium" /></template>
    </VCardItem>
    <VCardText><ZChart :option="option" :height="250" /></VCardText>
  </VCard>
</template>
