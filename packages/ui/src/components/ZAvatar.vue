<script setup lang="ts">
/**
 * Avatar de Zeros. Envuelve VAvatar y acepta todas sus props y slots
 * (color, variant, size, rounded, icon, image, text...).
 */
defineOptions({ inheritAttrs: false })
</script>

<template>
  <VAvatar v-bind="$attrs" class="z-avatar">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </VAvatar>
</template>
