<script setup lang="ts">
import { computed } from 'vue'
import { useChartColors, type EChartsOption } from '@zeros/ui'

const colors = useChartColors()
const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul']

const option = computed<EChartsOption>(() => {
  const c = colors.value
  return {
    grid: { left: 0, right: 0, top: 10, bottom: 24 },
    tooltip: { trigger: 'axis', axisPointer: { type: 'none' } },
    xAxis: { type: 'category', data: months },
    yAxis: { type: 'value', show: false },
    series: [
      { name: 'Ingresos', type: 'bar', stack: 's', barWidth: 14, data: [40, 30, 38, 25, 44, 35, 28], itemStyle: { color: c.primary, borderRadius: [8, 8, 0, 0] } },
      { name: 'Gastos', type: 'bar', stack: 's', barWidth: 14, data: [-15, -20, -28, -35, -25, -18, -22], itemStyle: { color: c.alpha(c.primary, 0.16), borderRadius: [0, 0, 8, 8] } },
      { name: 'Neto', type: 'line', smooth: false, data: [25, 10, 18, -8, 26, 12, 8], symbolSize: 8, itemStyle: { color: c.warning }, lineStyle: { width: 2, color: c.warning } },
    ],
  }
})
</script>

<template>
  <ZCard title="Ventas semanales" subtitle="Total 85.4k ventas" :more="['Actualizar', 'Compartir']" class="h-100">
    <VCardText>
      <div class="d-flex justify-space-between mb-2">
        <div class="d-flex align-center ga-2">
          <VAvatar rounded variant="tonal" color="primary" size="34"><VIcon icon="trending-up" size="20" /></VAvatar>
          <div><div class="text-body-2">Ingreso neto</div><div class="text-high-emphasis font-weight-medium">$438.5k</div></div>
        </div>
        <div class="d-flex align-center ga-2">
          <VAvatar rounded variant="tonal" color="warning" size="34"><VIcon icon="circle-dollar-sign" size="20" /></VAvatar>
          <div><div class="text-body-2">Gastos</div><div class="text-high-emphasis font-weight-medium">$22.4k</div></div>
        </div>
      </div>
      <ZChart :option="option" :height="220" />
    </VCardText>
  </ZCard>
</template>
