<script setup lang="ts">
const colors = ['default', 'primary', 'secondary', 'success', 'info', 'warning', 'error']
const label = (c: string) => c.charAt(0).toUpperCase() + c.slice(1)
</script>

<template>
  <div class="z-space-x">
    <VChip v-for="c in colors" :key="c" :color="c === 'default' ? undefined : c" variant="outlined">
      {{ label(c) }}
    </VChip>
  </div>
</template>
