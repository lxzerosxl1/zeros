<script setup lang="ts">
import { ref } from 'vue'

const visible = ref(true)
</script>

<template>
  <ZAlert v-model="visible" color="primary" closable>
    Puedes cerrar esta alerta con la X; el botón de abajo la vuelve a mostrar.
  </ZAlert>
  <div class="text-center">
    <VBtn v-if="!visible" @click="visible = true">Restablecer</VBtn>
  </div>
</template>
