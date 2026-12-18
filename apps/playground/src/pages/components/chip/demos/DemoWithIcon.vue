<script setup lang="ts">
const chips = [
  { text: 'Cuenta', icon: 'user' },
  { text: 'Premium', icon: 'star', color: 'primary' },
  { text: '1 año', icon: 'cake', color: 'secondary' },
  { text: 'Notificación', icon: 'bell', color: 'success' },
  { text: 'Mensaje', icon: 'message-square', color: 'info' },
  { text: 'Advertencia', icon: 'circle-exclamation-point', color: 'warning' },
  { text: 'Error', icon: 'circle-exclamation-point', color: 'error' },
]
</script>

<template>
  <div class="z-space-x">
    <VChip v-for="c in chips" :key="c.text" :color="c.color" :prepend-icon="c.icon">
      {{ c.text }}
    </VChip>
  </div>
</template>
