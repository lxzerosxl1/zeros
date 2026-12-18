<script setup lang="ts">
import { type ChatContact, statusMeta } from '@/data/chat'
import ChatAvatar from './ChatAvatar.vue'

/** Perfil del contacto con quien se conversa. */
defineProps<{ contact: ChatContact }>()
const emit = defineEmits<{ close: []; action: [a: 'clear' | 'block' | 'delete' | 'important' | 'media' | 'tag'] }>()
</script>

<template>
  <div class="z-chat-profile">
    <VBtn icon variant="text" color="default" size="small" class="z-chat-profile__close" aria-label="Cerrar perfil del contacto" @click="emit('close')"><VIcon icon="x" /></VBtn>
    <div class="text-center pt-8 pb-5 px-5">
      <ChatAvatar :name="contact.name" :image="contact.avatar" :color="contact.color" :status="contact.status" :size="84" />
      <h5 class="text-h5 mt-3">{{ contact.name }}</h5>
      <p class="text-body-2 text-medium-emphasis mb-0">{{ contact.role }}</p>
      <VChip size="small" class="mt-2" :color="statusMeta[contact.status].color">{{ statusMeta[contact.status].label }}</VChip>
    </div>
    <VDivider />
    <div class="pa-5 z-chat-side__scroll">
      <p class="text-overline text-disabled mb-2">Acerca de</p>
      <p class="text-body-1 mb-5">{{ contact.about }}</p>

      <p class="text-overline text-disabled mb-2">Información personal</p>
      <div class="d-flex flex-column ga-3 mb-5">
        <span class="d-flex align-center ga-2"><VIcon icon="mail" size="20" />{{ contact.email }}</span>
        <span class="d-flex align-center ga-2"><VIcon icon="phone" size="20" />{{ contact.phone }}</span>
        <span class="d-flex align-center ga-2"><VIcon icon="clock" size="20" />{{ contact.hours }}</span>
      </div>

      <p class="text-overline text-disabled mb-1">Opciones</p>
      <VList density="compact" class="pa-0 bg-transparent">
        <VListItem prepend-icon="tag" title="Agregar etiqueta" class="px-0" @click="emit('action', 'tag')" />
        <VListItem prepend-icon="star" title="Contacto importante" class="px-0" @click="emit('action', 'important')" />
        <VListItem prepend-icon="image" title="Archivos compartidos" class="px-0" @click="emit('action', 'media')" />
        <VListItem prepend-icon="trash" title="Vaciar chat" class="px-0" @click="emit('action', 'clear')" />
        <VListItem prepend-icon="ban" title="Bloquear contacto" class="px-0" @click="emit('action', 'block')" />
      </VList>
      <VBtn block color="error" variant="tonal" class="mt-4" append-icon="trash" @click="emit('action', 'delete')">Eliminar contacto</VBtn>
    </div>
  </div>
</template>
