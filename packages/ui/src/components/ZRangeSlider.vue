<script setup lang="ts">
/**
 * Slider de rango de Zeros (dos thumbs). Acepta todas las props/eventos/slots de VRangeSlider
 * (v-model [min, max], min, max, step, color, thumb-label, show-ticks, direction...).
 */
defineOptions({ inheritAttrs: false })
</script>

<template>
  <VRangeSlider v-bind="$attrs" class="z-range-slider">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </VRangeSlider>
</template>
