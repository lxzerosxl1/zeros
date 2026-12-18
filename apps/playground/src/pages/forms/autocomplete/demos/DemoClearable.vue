<script setup lang="ts">
const items = ['Antioquia', 'Atlántico', 'Bolívar', 'Cundinamarca', 'Santander', 'Valle del Cauca']
</script>

<template>
  <ZAutocomplete
    label="Departamentos"
    :items="items"
    placeholder="Selecciona departamentos"
    multiple
    clearable
  />
</template>
