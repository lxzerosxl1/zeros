<script setup lang="ts">
const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'error']
</script>

<template>
  <div class="d-flex flex-column ga-4">
    <ZAlert v-for="color in colors" :key="color" :color="color">
      Soy una alerta con fondo de color {{ color }}.
    </ZAlert>
  </div>
</template>
