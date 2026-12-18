<script setup lang="ts">
import { ref } from 'vue'

const value = ref(10)
</script>

<template>
  <ZSlider v-model="value" direction="vertical" />
</template>
