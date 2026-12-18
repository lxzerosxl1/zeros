<script setup lang="ts">
import character from '@/assets/images/cards/character-3.svg'
import AuthSplitLayout from './AuthSplitLayout.vue'
import ResetPasswordForm from './ResetPasswordForm.vue'

const R = 22
const C = 2 * Math.PI * R
</script>

<template>
  <AuthSplitLayout :character="character">
    <template #art>
      <div class="z-auth-float text-center" style="inset-block-start: 22%; inset-inline-start: 0; inline-size: 180px;">
        <div class="d-flex align-center justify-center ga-2"><h5 class="text-h5">$58,3 mil</h5><span class="text-success text-body-2">+21%</span></div>
        <p class="mb-3">Resumen</p>
        <svg viewBox="0 0 56 56" width="64" height="64" aria-hidden="true">
          <circle cx="28" cy="28" :r="R" fill="none" stroke="rgba(var(--v-theme-primary), .16)" stroke-width="6" />
          <circle cx="28" cy="28" :r="R" fill="none" stroke="rgb(var(--v-theme-primary))" stroke-width="6"
            :stroke-dasharray="`${C * 0.71} ${C}`" stroke-linecap="round" transform="rotate(-90 28 28)" />
          <text x="28" y="32" text-anchor="middle" font-size="11" font-weight="600" fill="rgba(var(--v-theme-on-surface), .87)">71%</text>
        </svg>
      </div>

      <div class="z-auth-float z-auth-float--b" style="inset-block-start: 2%; inset-inline-end: 0; inline-size: 230px;">
        <div class="d-flex justify-space-between"><span class="text-body-2">Visitas totales</span><span class="text-success text-body-2">+14,6%</span></div>
        <h5 class="text-h5 mb-3">36,9 mil</h5>
        <div class="d-flex justify-space-between align-center mb-3">
          <div>
            <div class="d-flex align-center ga-1 text-body-2"><VIcon icon="smartphone" size="16" color="warning" />Móvil</div>
            <div class="text-h6">31,4%</div>
          </div>
          <VChip size="x-small" variant="tonal">VS</VChip>
          <div class="text-end">
            <div class="d-flex align-center justify-end ga-1 text-body-2">Escritorio<VIcon icon="monitor" size="16" color="primary" /></div>
            <div class="text-h6">68,6%</div>
          </div>
        </div>
        <div class="d-flex rounded overflow-hidden" style="block-size: 8px;">
          <div class="bg-warning" style="inline-size: 31.4%;" /><div class="bg-primary flex-grow-1" />
        </div>
      </div>

      <div class="z-auth-float z-auth-float--c d-flex align-center ga-3" style="inset-block-end: 18%; inset-inline-end: 2%;">
        <VAvatar color="warning" variant="tonal" rounded size="40"><VIcon icon="chart-column" size="22" /></VAvatar>
        <div>
          <div class="d-flex align-center ga-2"><h5 class="text-h5">$24,1 mil</h5><span class="text-success text-body-2 d-flex align-center"><VIcon icon="chevron-up" size="16" />12,3%</span></div>
          <span>Ganancia total</span>
        </div>
      </div>
    </template>

    <ResetPasswordForm login-to="/pages/authentication/login-v2" />
  </AuthSplitLayout>
</template>
