<script setup lang="ts">
const avatars = [
  { rounded: '0', color: 'primary' },
  { rounded: 'sm', color: 'secondary' },
  { rounded: true, color: 'success' },
  { rounded: 'lg', color: 'info' },
  { rounded: 'xl', color: 'warning' },
  { rounded: 'circle', color: 'error' },
]
</script>

<template>
  <div class="z-space-x">
    <ZAvatar v-for="a in avatars" :key="a.color" :rounded="a.rounded" :color="a.color" icon="user" />
  </div>
</template>
