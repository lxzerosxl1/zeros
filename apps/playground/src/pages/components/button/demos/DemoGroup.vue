<script setup lang="ts">
import { ref } from 'vue'

const align = ref('center')
const options = [
  { value: 'left', icon: 'text-align-start' },
  { value: 'center', icon: 'text-align-center' },
  { value: 'right', icon: 'text-align-end' },
  { value: 'justify', icon: 'text-align-justify' },
]
</script>

<template>
  <VBtnToggle v-model="align" class="z-btn-toggle" mandatory>
    <VBtn v-for="o in options" :key="o.value" :value="o.value" :icon="o.icon" />
  </VBtnToggle>
</template>
