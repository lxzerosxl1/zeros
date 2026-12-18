<script setup lang="ts">
import { ref } from 'vue'

const volume = ref(0)
const alarm = ref(0)
const zoom = ref(10)
</script>

<template>
  <VRow>
    <VCol cols="12">
      <ZSlider v-model="volume" prepend-icon="volume-2" />
    </VCol>

    <VCol cols="12">
      <ZSlider v-model="alarm" append-icon="alarm-clock" />
    </VCol>

    <VCol cols="12">
      <ZSlider v-model="zoom" prepend-icon="zoom-out" append-icon="zoom-in" />
    </VCol>
  </VRow>
</template>
