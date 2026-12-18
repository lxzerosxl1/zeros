<script setup lang="ts">
import character from '@/assets/images/cards/character-4.svg'
import MiscLayout from './MiscLayout.vue'
</script>

<template>
  <MiscLayout title="¡Estamos en mantenimiento! 🚧" text="Disculpa las molestias: estamos haciendo mejoras en este momento. Vuelve en unos minutos." :image="character" shape="hexagon" color="success">
    <template #actions><VBtn to="/">Volver al inicio</VBtn></template>
  </MiscLayout>
</template>
