<script setup lang="ts">
const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'error']
const label = (c: string) => c.charAt(0).toUpperCase() + c.slice(1)
</script>

<template>
  <div class="z-space-x">
    <VBtn v-for="color in colors" :key="color" :color="color" variant="outlined">
      {{ label(color) }}
    </VBtn>
  </div>
</template>
