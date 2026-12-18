<script setup lang="ts">
import { ref } from 'vue'

const column = ref('radio-1')
const inline = ref('radio-1')
</script>

<template>
  <ZRadioGroup v-model="column">
    <ZRadio label="Opción 1" value="radio-1" />
    <ZRadio label="Opción 2" value="radio-2" />
  </ZRadioGroup>

  <VDivider class="my-4" />

  <ZRadioGroup v-model="inline" inline>
    <ZRadio label="Opción 1" value="radio-1" />
    <ZRadio label="Opción 2" value="radio-2" />
  </ZRadioGroup>
</template>
