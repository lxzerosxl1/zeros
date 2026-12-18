<script setup lang="ts">
import { ref } from 'vue'
import type { ZTourStep } from '@zeros/ui'

const open = ref(false)
const finished = ref(false)

// Cada paso resalta un elemento de la página con un selector CSS
const steps: ZTourStep[] = [
  { target: '.z-navbar__inner', title: 'Bienvenido', text: 'Este es el recorrido guiado de Zeros: sirve para mostrar a tus usuarios las partes clave de tu aplicación.' },
  { target: '[aria-label="Cambiar tema"]', title: 'Tema', text: 'Desde aquí cambias entre el tema claro, el oscuro o el del sistema.' },
  { target: '.z-nav', title: 'Menú', text: 'El menú lateral reúne todas las páginas. Puedes contraerlo para ganar espacio.', placement: 'right' },
  { target: '#tour-card', title: 'Contenido', text: 'Puedes resaltar cualquier elemento: tarjetas, botones o formularios.' },
  { title: '¡Listo!', text: 'Cuando un paso no resalta ningún elemento, la tarjeta aparece al centro de la pantalla.' },
]
</script>

<template>
  <VCard id="tour-card">
    <VCardItem><VCardTitle>Recorrido guiado</VCardTitle></VCardItem>
    <VCardText>
      <p>
        <code class="z-inline-code">ZTour</code> resalta elementos de la página paso a paso. Usa las flechas del teclado
        para avanzar o retroceder y <kbd class="z-kbd">Esc</kbd> para salir.
      </p>
      <div class="d-flex align-center ga-4">
        <VBtn prepend-icon="play" @click="open = true; finished = false">Iniciar recorrido</VBtn>
        <span v-if="finished" class="text-success text-body-2">¡Recorrido completado!</span>
      </div>
    </VCardText>
  </VCard>

  <ZTour v-model="open" :steps="steps" @finish="finished = true" />
</template>
