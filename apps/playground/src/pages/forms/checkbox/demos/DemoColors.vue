<script setup lang="ts">
import { ref } from 'vue'

const colors = ['Primary', 'Secondary', 'Success', 'Info', 'Warning', 'Error']
const selected = ref<string[]>([...colors])
</script>

<template>
  <div class="z-space-x">
    <ZCheckbox
      v-for="color in colors"
      :key="color"
      v-model="selected"
      :label="color"
      :color="color.toLowerCase()"
      :value="color"
    />
  </div>
</template>
