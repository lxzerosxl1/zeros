<script setup lang="ts">
/**
 * Slider de Zeros. Acepta todas las props/eventos/slots de VSlider
 * (v-model, min, max, step, color, track-color, thumb-color, thumb-label,
 * show-ticks, ticks, thumb-size, track-size, direction, slots...).
 */
defineOptions({ inheritAttrs: false })
</script>

<template>
  <VSlider v-bind="$attrs" class="z-slider">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </VSlider>
</template>
