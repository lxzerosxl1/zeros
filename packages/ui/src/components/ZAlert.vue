<script setup lang="ts">
/**
 * Alerta de Zeros. Envuelve VAlert y acepta todas sus props, eventos y slots
 * (type, color, variant, density, border, closable, prominent, elevation, v-model...).
 * El ícono se muestra dentro de una cajita redondeada (salvo en modo prominent).
 */
defineOptions({ inheritAttrs: false })
</script>

<template>
  <VAlert v-bind="$attrs" class="z-alert">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </VAlert>
</template>
