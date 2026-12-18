<script setup lang="ts">
import { ref } from 'vue'

const value = ref(30)
const rules = [(v: number) => v <= 40 || 'Solo hay 40 unidades en stock']
</script>

<template>
  <ZSlider
    v-model="value"
    :error="value > 40"
    :rules="rules"
    :step="10"
    thumb-label="always"
    show-ticks
  />
</template>
