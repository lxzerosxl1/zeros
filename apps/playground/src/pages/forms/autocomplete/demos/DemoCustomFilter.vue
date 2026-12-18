<script setup lang="ts">
const cities = [
  { name: 'Bogotá', code: 'BOG', id: 1 },
  { name: 'Medellín', code: 'MDE', id: 2 },
  { name: 'Cali', code: 'CLO', id: 3 },
  { name: 'Barranquilla', code: 'BAQ', id: 4 },
  { name: 'Cartagena', code: 'CTG', id: 5 },
]

// Busca por nombre o por código de la ciudad
function customFilter(_title: string, query: string, item?: any) {
  if (!item) return false
  const search = query.toLowerCase()
  return item.raw.name.toLowerCase().includes(search) || item.raw.code.toLowerCase().includes(search)
}
</script>

<template>
  <ZAutocomplete
    label="Ciudades"
    :items="cities"
    :custom-filter="customFilter"
    item-title="name"
    item-value="code"
    placeholder="Busca por nombre o código (ej. MDE)"
  />
</template>
