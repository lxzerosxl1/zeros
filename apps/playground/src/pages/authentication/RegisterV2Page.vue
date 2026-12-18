<script setup lang="ts">
import character from '@/assets/images/cards/character-2.svg'
import AuthSplitLayout from './AuthSplitLayout.vue'
import RegisterForm from './RegisterForm.vue'

// Anillo de progreso (12 %) dibujado con SVG propio
const R = 26
const C = 2 * Math.PI * R
</script>

<template>
  <AuthSplitLayout :character="character">
    <template #art>
      <div class="z-auth-float" style="inset-block-start: 4%; inset-inline-end: 6%; inline-size: 180px;">
        <div class="d-flex justify-space-between align-start mb-4">
          <VAvatar color="warning" variant="tonal" rounded size="40"><VIcon icon="circle-dollar-sign" size="22" /></VAvatar>
          <span class="text-error d-flex align-center text-body-2">−12% <VIcon icon="chevron-down" size="16" /></span>
        </div>
        <h5 class="text-h5">$76,5 mil</h5>
        <p class="mb-3">Ganancia total</p>
        <VChip size="small" variant="tonal">Último año</VChip>
      </div>

      <div class="z-auth-float z-auth-float--b text-center" style="inset-block-start: 34%; inset-inline-start: 0; inline-size: 170px;">
        <div class="d-flex align-center justify-center ga-2"><h5 class="text-h5">$31,2 mil</h5><span class="text-success text-body-2">+14%</span></div>
        <p class="mb-3">Crecimiento total</p>
        <svg viewBox="0 0 64 64" width="72" height="72" aria-hidden="true">
          <circle cx="32" cy="32" :r="R" fill="none" stroke="rgb(var(--v-theme-success))" stroke-width="7" />
          <circle cx="32" cy="32" :r="R" fill="none" stroke="rgb(var(--v-theme-primary))" stroke-width="7"
            :stroke-dasharray="`${C * 0.12} ${C}`" stroke-linecap="round" transform="rotate(-90 32 32)" />
          <text x="32" y="36" text-anchor="middle" font-size="12" font-weight="600" fill="rgba(var(--v-theme-on-surface), .87)">12%</text>
        </svg>
      </div>

      <div class="z-auth-float z-auth-float--c d-flex align-center ga-3" style="inset-block-end: 16%; inset-inline-end: 0;">
        <VAvatar color="success" variant="tonal" rounded size="40"><VIcon icon="circle-dollar-sign" size="22" /></VAvatar>
        <div>
          <div class="d-flex align-center ga-2"><h5 class="text-h5">$52,8 mil</h5><span class="text-success text-body-2 d-flex align-center"><VIcon icon="chevron-up" size="16" />19,6%</span></div>
          <span>Ingresos totales</span>
        </div>
      </div>
    </template>

    <RegisterForm login-to="/pages/authentication/login-v2" />
  </AuthSplitLayout>
</template>
