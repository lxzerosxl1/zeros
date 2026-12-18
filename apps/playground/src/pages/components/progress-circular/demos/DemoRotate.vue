<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'

// El valor avanza solo para que se note desde dónde empieza cada círculo
const value = ref(10)
const timer = setInterval(() => (value.value = value.value >= 100 ? 0 : value.value + 10), 1000)
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <div class="d-flex flex-wrap ga-4">
    <VProgressCircular v-for="r in [0, 90, 180, 270]" :key="r" :rotate="r" :model-value="value" size="70" width="6" color="primary">
      {{ value }}
    </VProgressCircular>
  </div>
</template>
