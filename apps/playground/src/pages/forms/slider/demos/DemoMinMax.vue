<script setup lang="ts">
import { ref } from 'vue'

const min = -50
const max = 90
const value = ref(40)
</script>

<template>
  <div class="d-flex align-center justify-space-between ga-4">
    <ZSlider v-model="value" :min="min" :max="max" :step="1" />

    <ZTextField
      v-model.number="value"
      type="number"
      placeholder="10"
      style="max-inline-size: 5rem;"
    />
  </div>
</template>
