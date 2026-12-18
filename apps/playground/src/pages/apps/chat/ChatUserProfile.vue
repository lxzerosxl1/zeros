<script setup lang="ts">
import { type ChatStatus, me, statusMeta } from '@/data/chat'
import ChatAvatar from './ChatAvatar.vue'

/** Mi perfil: estado, descripción y ajustes. */
const emit = defineEmits<{ close: []; notify: [text: string] }>()
</script>

<template>
  <div class="z-chat-profile">
    <VBtn icon variant="text" color="default" size="small" class="z-chat-profile__close" aria-label="Cerrar perfil" @click="emit('close')"><VIcon icon="x" /></VBtn>
    <div class="text-center pt-8 pb-5 px-5">
      <ChatAvatar :name="me.name" :image="me.avatar" :status="me.status" :size="84" />
      <h5 class="text-h5 mt-3">{{ me.name }}</h5>
      <p class="text-body-2 text-medium-emphasis mb-0">{{ me.role }}</p>
    </div>
    <VDivider />
    <div class="pa-5 z-chat-side__scroll">
      <p class="text-overline text-disabled mb-2">Acerca de mí</p>
      <ZTextarea v-model="me.about" rows="3" auto-grow hide-details aria-label="Acerca de mí" />

      <p class="text-overline text-disabled mt-5 mb-1">Estado</p>
      <ZRadioGroup v-model="me.status" hide-details>
        <ZRadio v-for="(meta, key) in statusMeta" :key="key" :value="key as ChatStatus" :color="meta.color" :label="meta.label" />
      </ZRadioGroup>

      <p class="text-overline text-disabled mt-5 mb-1">Ajustes</p>
      <div class="d-flex align-center justify-space-between py-1">
        <span class="d-flex align-center ga-2"><VIcon icon="lock" size="20" />Verificación en dos pasos</span>
        <ZSwitch v-model="me.twoStep" hide-details density="compact" aria-label="Verificación en dos pasos" />
      </div>
      <div class="d-flex align-center justify-space-between py-1">
        <span class="d-flex align-center ga-2"><VIcon icon="bell" size="20" />Notificaciones</span>
        <ZSwitch v-model="me.notifications" hide-details density="compact" aria-label="Notificaciones" />
      </div>
      <VBtn variant="text" color="default" prepend-icon="user-plus" class="px-0 mt-1" @click="emit('notify', 'Invitación copiada al portapapeles')">Invitar amigos</VBtn>
      <VBtn block class="mt-6" append-icon="log-out" @click="emit('notify', 'Sesión cerrada (demo)')">Cerrar sesión</VBtn>
    </div>
  </div>
</template>
