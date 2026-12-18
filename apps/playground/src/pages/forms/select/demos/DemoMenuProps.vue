<script setup lang="ts">
const items = ['Cemento', 'Arena', 'Ladrillo', 'Varilla']
</script>

<template>
  <ZSelect
    :items="items"
    :menu-props="{ transition: 'scroll-y-transition' }"
    label="Label"
    placeholder="Selecciona un material"
  />
</template>
