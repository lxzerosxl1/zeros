<script setup lang="ts">
const items = ['Cemento', 'Arena', 'Ladrillo', 'Varilla']
</script>

<template>
  <ZSelect
    :items="items"
    label="Density"
    density="compact"
    placeholder="Selecciona un material"
  />
</template>
