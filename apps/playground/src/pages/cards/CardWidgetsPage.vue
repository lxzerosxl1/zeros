<script setup lang="ts">
import WidgetTotalTransactions from './widgets/WidgetTotalTransactions.vue'
import WidgetPerformanceOverview from './widgets/WidgetPerformanceOverview.vue'
import WidgetVisitsByDay from './widgets/WidgetVisitsByDay.vue'
import WidgetOrganicSessions from './widgets/WidgetOrganicSessions.vue'
import WidgetWeeklySales from './widgets/WidgetWeeklySales.vue'
import WidgetProjectTimeline from './widgets/WidgetProjectTimeline.vue'
import WidgetMonthlyBudget from './widgets/WidgetMonthlyBudget.vue'
import WidgetPerformanceRadar from './widgets/WidgetPerformanceRadar.vue'
import WidgetExternalLinks from './widgets/WidgetExternalLinks.vue'
import WidgetSalesCountry from './widgets/WidgetSalesCountry.vue'
import CardActivityTimeline from './advance/CardActivityTimeline.vue'
import WidgetWeeklyOverview from './widgets/WidgetWeeklyOverview.vue'
import WidgetTopics from './widgets/WidgetTopics.vue'
import WidgetDeliveryExceptions from './widgets/WidgetDeliveryExceptions.vue'
</script>

<template>
  <h5 class="z-page-title">Widgets</h5>
  <VRow>
    <VCol cols="12" md="8"><WidgetTotalTransactions /></VCol>
    <VCol cols="12" sm="6" md="4"><WidgetPerformanceOverview /></VCol>

    <VCol cols="12" sm="6" md="4"><WidgetVisitsByDay /></VCol>
    <VCol cols="12" sm="6" md="4"><WidgetOrganicSessions /></VCol>
    <VCol cols="12" sm="6" md="4"><WidgetWeeklySales /></VCol>

    <VCol cols="12" md="8"><WidgetProjectTimeline /></VCol>
    <VCol cols="12" sm="6" md="4"><WidgetMonthlyBudget /></VCol>

    <VCol cols="12" sm="6" md="4"><WidgetPerformanceRadar /></VCol>
    <VCol cols="12" sm="6" md="4"><WidgetExternalLinks /></VCol>
    <VCol cols="12" sm="6" md="4"><WidgetSalesCountry /></VCol>

    <VCol cols="12" md="8"><CardActivityTimeline /></VCol>
    <VCol cols="12" md="4"><WidgetWeeklyOverview /></VCol>

    <VCol cols="12" md="8"><WidgetTopics /></VCol>
    <VCol cols="12" md="4"><WidgetDeliveryExceptions /></VCol>
  </VRow>
</template>
