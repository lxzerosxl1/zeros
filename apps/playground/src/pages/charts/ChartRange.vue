<script setup lang="ts">
/** Selector de rango de fechas compacto para el encabezado de las tarjetas de gráficos. */
const range = defineModel<string>({ required: true })
</script>

<template>
  <ZDateTimePicker
    v-model="range" density="compact" prepend-inner-icon="calendar" aria-label="Rango de fechas" class="z-chart-range"
    :config="{ mode: 'range', maxDate: 'today', altInput: true, altFormat: 'j M', dateFormat: 'Y-m-d' }"
  />
</template>
