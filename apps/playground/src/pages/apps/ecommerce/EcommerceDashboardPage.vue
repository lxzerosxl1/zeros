<script setup lang="ts">
// Panel de comercio electrónico armado con tarjetas que ya existen en el framework
import char1 from '@/assets/images/cards/character-1.svg'
import char2 from '@/assets/images/cards/character-2.svg'
import StatSalesOverview from '@/pages/cards/statistics/StatSalesOverview.vue'
import StatTotalVisits from '@/pages/cards/statistics/StatTotalVisits.vue'
import StatSalesMonth from '@/pages/cards/statistics/StatSalesMonth.vue'
import StatImpressionsOrders from '@/pages/cards/statistics/StatImpressionsOrders.vue'
import StatLiveVisitors from '@/pages/cards/statistics/StatLiveVisitors.vue'
import CardWeeklySales from '@/pages/cards/advance/CardWeeklySales.vue'
import CardActivityTimeline from '@/pages/cards/advance/CardActivityTimeline.vue'
import CardTopReferral from '@/pages/cards/advance/CardTopReferral.vue'
import CardMarketingSales from '@/pages/cards/advance/CardMarketingSales.vue'
import WidgetVisitsByDay from '@/pages/cards/widgets/WidgetVisitsByDay.vue'
</script>

<template>
  <VRow>
    <VCol cols="12" lg="6"><StatSalesOverview class="h-100" /></VCol>
    <VCol cols="12" sm="6" lg="3">
      <ZStatCharacter title="Calificaciones" chip="Año 2026" chip-color="primary" value="8.14k" :change="15.6" :image="char1" />
    </VCol>
    <VCol cols="12" sm="6" lg="3">
      <ZStatCharacter title="Sesiones" chip="Último mes" chip-color="success" value="12.2k" :change="-25.5" :image="char2" />
    </VCol>

    <VCol cols="12" lg="6"><CardWeeklySales /></VCol>
    <VCol cols="12" sm="6" lg="3"><StatTotalVisits /></VCol>
    <VCol cols="12" sm="6" lg="3"><StatSalesMonth /></VCol>

    <VCol cols="12" lg="6"><CardActivityTimeline class="h-100" /></VCol>
    <VCol cols="12" lg="6"><CardTopReferral class="h-100" /></VCol>

    <VCol cols="12" sm="6" lg="3"><StatImpressionsOrders /></VCol>
    <VCol cols="12" sm="6" lg="5"><CardMarketingSales /></VCol>
    <!-- Columna apilada: visitantes en vivo y visitas por día -->
    <VCol cols="12" lg="4" class="d-flex flex-column ga-6">
      <StatLiveVisitors />
      <WidgetVisitsByDay />
    </VCol>
  </VRow>
</template>
