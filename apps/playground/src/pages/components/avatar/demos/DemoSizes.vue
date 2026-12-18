<script setup lang="ts">
const sizes = [
  { size: 'x-small', color: 'primary' },
  { size: 'small', color: 'secondary' },
  { size: 'default', color: 'success' },
  { size: 'large', color: 'info' },
  { size: 'x-large', color: 'error' },
]
</script>

<template>
  <div class="z-space-x">
    <ZAvatar v-for="s in sizes" :key="s.size" :size="s.size" :color="s.color">PZ</ZAvatar>
  </div>
</template>
