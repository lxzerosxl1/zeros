<script setup lang="ts">
const items = [
  { border: 'top', color: 'primary' },
  { border: 'end', color: 'secondary' },
  { border: 'bottom', color: 'success' },
  { border: 'start', color: 'info' },
] as const
</script>

<template>
  <div class="d-flex flex-column ga-4">
    <ZAlert v-for="i in items" :key="i.border" :border="i.border" variant="tonal" :color="i.color">
      Alerta con borde en el lado {{ i.border }}.
    </ZAlert>
  </div>
</template>
