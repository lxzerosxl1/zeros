<script setup lang="ts">
/**
 * Textarea de Zeros. Acepta todas las props/eventos/slots de VTextarea
 * (v-model, rows, row-height, auto-grow, no-resize, counter, clearable,
 * iconos, rules...).
 */
defineOptions({ inheritAttrs: false })
</script>

<template>
  <VTextarea v-bind="$attrs" class="z-textarea">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </VTextarea>
</template>
