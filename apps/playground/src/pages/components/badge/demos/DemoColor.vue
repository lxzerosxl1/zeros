<script setup lang="ts">
const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'error']
</script>

<template>
  <div class="z-space-x">
    <ZBadge v-for="color in colors" :key="color" dot :color="color" offset-x="2" offset-y="2">
      <VIcon icon="camera" size="25" />
    </ZBadge>
  </div>
</template>
