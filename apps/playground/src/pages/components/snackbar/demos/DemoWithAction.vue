<script setup lang="ts">
import { ref } from 'vue'

const show = ref(false)
</script>

<template>
  <VBtn @click="show = true">Abrir snackbar</VBtn>
  <VSnackbar v-model="show">
    Archivo enviado a la papelera.
    <template #actions>
      <VBtn color="error" variant="text" size="small" @click="show = false">Cerrar</VBtn>
    </template>
  </VSnackbar>
</template>
