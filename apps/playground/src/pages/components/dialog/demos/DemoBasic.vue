<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
</script>

<template>
  <ZDialog v-model="open" title="Política de privacidad" max-width="500">
    <template #activator="{ props }">
      <VBtn v-bind="props">Ábreme</VBtn>
    </template>
    Recopilamos solo los datos necesarios para que la aplicación funcione: tu nombre, tu correo y
    las preferencias que configuras. No vendemos tu información ni la compartimos con terceros sin
    tu permiso. Puedes descargar o eliminar tus datos en cualquier momento desde tu perfil, y si
    tienes dudas puedes escribirnos al equipo de soporte.
  </ZDialog>
</template>
