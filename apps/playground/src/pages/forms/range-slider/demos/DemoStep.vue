<script setup lang="ts">
import { ref } from 'vue'

const range = ref([20, 40])
</script>

<template>
  <ZRangeSlider v-model="range" :step="10" show-ticks="always" />
  <p class="text-body-2 mb-0">Avanza de 10 en 10: {{ range[0] }} – {{ range[1] }}</p>
</template>
