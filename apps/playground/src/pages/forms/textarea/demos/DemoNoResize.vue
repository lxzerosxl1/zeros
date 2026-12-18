<script setup lang="ts">
import { ref } from 'vue'

const text = ref('Este campo mantiene siempre el mismo tamaño, sin importar cuánto texto tenga. Si el contenido es más largo que el espacio disponible, aparece una barra de desplazamiento en lugar de crecer.')
</script>

<template>
  <ZTextarea
    v-model="text"
    label="Text"
    no-resize
    rows="2"
    placeholder="Placeholder Text"
  />
</template>
