<script setup lang="ts">
import { ref } from 'vue'

const red = ref(161)
const green = ref(105)
const blue = ref(225)
</script>

<template>
  <VResponsive
    :style="{ background: `rgb(${red}, ${green}, ${blue})` }"
    height="150px"
    class="rounded-lg"
  />

  <VRow class="mt-5">
    <VCol cols="12">
      <div class="d-flex align-center justify-space-between ga-3">
        <span>R</span>
        <ZSlider v-model="red" :max="255" :step="1" />
        <ZTextField v-model.number="red" type="number" :max="255" style="max-inline-size: 5rem;" />
      </div>
    </VCol>

    <VCol cols="12">
      <div class="d-flex align-center justify-space-between ga-3">
        <span>G</span>
        <ZSlider v-model="green" :max="255" :step="1" />
        <ZTextField v-model.number="green" type="number" :max="255" style="max-inline-size: 5rem;" />
      </div>
    </VCol>

    <VCol cols="12">
      <div class="d-flex align-center justify-space-between ga-3">
        <span>B</span>
        <ZSlider v-model="blue" :max="255" :step="1" />
        <ZTextField v-model.number="blue" type="number" :max="255" style="max-inline-size: 5rem;" />
      </div>
    </VCol>
  </VRow>
</template>
