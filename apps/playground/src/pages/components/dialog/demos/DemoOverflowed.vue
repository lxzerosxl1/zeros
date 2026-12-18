<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
const paragraphs = Array.from({ length: 8 }, (_, i) =>
  `Sección ${i + 1}. Este texto es largo a propósito: cuando el contenido no cabe en la ventana, `
  + 'el contenedor del diálogo hace scroll completo (título, texto y acciones se desplazan juntos). '
  + 'Si prefieres que el título y los botones queden fijos, usa la prop scrollable.',
)
</script>

<template>
  <ZDialog v-model="open" title="Términos del servicio" size="sm">
    <template #activator="{ props }">
      <VBtn v-bind="props">Abrir diálogo</VBtn>
    </template>
    <p v-for="p in paragraphs" :key="p">{{ p }}</p>
    <template #actions="{ close }">
      <VBtn variant="outlined" color="secondary" @click="close">Rechazar</VBtn>
      <VBtn @click="close">Aceptar</VBtn>
    </template>
  </ZDialog>
</template>
