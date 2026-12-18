<script setup lang="ts">
/**
 * Combobox de Zeros (permite escribir valores nuevos). Acepta todas las props/eventos/slots de VCombobox
 * (items, multiple, chips, closable-chips, clearable, hide-no-data, slots...).
 */
defineOptions({ inheritAttrs: false })
</script>

<template>
  <VCombobox v-bind="$attrs" class="z-combobox">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </VCombobox>
</template>
