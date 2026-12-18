<script setup lang="ts">
import { ref } from 'vue'

const rating = ref(3.5)
</script>

<template>
  <ZRating v-model="rating" half-increments hover />
  <p class="text-body-2 mb-0">Valor: {{ rating }}</p>
</template>
