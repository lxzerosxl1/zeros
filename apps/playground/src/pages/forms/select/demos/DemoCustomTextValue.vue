<script setup lang="ts">
import { ref } from 'vue'

const items = [
  { city: 'Bogotá', code: 'BOG' },
  { city: 'Medellín', code: 'MDE' },
  { city: 'Cali', code: 'CLO' },
  { city: 'Barranquilla', code: 'BAQ' },
  { city: 'Cartagena', code: 'CTG' },
]

const selected = ref(items[0]!)
</script>

<template>
  <ZSelect
    v-model="selected"
    :hint="`${selected.city}, ${selected.code}`"
    :items="items"
    item-title="city"
    item-value="code"
    label="Ciudad"
    persistent-hint
    return-object
    single-line
    placeholder="Selecciona una ciudad"
  />
</template>
