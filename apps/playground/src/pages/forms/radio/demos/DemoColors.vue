<script setup lang="ts">
import { ref } from 'vue'

const selected = ref('primary')
const colors = ['Primary', 'Secondary', 'Success', 'Info', 'Warning', 'Error']
</script>

<template>
  <ZRadioGroup v-model="selected" inline>
    <ZRadio
      v-for="color in colors"
      :key="color"
      :label="color"
      :color="color.toLowerCase()"
      :value="color.toLowerCase()"
    />
  </ZRadioGroup>
</template>
