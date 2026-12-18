<script setup lang="ts">
import { ref } from 'vue'

const colors = ['Primary', 'Secondary', 'Success', 'Info', 'Warning', 'Error']
const selected = ref([...colors])
</script>

<template>
  <div class="z-space-x">
    <ZSwitch
      v-for="color in colors"
      :key="color"
      v-model="selected"
      :label="color"
      :value="color"
      :color="color.toLowerCase()"
    />
  </div>
</template>
