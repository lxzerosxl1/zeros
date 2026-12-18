<script setup lang="ts">
import character from '@/assets/images/cards/character-4.svg'
import AuthSplitLayout from './AuthSplitLayout.vue'
import TwoStepsForm from './TwoStepsForm.vue'
</script>

<template>
  <AuthSplitLayout :character="character">
    <template #art>
      <!-- Notificación de SMS simulada -->
      <div class="z-auth-float d-flex align-start ga-3" style="inset-block-start: 6%; inset-inline-end: 0; inline-size: 260px;">
        <VAvatar color="success" variant="tonal" rounded size="40"><VIcon icon="message-square" size="22" /></VAvatar>
        <div>
          <div class="d-flex justify-space-between ga-2"><span class="text-high-emphasis font-weight-medium">Mensajes</span><span class="text-body-2 text-disabled">ahora</span></div>
          <span class="text-body-2">Tu código de Zeros es <strong class="text-high-emphasis">•••••• </strong>. No lo compartas con nadie.</span>
        </div>
      </div>

      <div class="z-auth-float z-auth-float--b d-flex align-center ga-3" style="inset-block-end: 14%; inset-inline-start: 0;">
        <VAvatar color="primary" variant="tonal" rounded size="40"><VIcon icon="shield-check" size="22" /></VAvatar>
        <div>
          <h6 class="text-h6">Cuenta protegida</h6>
          <span class="text-body-2">Verificación en dos pasos activa</span>
        </div>
      </div>
    </template>

    <TwoStepsForm />
  </AuthSplitLayout>
</template>
