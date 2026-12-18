<script setup lang="ts">
import { ref } from 'vue'

const range = ref([10, 60])
const range2 = ref([40, 90])
</script>

<template>
  <ZRangeSlider v-model="range" color="success" track-color="success" />
  <ZRangeSlider v-model="range2" color="warning" track-color="secondary" thumb-color="error" />
</template>
