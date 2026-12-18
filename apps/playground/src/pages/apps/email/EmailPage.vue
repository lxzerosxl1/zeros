<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { type Email, type EmailLabel, emails, folders, labelMeta, labels, me } from '@/data/email'
import EmailSidebar from './EmailSidebar.vue'
import EmailView from './EmailView.vue'
import ComposeDialog from './ComposeDialog.vue'

const route = useRoute()
// /apps/email/:folder  ó  /apps/email/label/:label
const folder = computed(() => (route.params.label ? null : (route.params.folder as string | undefined) ?? 'inbox'))
const label = computed(() => (route.params.label as string | undefined) ?? null)
const title = computed(() => (label.value
  ? labels.find(l => l.value === label.value)?.title
  : folders.find(f => f.value === folder.value)?.title) ?? 'Correo')

const sideOpen = ref(false)
const search = ref('')
const selected = ref<number[]>([])
const openId = ref<number | null>(null)
const snackbar = ref({ show: false, text: '' })
const notify = (text: string) => (snackbar.value = { show: true, text })

// ---- Lista visible ----
const list = computed(() => {
  const q = search.value.trim().toLowerCase()
  return emails
    .filter((e) => {
      if (label.value) return e.labels.includes(label.value as EmailLabel) && e.folder !== 'trash' && e.folder !== 'spam'
      if (folder.value === 'starred') return e.starred && e.folder !== 'trash'
      return e.folder === folder.value
    })
    .filter((e) => {
      if (!q) return true
      const m = e.messages[e.messages.length - 1]!
      return [e.subject, m.from.name, m.body.replace(/<[^>]+>/g, '')].some(t => t.toLowerCase().includes(q))
    })
    .sort((a, b) => last(b).time.localeCompare(last(a).time))
})
const last = (e: Email) => e.messages[e.messages.length - 1]!
const preview = (e: Email) => last(e).body.replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
// En Enviados y Borradores se muestra el destinatario
const who = (e: Email) => {
  if (e.folder === 'sent' || e.folder === 'draft') return `Para: ${last(e).to.map(t => t.name).join(', ')}`
  // Si la última respuesta es mía, se muestra quién inició la conversación
  return last(e).from.email === me.email ? `${e.messages[0]!.from.name}, yo` : last(e).from.name
}
const whoAvatar = (e: Email) => (e.folder === 'sent' || e.folder === 'draft' ? last(e).to[0] : e.messages[0]!.from)

function shortTime(iso: string) {
  const d = new Date(iso)
  return d.toDateString() === new Date().toDateString()
    ? d.toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' })
    : d.toLocaleDateString('es', { day: 'numeric', month: 'short' })
}

// Al cambiar de carpeta se limpia la selección y se cierra el correo abierto
watch(() => route.fullPath, () => {
  selected.value = []
  openId.value = null
  sideOpen.value = false
})

// ---- Selección ----
const allSelected = computed({
  get: () => !!list.value.length && list.value.every(e => selected.value.includes(e.id)),
  set: v => (selected.value = v ? list.value.map(e => e.id) : []),
})
const someSelected = computed(() => selected.value.length > 0 && !allSelected.value)
const targets = () => emails.filter(e => selected.value.includes(e.id))

// ---- Acciones ----
const byId = (id: number) => emails.find(e => e.id === id)!
function remove(ids: number[]) {
  // En la papelera se elimina definitivamente; en el resto, se mueve a la papelera
  const permanent = ids.every(id => byId(id).folder === 'trash')
  for (const id of ids) {
    if (permanent) emails.splice(emails.findIndex(e => e.id === id), 1)
    else byId(id).folder = 'trash'
  }
  notify(permanent ? `${ids.length} eliminado(s) definitivamente` : `${ids.length} movido(s) a la papelera`)
  selected.value = selected.value.filter(id => !ids.includes(id))
}
function setRead(ids: number[], read: boolean) {
  ids.forEach(id => (byId(id).read = read))
}
function move(ids: number[], to: Email['folder']) {
  ids.forEach(id => (byId(id).folder = to))
  notify(`Movido a ${folders.find(f => f.value === to)!.title}`)
  selected.value = []
}
function toggleLabel(ids: number[], l: EmailLabel) {
  const all = ids.every(id => byId(id).labels.includes(l))
  for (const id of ids) {
    const e = byId(id)
    e.labels = all ? e.labels.filter(x => x !== l) : [...new Set([...e.labels, l])]
  }
}
const moveTargets = folders.filter(f => f.value !== 'starred') as { value: Email['folder']; title: string; icon: string }[]
function refresh() {
  notify('Bandeja actualizada')
}

// ---- Abrir correo ----
const current = computed(() => (openId.value ? emails.find(e => e.id === openId.value) ?? null : null))
const idx = computed(() => list.value.findIndex(e => e.id === openId.value))
function openEmail(e: Email) {
  if (e.folder === 'draft') {
    editingDraft.value = e
    composeOpen.value = true
    return
  }
  e.read = true
  openId.value = e.id
}
function step(d: number) {
  const e = list.value[idx.value + d]
  if (e) openEmail(e)
}
function closeView() {
  openId.value = null
}

// ---- Redactar ----
const composeOpen = ref(false)
const editingDraft = ref<Email | null>(null)
function compose() {
  editingDraft.value = null
  composeOpen.value = true
  sideOpen.value = false
}
</script>

<template>
  <VCard class="z-chat z-email">
    <aside class="z-chat__side z-email__side" :class="{ 'is-open': sideOpen }">
      <EmailSidebar :folder="folder" :label="label" @compose="compose" @navigate="sideOpen = false" />
    </aside>
    <Transition name="fade-transition">
      <div v-if="sideOpen" class="z-chat__scrim d-md-none" @click="sideOpen = false" />
    </Transition>

    <section class="z-chat__main z-email__main">
      <!-- Búsqueda -->
      <header class="z-email__search">
        <VBtn class="d-md-none" icon variant="text" color="default" size="small" aria-label="Abrir carpetas" @click="sideOpen = true"><VIcon icon="menu" /></VBtn>
        <VIcon icon="search" class="text-disabled" />
        <input v-model="search" class="z-compose__input" :placeholder="`Buscar en ${title}`" aria-label="Buscar correos">
      </header>
      <VDivider />

      <!-- Barra de acciones -->
      <div class="z-email__toolbar">
        <VCheckboxBtn v-model="allSelected" :indeterminate="someSelected" density="compact" aria-label="Seleccionar todos" />
        <template v-if="selected.length">
          <VBtn icon variant="text" color="default" size="small" aria-label="Eliminar seleccionados" @click="remove([...selected])"><VIcon icon="trash" size="20" /></VBtn>
          <VBtn icon variant="text" color="default" size="small" aria-label="Marcar como leídos" @click="setRead(selected, true)"><VIcon icon="mail-open" size="20" /></VBtn>
          <VBtn icon variant="text" color="default" size="small" aria-label="Marcar como no leídos" @click="setRead(selected, false)"><VIcon icon="mail" size="20" /></VBtn>
          <VMenu>
            <template #activator="{ props: m }">
              <VBtn v-bind="m" icon variant="text" color="default" size="small" aria-label="Mover seleccionados"><VIcon icon="folder-input" size="20" /></VBtn>
            </template>
            <VList density="compact">
              <VListItem v-for="f in moveTargets" :key="f.value" :prepend-icon="f.icon" :title="f.title" @click="move([...selected], f.value)" />
            </VList>
          </VMenu>
          <VMenu>
            <template #activator="{ props: m }">
              <VBtn v-bind="m" icon variant="text" color="default" size="small" aria-label="Etiquetar seleccionados"><VIcon icon="tag" size="20" /></VBtn>
            </template>
            <VList density="compact">
              <VListItem v-for="l in labels" :key="l.value" :title="l.title" @click="toggleLabel(selected, l.value)">
                <template #prepend><VBadge dot inline :color="l.color" class="me-3" /></template>
                <template v-if="targets().every(e => e.labels.includes(l.value))" #append><VIcon icon="check" size="18" /></template>
              </VListItem>
            </VList>
          </VMenu>
          <span class="text-body-2 text-medium-emphasis ms-2">{{ selected.length }} seleccionado(s)</span>
        </template>
        <VSpacer />
        <VBtn icon variant="text" color="default" size="small" aria-label="Actualizar" @click="refresh"><VIcon icon="refresh-cw" size="20" /></VBtn>
      </div>
      <VDivider />

      <!-- Lista -->
      <ul class="z-email__list" :aria-label="title">
        <li v-if="!list.length" class="z-email__empty">
          <VIcon icon="mail" size="40" class="text-disabled mb-2" />
          <span>{{ search ? 'Ningún correo coincide con la búsqueda.' : 'No hay correos en esta carpeta.' }}</span>
        </li>
        <li
          v-for="e in list"
          :key="e.id"
          class="z-email__item"
          :class="{ 'is-unread': !e.read, 'is-selected': selected.includes(e.id) }"
          @click="openEmail(e)"
        >
          <div class="d-flex align-center" @click.stop>
            <VCheckboxBtn v-model="selected" :value="e.id" density="compact" :aria-label="`Seleccionar ${e.subject}`" />
            <VBtn icon variant="text" size="small" :color="e.starred ? 'warning' : 'default'" :aria-label="e.starred ? 'Quitar estrella' : 'Destacar'" @click="e.starred = !e.starred">
              <VIcon icon="star" size="20" :class="{ 'z-filled': e.starred }" />
            </VBtn>
          </div>
          <VAvatar size="32" :color="whoAvatar(e)?.avatar ? undefined : 'primary'" variant="tonal" class="d-none d-sm-flex">
            <VImg v-if="whoAvatar(e)?.avatar" :src="whoAvatar(e)!.avatar" eager cover />
            <span v-else class="text-caption">{{ whoAvatar(e)?.name.slice(0, 2).toUpperCase() }}</span>
          </VAvatar>
          <div class="z-email__text">
            <span class="z-email__from">{{ who(e) }}</span>
            <span class="z-email__subject">
              {{ e.subject }}<span v-if="e.messages.length > 1" class="text-disabled"> ({{ e.messages.length }})</span>
              <span class="z-email__preview"> — {{ preview(e) }}</span>
            </span>
          </div>
          <div class="z-email__meta">
            <span class="z-email__labels">
              <VBadge v-for="l in e.labels" :key="l" dot inline :color="labelMeta(l).color" :title="labelMeta(l).title" />
            </span>
            <VIcon v-if="last(e).attachments.length" icon="paperclip" size="16" class="text-disabled" />
            <span class="z-email__time">{{ shortTime(last(e).time) }}</span>
            <!-- Acciones rápidas al pasar el mouse -->
            <span class="z-email__hover" @click.stop>
              <VBtn icon variant="text" color="default" size="x-small" aria-label="Eliminar" @click="remove([e.id])"><VIcon icon="trash" size="18" /></VBtn>
              <VBtn icon variant="text" color="default" size="x-small" :aria-label="e.read ? 'Marcar como no leído' : 'Marcar como leído'" @click="e.read = !e.read"><VIcon :icon="e.read ? 'mail' : 'mail-open'" size="18" /></VBtn>
              <VBtn v-if="e.folder !== 'spam'" icon variant="text" color="default" size="x-small" aria-label="Marcar como spam" @click="move([e.id], 'spam')"><VIcon icon="circle-exclamation-point" size="18" /></VBtn>
            </span>
          </div>
        </li>
      </ul>

      <!-- Correo abierto -->
      <Transition name="z-chat-end">
        <EmailView
          v-if="current"
          :email="current"
          :has-prev="idx > 0"
          :has-next="idx >= 0 && idx < list.length - 1"
          @close="closeView"
          @prev="step(-1)"
          @next="step(1)"
          @remove="remove([current.id]); closeView()"
          @unread="current.read = false; closeView()"
          @move="f => { move([current!.id], f); closeView() }"
          @label="l => toggleLabel([current!.id], l)"
          @notify="notify"
        />
      </Transition>
    </section>
  </VCard>

  <ComposeDialog v-model="composeOpen" :draft="editingDraft" @sent="notify('Correo enviado')" @saved="notify('Guardado en borradores')" />
  <VSnackbar v-model="snackbar.show" :timeout="2500">{{ snackbar.text }}</VSnackbar>
</template>
