<script setup lang="ts">
import { ref } from 'vue'

const rating = ref(3)
</script>

<template>
  <ZRating v-model="rating" clearable />
  <p class="text-body-2 mb-0">Haz clic en la estrella elegida para quitar la calificación. Valor: {{ rating }}</p>
</template>
