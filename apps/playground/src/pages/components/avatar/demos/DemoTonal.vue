<script setup lang="ts">
const avatars = [
  { color: 'primary', text: 'PR' },
  { color: 'secondary', text: 'SE' },
  { color: 'success', text: 'SU' },
  { color: 'info', text: 'IN' },
  { color: 'warning', text: 'AD' },
  { color: 'error', text: 'ER' },
]
</script>

<template>
  <div class="z-space-x">
    <ZAvatar v-for="a in avatars" :key="a.color" :color="a.color" variant="tonal">{{ a.text }}</ZAvatar>
  </div>
</template>
