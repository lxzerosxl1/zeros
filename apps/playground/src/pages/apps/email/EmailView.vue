<script setup lang="ts">
import { ref, watch } from 'vue'
import { ZEditor } from '@zeros/ui/editor'
import { type Email, type EmailFolder, type EmailLabel, folders, labelMeta, labels, me } from '@/data/email'

/** Vista de un correo: la conversación completa y el formulario para responder o reenviar. */
const props = defineProps<{ email: Email; hasPrev: boolean; hasNext: boolean }>()
const emit = defineEmits<{
  close: []
  prev: []
  next: []
  remove: []
  unread: []
  move: [folder: Email['folder']]
  label: [label: EmailLabel]
  notify: [text: string]
}>()

const replying = ref<'reply' | 'forward' | null>(null)
const replyBody = ref('')
// Al cambiar de correo se cierra la respuesta y se abren todos los mensajes salvo los antiguos
const expanded = ref<number[]>([])
watch(() => props.email.id, () => {
  replying.value = null
  replyBody.value = ''
  expanded.value = [props.email.messages.length - 1]
}, { immediate: true })

const fullDate = (iso: string) => new Date(iso).toLocaleString('es', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
const moveTargets = folders.filter(f => f.value !== 'starred') as { value: Exclude<EmailFolder, 'starred'>; title: string; icon: string }[]

function startReply(kind: 'reply' | 'forward') {
  replying.value = kind
  const last = props.email.messages[props.email.messages.length - 1]!
  replyBody.value = kind === 'forward'
    ? `<p></p><p>---------- Mensaje reenviado ----------<br>De: ${last.from.name} &lt;${last.from.email}&gt;<br>Asunto: ${props.email.subject}</p>${last.body}`
    : ''
}
function sendReply() {
  const text = replyBody.value.replace(/<[^>]+>/g, '').trim()
  if (!text) return emit('notify', 'Escribe un mensaje antes de enviar')
  const last = props.email.messages[props.email.messages.length - 1]!
  props.email.messages.push({
    from: me,
    to: [last.from.email === me.email ? last.to[0]! : last.from],
    time: new Date().toISOString(),
    body: replyBody.value,
    attachments: [],
  })
  expanded.value = [props.email.messages.length - 1]
  emit('notify', replying.value === 'forward' ? 'Correo reenviado' : 'Respuesta enviada')
  replying.value = null
  replyBody.value = ''
}
function toggle(i: number) {
  expanded.value = expanded.value.includes(i) ? expanded.value.filter(x => x !== i) : [...expanded.value, i]
}
</script>

<template>
  <div class="z-email-view">
    <header class="z-email-view__head">
      <VBtn icon variant="text" color="default" size="small" aria-label="Volver a la lista" @click="emit('close')"><VIcon icon="chevron-left" /></VBtn>
      <h5 class="text-h5 text-truncate flex-grow-1">{{ email.subject }}</h5>
      <VChip v-for="l in email.labels" :key="l" size="small" :color="labelMeta(l).color" class="d-none d-sm-flex">{{ labelMeta(l).title }}</VChip>
      <VBtn icon variant="text" color="default" size="small" :disabled="!hasPrev" aria-label="Correo anterior" @click="emit('prev')"><VIcon icon="chevron-left" size="20" /></VBtn>
      <VBtn icon variant="text" color="default" size="small" :disabled="!hasNext" aria-label="Correo siguiente" @click="emit('next')"><VIcon icon="chevron-right" size="20" /></VBtn>
    </header>
    <VDivider />
    <div class="z-email-view__actions">
      <VBtn icon variant="text" color="default" size="small" aria-label="Eliminar" @click="emit('remove')"><VIcon icon="trash" size="20" /></VBtn>
      <VBtn icon variant="text" color="default" size="small" aria-label="Marcar como no leído" @click="emit('unread')"><VIcon icon="mail" size="20" /></VBtn>
      <VMenu>
        <template #activator="{ props: m }">
          <VBtn v-bind="m" icon variant="text" color="default" size="small" aria-label="Mover a carpeta"><VIcon icon="folder-input" size="20" /></VBtn>
        </template>
        <VList density="compact">
          <VListItem v-for="f in moveTargets" :key="f.value" :prepend-icon="f.icon" :title="f.title" :disabled="email.folder === f.value" @click="emit('move', f.value)" />
        </VList>
      </VMenu>
      <VMenu>
        <template #activator="{ props: m }">
          <VBtn v-bind="m" icon variant="text" color="default" size="small" aria-label="Etiquetas"><VIcon icon="tag" size="20" /></VBtn>
        </template>
        <VList density="compact">
          <VListItem v-for="l in labels" :key="l.value" :title="l.title" @click="emit('label', l.value)">
            <template #prepend><VBadge dot inline :color="l.color" class="me-3" /></template>
            <template v-if="email.labels.includes(l.value)" #append><VIcon icon="check" size="18" /></template>
          </VListItem>
        </VList>
      </VMenu>
      <VSpacer />
      <VBtn icon variant="text" :color="email.starred ? 'warning' : 'default'" size="small" :aria-label="email.starred ? 'Quitar estrella' : 'Destacar'" @click="email.starred = !email.starred">
        <VIcon icon="star" size="20" :class="{ 'z-filled': email.starred }" />
      </VBtn>
    </div>
    <VDivider />

    <div class="z-email-view__body">
      <VCard v-for="(m, i) in email.messages" :key="i" class="mb-4">
        <div class="z-email-msg__head" role="button" :aria-expanded="expanded.includes(i)" @click="toggle(i)">
          <VAvatar size="38" :color="m.from.avatar ? undefined : 'primary'" variant="tonal">
            <VImg v-if="m.from.avatar" :src="m.from.avatar" eager cover />
            <span v-else class="text-body-2">{{ m.from.name.slice(0, 2).toUpperCase() }}</span>
          </VAvatar>
          <div class="flex-grow-1" style="min-inline-size: 0;">
            <p class="text-body-1 font-weight-medium text-high-emphasis mb-0">{{ m.from.name }}</p>
            <p class="text-body-2 text-medium-emphasis mb-0 text-truncate">
              {{ m.from.email }} · para {{ m.to.map(t => t.email === me.email ? 'mí' : t.name).join(', ') }}
            </p>
          </div>
          <span class="text-body-2 text-disabled text-no-wrap">{{ fullDate(m.time) }}</span>
          <VIcon v-if="m.attachments.length" icon="paperclip" size="18" class="text-disabled" />
        </div>
        <template v-if="expanded.includes(i)">
          <VDivider />
          <!-- eslint-disable-next-line vue/no-v-html -->
          <div class="z-email-msg__body" v-html="m.body" />
          <template v-if="m.attachments.length">
            <VDivider />
            <div class="pa-5">
              <p class="text-body-2 text-medium-emphasis mb-2">Adjuntos</p>
              <div class="d-flex flex-wrap ga-2">
                <VChip v-for="a in m.attachments" :key="a.name" prepend-icon="paperclip" label @click="emit('notify', `Descargando ${a.name}…`)">
                  {{ a.name }} <span class="text-disabled ms-1">({{ a.size }})</span>
                </VChip>
              </div>
            </div>
          </template>
        </template>
      </VCard>

      <VCard>
        <div v-if="!replying" class="pa-5 text-body-1">
          Haz clic aquí para
          <a href="#" class="text-primary" @click.prevent="startReply('reply')">Responder</a>
          o
          <a href="#" class="text-primary" @click.prevent="startReply('forward')">Reenviar</a>
        </div>
        <div v-else class="pa-5">
          <p class="text-body-1 font-weight-medium mb-3">{{ replying === 'reply' ? `Responder a ${email.messages[email.messages.length - 1]!.from.name}` : 'Reenviar' }}</p>
          <ZEditor v-model="replyBody" :min-height="140" placeholder="Escribe tu respuesta…" />
          <div class="d-flex justify-end ga-3 mt-4">
            <VBtn variant="text" color="secondary" @click="replying = null">Cancelar</VBtn>
            <VBtn append-icon="send" @click="sendReply">Enviar</VBtn>
          </div>
        </div>
      </VCard>
    </div>
  </div>
</template>
