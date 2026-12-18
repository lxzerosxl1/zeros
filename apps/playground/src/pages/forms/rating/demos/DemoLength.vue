<script setup lang="ts">
import { ref } from 'vue'

const length = ref(5)
const rating = ref(2)
</script>

<template>
  <ZSlider v-model="length" :min="1" :max="7" label="Cantidad de estrellas" />
  <ZRating v-model="rating" :length="length" />
  <p class="text-body-2 mb-0">Valor: {{ rating }}</p>
</template>
