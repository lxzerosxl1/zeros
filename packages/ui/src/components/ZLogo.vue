<script setup lang="ts">
/** Marca de Zeros: ícono "Z" + nombre. Usada en el menú y en las páginas de autenticación. */
withDefaults(defineProps<{ title?: string; size?: number | string; to?: string }>(), { title: 'Zeros', size: 32 })
</script>

<template>
  <component :is="to ? 'RouterLink' : 'div'" :to="to" class="z-logo">
    <svg class="z-logo__icon" :width="size" :height="size" viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="currentColor" />
      <path d="M10 10.5h12L10 21.5h12" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
    <span v-if="title" class="z-logo__text">{{ title }}</span>
  </component>
</template>
