<script setup lang="ts">
/** Indicador de tendencia: flecha + porcentaje en verde (sube) o rojo (baja). */
const props = withDefaults(defineProps<{ value: number; suffix?: string; parens?: boolean; arrow?: boolean }>(), { suffix: '%', arrow: true })
const up = () => props.value >= 0
</script>

<template>
  <span class="z-trend d-inline-flex align-center" :class="up() ? 'text-success' : 'text-error'">
    <VIcon v-if="arrow" :icon="up() ? 'chevron-up' : 'chevron-down'" size="18" />
    <span>{{ parens ? '(' : '' }}{{ up() && !arrow ? '+' : '' }}{{ value }}{{ suffix }}{{ parens ? ')' : '' }}</span>
  </span>
</template>
