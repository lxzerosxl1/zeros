<script setup lang="ts">
const types = ['info', 'success', 'warning', 'error'] as const
</script>

<template>
  <div class="d-flex flex-column ga-4">
    <ZAlert v-for="t in types" :key="t" :type="t">Soy una alerta de tipo {{ t }}.</ZAlert>
  </div>
</template>
