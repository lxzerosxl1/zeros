<script setup lang="ts">
/**
 * Calificación de Zeros. Acepta todas las props/eventos/slots de VRating
 * (v-model, length, half-increments, hover, readonly, clearable, color, active-color, size, slot item...).
 */
defineOptions({ inheritAttrs: false })
</script>

<template>
  <VRating v-bind="$attrs" class="z-rating">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </VRating>
</template>
