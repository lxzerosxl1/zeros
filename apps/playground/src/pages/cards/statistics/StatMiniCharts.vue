<script setup lang="ts">
import { computed } from 'vue'
import { useChartColors, type EChartsOption } from '@zeros/ui'
import { donut, sparkLine } from './useSpark'

const c = useChartColors()

const revenue = computed<EChartsOption>(() => ({
  grid: { left: 0, right: 0, top: 10, bottom: 0 },
  xAxis: { type: 'category', show: false, data: ['1', '2', '3', '4'] },
  yAxis: { type: 'value', show: false },
  series: [
    { type: 'bar', barWidth: 6, barGap: '40%', data: [40, 60, 30, 45], itemStyle: { color: c.value.primary, borderRadius: 3 } },
    { type: 'bar', barWidth: 6, data: [30, 50, 50, 20], itemStyle: { color: c.value.warning, borderRadius: 3 } },
  ],
}))

const sessions = computed(() => sparkLine([10, 30, 20, 40, 30, 60], c.value.primary, { smooth: false, endDot: true, dashedGrid: c.value.border }))

const overview = computed<EChartsOption>(() => donut([64, 36], [c.value.primary, c.value.alpha(c.value.primary, 0.16)], '64%', c.value.text, ['72%', '86%']))

const profit = computed<EChartsOption>(() => ({
  grid: { left: 0, right: 0, top: 10, bottom: 10 },
  xAxis: { type: 'category', show: false, data: ['1', '2', '3', '4', '5', '6'] },
  yAxis: { type: 'value', show: false },
  series: [
    { type: 'bar', stack: 'p', barWidth: 6, data: [20, 12, 26, 18, 14, 10], itemStyle: { color: c.value.secondary, borderRadius: 3 } },
    { type: 'bar', stack: 'p', barWidth: 6, data: [-10, -16, -8, -12, -18, -8], itemStyle: { color: c.value.error, borderRadius: 3 } },
  ],
}))

const sales = computed(() => sparkLine([5, 20, 10, 32, 20, 40], c.value.warning, { smooth: true }))

const growth = computed<EChartsOption>(() => donut([35, 40, 25], [c.value.primary, c.value.success, c.value.secondary], '12%', c.value.text, ['64%', '86%']))

const cards = computed(() => [
  { value: '$42.5k', change: -22, title: 'Ingresos totales', option: revenue.value },
  { value: '$38.5k', change: 62, title: 'Sesiones', option: sessions.value },
  { value: '$67.1k', change: 49, title: 'Resumen', option: overview.value },
  { value: '$88.5k', change: -18, title: 'Ganancia total', option: profit.value },
  { value: '$22.6k', change: 38, title: 'Ventas totales', option: sales.value },
  { value: '$27.9k', change: 16, title: 'Crecimiento total', option: growth.value },
])
</script>

<template>
  <VCol v-for="card in cards" :key="card.title" cols="12" sm="6" md="4" lg="2">
    <VCard class="h-100">
      <VCardText class="pb-2">
        <div class="d-flex align-center ga-1 flex-wrap">
          <h5 class="text-h5">{{ card.value }}</h5>
          <span class="text-body-2" :class="card.change >= 0 ? 'text-success' : 'text-error'">{{ card.change >= 0 ? '+' : '' }}{{ card.change }}%</span>
        </div>
        <div class="text-body-2">{{ card.title }}</div>
      </VCardText>
      <VCardText class="pt-0"><ZChart :option="card.option" :height="110" /></VCardText>
    </VCard>
  </VCol>
</template>
