<script setup lang="ts">
import { ref } from 'vue'

const show = ref(false)
</script>

<template>
  <VBtn @click="show = true">Abrir snackbar</VBtn>
  <VSnackbar v-model="show" vertical>
    Se eliminaron 3 elementos de tu lista de tareas. Si fue un error, puedes deshacer
    la acción antes de que se cierre este aviso.
    <template #actions>
      <VBtn color="success" variant="text" size="small" @click="show = false">Deshacer</VBtn>
      <VBtn color="error" variant="text" size="small" @click="show = false">Cerrar</VBtn>
    </template>
  </VSnackbar>
</template>
