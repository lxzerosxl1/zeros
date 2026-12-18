<script setup lang="ts">
const transitions = [
  { value: 'scale-transition', label: 'Transición scale' },
  { value: 'scroll-x-transition', label: 'Transición scroll-x' },
  { value: 'scroll-y-transition', label: 'Transición scroll-y' },
]
</script>

<template>
  <div class="z-space-x">
    <VBtn v-for="t in transitions" :key="t.value">
      {{ t.label }}
      <VTooltip activator="parent" location="top" :transition="t.value">{{ t.value }}</VTooltip>
    </VBtn>
  </div>
</template>
