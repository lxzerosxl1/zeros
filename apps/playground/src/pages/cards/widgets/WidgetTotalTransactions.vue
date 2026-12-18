<script setup lang="ts">
import { computed } from 'vue'
import { useChartColors, type EChartsOption } from '@zeros/ui'

const colors = useChartColors()
const days = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']

const option = computed<EChartsOption>(() => {
  const c = colors.value
  const bar = { type: 'bar' as const, stack: 'total', barWidth: 8, itemStyle: { borderRadius: 4 } }
  return {
    grid: { left: 8, right: 8, top: 24, bottom: 0, containLabel: true },
    tooltip: { trigger: 'axis', axisPointer: { type: 'none' } },
    xAxis: { type: 'value', position: 'top', min: -300, max: 300, interval: 100, axisLabel: { formatter: (v: number) => String(Math.abs(v)) } },
    yAxis: { type: 'category', data: days, show: false },
    series: [
      { ...bar, name: 'Esta semana', data: [-80, -150, -220, -280, -160, -90, -70], color: c.success },
      { ...bar, name: 'Semana pasada', data: [60, 140, 200, 260, 170, 100, 50], color: c.primary },
    ],
  }
})
</script>

<template>
  <VCard class="h-100">
    <VRow no-gutters class="h-100">
      <VCol cols="12" sm="7" class="z-border-end">
        <VCardItem><VCardTitle>Transacciones totales</VCardTitle></VCardItem>
        <VCardText><ZChart :option="option" :height="230" /></VCardText>
      </VCol>
      <VCol cols="12" sm="5">
        <VCardItem>
          <VCardTitle>Reporte</VCardTitle>
          <VCardSubtitle>Transacciones del último mes: $234.40k</VCardSubtitle>
          <template #append><ZMoreMenu :items="['Actualizar', 'Compartir']" /></template>
        </VCardItem>
        <VCardText>
          <div class="d-flex text-center py-4">
            <div class="flex-grow-1">
              <VAvatar rounded variant="tonal" color="success" size="40" class="mb-2"><VIcon icon="chart-pie" /></VAvatar>
              <div class="text-body-2">Esta semana</div>
              <div class="text-high-emphasis font-weight-medium">+82,45</div>
            </div>
            <VDivider vertical />
            <div class="flex-grow-1">
              <VAvatar rounded variant="tonal" color="primary" size="40" class="mb-2"><VIcon icon="circle-dollar-sign" /></VAvatar>
              <div class="text-body-2">Semana pasada</div>
              <div class="text-high-emphasis font-weight-medium">-24,86</div>
            </div>
          </div>
          <VDivider class="mb-4" />
          <div class="d-flex justify-space-between align-center">
            <div><div class="text-body-2">Rendimiento</div><div class="text-high-emphasis font-weight-medium">+94,15%</div></div>
            <VBtn>Ver reporte</VBtn>
          </div>
        </VCardText>
      </VCol>
    </VRow>
  </VCard>
</template>
