<script setup lang="ts">
import { computed, ref } from 'vue'
import { useChartColors, type EChartsOption } from '@zeros/ui'
import '@zeros/ui/chart-types'
import { dayLabel, daysBetween, dayValue, lastDays, parseRange, rand, scatterPoints } from '@/data/charts'
import ChartRange from './ChartRange.vue'

/**
 * Galería de gráficos (estilo "Chart.js"): líneas suaves, radar, área polar, burbujas,
 * dispersión, área apilada, columnas y barras agrupadas. Todo con ZChart (ECharts).
 */
const c = useChartColors()
const days = (r: string) => { const p = parseRange(r); return p ? daysBetween(p[0], p[1]) : [] }
const dashed = () => ({ show: true, lineStyle: { color: c.value.border } })

// ---------- Líneas suaves ----------
const lines = computed<EChartsOption>(() => {
  const x = Array.from({ length: 15 }, (_, i) => i * 10)
  const s = (name: string, k: number, base: number, amp: number) => ({
    name, type: 'line' as const, smooth: true, symbol: 'circle', symbolSize: 6, showSymbol: false, lineStyle: { width: 3 },
    data: x.map((v, i) => Math.round(base + i * amp + Math.sin(i / 1.6 + k) * 45 + rand(k * 50 + i) * 20)),
  })
  return {
    color: [c.value.primary, c.value.warning, c.value.alpha(c.value.warning, 0.6)],
    legend: { top: 0, right: 0 },
    tooltip: { trigger: 'axis' },
    grid: { left: 8, right: 16, top: 40, bottom: 8, containLabel: true },
    xAxis: { type: 'category', boundaryGap: false, data: x.map(String), splitLine: dashed() },
    yAxis: { type: 'value', max: 400 },
    series: [s('Andina', 1, 90, 17), s('Pacífico', 2, 80, 11), s('Caribe', 3, 70, 7)],
  }
})

// ---------- Radar ----------
const radar = computed<EChartsOption>(() => ({
  color: [c.value.error, c.value.primary],
  legend: { top: 0 },
  tooltip: {},
  radar: {
    radius: '65%', center: ['50%', '55%'], splitNumber: 5,
    indicator: ['Fuerza', 'Habilidad', 'Agilidad', 'Resistencia', 'Velocidad', 'Precisión'].map(name => ({ name, max: 100 })),
    axisName: { color: c.value.textMuted }, splitArea: { show: false },
    splitLine: { lineStyle: { color: c.value.border } }, axisLine: { lineStyle: { color: c.value.border } },
  },
  series: [{
    type: 'radar', symbol: 'none',
    data: [
      { name: 'Equipo Rojo', value: [25, 59, 90, 81, 60, 82], areaStyle: { opacity: 0.6 }, lineStyle: { width: 0 } },
      { name: 'Equipo Azul', value: [40, 100, 40, 90, 40, 90], areaStyle: { opacity: 0.6 }, lineStyle: { width: 0 } },
    ],
  }],
}))

// ---------- Área polar ----------
const polar = computed<EChartsOption>(() => ({
  legend: { orient: 'vertical', right: 0, top: 'middle' },
  tooltip: { trigger: 'item' },
  series: [{
    type: 'pie', roseType: 'area', radius: ['0%', '85%'], center: ['42%', '50%'], label: { show: false },
    data: [
      { name: 'África', value: 19, itemStyle: { color: c.value.primary } },
      { name: 'Asia', value: 17.5, itemStyle: { color: c.value.warning } },
      { name: 'Europa', value: 15, itemStyle: { color: c.value.alpha(c.value.error, 0.8) } },
      { name: 'América', value: 14.5, itemStyle: { color: c.value.info } },
      { name: 'Antártida', value: 10, itemStyle: { color: c.value.secondary } },
      { name: 'Oceanía', value: 13.5, itemStyle: { color: c.value.success } },
    ],
  }],
}))

// ---------- Burbujas ----------
const bubble = computed<EChartsOption>(() => {
  const pts = (k: number) => Array.from({ length: 14 }, (_, i) => [(i + 1) * 10 - (k ? 0 : 0), Math.round(80 + rand(k * 40 + i) * 260 + i * 6), Math.round(4 + rand(k * 70 + i) * 18)])
  return {
    color: [c.value.primary, c.value.warning],
    tooltip: { formatter: (p: any) => `${p.seriesName}<br/>x: ${p.value[0]} · y: ${p.value[1]} · tamaño: ${p.value[2]}` },
    legend: { top: 0, left: 0 },
    grid: { left: 8, right: 16, top: 40, bottom: 8, containLabel: true },
    xAxis: { type: 'value', min: 0, max: 140, interval: 10, splitLine: dashed() },
    yAxis: { type: 'value', min: 0, max: 400 },
    series: [0, 1].map(k => ({ name: k ? 'Producto B' : 'Producto A', type: 'scatter' as const, data: pts(k), symbolSize: (v: number[]) => v[2]! * 1.6 })),
  }
})

// ---------- Dispersión con periodo ----------
const period = ref(0)
const scatter = computed<EChartsOption>(() => ({
  color: [c.value.primary, c.value.warning, c.value.success],
  legend: { top: 0, left: 0 },
  tooltip: { formatter: (p: any) => `${p.seriesName}<br/>Precio: ${p.value[0]} · Ventas: ${p.value[1]}` },
  grid: { left: 8, right: 16, top: 40, bottom: 8, containLabel: true },
  xAxis: { type: 'value', min: 0, max: 140, interval: 10, splitLine: dashed() },
  yAxis: { type: 'value', min: 0, max: 400 },
  series: [
    { name: 'Modelo X', type: 'scatter', symbolSize: 10, data: scatterPoints(4, period.value, 14, [70, 135], [210, 360]) },
    { name: 'Modelo Y', type: 'scatter', symbolSize: 10, data: scatterPoints(5, period.value, 14, [10, 65], [90, 230]) },
    { name: 'Modelo Z', type: 'scatter', symbolSize: 10, data: scatterPoints(6, period.value, 14, [70, 115], [190, 350]) },
  ],
}))

// ---------- Área apilada ----------
const areaRange = ref(lastDays(14))
const area = computed<EChartsOption>(() => {
  const d = days(areaRange.value)
  const s = (name: string, k: number, min: number, max: number, color: string) => ({
    name, type: 'line' as const, stack: 't', smooth: false, symbol: 'none', lineStyle: { width: 0 },
    areaStyle: { color, opacity: 1 }, data: d.map(x => dayValue(x, k, min, max)),
  })
  return {
    color: [c.value.info, c.value.alpha(c.value.info, 0.5), c.value.border],
    legend: { top: 0, left: 0 },
    tooltip: { trigger: 'axis' },
    grid: { left: 8, right: 16, top: 40, bottom: 8, containLabel: true },
    xAxis: { type: 'category', boundaryGap: false, data: d.map(dayLabel), splitLine: dashed() },
    yAxis: { type: 'value', max: 400 },
    series: [
      s('Lima', 8, 40, 150, c.value.info),
      s('Bogotá', 9, 30, 110, c.value.alpha(c.value.info, 0.5)),
      s('Quito', 10, 20, 100, c.value.alpha(c.value.secondary, 0.2)),
    ],
  }
})

// ---------- Columnas ----------
const barRange = ref(lastDays(14))
const bars = computed<EChartsOption>(() => {
  const d = days(barRange.value)
  return {
    color: [c.value.warning],
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    grid: { left: 8, right: 8, top: 16, bottom: 8, containLabel: true },
    xAxis: { type: 'category', data: d.map(dayLabel), axisLabel: { rotate: 45 } },
    yAxis: { type: 'value', max: 400, splitLine: dashed() },
    series: [{ type: 'bar', name: 'Pedidos', barWidth: 15, itemStyle: { borderRadius: [6, 6, 0, 0] }, data: d.map(x => dayValue(x, 11, 50, 300)) }],
  }
})

// ---------- Barras horizontales agrupadas ----------
const groupRange = ref(lastDays(5))
const group = computed<EChartsOption>(() => {
  const d = days(groupRange.value).slice(-5)
  const fmt = new Intl.DateTimeFormat('es', { weekday: 'short' })
  return {
    color: [c.value.warning, c.value.info],
    legend: { top: 0, right: 0, icon: 'rect' },
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' }, valueFormatter: (v: unknown) => `$${v}` },
    grid: { left: 8, right: 16, top: 40, bottom: 8, containLabel: true },
    xAxis: { type: 'value', max: 800, splitLine: dashed() },
    yAxis: { type: 'category', inverse: true, data: d.map(x => fmt.format(x).toUpperCase()) },
    series: [
      { name: 'Mercado', type: 'bar', barWidth: 12, data: d.map(x => dayValue(x, 12, 100, 720)) },
      { name: 'Personal', type: 'bar', barWidth: 12, data: d.map(x => dayValue(x, 13, 200, 560)) },
    ],
  }
})
const groupTotal = computed(() => days(groupRange.value).slice(-5).reduce((s, x) => s + dayValue(x, 12, 100, 720) + dayValue(x, 13, 200, 560), 0) * 15)
</script>

<template>
  <VRow>
    <VCol cols="12">
      <VCard>
        <VCardItem title="Estadísticas" subtitle="Ventas por región a lo largo del año" />
        <VCardText><ZChart :option="lines" :height="400" /></VCardText>
      </VCard>
    </VCol>

    <VCol cols="12" md="6">
      <VCard title="Gráfico de radar" class="h-100">
        <VCardText><ZChart :option="radar" :height="350" /></VCardText>
      </VCard>
    </VCol>
    <VCol cols="12" md="6">
      <VCard title="Usuarios por continente" class="h-100">
        <VCardText><ZChart :option="polar" :height="350" /></VCardText>
      </VCard>
    </VCol>

    <VCol cols="12">
      <VCard>
        <VCardItem title="Gráfico de burbujas">
          <template #append><span class="text-h6">$100 000</span></template>
        </VCardItem>
        <VCardText><ZChart :option="bubble" :height="400" /></VCardText>
      </VCard>
    </VCol>

    <VCol cols="12">
      <VCard>
        <VCardItem title="Precio frente a ventas">
          <template #append>
            <VBtnToggle v-model="period" mandatory density="compact" variant="outlined" color="primary" divided>
              <VBtn :value="0">Diario</VBtn><VBtn :value="1">Mensual</VBtn><VBtn :value="2">Anual</VBtn>
            </VBtnToggle>
          </template>
        </VCardItem>
        <VCardText><ZChart :option="scatter" :height="400" /></VCardText>
      </VCard>
    </VCol>

    <VCol cols="12">
      <VCard>
        <VCardItem title="Visitas por ciudad">
          <template #append><ChartRange v-model="areaRange" /></template>
        </VCardItem>
        <VCardText><ZChart :option="area" :height="400" /></VCardText>
      </VCard>
    </VCol>

    <VCol cols="12" md="6">
      <VCard class="h-100">
        <VCardItem title="Últimos pedidos">
          <template #append><ChartRange v-model="barRange" /></template>
        </VCardItem>
        <VCardText><ZChart :option="bars" :height="400" /></VCardText>
      </VCard>
    </VCol>
    <VCol cols="12" md="6">
      <VCard class="h-100">
        <VCardItem title="Balance" :subtitle="`$${groupTotal.toLocaleString('es', { useGrouping: 'always' } as unknown as Intl.NumberFormatOptions)}`">
          <template #append><ChartRange v-model="groupRange" /></template>
        </VCardItem>
        <VCardText><ZChart :option="group" :height="400" /></VCardText>
      </VCard>
    </VCol>
  </VRow>
</template>
