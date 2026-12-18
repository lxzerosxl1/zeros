<script setup lang="ts">
/** Encabezado de sección de las páginas públicas: etiqueta, título y bajada. */
defineProps<{ label?: string; title: string; strong?: string; subtitle?: string }>()
</script>

<template>
  <div class="z-section-head">
    <p v-if="label" class="z-section-head__label"><span class="z-section-head__mark" aria-hidden="true" />{{ label }}</p>
    <h2 class="z-section-head__title"><strong>{{ strong }}</strong> {{ title }}</h2>
    <p v-if="subtitle" class="z-section-head__sub">{{ subtitle }}</p>
  </div>
</template>
