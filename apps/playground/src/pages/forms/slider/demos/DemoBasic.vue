<script setup lang="ts">
import { ref } from 'vue'

const value = ref(30)
</script>

<template>
  <VRow>
    <VCol cols="12">
      <ZSlider />
    </VCol>

    <VCol cols="12">
      <ZSlider v-model="value" />
    </VCol>
  </VRow>
</template>
