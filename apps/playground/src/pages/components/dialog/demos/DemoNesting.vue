<script setup lang="ts">
import { ref } from 'vue'

const first = ref(false)
const second = ref(false)
const third = ref(false)
</script>

<template>
  <VBtn @click="first = true">Abrir diálogo</VBtn>

  <ZDialog v-model="first" title="Diálogo 1" size="sm">
    Este es el primer diálogo. Desde aquí puedes abrir otro encima sin cerrar este.
    <template #actions="{ close }">
      <VBtn variant="outlined" color="secondary" @click="close">Cerrar</VBtn>
      <VBtn @click="second = true">Abrir diálogo 2</VBtn>
    </template>
  </ZDialog>

  <ZDialog v-model="second" title="Diálogo 2" size="sm">
    Segundo nivel. Cada diálogo controla su propio v-model.
    <template #actions="{ close }">
      <VBtn variant="outlined" color="secondary" @click="close">Cerrar</VBtn>
      <VBtn @click="third = true">Abrir diálogo 3</VBtn>
    </template>
  </ZDialog>

  <ZDialog v-model="third" title="Diálogo 3" size="sm">
    Último nivel. Al cerrarlo vuelves al diálogo anterior.
    <template #actions="{ close }">
      <VBtn @click="close">Cerrar</VBtn>
    </template>
  </ZDialog>
</template>
