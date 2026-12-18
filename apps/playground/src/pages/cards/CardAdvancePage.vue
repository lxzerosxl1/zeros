<script setup lang="ts">
import CardTransactions from './advance/CardTransactions.vue'
import CardUpgradePlan from './advance/CardUpgradePlan.vue'
import CardMeetingSchedule from './advance/CardMeetingSchedule.vue'
import CardProjectStatistics from './advance/CardProjectStatistics.vue'
import CardTopReferral from './advance/CardTopReferral.vue'
import CardTotalEarning from './advance/CardTotalEarning.vue'
import CardGeneralStatistics from './advance/CardGeneralStatistics.vue'
import CardPopularInstructors from './advance/CardPopularInstructors.vue'
import CardTopCourses from './advance/CardTopCourses.vue'
import CardUpcomingWebinar from './advance/CardUpcomingWebinar.vue'
import CardAssignmentProgress from './advance/CardAssignmentProgress.vue'
import CardSalesCountries from './advance/CardSalesCountries.vue'
import CardPaymentHistory from './advance/CardPaymentHistory.vue'
import CardSubscribersCountries from './advance/CardSubscribersCountries.vue'
import CardOrdersCountries from './advance/CardOrdersCountries.vue'
import CardDeliveryPerformance from './advance/CardDeliveryPerformance.vue'
import CardChannelVisits from './advance/CardChannelVisits.vue'
import CardActivityTimeline from './advance/CardActivityTimeline.vue'
import CardProject from './advance/CardProject.vue'
import CardMarketingSales from './advance/CardMarketingSales.vue'
import CardWeeklySales from './advance/CardWeeklySales.vue'
</script>

<template>
  <h5 class="z-page-title">Advance Cards</h5>
  <VRow>
    <VCol cols="12" md="6" lg="4"><CardTransactions /></VCol>
    <VCol cols="12" md="6" lg="4"><CardUpgradePlan /></VCol>
    <VCol cols="12" md="6" lg="4"><CardMeetingSchedule /></VCol>

    <VCol cols="12" md="6" lg="4"><CardProjectStatistics /></VCol>
    <VCol cols="12" md="6" lg="8"><CardTopReferral /></VCol>

    <VCol cols="12" md="6" lg="4"><CardTotalEarning /></VCol>
    <VCol cols="12" md="6" lg="4"><CardGeneralStatistics /></VCol>
    <VCol cols="12" md="6" lg="4"><CardPopularInstructors /></VCol>

    <VCol cols="12" md="6" lg="4"><CardTopCourses /></VCol>
    <VCol cols="12" md="6" lg="4"><CardUpcomingWebinar /></VCol>
    <VCol cols="12" md="6" lg="4"><CardAssignmentProgress /></VCol>

    <VCol cols="12" md="6" lg="4"><CardSalesCountries /></VCol>
    <VCol cols="12" md="6" lg="4"><CardPaymentHistory /></VCol>
    <VCol cols="12" md="6" lg="4"><CardSubscribersCountries /></VCol>

    <VCol cols="12" md="6" lg="4"><CardOrdersCountries /></VCol>
    <VCol cols="12" md="6" lg="4"><CardDeliveryPerformance /></VCol>
    <VCol cols="12" md="6" lg="4"><CardChannelVisits /></VCol>

    <VCol cols="12" md="6" lg="8"><CardActivityTimeline /></VCol>
    <VCol cols="12" md="6" lg="4"><CardProject /></VCol>

    <VCol cols="12" md="6"><CardMarketingSales /></VCol>
    <VCol cols="12" md="6"><CardWeeklySales /></VCol>
  </VRow>
</template>
