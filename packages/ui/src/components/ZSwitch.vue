<script setup lang="ts">
/**
 * Switch de Zeros. Por defecto usa el estilo inset (pista con el círculo dentro).
 * Acepta todas las props/eventos/slots de VSwitch (v-model, value, color,
 * inset, true/false-value, loading, disabled, slot label...).
 */
defineOptions({ inheritAttrs: false })
</script>

<template>
  <VSwitch v-bind="$attrs" class="z-switch">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </VSwitch>
</template>
