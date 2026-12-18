<script setup lang="ts">
/**
 * Autocomplete de Zeros. Acepta todas las props/eventos/slots de VAutocomplete
 * (items, multiple, chips, clearable, custom-filter, v-model:search, rules...).
 */
defineOptions({ inheritAttrs: false })
</script>

<template>
  <VAutocomplete v-bind="$attrs" class="z-autocomplete">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </VAutocomplete>
</template>
