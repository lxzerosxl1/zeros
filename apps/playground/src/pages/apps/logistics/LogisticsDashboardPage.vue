<script setup lang="ts">
import { computed, ref } from 'vue'
import { type EChartsOption, useChartColors } from '@zeros/ui'
import { ordersByStatus, routeVehicles, warningColor } from '@/data/logistics'

const c = useChartColors()

// ---- Resumen de vehículos ----
const overview = [
  { title: 'En camino', icon: 'truck', time: '2 h 10 min', pct: 39.7 },
  { title: 'Descargando', icon: 'package-open', time: '3 h 15 min', pct: 28.3 },
  { title: 'Cargando', icon: 'package-plus', time: '1 h 24 min', pct: 17.4 },
  { title: 'En espera', icon: 'clock', time: '5 h 19 min', pct: 14.6 },
]
const overviewClass = ['z-seg--muted', 'z-seg--primary', 'z-seg--info', 'z-seg--dark']

// ---- Estadísticas de envíos ----
const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio']
const month = ref('Enero')
const seed = computed(() => months.indexOf(month.value) + 1)
const shipments = computed<EChartsOption>(() => {
  const s = seed.value
  const ship = Array.from({ length: 10 }, (_, i) => 28 + ((i * 7 + s * 5) % 20))
  const deliv = ship.map((v, i) => Math.round(v * (0.6 + ((i + s) % 4) * 0.08)))
  return {
    grid: { left: 36, right: 8, top: 16, bottom: 56 },
    tooltip: { trigger: 'axis' },
    legend: { bottom: 0, icon: 'circle', itemWidth: 8, itemHeight: 8, data: ['Envíos', 'Entregas'] },
    xAxis: { type: 'category', data: ship.map((_, i) => `${i + 1} ${month.value.slice(0, 3).toLowerCase()}`) },
    yAxis: { type: 'value', max: 50, interval: 12.5, axisLabel: { formatter: '{value}%' } },
    series: [
      { name: 'Envíos', type: 'bar', data: ship, barWidth: 10, itemStyle: { color: c.value.warning, borderRadius: [3, 3, 0, 0] } },
      { name: 'Entregas', type: 'line', data: deliv, smooth: false, symbol: 'circle', symbolSize: 8, lineStyle: { width: 2, color: c.value.primary },
        itemStyle: { color: c.value.surface, borderColor: c.value.primary, borderWidth: 2 } },
    ],
  }
})

// ---- Rendimiento ----
const performance = [
  { title: 'Paquetes en tránsito', change: 25.8, value: '10k', icon: 'gift', color: 'primary' },
  { title: 'Paquetes en reparto', change: 4.3, value: '5k', icon: 'truck', color: 'info' },
  { title: 'Paquetes entregados', change: -12.5, value: '15k', icon: 'circle-check', color: 'success' },
  { title: 'Tasa de entregas exitosas', change: 35.6, value: '95%', icon: 'percent', color: 'warning' },
  { title: 'Tiempo promedio de entrega', change: -2.15, value: '2,5 días', icon: 'clock', color: 'secondary' },
  { title: 'Satisfacción de clientes', change: 5.7, value: '4,5/5', icon: 'face-grinning', color: 'error' },
]

// ---- Incidencias ----
const exceptions = computed<EChartsOption>(() => {
  const g = c.value.success
  const shades = [g, c.value.alpha(g, 0.8), c.value.alpha(g, 0.6), c.value.alpha(g, 0.4)]
  return {
    tooltip: { trigger: 'item', formatter: '{b}: {c}%' },
    legend: { bottom: 0, orient: 'vertical', icon: 'circle', itemWidth: 8, itemHeight: 8, itemGap: 8 },
    series: [{
      type: 'pie', radius: ['62%', '80%'], center: ['50%', '38%'], avoidLabelOverlap: true, padAngle: 2,
      label: { show: true, position: 'center', formatter: () => '{a|30%}\n{b|Prom. incidencias}',
        rich: { a: { fontSize: 26, fontWeight: 500, color: c.value.text, lineHeight: 34 }, b: { fontSize: 13, color: c.value.textMuted } } },
      emphasis: { scale: false },
      data: [
        { name: 'Dirección incorrecta', value: 13 },
        { name: 'Condiciones del clima', value: 25 },
        { name: 'Feriados', value: 22 },
        { name: 'Daños en el traslado', value: 40 },
      ].map((d, i) => ({ ...d, itemStyle: { color: shades[i] } })),
    }],
  }
})

// ---- Pedidos ----
const tab = ref<'nuevo' | 'preparando' | 'enviando'>('nuevo')

// ---- Vehículos en ruta ----
const headers = [
  { title: 'Ubicación', key: 'id' },
  { title: 'Ruta de inicio', key: 'start' },
  { title: 'Ruta de destino', key: 'end' },
  { title: 'Alertas', key: 'warning' },
  { title: 'Avance del viaje', key: 'progress', width: 220 },
]
const progressColor = (p: number) => (p >= 75 ? 'success' : p >= 40 ? 'primary' : p >= 20 ? 'warning' : 'error')
</script>

<template>
  <VRow>
    <VCol cols="12" sm="6" lg="3"><ZStatBorder title="Vehículos en ruta" value="42" :change="18.2" icon="truck" color="primary" /></VCol>
    <VCol cols="12" sm="6" lg="3"><ZStatBorder title="Vehículos con fallas" value="8" :change="-8.7" icon="triangle-exclamation-point" color="warning" /></VCol>
    <VCol cols="12" sm="6" lg="3"><ZStatBorder title="Desviados de la ruta" value="27" :change="4.3" icon="route" color="error" /></VCol>
    <VCol cols="12" sm="6" lg="3"><ZStatBorder title="Vehículos con retraso" value="13" :change="-2.5" icon="timer" color="info" /></VCol>

    <!-- Resumen de vehículos -->
    <VCol cols="12" lg="6">
      <ZCard title="Resumen de vehículos" :more="['Actualizar', 'Compartir']" class="h-100">
        <VCardText>
          <div class="z-seg-labels">
            <span v-for="o in overview" :key="o.title" :style="{ inlineSize: `${o.pct}%` }">{{ o.title }}</span>
          </div>
          <div class="z-seg" role="img" aria-label="Distribución de vehículos por estado">
            <span v-for="(o, i) in overview" :key="o.title" :class="overviewClass[i]" :style="{ inlineSize: `${o.pct}%` }">{{ o.pct }}%</span>
          </div>
          <VTable density="comfortable" class="mt-4 z-table-plain">
            <tbody>
              <tr v-for="o in overview" :key="o.title">
                <td class="ps-0"><span class="d-flex align-center ga-3"><VIcon :icon="o.icon" size="22" />{{ o.title }}</span></td>
                <td class="text-end text-high-emphasis font-weight-medium">{{ o.time }}</td>
                <td class="text-end pe-0" style="inline-size: 90px;">{{ o.pct }}%</td>
              </tr>
            </tbody>
          </VTable>
        </VCardText>
      </ZCard>
    </VCol>

    <!-- Estadísticas de envíos -->
    <VCol cols="12" lg="6">
      <ZCard title="Estadísticas de envíos" subtitle="Total de entregas: 23,8k" class="h-100">
        <template #append>
          <VMenu>
            <template #activator="{ props: m }">
              <VBtn v-bind="m" variant="outlined" size="small" append-icon="chevron-down">{{ month }}</VBtn>
            </template>
            <VList density="compact">
              <VListItem v-for="mo in months" :key="mo" :title="mo" :active="mo === month" color="primary" @click="month = mo" />
            </VList>
          </VMenu>
        </template>
        <VCardText>
          <ZChart :option="shipments" :height="300" />
        </VCardText>
      </ZCard>
    </VCol>

    <!-- Rendimiento de entregas -->
    <VCol cols="12" md="6" lg="4">
      <ZCard title="Rendimiento de entregas" subtitle="12 % más que el mes pasado" :more="['Actualizar', 'Compartir']" class="h-100">
        <VCardText class="d-flex flex-column ga-4">
          <div v-for="p in performance" :key="p.title" class="d-flex align-center ga-3">
            <VAvatar rounded variant="tonal" :color="p.color" size="38"><VIcon :icon="p.icon" size="22" /></VAvatar>
            <div class="flex-grow-1">
              <p class="text-body-1 text-high-emphasis mb-0">{{ p.title }}</p>
              <span class="d-inline-flex align-center ga-1 text-body-2" :class="p.change >= 0 ? 'text-success' : 'text-error'">
                <VIcon :icon="p.change >= 0 ? 'chevron-up' : 'chevron-down'" size="16" />{{ Math.abs(p.change) }}%
              </span>
            </div>
            <span class="text-body-1 text-high-emphasis font-weight-medium text-no-wrap">{{ p.value }}</span>
          </div>
        </VCardText>
      </ZCard>
    </VCol>

    <!-- Incidencias -->
    <VCol cols="12" md="6" lg="4">
      <ZCard title="Incidencias en entregas" :more="['Actualizar', 'Compartir']" class="h-100">
        <VCardText><ZChart :option="exceptions" :height="370" /></VCardText>
      </ZCard>
    </VCol>

    <!-- Pedidos -->
    <VCol cols="12" lg="4">
      <ZCard title="Pedidos por distrito" subtitle="62 entregas en curso" :more="['Actualizar', 'Compartir']" class="h-100">
        <VTabs v-model="tab" grow>
          <VTab value="nuevo">Nuevos</VTab>
          <VTab value="preparando">Preparando</VTab>
          <VTab value="enviando">Enviando</VTab>
        </VTabs>
        <VDivider />
        <VCardText>
          <VWindow v-model="tab">
            <VWindowItem v-for="(list, key) in ordersByStatus" :key="key" :value="key">
              <template v-for="(o, i) in list" :key="i">
                <ul class="z-route-steps">
                  <li>
                    <VIcon icon="circle-check" color="success" size="20" />
                    <div>
                      <p class="text-overline text-success mb-0">Remitente</p>
                      <p class="text-body-1 text-high-emphasis mb-0">{{ o.sender.name }}</p>
                      <p class="text-body-2 text-medium-emphasis mb-0">{{ o.sender.address }}</p>
                    </div>
                  </li>
                  <li>
                    <VIcon icon="map-pin" color="primary" size="20" />
                    <div>
                      <p class="text-overline text-primary mb-0">Destinatario</p>
                      <p class="text-body-1 text-high-emphasis mb-0">{{ o.receiver.name }}</p>
                      <p class="text-body-2 text-medium-emphasis mb-0">{{ o.receiver.address }}</p>
                    </div>
                  </li>
                </ul>
                <VDivider v-if="i < list.length - 1" class="my-4 border-dashed" />
              </template>
            </VWindowItem>
          </VWindow>
        </VCardText>
      </ZCard>
    </VCol>

    <!-- Vehículos en ruta -->
    <VCol cols="12">
      <ZCard title="Vehículos en ruta" :more="['Actualizar', 'Compartir']">
        <VDataTable :headers="headers" :items="routeVehicles" :items-per-page="5" show-select item-value="id" class="text-no-wrap">
          <template #[`item.id`]="{ item }">
            <span class="d-flex align-center ga-3">
              <VAvatar variant="tonal" color="secondary" size="34"><VIcon icon="truck" size="20" /></VAvatar>
              <RouterLink to="/apps/logistics/fleet" class="text-high-emphasis font-weight-medium">{{ item.id }}</RouterLink>
            </span>
          </template>
          <template #[`item.warning`]="{ item }">
            <VChip size="small" :color="warningColor[item.warning]">{{ item.warning }}</VChip>
          </template>
          <template #[`item.progress`]="{ item }">
            <div class="d-flex align-center ga-3">
              <VProgressLinear :model-value="item.progress" :color="progressColor(item.progress)" height="8" rounded class="flex-grow-1" />
              <span class="text-body-2" style="min-inline-size: 36px;">{{ item.progress }}%</span>
            </div>
          </template>
        </VDataTable>
      </ZCard>
    </VCol>
  </VRow>
</template>
