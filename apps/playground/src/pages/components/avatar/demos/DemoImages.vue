<script setup lang="ts">
const images = Object.values(
  import.meta.glob<string>('@/assets/images/avatars/*.svg', { eager: true, import: 'default' }),
).slice(0, 6)
</script>

<template>
  <div class="z-space-x">
    <ZAvatar v-for="img in images" :key="img" :image="img" />
  </div>
</template>
