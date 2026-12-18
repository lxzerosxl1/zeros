<script setup lang="ts">
import { computed } from 'vue'
import { type EChartsOption, useChartColors } from '@zeros/ui'
import { donut, sparkLine } from '@/pages/cards/statistics/useSpark'
import CrmMiniChart from '@/pages/dashboards/crm/CrmMiniChart.vue'
import WidgetTotalTransactions from '@/pages/cards/widgets/WidgetTotalTransactions.vue'
import WidgetPerformanceRadar from '@/pages/cards/widgets/WidgetPerformanceRadar.vue'
import CardProjectStatistics from '@/pages/cards/advance/CardProjectStatistics.vue'
import WidgetSalesCountry from '@/pages/cards/widgets/WidgetSalesCountry.vue'
import WidgetWeeklySales from '@/pages/cards/widgets/WidgetWeeklySales.vue'
import WidgetVisitsByDay from '@/pages/cards/widgets/WidgetVisitsByDay.vue'
import CardActivityTimeline from '@/pages/cards/advance/CardActivityTimeline.vue'
import AnalyticsWelcome from './AnalyticsWelcome.vue'
import AnalyticsReferralSources from './AnalyticsReferralSources.vue'

const c = useChartColors()
const sessions = computed(() => sparkLine([10, 30, 20, 40, 30, 60], c.value.primary, { smooth: false, endDot: true, dashedGrid: c.value.border }))
const revenue = computed<EChartsOption>(() => ({
  grid: { left: 0, right: 0, top: 10, bottom: 0 },
  xAxis: { type: 'category', show: false, data: ['1', '2', '3', '4'] },
  yAxis: { type: 'value', show: false },
  series: [
    { type: 'bar', barWidth: 6, barGap: '40%', data: [40, 60, 30, 45], itemStyle: { color: c.value.primary, borderRadius: 3 } },
    { type: 'bar', barWidth: 6, data: [30, 50, 50, 20], itemStyle: { color: c.value.warning, borderRadius: 3 } },
  ],
}))
const overview = computed<EChartsOption>(() => donut([64, 36], [c.value.primary, c.value.alpha(c.value.primary, 0.16)], '64%', c.value.text, ['72%', '86%']))
</script>

<template>
  <VRow>
    <VCol cols="12" lg="6"><AnalyticsWelcome /></VCol>
    <VCol cols="12" sm="6" lg="3">
      <ZStatVertical title="Pedidos totales" value="155k" :change="22" icon="shopping-cart" color="primary" chip="Últimos 4 meses" />
    </VCol>
    <VCol cols="12" sm="6" lg="3"><CrmMiniChart value="$38.5k" :change="62" title="Sesiones" :option="sessions" /></VCol>

    <VCol cols="12" lg="8"><WidgetTotalTransactions /></VCol>
    <VCol cols="12" lg="4"><WidgetPerformanceRadar /></VCol>

    <VCol cols="12" md="6" lg="4"><CardProjectStatistics /></VCol>
    <VCol cols="12" md="6" lg="4">
      <VRow>
        <VCol cols="6"><CrmMiniChart value="$42.5k" :change="-22" title="Ingresos totales" :option="revenue" /></VCol>
        <VCol cols="6"><ZStatVertical title="Ventas totales" value="$13.4k" :change="38" icon="shopping-bag" color="success" chip="Últimos 6 meses" /></VCol>
        <VCol cols="6"><ZStatVertical title="Impresiones" value="142.8k" :change="62" icon="link" color="info" chip="Último año" /></VCol>
        <VCol cols="6"><CrmMiniChart value="$67.1k" :change="49" title="Resumen" :option="overview" /></VCol>
      </VRow>
    </VCol>
    <VCol cols="12" lg="4"><WidgetSalesCountry /></VCol>

    <VCol cols="12" lg="8"><AnalyticsReferralSources /></VCol>
    <VCol cols="12" md="6" lg="4"><WidgetWeeklySales /></VCol>

    <VCol cols="12" md="6" lg="4"><WidgetVisitsByDay /></VCol>
    <VCol cols="12" lg="8"><CardActivityTimeline class="h-100" /></VCol>
  </VRow>
</template>
