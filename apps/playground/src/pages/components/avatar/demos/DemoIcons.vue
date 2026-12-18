<script setup lang="ts">
const avatars = [
  { color: 'primary', icon: 'house' },
  { color: 'secondary', icon: 'cloud' },
  { color: 'success', icon: 'bell' },
  { color: 'info', icon: 'user' },
  { color: 'warning', icon: 'triangle-exclamation-point' },
  { color: 'error', icon: 'message-square' },
]
</script>

<template>
  <div class="z-space-x">
    <ZAvatar v-for="a in avatars" :key="a.icon" :color="a.color" :icon="a.icon" />
  </div>
</template>
