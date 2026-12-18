<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { useDisplay } from 'vuetify'
import { type Chat, type ChatMessage, autoReplies, chats, contactOf, me, nextMessageId, statusMeta } from '@/data/chat'
import ChatAvatar from './ChatAvatar.vue'
import ChatSidebar from './ChatSidebar.vue'
import ChatUserProfile from './ChatUserProfile.vue'
import ChatContactProfile from './ChatContactProfile.vue'

const { mdAndUp } = useDisplay()

// ---- Paneles ----
const listOpen = ref(false) // solo en móvil: la lista es un panel deslizable
const profileOpen = ref(false)
const contactOpen = ref(false)
const overlay = computed(() => profileOpen.value || contactOpen.value || (!mdAndUp.value && listOpen.value))
function closeAll() {
  profileOpen.value = false
  contactOpen.value = false
  listOpen.value = false
}

// ---- Chat activo ----
const search = ref('')
const activeId = ref<number | null>(null)
const contact = computed(() => (activeId.value ? contactOf(activeId.value) : null))
const chat = computed(() => chats.find(c => c.contactId === activeId.value) ?? null)
const typing = ref<number[]>([])

function open(contactId: number) {
  activeId.value = contactId
  let c = chats.find(x => x.contactId === contactId)
  if (!c) {
    c = { contactId, unread: 0, messages: [] }
    chats.push(c)
  }
  c.unread = 0
  listOpen.value = false
  logSearch.value = ''
  searching.value = false
  scrollDown()
  nextTick(() => document.querySelector<HTMLInputElement>('.z-chat__composer input')?.focus())
}

// ---- Mensajes agrupados por remitente consecutivo ----
const logSearch = ref('')
const searching = ref(false)
const groups = computed(() => {
  const out: { from: number; messages: ChatMessage[] }[] = []
  const q = logSearch.value.trim().toLowerCase()
  for (const m of chat.value?.messages ?? []) {
    if (q && !m.text.toLowerCase().includes(q)) continue
    const g = out[out.length - 1]
    if (g && g.from === m.from) g.messages.push(m)
    else out.push({ from: m.from, messages: [m] })
  }
  return out
})
const time = (iso: string) => new Date(iso).toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' })

const log = ref<HTMLElement>()
function scrollDown() {
  nextTick(() => log.value?.scrollTo({ top: log.value.scrollHeight }))
}

// ---- Enviar ----
const draft = ref('')
const fileInput = ref<HTMLInputElement>()
const timers: number[] = []
onBeforeUnmount(() => timers.forEach(clearTimeout))

function push(c: Chat, from: number, text: string) {
  const msg: ChatMessage = { id: nextMessageId(), from, text, time: new Date().toISOString(), state: from === 0 ? 'sent' : undefined }
  c.messages.push(msg)
  if (c.contactId === activeId.value) scrollDown()
  return msg
}

function send(text = draft.value) {
  const c = chat.value
  if (!c || !text.trim()) return
  const mine = push(c, 0, text.trim())
  draft.value = ''
  // Demo: el mensaje se entrega, se lee y el contacto responde
  const id = c.contactId
  timers.push(window.setTimeout(() => (mine.state = 'delivered'), 500))
  timers.push(window.setTimeout(() => {
    mine.state = 'read'
    typing.value.push(id)
    if (id === activeId.value) scrollDown()
  }, 1100))
  timers.push(window.setTimeout(() => {
    typing.value = typing.value.filter(x => x !== id)
    push(c, id, autoReplies[c.messages.length % autoReplies.length]!)
    if (id !== activeId.value) c.unread += 1
  }, 2600))
}
function attach(e: Event) {
  const f = (e.target as HTMLInputElement).files?.[0]
  if (f) send(`📎 ${f.name}`)
  ;(e.target as HTMLInputElement).value = ''
}

// ---- Acciones ----
const snackbar = ref({ show: false, text: '' })
const notify = (text: string) => (snackbar.value = { show: true, text })
const menu = [
  { title: 'Ver contacto', value: 'view' },
  { title: 'Silenciar notificaciones', value: 'mute' },
  { title: 'Bloquear contacto', value: 'block' },
  { title: 'Vaciar chat', value: 'clear' },
  { title: 'Reportar', value: 'report' },
]
function onAction(a: string | number) {
  const c = contact.value
  if (!c) return
  if (a === 'view') contactOpen.value = true
  else if (a === 'clear') {
    chat.value!.messages.splice(0)
    contactOpen.value = false
    notify('Chat vaciado')
  }
  else if (a === 'delete') {
    chats.splice(chats.findIndex(x => x.contactId === c.id), 1)
    activeId.value = null
    contactOpen.value = false
    notify(`Chat con ${c.name} eliminado`)
  }
  else {
    const texts: Record<string, string> = {
      mute: 'Notificaciones silenciadas', block: `${c.name} fue bloqueado`, report: 'Reporte enviado',
      tag: 'Etiqueta agregada', important: 'Marcado como importante', media: 'Sin archivos compartidos todavía',
    }
    notify(texts[a as string] ?? '')
  }
}

// Escape cierra los paneles abiertos
function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape' && overlay.value) closeAll()
}
window.addEventListener('keydown', onKey)
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
watch(mdAndUp, () => (listOpen.value = false))
</script>

<template>
  <VCard class="z-chat">
    <!-- Lista de chats: columna fija en escritorio, panel deslizable en móvil -->
    <aside class="z-chat__side" :class="{ 'is-open': listOpen }">
      <ChatSidebar v-model:search="search" :active-id="activeId" @open="open" @profile="profileOpen = true" @close="listOpen = false" />
    </aside>

    <Transition name="z-chat-start">
      <aside v-if="profileOpen" class="z-chat__panel z-chat__panel--start">
        <ChatUserProfile @close="profileOpen = false" @notify="notify" />
      </aside>
    </Transition>
    <Transition name="z-chat-end">
      <aside v-if="contactOpen && contact" class="z-chat__panel z-chat__panel--end">
        <ChatContactProfile :contact="contact" @close="contactOpen = false" @action="onAction" />
      </aside>
    </Transition>
    <Transition name="fade-transition">
      <div v-if="overlay" class="z-chat__scrim" @click="closeAll" />
    </Transition>

    <section class="z-chat__main">
      <!-- Sin conversación abierta -->
      <div v-if="!contact" class="z-chat__empty">
        <VBtn class="d-md-none z-chat__menu" icon variant="text" color="default" aria-label="Abrir chats" @click="listOpen = true"><VIcon icon="menu" /></VBtn>
        <VAvatar size="96" color="primary" variant="tonal"><VIcon icon="messages-square" size="44" /></VAvatar>
        <p class="text-body-1 text-medium-emphasis text-center mt-4 mb-0" style="max-inline-size: 280px;">
          Elige un contacto de la lista para empezar a conversar.
        </p>
        <VBtn class="d-md-none mt-4" @click="listOpen = true">Iniciar conversación</VBtn>
      </div>

      <template v-else>
        <header class="z-chat__header">
          <VBtn class="d-md-none" icon variant="text" color="default" size="small" aria-label="Abrir chats" @click="listOpen = true"><VIcon icon="menu" /></VBtn>
          <button type="button" class="z-chat__who" :aria-label="`Ver perfil de ${contact.name}`" @click="contactOpen = true">
            <ChatAvatar :name="contact.name" :image="contact.avatar" :color="contact.color" :status="contact.status" />
            <span class="text-start">
              <span class="d-block text-body-1 font-weight-medium text-high-emphasis">{{ contact.name }}</span>
              <span class="d-block text-body-2 text-medium-emphasis">
                {{ typing.includes(contact.id) ? 'escribiendo…' : statusMeta[contact.status].label }}
              </span>
            </span>
          </button>
          <VSpacer />
          <ZTextField
            v-if="searching"
            v-model="logSearch"
            placeholder="Buscar en el chat"
            density="compact"
            hide-details
            autofocus
            class="z-chat__search"
            @keydown.esc="searching = false; logSearch = ''"
          />
          <div class="d-flex align-center">
            <VBtn class="d-none d-sm-flex" icon variant="text" color="default" size="small" aria-label="Llamar" @click="notify(`Llamando a ${contact.name}…`)"><VIcon icon="phone" size="20" /></VBtn>
            <VBtn class="d-none d-sm-flex" icon variant="text" color="default" size="small" aria-label="Videollamada" @click="notify(`Videollamada con ${contact.name}…`)"><VIcon icon="video" size="20" /></VBtn>
            <VBtn icon variant="text" color="default" size="small" aria-label="Buscar en el chat" @click="searching = !searching; logSearch = ''"><VIcon :icon="searching ? 'x' : 'search'" size="20" /></VBtn>
            <ZMoreMenu :items="menu" @select="onAction" />
          </div>
        </header>
        <VDivider />

        <div ref="log" class="z-chat__log" aria-live="polite">
          <p v-if="!groups.length" class="text-center text-medium-emphasis my-8">
            {{ logSearch ? 'Ningún mensaje coincide con la búsqueda.' : `Saluda a ${contact.name} 👋` }}
          </p>
          <div v-for="(g, gi) in groups" :key="gi" class="z-chat__group" :class="{ 'is-mine': g.from === 0 }">
            <ChatAvatar
              v-if="g.from === 0"
              :name="me.name"
              :image="me.avatar"
              :size="32"
            />
            <ChatAvatar v-else :name="contact.name" :image="contact.avatar" :color="contact.color" :size="32" />
            <div class="z-chat__bubbles">
              <p v-for="m in g.messages" :key="m.id" class="z-chat__bubble">{{ m.text }}</p>
              <span class="z-chat__meta">
                <VIcon
                  v-if="g.from === 0"
                  :icon="g.messages[g.messages.length - 1]!.state === 'sent' ? 'check' : 'check-check'"
                  :color="g.messages[g.messages.length - 1]!.state === 'read' ? 'success' : undefined"
                  size="16"
                  :aria-label="g.messages[g.messages.length - 1]!.state === 'read' ? 'Leído' : 'Enviado'"
                />
                {{ time(g.messages[g.messages.length - 1]!.time) }}
              </span>
            </div>
          </div>
          <div v-if="typing.includes(contact.id)" class="z-chat__group">
            <ChatAvatar :name="contact.name" :image="contact.avatar" :color="contact.color" :size="32" />
            <p class="z-chat__bubble z-chat__typing" aria-label="Escribiendo"><span /><span /><span /></p>
          </div>
        </div>

        <VForm class="z-chat__composer" @submit.prevent="send()">
          <ZTextField
            v-model="draft"
            placeholder="Escribe un mensaje…"
            hide-details
            density="comfortable"
            aria-label="Mensaje"
          >
            <template #append-inner>
              <VBtn icon variant="text" color="default" size="small" aria-label="Grabar audio" @click="notify('Grabación de audio no disponible en el demo')"><VIcon icon="mic" size="20" /></VBtn>
              <VBtn icon variant="text" color="default" size="small" aria-label="Adjuntar archivo" @click="fileInput?.click()"><VIcon icon="paperclip" size="20" /></VBtn>
            </template>
          </ZTextField>
          <input ref="fileInput" type="file" hidden @change="attach">
          <VBtn type="submit" :disabled="!draft.trim()" append-icon="send" class="z-chat__send">
            <span class="d-none d-sm-inline">Enviar</span>
          </VBtn>
        </VForm>
      </template>
    </section>
  </VCard>

  <VSnackbar v-model="snackbar.show" :timeout="2500">{{ snackbar.text }}</VSnackbar>
</template>
