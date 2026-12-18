<script setup lang="ts">
const buttons = [
  { color: 'primary', icon: 'briefcase' },
  { color: 'secondary', icon: 'user-plus' },
  { color: 'success', icon: 'search' },
  { color: 'info', icon: 'thumbs-up' },
  { color: 'warning', icon: 'star' },
  { color: 'error', icon: 'heart' },
]
</script>

<template>
  <div class="z-space-x">
    <VBtn v-for="b in buttons" :key="b.icon" :icon="b.icon" :color="b.color" variant="text" />
  </div>
</template>
