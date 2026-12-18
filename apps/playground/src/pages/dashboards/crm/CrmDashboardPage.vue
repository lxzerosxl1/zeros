<script setup lang="ts">
import { computed } from 'vue'
import { useChartColors, type EChartsOption } from '@zeros/ui'
import { donut } from '@/pages/cards/statistics/useSpark'
import WidgetOrganicSessions from '@/pages/cards/widgets/WidgetOrganicSessions.vue'
import WidgetProjectTimeline from '@/pages/cards/widgets/WidgetProjectTimeline.vue'
import WidgetWeeklyOverview from '@/pages/cards/widgets/WidgetWeeklyOverview.vue'
import WidgetMonthlyBudget from '@/pages/cards/widgets/WidgetMonthlyBudget.vue'
import WidgetExternalLinks from '@/pages/cards/widgets/WidgetExternalLinks.vue'
import CardMeetingSchedule from '@/pages/cards/advance/CardMeetingSchedule.vue'
import CardPaymentHistory from '@/pages/cards/advance/CardPaymentHistory.vue'
import CardSalesCountries from '@/pages/cards/advance/CardSalesCountries.vue'
import CrmCongratulations from './CrmCongratulations.vue'
import CrmMiniChart from './CrmMiniChart.vue'
import CrmChannelVisits from './CrmChannelVisits.vue'
import CrmUsersTable from './CrmUsersTable.vue'

const c = useChartColors()

const profit = computed<EChartsOption>(() => ({
  grid: { left: 0, right: 0, top: 10, bottom: 10 },
  xAxis: { type: 'category', show: false, data: ['1', '2', '3', '4', '5', '6'] },
  yAxis: { type: 'value', show: false },
  series: [
    { type: 'bar', stack: 'p', barWidth: 6, data: [20, 12, 26, 18, 14, 10], itemStyle: { color: c.value.secondary, borderRadius: 3 } },
    { type: 'bar', stack: 'p', barWidth: 6, data: [-10, -16, -8, -12, -18, -8], itemStyle: { color: c.value.error, borderRadius: 3 } },
  ],
}))

const growth = computed<EChartsOption>(() =>
  donut([35, 40, 25], [c.value.primary, c.value.success, c.value.secondary], '12%', c.value.text, ['64%', '86%']),
)
</script>

<template>
  <VRow>
    <VCol cols="12" md="4"><CrmCongratulations /></VCol>
    <VCol cols="12" sm="6" md="2">
      <ZStatVertical title="Pedidos totales" value="155k" :change="22" icon="shopping-cart" color="primary" chip="Últimos 4 meses" />
    </VCol>
    <VCol cols="12" sm="6" md="2">
      <ZStatVertical title="Ventas totales" value="13.4k" :change="38" icon="shopping-bag" color="success" chip="Últimos 6 meses" />
    </VCol>
    <VCol cols="12" sm="6" md="2"><CrmMiniChart value="$88.5k" :change="-18" title="Ganancia total" :option="profit" /></VCol>
    <VCol cols="12" sm="6" md="2"><CrmMiniChart value="$27.9k" :change="16" title="Crecimiento total" :option="growth" /></VCol>

    <VCol cols="12" md="4"><WidgetOrganicSessions /></VCol>
    <VCol cols="12" md="8"><WidgetProjectTimeline /></VCol>

    <VCol cols="12" sm="6" md="4"><WidgetWeeklyOverview /></VCol>
    <VCol cols="12" sm="6" md="4"><CrmChannelVisits /></VCol>
    <VCol cols="12" sm="6" md="4"><WidgetMonthlyBudget /></VCol>

    <VCol cols="12" sm="6" md="4"><CardMeetingSchedule /></VCol>
    <VCol cols="12" sm="6" md="4"><WidgetExternalLinks /></VCol>
    <VCol cols="12" sm="6" md="4"><CardPaymentHistory /></VCol>

    <VCol cols="12" md="4"><CardSalesCountries /></VCol>
    <VCol cols="12" md="8"><CrmUsersTable /></VCol>
  </VRow>
</template>
