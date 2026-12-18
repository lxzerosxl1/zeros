<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { ZEditor } from '@zeros/ui/editor'
import { type Email, contacts, emails, me, nextEmailId } from '@/data/email'

/**
 * Ventana flotante para redactar (abajo a la derecha, como en los clientes de correo).
 * Al cerrarla con contenido se guarda como borrador.
 */
const open = defineModel<boolean>({ required: true })
const props = defineProps<{ draft?: Email | null }>()
const emit = defineEmits<{ sent: []; saved: [] }>()

const to = ref<string[]>([])
const cc = ref<string[]>([])
const bcc = ref<string[]>([])
const showCc = ref(false)
const subject = ref('')
const body = ref('')
const files = ref<File[]>([])
const minimized = ref(false)
const fileInput = ref<HTMLInputElement>()
const error = ref('')

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const contactItems = contacts.map(c => ({ title: `${c.name} <${c.email}>`, value: c.email }))
const isEmpty = computed(() => !to.value.length && !subject.value.trim() && !body.value.replace(/<[^>]+>/g, '').trim())

watch(open, v => {
  if (!v) return
  minimized.value = false
  error.value = ''
  const d = props.draft
  to.value = d ? d.messages[0]!.to.map(t => t.email) : []
  cc.value = []
  bcc.value = []
  showCc.value = false
  subject.value = d?.subject ?? ''
  body.value = d?.messages[0]!.body ?? ''
  files.value = []
})

watch([to, cc, bcc], () => (error.value = ''))

function people(list: string[]) {
  return list.map(e => contacts.find(c => c.email === e) ?? { name: e, email: e })
}
function build(folder: Email['folder']): Email {
  return {
    id: props.draft?.id ?? nextEmailId(),
    subject: subject.value.trim() || '(Sin asunto)',
    folder,
    labels: props.draft?.labels ?? [],
    starred: false,
    read: true,
    messages: [{ from: me, to: people(to.value), time: new Date().toISOString(), body: body.value, attachments: files.value.map(f => ({ name: f.name, size: `${Math.max(1, Math.round(f.size / 1024))} KB` })) }],
  }
}
function upsert(e: Email) {
  const i = emails.findIndex(x => x.id === e.id)
  if (i >= 0) emails[i] = e
  else emails.unshift(e)
}

function send() {
  const bad = [...to.value, ...cc.value, ...bcc.value].find(e => !emailRe.test(e))
  if (!to.value.length) error.value = 'Agrega al menos un destinatario'
  else if (bad) error.value = `"${bad}" no es un correo válido`
  else {
    upsert(build('sent'))
    open.value = false
    emit('sent')
  }
}
function close() {
  if (!isEmpty.value) {
    upsert(build('draft'))
    emit('saved')
  }
  open.value = false
}
function discard() {
  if (props.draft) emails.splice(emails.findIndex(x => x.id === props.draft!.id), 1)
  open.value = false
}
function attach(e: Event) {
  files.value.push(...Array.from((e.target as HTMLInputElement).files ?? []))
  ;(e.target as HTMLInputElement).value = ''
}
</script>

<template>
  <Teleport to=".v-application">
    <Transition name="slide-y-reverse-transition">
      <VCard v-if="open" class="z-compose" :class="{ 'is-minimized': minimized }" role="dialog" aria-label="Redactar correo" elevation="12">
        <div class="z-compose__head" @click="minimized && (minimized = false)">
          <h6 class="text-h6">{{ draft ? 'Editar borrador' : 'Nuevo mensaje' }}</h6>
          <div class="d-flex">
            <VBtn icon variant="text" color="default" size="small" :aria-label="minimized ? 'Restaurar' : 'Minimizar'" @click.stop="minimized = !minimized"><VIcon :icon="minimized ? 'chevron-up' : 'minus'" size="20" /></VBtn>
            <VBtn icon variant="text" color="default" size="small" aria-label="Cerrar y guardar borrador" @click.stop="close"><VIcon icon="x" size="20" /></VBtn>
          </div>
        </div>
        <template v-if="!minimized">
          <div class="z-compose__row">
            <span class="z-compose__label">Para:</span>
            <VCombobox v-model="to" :items="contactItems" :return-object="false" multiple chips closable-chips variant="plain" density="compact" hide-details aria-label="Para" class="flex-grow-1" />
            <button type="button" class="z-compose__cc" @click="showCc = !showCc">Cc | Cco</button>
          </div>
          <template v-if="showCc">
            <div class="z-compose__row">
              <span class="z-compose__label">Cc:</span>
              <VCombobox v-model="cc" :items="contactItems" :return-object="false" multiple chips closable-chips variant="plain" density="compact" hide-details aria-label="Cc" class="flex-grow-1" />
            </div>
            <div class="z-compose__row">
              <span class="z-compose__label">Cco:</span>
              <VCombobox v-model="bcc" :items="contactItems" :return-object="false" multiple chips closable-chips variant="plain" density="compact" hide-details aria-label="Cco" class="flex-grow-1" />
            </div>
          </template>
          <div class="z-compose__row">
            <span class="z-compose__label">Asunto:</span>
            <input v-model="subject" class="z-compose__input" aria-label="Asunto">
          </div>
          <ZEditor v-model="body" class="z-compose__editor" placeholder="Escribe tu mensaje…" :min-height="180" />
          <div v-if="files.length" class="d-flex flex-wrap ga-2 px-5 pt-3">
            <VChip v-for="(f, i) in files" :key="i" size="small" prepend-icon="paperclip" closable @click:close="files.splice(i, 1)">{{ f.name }}</VChip>
          </div>
          <p v-if="error" class="text-error text-body-2 px-5 pt-3 mb-0" role="alert">{{ error }}</p>
          <div class="z-compose__foot">
            <div class="d-flex align-center ga-2">
              <VBtn append-icon="send" @click="send">Enviar</VBtn>
              <VBtn icon variant="text" color="default" size="small" aria-label="Adjuntar archivos" @click="fileInput?.click()"><VIcon icon="paperclip" size="20" /></VBtn>
              <input ref="fileInput" type="file" multiple hidden @change="attach">
            </div>
            <VBtn icon variant="text" color="default" size="small" aria-label="Descartar" @click="discard"><VIcon icon="trash" size="20" /></VBtn>
          </div>
        </template>
      </VCard>
    </Transition>
  </Teleport>
</template>
