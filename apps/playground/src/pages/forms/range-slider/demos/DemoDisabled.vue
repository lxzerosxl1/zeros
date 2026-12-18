<script setup lang="ts">
import { ref } from 'vue'

const range = ref([30, 60])
</script>

<template>
  <ZRangeSlider v-model="range" label="Deshabilitado" disabled />
</template>
