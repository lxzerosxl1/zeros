<script setup lang="ts">
/**
 * Checkbox de Zeros. Acepta todas las props/eventos/slots de VCheckbox
 * (v-model, value, color, density, true/false-value, true/false-icon,
 * indeterminate, disabled, slot label...).
 */
defineOptions({ inheritAttrs: false })
</script>

<template>
  <VCheckbox v-bind="$attrs" class="z-checkbox">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </VCheckbox>
</template>
