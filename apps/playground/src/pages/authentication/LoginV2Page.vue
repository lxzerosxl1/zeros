<script setup lang="ts">
import character from '@/assets/images/cards/character-1.svg'
import AuthSplitLayout from './AuthSplitLayout.vue'
import LoginForm from './LoginForm.vue'
</script>

<template>
  <AuthSplitLayout :character="character">
    <template #art>
      <div class="z-auth-float" style="inset-block-start: 14%; inset-inline-start: 0; inline-size: 180px;">
          <div class="d-flex justify-space-between align-start mb-4">
            <VAvatar color="primary" variant="tonal" rounded size="40"><VIcon icon="shopping-cart" size="22" /></VAvatar>
            <span class="text-success d-flex align-center text-body-2">+18% <VIcon icon="chevron-up" size="16" /></span>
          </div>
          <h5 class="text-h5">124 mil</h5>
          <p class="mb-3">Pedidos totales</p>
          <VChip size="small" variant="tonal">Últimos 4 meses</VChip>
        </div>

        <div class="z-auth-float z-auth-float--b d-flex align-center ga-3" style="inset-block-start: 0; inset-inline-end: 2%;">
          <VAvatar color="primary" variant="tonal" rounded size="40"><VIcon icon="user-round" size="22" /></VAvatar>
          <div>
            <div class="d-flex align-center ga-2"><h5 class="text-h5">3.142</h5><span class="text-error text-body-2 d-flex align-center"><VIcon icon="chevron-down" size="16" />5,4%</span></div>
            <span>Nuevos clientes</span>
          </div>
        </div>

        <div class="z-auth-float z-auth-float--c" style="inset-block-end: 10%; inset-inline-end: 0; inline-size: 190px;">
          <div class="d-flex align-center ga-2"><h5 class="text-h5">$42,7 mil</h5><span class="text-success text-body-2">+48%</span></div>
          <p class="mb-2">Sesiones</p>
          <svg viewBox="0 0 150 80" class="w-100" aria-hidden="true">
            <g stroke="rgba(var(--v-theme-on-surface), .12)" stroke-dasharray="3 4">
              <line x1="10" y1="0" x2="10" y2="80" /><line x1="45" y1="0" x2="45" y2="80" /><line x1="80" y1="0" x2="80" y2="80" /><line x1="115" y1="0" x2="115" y2="80" />
            </g>
            <polyline points="6,66 32,40 56,58 86,26 108,46 138,12" fill="none" stroke="rgb(var(--v-theme-primary))" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
            <circle cx="138" cy="12" r="5" fill="rgb(var(--v-theme-surface))" stroke="rgb(var(--v-theme-primary))" stroke-width="3" />
          </svg>
        </div>
    </template>
    <LoginForm register-to="/pages/authentication/register-v2" forgot-to="/pages/authentication/forgot-password-v2" />
  </AuthSplitLayout>
</template>
