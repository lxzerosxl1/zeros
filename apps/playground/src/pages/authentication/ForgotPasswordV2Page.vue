<script setup lang="ts">
import character from '@/assets/images/cards/character-4.svg'
import AuthSplitLayout from './AuthSplitLayout.vue'
import ForgotPasswordForm from './ForgotPasswordForm.vue'
</script>

<template>
  <AuthSplitLayout :character="character">
    <template #art>
      <div class="z-auth-float" style="inset-block-start: 16%; inset-inline-start: 0; inline-size: 170px;">
        <div class="d-flex justify-space-between align-start mb-4">
          <VAvatar color="success" variant="tonal" rounded size="40"><VIcon icon="lock" size="22" /></VAvatar>
          <span class="text-success d-flex align-center text-body-2">+32% <VIcon icon="chevron-up" size="16" /></span>
        </div>
        <h5 class="text-h5">$11,8 mil</h5>
        <p class="mb-3">Ventas totales</p>
        <VChip size="small" variant="tonal">Últimos 6 meses</VChip>
      </div>

      <div class="z-auth-float z-auth-float--b d-flex align-center ga-3" style="inset-block-start: 0; inset-inline-end: 2%;">
        <VAvatar color="info" variant="tonal" rounded size="40"><VIcon icon="credit-card" size="22" /></VAvatar>
        <div>
          <div class="d-flex align-center ga-2"><h5 class="text-h5">1.986</h5><span class="text-error text-body-2 d-flex align-center"><VIcon icon="chevron-down" size="16" />9,2%</span></div>
          <span>Nuevas transacciones</span>
        </div>
      </div>

      <div class="z-auth-float z-auth-float--c" style="inset-block-end: 12%; inset-inline-end: 0; inline-size: 180px;">
        <div class="d-flex align-center ga-2"><h5 class="text-h5">$19,4 mil</h5><span class="text-success text-body-2">+27%</span></div>
        <p class="mb-2">Ventas del mes</p>
        <svg viewBox="0 0 150 70" class="w-100" aria-hidden="true">
          <path d="M6 58 C 22 58, 26 22, 44 30 S 62 62, 80 44 S 100 8, 116 22 S 136 50, 144 14" fill="none" stroke="rgb(var(--v-theme-warning))" stroke-width="4" stroke-linecap="round" />
        </svg>
      </div>
    </template>

    <ForgotPasswordForm login-to="/pages/authentication/login-v2" reset-to="/pages/authentication/reset-password-v2" />
  </AuthSplitLayout>
</template>
