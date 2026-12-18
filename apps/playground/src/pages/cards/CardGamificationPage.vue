<script setup lang="ts">
import trophy from '@/assets/images/cards/trophy.svg'
import manA from '@/assets/images/cards/character-1.svg'
import womanA from '@/assets/images/cards/character-4.svg'
import manB from '@/assets/images/cards/character-3.svg'
</script>

<template>
  <h5 class="z-page-title">Gamification Cards</h5>
  <VRow class="z-gamification">
    <!-- Mejor vendedor -->
    <VCol cols="12" md="4">
      <VCard class="h-100 position-relative overflow-visible">
        <VCardText>
          <h5 class="text-h5">¡Felicidades <span class="font-weight-bold">Ana</span>! 🎉</h5>
          <div class="text-body-1 mb-3">Mejor vendedora del mes</div>
          <h4 class="text-h4 text-primary">$48,6 mil</h4>
          <div class="text-body-1 mb-3">82 % de la meta 🚀</div>
          <VBtn size="small">Ver ventas</VBtn>
        </VCardText>
        <img :src="trophy" alt="" class="z-gam-img z-gam-img--trophy">
      </VCard>
    </VCol>

    <!-- Ventas del día -->
    <VCol cols="12" md="8" class="align-self-end">
      <VCard class="position-relative overflow-visible">
        <VRow no-gutters>
          <VCol cols="12" sm="7">
            <VCardText>
              <h4 class="text-h4 mb-4">¡Felicidades <span class="font-weight-bold">Mateo</span>! 🎉</h4>
              <p class="mb-0">Hoy vendiste un 68 % 😎 más que ayer.</p>
              <p class="mb-4">Revisa tu nueva insignia en tu perfil.</p>
              <VBtn>Ver perfil</VBtn>
            </VCardText>
          </VCol>
          <VCol cols="12" sm="5" class="d-none d-sm-flex justify-center">
            <img :src="manA" alt="" class="z-gam-img z-gam-img--person">
          </VCol>
        </VRow>
      </VCard>
    </VCol>

    <!-- Tareas -->
    <VCol cols="12" md="8" class="align-self-end">
      <VCard class="position-relative overflow-visible">
        <VRow no-gutters>
          <VCol cols="12" sm="7">
            <VCardText>
              <h4 class="text-h4 mb-4">¡Felicidades <span class="font-weight-bold">Lucía</span>! 🎉</h4>
              <p class="mb-0">Ya completaste el 68 % 😍 de tus tareas. ¡Buen trabajo!</p>
              <p class="mb-4">Revisa tu nueva insignia en tu perfil.</p>
              <VBtn>Ver perfil</VBtn>
            </VCardText>
          </VCol>
          <VCol cols="12" sm="5" class="d-none d-sm-flex justify-center">
            <img :src="womanA" alt="" class="z-gam-img z-gam-img--person">
          </VCol>
        </VRow>
      </VCard>
    </VCol>

    <!-- Mejorar plan -->
    <VCol cols="12" md="4">
      <VCard class="h-100 position-relative overflow-visible">
        <VCardText>
          <h5 class="text-h5">Mejora tu cuenta 😀</h5>
          <div class="text-body-1 mb-3">Agrega 15 integrantes al equipo</div>
          <h4 class="text-h4 text-primary">$199</h4>
          <div class="text-body-1 mb-3">40 % de descuento 😍</div>
          <VBtn size="small">Mejorar plan</VBtn>
        </VCardText>
        <img :src="manB" alt="" class="z-gam-img z-gam-img--pose">
      </VCard>
    </VCol>
  </VRow>
</template>

<style scoped>
.z-gamification { row-gap: 16px; }
.z-gam-img { position: absolute; pointer-events: none; }
.z-gam-img--trophy { inset-block-end: 16px; inset-inline-end: 20px; block-size: 140px; }
.z-gam-img--pose { inset-block-end: 0; inset-inline-end: 16px; block-size: 160px; }
/* El personaje sobresale por encima de la tarjeta, como en un "pop-up" */
.z-gam-img--person { position: absolute; inset-block-end: 0; block-size: 230px; }
</style>
