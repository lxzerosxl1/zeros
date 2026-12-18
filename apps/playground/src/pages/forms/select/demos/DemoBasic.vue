<script setup lang="ts">
const items = ['Cemento', 'Arena', 'Ladrillo', 'Varilla']
</script>

<template>
  <ZSelect
    :items="items"
    label="Standard"
    placeholder="Selecciona un material"
    eager
  />
</template>
