<script setup lang="ts">
import { useRoute } from 'vue-router'
import character from '@/assets/images/cards/character-3.svg'
import MiscLayout from './MiscLayout.vue'

const route = useRoute()
</script>

<template>
  <MiscLayout code="404" title="Página no encontrada ⚠️" text="No encontramos la página que buscas." :image="character" shape="gem" color="primary">
    <p v-if="route.name === 'not-found'" class="text-body-2 text-disabled mt-n4">No existe: <code>{{ route.fullPath }}</code></p>
    <template #actions><VBtn to="/">Volver al inicio</VBtn></template>
  </MiscLayout>
</template>
