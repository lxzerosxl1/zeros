<script setup lang="ts">
import { computed, ref } from 'vue'
import { useChartColors, type EChartsOption } from '@zeros/ui'
import '@zeros/ui/chart-types'
import { dayLabel, daysBetween, dayValue, lastDays, parseRange, rand, scatterPoints } from '@/data/charts'
import ChartRange from './ChartRange.vue'

/**
 * Galería de gráficos (estilo "Apex"): área, columnas, dispersión, línea, barras, velas,
 * mapa de calor, barras radiales, radar y dona. Todo con ZChart (ECharts) y el tema de Zeros.
 */
const c = useChartColors()
const days = (r: string) => { const p = parseRange(r); return p ? daysBetween(p[0], p[1]) : [] }
const money = (n: number) => n.toLocaleString('es', { useGrouping: 'always', minimumFractionDigits: 2, maximumFractionDigits: 2 } as unknown as Intl.NumberFormatOptions)

// ---------- Área apilada ----------
const areaRange = ref(lastDays(13))
const area = computed<EChartsOption>(() => {
  const d = days(areaRange.value)
  const p = c.value.primary
  const s = (name: string, serie: number, min: number, max: number, a: number) => ({
    name, type: 'line' as const, stack: 'total', smooth: false, symbol: 'none', lineStyle: { width: 0 },
    areaStyle: { color: c.value.alpha(p, a), opacity: 1 }, emphasis: { focus: 'series' as const },
    data: d.map(x => dayValue(x, serie, min, max)),
  })
  return {
    color: [p, c.value.alpha(p, 0.6), c.value.alpha(p, 0.3)],
    legend: { top: 0, left: 0 },
    tooltip: { trigger: 'axis' },
    grid: { left: 8, right: 16, top: 44, bottom: 8, containLabel: true },
    xAxis: { type: 'category', boundaryGap: false, data: d.map(dayLabel), splitLine: { show: true, lineStyle: { color: c.value.border } } },
    yAxis: { type: 'value' },
    series: [s('Ventas', 3, 5, 40, 1), s('Clics', 2, 40, 160, 0.6), s('Visitas', 1, 30, 120, 0.3)],
  }
})

// ---------- Columnas apiladas ----------
const colRange = ref(lastDays(9))
const columns = computed<EChartsOption>(() => {
  const d = days(colRange.value)
  return {
    color: [c.value.primary, c.value.alpha(c.value.primary, 0.3)],
    legend: { top: 0, left: 0, icon: 'rect' },
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    grid: { left: 8, right: 8, top: 40, bottom: 8, containLabel: true },
    xAxis: { type: 'category', data: d.map(dayLabel) },
    yAxis: { type: 'value', max: 240, interval: 60 },
    series: [
      { name: 'Sede Norte', type: 'bar', stack: 't', barWidth: 15, data: d.map(x => dayValue(x, 4, 40, 160)) },
      { name: 'Sede Sur', type: 'bar', stack: 't', barWidth: 15, itemStyle: { borderRadius: [8, 8, 0, 0] }, data: d.map(x => dayValue(x, 5, 30, 90)) },
    ],
  }
})

// ---------- Dispersión con periodo ----------
const period = ref(0)
const scatter = computed<EChartsOption>(() => ({
  color: [c.value.warning, c.value.primary, c.value.success],
  legend: { top: 0, left: 0 },
  tooltip: { trigger: 'item', formatter: (p: any) => `${p.seriesName}<br/>Horas: ${p.value[0]} · Usuarios: ${p.value[1]}` },
  grid: { left: 8, right: 16, top: 40, bottom: 8, containLabel: true },
  xAxis: { type: 'value', min: 5, max: 23, splitLine: { show: true, lineStyle: { color: c.value.border, type: 'dashed' } } },
  yAxis: { type: 'value', max: 400 },
  series: [
    { name: 'Vue', type: 'scatter', symbolSize: 10, data: scatterPoints(1, period.value, 12, [5, 13], [90, 230]) },
    { name: 'React', type: 'scatter', symbolSize: 10, data: scatterPoints(2, period.value, 12, [13, 21], [120, 340]) },
    { name: 'Svelte', type: 'scatter', symbolSize: 10, data: scatterPoints(3, period.value, 12, [14, 23], [80, 400]) },
  ],
}))

// ---------- Línea (balance) ----------
const lineDays = daysBetween(new Date(Date.now() - 14 * 86400000), new Date())
const line = computed<EChartsOption>(() => ({
  color: [c.value.warning],
  tooltip: { trigger: 'axis', valueFormatter: (v: unknown) => `$${v}` },
  grid: { left: 8, right: 16, top: 16, bottom: 8, containLabel: true },
  xAxis: { type: 'category', boundaryGap: false, data: lineDays.map(dayLabel), splitLine: { show: true, lineStyle: { color: c.value.border, type: 'dashed' } } },
  yAxis: { type: 'value', max: 300 },
  series: [{ type: 'line', name: 'Balance', symbol: 'none', lineStyle: { width: 3 }, data: lineDays.map(x => dayValue(x, 6, 40, 290)) }],
}))

// ---------- Barras horizontales ----------
const hbarRange = ref(lastDays(7))
const hbar = computed<EChartsOption>(() => {
  const d = days(hbarRange.value).slice(-7)
  const fmt = new Intl.DateTimeFormat('es', { weekday: 'short', day: 'numeric' })
  return {
    color: [c.value.info],
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' }, valueFormatter: (v: unknown) => `$${v}` },
    grid: { left: 8, right: 16, top: 8, bottom: 8, containLabel: true },
    xAxis: { type: 'value', max: 800, splitLine: { show: true, lineStyle: { color: c.value.border, type: 'dashed' } } },
    yAxis: { type: 'category', inverse: true, data: d.map(x => fmt.format(x).toUpperCase()) },
    series: [{ type: 'bar', name: 'Balance', barWidth: 10, itemStyle: { borderRadius: 8 }, data: d.map(x => dayValue(x, 7, 150, 760)) }],
  }
})
const hbarTotal = computed(() => money(days(hbarRange.value).slice(-7).reduce((s, x) => s + dayValue(x, 7, 150, 760) * 13.3, 0)))

// ---------- Velas ----------
const stockRange = ref(lastDays(150))
const candle = computed<EChartsOption>(() => {
  // Una vela por semana: [apertura, cierre, mínimo, máximo]
  const all = days(stockRange.value).filter((_, i) => i % 7 === 0)
  let price = 320
  const data = all.map((x, i) => {
    const open = price
    const close = Math.max(60, Math.round(open + (rand(i + 3) - 0.48) * 110))
    price = close
    return [open, close, Math.min(open, close) - Math.round(rand(i + 9) * 45), Math.max(open, close) + Math.round(rand(i + 13) * 45)]
  })
  const fmt = new Intl.DateTimeFormat('es', { day: 'numeric', month: 'short' })
  return {
    tooltip: { trigger: 'axis', axisPointer: { type: 'cross' } },
    grid: { left: 8, right: 16, top: 16, bottom: 8, containLabel: true },
    xAxis: { type: 'category', data: all.map(x => fmt.format(x)) },
    yAxis: { type: 'value', scale: true },
    series: [{ type: 'candlestick', name: 'Precio', barWidth: 14, data, itemStyle: { color: c.value.success, color0: c.value.error, borderColor: c.value.success, borderColor0: c.value.error } }],
  }
})
const lastClose = computed(() => {
  const series = (candle.value.series as { data: number[][] }[])[0]!.data
  return money((series.at(-1)?.[1] ?? 0) * 163.1)
})

// ---------- Mapa de calor ----------
const weekdays = ['DOM', 'LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB']
const heat = computed<EChartsOption>(() => {
  const data: number[][] = []
  for (let w = 0; w < 7; w++) for (let h = 0; h < 24; h++) data.push([h, w, Math.round(rand(w * 100 + h) * 60)])
  const p = c.value.primary
  return {
    tooltip: { formatter: (x: any) => `${weekdays[x.value[1]]} ${x.value[0]}:00 — ${x.value[2]} ventas` },
    grid: { left: 8, right: 8, top: 8, bottom: 56, containLabel: true },
    xAxis: { type: 'category', data: Array.from({ length: 24 }, (_, i) => `${i}h`), axisLabel: { show: false } },
    yAxis: { type: 'category', data: weekdays },
    visualMap: {
      type: 'piecewise', orient: 'horizontal', left: 'center', bottom: 0, itemWidth: 10, itemHeight: 10, itemGap: 16,
      textStyle: { color: c.value.text }, align: 'left',
      pieces: [0, 10, 20, 30, 40, 50].map((v, i) => ({ min: v, max: v + 10, label: `${v}-${v + 10}`, color: c.value.alpha(p, 0.25 + i * 0.15) })),
    },
    series: [{ type: 'heatmap', data, itemStyle: { borderColor: c.value.surface, borderWidth: 3 } }],
  }
})

// ---------- Barras radiales ----------
const radial = computed<EChartsOption>(() => {
  const items = [
    { name: 'Compartidos', value: 50, color: c.value.primary },
    { name: 'Respuestas', value: 70, color: c.value.info },
    { name: 'Comentarios', value: 80, color: c.value.warning },
  ]
  return {
    legend: { bottom: 0, data: items.map(i => i.name).reverse() },
    tooltip: { trigger: 'item', valueFormatter: (v: unknown) => `${v} %` },
    polar: { radius: ['30%', '78%'], center: ['50%', '45%'] },
    angleAxis: { max: 100, startAngle: 90, show: false },
    radiusAxis: { type: 'category', data: items.map(i => i.name), show: false },
    series: [
      { type: 'bar', coordinateSystem: 'polar', barWidth: 12, roundCap: true, showBackground: true, backgroundStyle: { color: c.value.border },
        data: items.map(i => ({ name: i.name, value: i.value, itemStyle: { color: i.color } })), name: 'Estadística' },
      ...items.map(i => ({ type: 'bar' as const, coordinateSystem: 'polar' as const, name: i.name, data: [], itemStyle: { color: i.color } })),
    ],
    graphic: [{ type: 'text', left: 'center', top: '40%', style: { text: 'Comentarios\n80 %', fill: c.value.text, fontSize: 15, align: 'center', lineHeight: 24 } }],
  }
})

// ---------- Radar ----------
const radar = computed<EChartsOption>(() => ({
  color: [c.value.primary, c.value.error],
  legend: { bottom: 0 },
  tooltip: {},
  radar: {
    radius: '62%', center: ['50%', '46%'], splitNumber: 4,
    indicator: ['Batería', 'Diseño', 'Cámara', 'Memoria', 'Almacenamiento', 'Pantalla', 'Sistema', 'Precio'].map(name => ({ name, max: 100 })),
    axisName: { color: c.value.textMuted }, splitArea: { show: false },
    splitLine: { lineStyle: { color: c.value.border } }, axisLine: { lineStyle: { color: c.value.border } },
  },
  series: [{
    type: 'radar', symbol: 'none',
    data: [
      { name: 'Modelo A', value: [41, 64, 81, 60, 42, 42, 33, 23], areaStyle: { opacity: 0.8 }, lineStyle: { width: 0 } },
      { name: 'Modelo B', value: [65, 46, 42, 25, 58, 63, 76, 43], areaStyle: { opacity: 0.8 }, lineStyle: { width: 0 } },
    ],
  }],
}))

// ---------- Dona ----------
const donutItems = computed(() => [
  { name: 'Operaciones', value: 42, color: c.value.warning },
  { name: 'Redes', value: 7, color: c.value.alpha(c.value.error, 0.6) },
  { name: 'Contratación', value: 24, color: c.value.primary },
  { name: 'I+D', value: 27, color: c.value.success },
])
const donutFocus = ref(0)
const donut = computed<EChartsOption>(() => {
  const f = donutItems.value[donutFocus.value]!
  return {
    legend: { bottom: 0 },
    tooltip: { trigger: 'item', valueFormatter: (v: unknown) => `${v} %` },
    series: [{
      type: 'pie', radius: ['48%', '80%'], center: ['50%', '45%'], padAngle: 0,
      label: { show: true, position: 'inside', formatter: '{c}%', color: '#fff', fontWeight: 600 },
      data: donutItems.value.map(i => ({ name: i.name, value: i.value, itemStyle: { color: i.color } })),
    }],
    graphic: [{ type: 'text', left: 'center', top: '38%', style: { text: `${f.name}\n${f.value} %`, fill: c.value.text, fontSize: 20, align: 'center', lineHeight: 30 } }],
  }
})
const onDonut = (e: { dataIndex?: number }) => { if (e.dataIndex != null) donutFocus.value = e.dataIndex }
</script>

<template>
  <VRow>
    <VCol cols="12">
      <VCard>
        <VCardItem title="Gráfico de área" subtitle="Tráfico de la tienda en línea">
          <template #append><ChartRange v-model="areaRange" /></template>
        </VCardItem>
        <VCardText><ZChart :option="area" :height="400" /></VCardText>
      </VCard>
    </VCol>

    <VCol cols="12">
      <VCard>
        <VCardItem title="Visitas por sede">
          <template #append><ChartRange v-model="colRange" /></template>
        </VCardItem>
        <VCardText><ZChart :option="columns" :height="400" /></VCardText>
      </VCard>
    </VCol>

    <VCol cols="12">
      <VCard>
        <VCardItem title="Uso de frameworks" subtitle="Horas de uso frente a usuarios activos">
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
        <VCardItem title="Balance" subtitle="Ventas de la tienda y de sucursales">
          <template #append>
            <div class="d-flex align-center ga-2">
              <span class="text-h6">$221 267</span>
              <VChip size="small" color="success" label prepend-icon="arrow-up">22 %</VChip>
            </div>
          </template>
        </VCardItem>
        <VCardText><ZChart :option="line" :height="400" /></VCardText>
      </VCard>
    </VCol>

    <VCol cols="12" md="6">
      <VCard class="h-100">
        <VCardItem title="Balance diario" :subtitle="`$${hbarTotal}`">
          <template #append><ChartRange v-model="hbarRange" /></template>
        </VCardItem>
        <VCardText><ZChart :option="hbar" :height="400" /></VCardText>
      </VCard>
    </VCol>
    <VCol cols="12" md="6">
      <VCard class="h-100">
        <VCardItem title="Precio de acciones" :subtitle="`$${lastClose}`">
          <template #append><ChartRange v-model="stockRange" /></template>
        </VCardItem>
        <VCardText><ZChart :option="candle" :height="400" /></VCardText>
      </VCard>
    </VCol>

    <VCol cols="12" md="6">
      <VCard title="Ventas por hora y día" class="h-100">
        <VCardText><ZChart :option="heat" :height="350" /></VCardText>
      </VCard>
    </VCol>
    <VCol cols="12" md="6">
      <VCard title="Interacción" class="h-100">
        <VCardText><ZChart :option="radial" :height="350" /></VCardText>
      </VCard>
    </VCol>

    <VCol cols="12" md="6">
      <VCard title="Comparación de celulares" class="h-100">
        <VCardText><ZChart :option="radar" :height="350" /></VCardText>
      </VCard>
    </VCol>
    <VCol cols="12" md="6">
      <VCard title="Distribución de gastos" subtitle="Gasto por categoría · pasa el mouse sobre la dona" class="h-100">
        <VCardText><ZChart :option="donut" :height="350" @mouseover="onDonut" /></VCardText>
      </VCard>
    </VCol>
  </VRow>
</template>
