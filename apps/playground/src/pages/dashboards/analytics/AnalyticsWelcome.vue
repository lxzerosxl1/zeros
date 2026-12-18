<script setup lang="ts">
import character from '@/assets/images/cards/character-3.svg'
</script>

<template>
  <VCard class="h-100 position-relative overflow-visible z-welcome">
    <VCardText class="z-welcome__text">
      <h4 class="text-h4 mb-2">¡Felicidades <span class="font-weight-bold">Pablo</span>! 🎉</h4>
      <p class="text-body-1 mb-0">Hoy vendiste un <strong>68 %</strong> 😎 más que ayer.</p>
      <p class="text-body-1 mb-5">Revisa la nueva insignia en tu perfil.</p>
      <VBtn to="/pages/user-profile/profile">Ver perfil</VBtn>
    </VCardText>
    <img :src="character" alt="" class="z-welcome__img">
  </VCard>
</template>
