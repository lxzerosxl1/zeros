<script setup lang="ts">
import { ref } from 'vue'

const range = ref([25, 75])
</script>

<template>
  <div class="d-flex justify-center ga-8">
    <ZRangeSlider v-model="range" direction="vertical" />
    <ZRangeSlider v-model="range" direction="vertical" color="success" thumb-label="always" />
  </div>
</template>
