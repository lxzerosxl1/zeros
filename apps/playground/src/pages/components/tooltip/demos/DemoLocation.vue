<script setup lang="ts">
const locations = [
  { value: 'end', label: 'Tooltip al final' },
  { value: 'start', label: 'Tooltip al inicio' },
  { value: 'top', label: 'Tooltip arriba' },
  { value: 'bottom', label: 'Tooltip abajo' },
] as const
</script>

<template>
  <div class="z-space-x">
    <VBtn v-for="l in locations" :key="l.value" variant="tonal">
      {{ l.label }}
      <VTooltip activator="parent" :location="l.value">Tooltip en {{ l.value }}</VTooltip>
    </VBtn>
  </div>
</template>
