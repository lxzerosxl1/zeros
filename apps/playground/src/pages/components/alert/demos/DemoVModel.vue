<script setup lang="ts">
import { ref } from 'vue'

const visible = ref(true)
</script>

<template>
  <div class="z-alert-slot mb-4">
    <ZAlert v-model="visible" color="warning" variant="tonal">
      Esta alerta está enlazada con v-model: cuando su valor es false se oculta y,
      al volver a true, aparece otra vez. Útil para mostrar avisos según el estado
      de tu aplicación, por ejemplo al terminar de guardar un formulario.
    </ZAlert>
  </div>
  <VBtn @click="visible = !visible">{{ visible ? 'Ocultar alerta' : 'Mostrar alerta' }}</VBtn>
</template>

<style scoped>
.z-alert-slot { min-block-size: 78px; }
</style>
