<script setup lang="ts">
import { ref } from 'vue'

const show = ref(false)
</script>

<template>
  <VBtn @click="show = true">Abrir snackbar</VBtn>
  <VSnackbar v-model="show" multi-line>
    Soy un snackbar de varias líneas. Tengo más espacio para mensajes largos,
    como este que ocupa más de una línea de texto.
    <template #actions>
      <VBtn color="error" variant="text" size="small" @click="show = false">Cerrar</VBtn>
    </template>
  </VSnackbar>
</template>
