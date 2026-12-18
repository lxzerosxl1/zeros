<script setup lang="ts">
import char1 from '@/assets/images/cards/character-1.svg'
import char2 from '@/assets/images/cards/character-2.svg'
import char3 from '@/assets/images/cards/character-3.svg'
import char4 from '@/assets/images/cards/character-4.svg'
import StatSalesProfit from './statistics/StatSalesProfit.vue'
import StatTotalVisits from './statistics/StatTotalVisits.vue'
import StatSalesMonth from './statistics/StatSalesMonth.vue'
import StatImpressionsOrders from './statistics/StatImpressionsOrders.vue'
import StatMiniCharts from './statistics/StatMiniCharts.vue'
import StatLiveVisitors from './statistics/StatLiveVisitors.vue'
import StatSalesOverview from './statistics/StatSalesOverview.vue'

const horizontal = [
  { title: 'Clientes nuevos', value: '$2.856', change: -8.1, icon: 'user-star', color: 'primary' },
  { title: 'Ganancia total', value: '$28.5k', change: 18.2, icon: 'chart-pie', color: 'warning' },
  { title: 'Transacciones nuevas', value: '$2.450', change: -24.6, icon: 'credit-card', color: 'info' },
  { title: 'Ingresos totales', value: '$48.2k', change: 22.5, icon: 'circle-dollar-sign', color: 'success' },
]

const iconRight = [
  { title: 'Sesiones', value: '21.459', change: 29, subtitle: 'Usuarios totales', icon: 'users', color: 'primary' },
  { title: 'Usuarios de pago', value: '4.567', change: 18, subtitle: 'Análisis de la semana', icon: 'user-plus', color: 'error' },
  { title: 'Usuarios activos', value: '19.860', change: -14, subtitle: 'Análisis de la semana', icon: 'user-check', color: 'success' },
  { title: 'Usuarios pendientes', value: '237', change: 42, subtitle: 'Análisis de la semana', icon: 'user-search', color: 'warning' },
]

const characters = [
  { title: 'Calificaciones', chip: 'Año 2026', chipColor: 'primary', value: '8.14k', change: 15.6, image: char1 },
  { title: 'Sesiones', chip: 'Último mes', chipColor: 'success', value: '12.2k', change: -25.5, image: char2 },
  { title: 'Clientes', chip: 'Clientes diarios', chipColor: 'warning', value: '42.4k', change: 9.2, image: char3 },
  { title: 'Pedidos totales', chip: 'Última semana', chipColor: 'secondary', value: '4.25k', change: 10.8, image: char4 },
]

const logistics = [
  { title: 'Vehículos en ruta', value: '42', change: 18.2, icon: 'truck', color: 'primary' },
  { title: 'Vehículos con fallas', value: '8', change: -8.7, icon: 'triangle-exclamation-point', color: 'warning' },
  { title: 'Desviados de la ruta', value: '27', change: 4.3, icon: 'route', color: 'error' },
  { title: 'Vehículos retrasados', value: '13', change: -2.5, icon: 'timer', color: 'info' },
]

const vertical = [
  { title: 'Pedidos totales', value: '155k', change: 22, icon: 'shopping-cart', color: 'primary', chip: 'Últimos 4 meses' },
  { title: 'Ganancia total', value: '$89.34k', change: -18, icon: 'wallet', color: 'warning', chip: 'Último año' },
  { title: 'Impresiones', value: '$142.8k', change: 62, icon: 'link', color: 'info', chip: 'Último año' },
  { title: 'Ventas totales', value: '13.4k', change: 38, icon: 'shopping-bag', color: 'success', chip: 'Últimos 6 meses' },
  { title: 'Gastos totales', value: '8.16k', change: -16, icon: 'banknote', color: 'error', chip: 'Último mes' },
  { title: 'Transacciones', value: '2.55k', change: 38, icon: 'chart-pie', color: 'secondary', chip: 'Último año' },
]
</script>

<template>
  <h5 class="z-page-title">Statistics</h5>
  <VRow>
    <VCol v-for="s in horizontal" :key="s.title" cols="12" sm="6" md="3">
      <ZStatHorizontal v-bind="s" />
    </VCol>

    <VCol v-for="s in iconRight" :key="s.title" cols="12" sm="6" md="3">
      <ZStatIconRight v-bind="s" />
    </VCol>

    <VCol v-for="s in characters" :key="s.title" cols="12" sm="6" lg="3">
      <ZStatCharacter v-bind="s" />
    </VCol>

    <VCol v-for="s in logistics" :key="s.title" cols="12" sm="6" md="3">
      <ZStatBorder v-bind="s" />
    </VCol>

    <VCol v-for="s in vertical" :key="s.title" cols="12" sm="4" lg="2">
      <ZStatVertical v-bind="s" />
    </VCol>

    <VCol cols="12" sm="6" lg="3"><StatSalesProfit /></VCol>
    <VCol cols="12" sm="6" lg="3"><StatTotalVisits /></VCol>
    <VCol cols="12" sm="6" lg="3"><StatSalesMonth /></VCol>
    <VCol cols="12" sm="6" lg="3"><StatImpressionsOrders /></VCol>

    <StatMiniCharts />

    <VCol cols="12" md="6"><StatLiveVisitors /></VCol>
    <VCol cols="12" md="6"><StatSalesOverview /></VCol>
  </VRow>
</template>
