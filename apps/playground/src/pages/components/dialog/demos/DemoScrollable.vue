<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
const country = ref('Perú')
const countries = [
  'Argentina', 'Bolivia', 'Brasil', 'Chile', 'Colombia', 'Costa Rica', 'Cuba', 'Ecuador',
  'El Salvador', 'Guatemala', 'Honduras', 'México', 'Nicaragua', 'Panamá', 'Paraguay',
  'Perú', 'Puerto Rico', 'República Dominicana', 'Uruguay', 'Venezuela',
]
</script>

<template>
  <ZDialog v-model="open" title="Selecciona un país" max-width="350" scrollable>
    <template #activator="{ props }">
      <VBtn v-bind="props">Abrir diálogo</VBtn>
    </template>
    <div style="block-size: 300px;">
      <ZRadioGroup v-model="country" hide-details>
        <ZRadio v-for="c in countries" :key="c" :label="c" :value="c" />
      </ZRadioGroup>
    </div>
    <template #actions="{ close }">
      <VBtn variant="outlined" color="secondary" @click="close">Cerrar</VBtn>
      <VBtn @click="close">Guardar cambios</VBtn>
    </template>
  </ZDialog>
</template>
