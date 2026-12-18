<script setup lang="ts">
/** Envoltorio de VRadio: acepta todas sus props, eventos y slots. */
defineOptions({ inheritAttrs: false })
</script>

<template>
  <VRadio v-bind="$attrs" class="z-radio">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </VRadio>
</template>
