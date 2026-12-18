<script setup lang="ts">
import { ref } from 'vue'

const value = ref(0)
</script>

<template>
  <ZSlider
    v-model="value"
    :min="0"
    :max="1"
    :step="0.2"
    thumb-label
  />
</template>
