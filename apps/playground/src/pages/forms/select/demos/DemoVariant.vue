<script setup lang="ts">
const items = ['Cemento', 'Arena', 'Ladrillo', 'Varilla']
</script>

<template>
  <VRow>
    <VCol cols="12" sm="6">
      <ZSelect :items="items" label="Outlined" placeholder="Selecciona un material" />
    </VCol>

    <VCol cols="12" sm="6">
      <ZSelect :items="items" label="Filled" variant="filled" placeholder="Selecciona un material" />
    </VCol>

    <VCol cols="12" sm="6">
      <ZSelect :items="items" label="Solo" variant="solo" placeholder="Selecciona un material" />
    </VCol>

    <VCol cols="12" sm="6">
      <ZSelect :items="items" label="Plain" variant="plain" placeholder="Selecciona un material" />
    </VCol>

    <VCol cols="12" sm="6">
      <ZSelect :items="items" label="Underlined" variant="underlined" placeholder="Selecciona un material" />
    </VCol>
  </VRow>
</template>
