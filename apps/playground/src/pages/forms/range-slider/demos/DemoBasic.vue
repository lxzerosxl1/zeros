<script setup lang="ts">
import { ref } from 'vue'

const range = ref([20, 70])
</script>

<template>
  <ZRangeSlider v-model="range" />
  <p class="text-body-2 mb-0">Rango: {{ range[0] }} – {{ range[1] }}</p>
</template>
