<script setup lang="ts">
/**
 * Selector de archivos de Zeros. Acepta todas las props/eventos/slots de VFileInput
 * (v-model, multiple, accept, chips, counter, show-size, rules, loading, slot selection...).
 */
defineOptions({ inheritAttrs: false })
</script>

<template>
  <VFileInput v-bind="$attrs" class="z-file-input">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </VFileInput>
</template>
