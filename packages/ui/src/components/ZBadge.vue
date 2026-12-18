<script setup lang="ts">
/**
 * Badge de Zeros. Envuelve VBadge y acepta todas sus props y slots
 * (content, color, dot, bordered, inline, floating, location, icon, max, offset...).
 * Extra: `tonal` muestra el badge con fondo suave del color.
 */
defineOptions({ inheritAttrs: false })
defineProps<{ tonal?: boolean }>()
</script>

<template>
  <VBadge v-bind="$attrs" class="z-badge" :class="{ 'z-badge--tonal': tonal }">
    <template v-for="(_, name) in $slots" #[name]="slotProps">
      <slot :name="name" v-bind="slotProps ?? {}" />
    </template>
  </VBadge>
</template>
