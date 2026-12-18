<script setup lang="ts">
/** Envoltorio de VRadioGroup: acepta todas sus props, eventos y slots. */
defineOptions({ inheritAttrs: false })
</script>

<template>
  <VRadioGroup v-bind="$attrs" class="z-radio-group">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </VRadioGroup>
</template>
