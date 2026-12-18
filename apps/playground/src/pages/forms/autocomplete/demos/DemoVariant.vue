<script setup lang="ts">
const items = ['Antioquia', 'Atlántico', 'Bolívar', 'Cundinamarca', 'Santander', 'Valle del Cauca']
</script>

<template>
  <VRow>
    <VCol cols="12" md="6">
      <ZAutocomplete
        variant="solo"
        label="Solo"
        :items="items"
        placeholder="Selecciona un departamento"
      />
    </VCol>

    <VCol cols="12" md="6">
      <ZAutocomplete
        variant="outlined"
        label="Outlined"
        :items="items"
        placeholder="Selecciona un departamento"
      />
    </VCol>

    <VCol cols="12" md="6">
      <ZAutocomplete
        variant="underlined"
        label="Underlined"
        :items="items"
        placeholder="Selecciona un departamento"
      />
    </VCol>

    <VCol cols="12" md="6">
      <ZAutocomplete
        variant="filled"
        label="Filled"
        :items="items"
        placeholder="Selecciona un departamento"
      />
    </VCol>

    <VCol cols="12" md="6">
      <ZAutocomplete
        variant="plain"
        label="Plain"
        :items="items"
        placeholder="Selecciona un departamento"
      />
    </VCol>
  </VRow>
</template>
