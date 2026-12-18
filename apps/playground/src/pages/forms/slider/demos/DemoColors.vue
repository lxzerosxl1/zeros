<script setup lang="ts">
import { ref } from 'vue'

const colorValue = ref(25)
const trackColorValue = ref(75)
const thumbColorValue = ref(50)
</script>

<template>
  <VRow>
    <VCol cols="12">
      <div class="text-caption">color</div>
      <ZSlider v-model="colorValue" color="error" />
    </VCol>

    <VCol cols="12">
      <div class="text-caption">track-color</div>
      <ZSlider v-model="trackColorValue" track-color="error" />
    </VCol>

    <VCol cols="12">
      <div class="text-caption">thumb-color</div>
      <ZSlider v-model="thumbColorValue" thumb-color="error" thumb-label="always" />
    </VCol>
  </VRow>
</template>
