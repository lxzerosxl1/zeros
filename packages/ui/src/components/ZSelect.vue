<script setup lang="ts">
/**
 * Select de Zeros. Acepta todas las props/eventos/slots de VSelect
 * (items, item-title, item-value, return-object, multiple, chips,
 * menu-props, slots selection/item/chip...).
 */
defineOptions({ inheritAttrs: false })
</script>

<template>
  <VSelect v-bind="$attrs" class="z-select">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </VSelect>
</template>
