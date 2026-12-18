<script setup lang="ts">
import { ref } from 'vue'

// Rango de precios con etiqueta propia en cada thumb
const price = ref([150, 650])
</script>

<template>
  <ZRangeSlider v-model="price" :min="0" :max="1000" :step="50" thumb-label="always" class="mt-8">
    <template #thumb-label="{ modelValue }">${{ modelValue }}</template>
  </ZRangeSlider>
</template>
