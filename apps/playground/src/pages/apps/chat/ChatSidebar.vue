<script setup lang="ts">
import { computed } from 'vue'
import { type Chat, chats, contacts, contactOf, me } from '@/data/chat'
import ChatAvatar from './ChatAvatar.vue'

/** Lista de chats y contactos, con búsqueda. */
const props = defineProps<{ activeId: number | null; search: string }>()
const emit = defineEmits<{ open: [contactId: number]; profile: []; close: []; 'update:search': [v: string] }>()

const q = computed(() => props.search.trim().toLowerCase())
const match = (name: string) => !q.value || name.toLowerCase().includes(q.value)
const last = (c: Chat) => c.messages[c.messages.length - 1]

// Chats ordenados por el último mensaje
const chatList = computed(() => [...chats]
  .filter(c => c.messages.length && match(contactOf(c.contactId).name))
  .sort((a, b) => (last(b)?.time ?? '').localeCompare(last(a)?.time ?? '')))
const contactList = computed(() => contacts.filter(c => match(c.name)))

function shortTime(iso: string) {
  const d = new Date(iso)
  const today = new Date()
  if (d.toDateString() === today.toDateString()) return d.toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' })
  const y = new Date(today.getTime() - 864e5)
  if (d.toDateString() === y.toDateString()) return 'Ayer'
  return d.toLocaleDateString('es', { day: 'numeric', month: 'short' })
}
</script>

<template>
  <div class="z-chat-side">
    <div class="z-chat-side__top">
      <button class="z-chat-me" type="button" aria-label="Ver mi perfil" @click="emit('profile')">
        <ChatAvatar :name="me.name" :image="me.avatar" :status="me.status" />
      </button>
      <ZTextField
        :model-value="search"
        placeholder="Buscar"
        prepend-inner-icon="search"
        density="compact"
        hide-details
        rounded="pill"
        clearable
        aria-label="Buscar chats y contactos"
        @update:model-value="(v: string | null) => emit('update:search', v ?? '')"
      />
      <VBtn class="d-md-none" icon variant="text" color="default" size="small" aria-label="Cerrar lista" @click="emit('close')"><VIcon icon="x" /></VBtn>
    </div>
    <VDivider />

    <div class="z-chat-side__scroll">
      <VList density="comfortable" class="py-2">
        <VListSubheader class="text-h5 text-primary">Chats</VListSubheader>
        <VListItem v-if="!chatList.length" class="text-medium-emphasis">No hay chats</VListItem>
        <VListItem
          v-for="c in chatList"
          :key="c.contactId"
          :active="activeId === c.contactId"
          color="primary"
          rounded="lg"
          class="z-chat-item"
          @click="emit('open', c.contactId)"
        >
          <template #prepend>
            <ChatAvatar class="me-3" v-bind="contactOf(c.contactId)" :image="contactOf(c.contactId).avatar" />
          </template>
          <VListItemTitle class="font-weight-medium">{{ contactOf(c.contactId).name }}</VListItemTitle>
          <VListItemSubtitle>{{ last(c)!.from === 0 ? 'Tú: ' : '' }}{{ last(c)!.text }}</VListItemSubtitle>
          <template #append>
            <div class="d-flex flex-column align-end ga-1 ms-2">
              <span class="text-caption text-disabled">{{ shortTime(last(c)!.time) }}</span>
              <VBadge v-if="c.unread" :content="c.unread" color="error" inline class="ma-0" />
            </div>
          </template>
        </VListItem>

        <VListSubheader class="text-h5 text-primary mt-2">Contactos</VListSubheader>
        <VListItem v-if="!contactList.length" class="text-medium-emphasis">No hay contactos</VListItem>
        <VListItem
          v-for="c in contactList"
          :key="c.id"
          rounded="lg"
          class="z-chat-item"
          @click="emit('open', c.id)"
        >
          <template #prepend>
            <ChatAvatar class="me-3" :name="c.name" :image="c.avatar" :color="c.color" />
          </template>
          <VListItemTitle class="font-weight-medium">{{ c.name }}</VListItemTitle>
          <VListItemSubtitle>{{ c.role }}</VListItemSubtitle>
        </VListItem>
      </VList>
    </div>
  </div>
</template>
