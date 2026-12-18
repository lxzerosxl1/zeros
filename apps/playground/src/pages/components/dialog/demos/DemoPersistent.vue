<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
</script>

<template>
  <ZDialog v-model="open" title="¿Activar la ubicación?" size="sm" persistent>
    <template #activator="{ props }">
      <VBtn v-bind="props">Abrir diálogo</VBtn>
    </template>
    Permite que la aplicación use tu ubicación para mostrarte sedes y servicios cercanos.
    Solo se usa mientras la aplicación está abierta.
    <template #actions="{ close }">
      <VBtn color="error" @click="close">No permitir</VBtn>
      <VBtn color="success" @click="close">Permitir</VBtn>
    </template>
  </ZDialog>
</template>
