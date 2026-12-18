<script setup lang="ts">
import { ref } from 'vue'
import { emailValidator, requiredValidator } from '@zeros/ui'

/** Programa de referidos: cómo funciona, invitar por correo y compartir el enlace. */
const open = defineModel<boolean>({ required: true })
const props = withDefaults(defineProps<{ link?: string }>(), { link: 'https://zeros.app/r/pablo-7x2k' })

const steps = [
  { icon: 'send', title: 'Envía la invitación 🤟', text: 'Comparte tu enlace de referido con tus amigos' },
  { icon: 'clipboard-list', title: 'Se registran 😎', text: 'Crean su cuenta con tu enlace' },
  { icon: 'gift', title: 'Prueba gratis 🎉', text: 'Ambos reciben 30 días gratis' },
]

const email = ref('')
const form = ref()
const sent = ref<string[]>([])
async function invite() {
  const { valid } = await form.value.validate()
  if (!valid) return
  sent.value.unshift(email.value)
  email.value = ''
  form.value.resetValidation()
}

const copied = ref(false)
async function copy() {
  try { await navigator.clipboard.writeText(props.link) } catch { /* sin permiso de portapapeles */ }
  copied.value = true
  setTimeout(() => (copied.value = false), 2000)
}
const shareText = encodeURIComponent('Únete a Zeros y recibe 30 días gratis')
const channels = [
  { icon: 'mail', label: 'Compartir por correo', href: `mailto:?subject=${shareText}&body=${encodeURIComponent(props.link)}`, color: 'primary' },
  { icon: 'message-square', label: 'Compartir por mensaje', href: `sms:?&body=${shareText}%20${encodeURIComponent(props.link)}`, color: 'success' },
]
const canShare = typeof navigator !== 'undefined' && 'share' in navigator
const nativeShare = () => navigator.share?.({ title: 'Zeros', text: decodeURIComponent(shareText), url: props.link }).catch(() => {})
</script>

<template>
  <ZDialog v-model="open" size="lg" centered title="Recomienda y gana" subtitle="Invita a tus amigos a Zeros: si se registran, tú y ellos reciben 30 días de prueba gratis">
    <VRow class="text-center mb-2">
      <VCol v-for="s in steps" :key="s.title" cols="12" sm="4">
        <VAvatar size="72" color="primary" variant="tonal" class="mb-3"><VIcon :icon="s.icon" size="32" /></VAvatar>
        <h6 class="text-h6 mb-1">{{ s.title }}</h6>
        <p class="text-body-2 mb-0 mx-auto" style="max-inline-size: 200px;">{{ s.text }}</p>
      </VCol>
    </VRow>
    <VDivider class="my-6" />

    <h5 class="text-h5 mb-1">Invita a tus amigos</h5>
    <p class="text-body-2 mb-3">Escribe el correo de tu amigo y le enviaremos la invitación 😍</p>
    <VForm ref="form" class="d-flex align-start ga-3" @submit.prevent="invite">
      <ZTextField v-model="email" placeholder="amigo@correo.com" density="compact" aria-label="Correo del amigo" :rules="[requiredValidator, emailValidator]" />
      <VBtn type="submit" height="40">Enviar</VBtn>
    </VForm>
    <div v-if="sent.length" class="d-flex flex-wrap ga-2 mt-3">
      <VChip v-for="s in sent" :key="s" size="small" color="success" variant="tonal" prepend-icon="check">Invitación enviada a {{ s }}</VChip>
    </div>

    <h5 class="text-h5 mt-6 mb-1">Comparte tu enlace</h5>
    <p class="text-body-2 mb-3">También puedes copiarlo o compartirlo por otros medios 🚀</p>
    <div class="d-flex align-center flex-wrap ga-3">
      <ZTextField :model-value="link" readonly density="compact" aria-label="Enlace de referido" class="flex-grow-1" style="min-inline-size: 220px;">
        <template #append-inner>
          <VBtn variant="text" size="small" :color="copied ? 'success' : 'primary'" @click="copy">{{ copied ? 'Copiado' : 'Copiar' }}</VBtn>
        </template>
      </ZTextField>
      <div class="d-flex ga-2">
        <VBtn v-for="c in channels" :key="c.icon" :href="c.href" :icon="c.icon" :color="c.color" variant="flat" rounded="lg" size="40" :aria-label="c.label" />
        <VBtn v-if="canShare" icon="share-2" color="info" variant="flat" rounded="lg" size="40" aria-label="Compartir con otra app" @click="nativeShare" />
      </div>
    </div>
  </ZDialog>
</template>
