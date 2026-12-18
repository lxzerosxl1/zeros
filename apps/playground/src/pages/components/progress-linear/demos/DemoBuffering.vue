<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'

const value = ref(10)
const buffer = ref(20)

// Simula una descarga: el buffer avanza un poco por delante del valor
const timer = setInterval(() => {
  value.value += Math.random() * 10 + 5
  buffer.value += Math.random() * 10 + 6
  if (value.value >= 100) {
    value.value = 0
    buffer.value = 10
  }
}, 2000)

onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <VProgressLinear v-model="value" :buffer-value="buffer" height="8" />
</template>
