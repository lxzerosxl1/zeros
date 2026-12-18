<script setup lang="ts">
import { ref } from 'vue'
import { departamentos } from '@/data/departamentos'

const selected1 = ref('Antioquia')
const selected2 = ref('Santander')
</script>

<template>
  <VRow>
    <VCol cols="12">
      <ZSelect
        v-model="selected1"
        :items="departamentos"
        label="Departamento"
        prepend-icon="map"
        single-line
        variant="filled"
        placeholder="Selecciona un departamento"
      />
    </VCol>

    <VCol cols="12">
      <ZSelect
        v-model="selected2"
        :items="departamentos"
        label="Departamento"
        append-icon="map"
        single-line
        variant="filled"
        placeholder="Selecciona un departamento"
      />
    </VCol>
  </VRow>
</template>
