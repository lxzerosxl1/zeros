<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import { emailValidator, requiredValidator } from '@zeros/ui'

/** Formulario "¿Olvidaste tu contraseña?" compartido por v1 y v2 (demostración, sin servidor). */
withDefaults(defineProps<{ loginTo?: string; resetTo?: string }>(), {
  loginTo: '/pages/authentication/login-v1',
  resetTo: '/pages/authentication/reset-password-v1',
})

const RESEND_SECONDS = 30
const form = ref()
const email = ref('')
const loading = ref(false)
const sent = ref(false)
const countdown = ref(0)
let timer: ReturnType<typeof setInterval> | undefined

function startCountdown() {
  countdown.value = RESEND_SECONDS
  clearInterval(timer)
  timer = setInterval(() => {
    countdown.value--
    if (countdown.value <= 0) clearInterval(timer)
  }, 1000)
}

async function send() {
  const { valid } = await form.value.validate()
  if (!valid) return
  loading.value = true
  await new Promise(r => setTimeout(r, 800)) // simula el envío del correo
  loading.value = false
  sent.value = true
  startCountdown()
}
async function resend() {
  loading.value = true
  await new Promise(r => setTimeout(r, 600))
  loading.value = false
  startCountdown()
}
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <div>
    <!-- Correo enviado -->
    <div v-if="sent">
      <VAvatar color="primary" variant="tonal" size="64" rounded="lg" class="mb-5"><VIcon icon="mail" size="32" /></VAvatar>
      <h4 class="text-h4 mb-1">Revisa tu correo 📬</h4>
      <p class="mb-5">
        Enviamos un enlace para restablecer tu contraseña a <strong class="text-high-emphasis">{{ email }}</strong>.
        Si no lo ves, revisa la carpeta de spam.
      </p>
      <VBtn block variant="outlined" :color="countdown > 0 ? 'secondary' : 'primary'" :loading="loading" :disabled="countdown > 0" class="z-btn-countdown" @click="resend">
        {{ countdown > 0 ? `Reenviar enlace en ${countdown} s` : 'Reenviar enlace' }}
      </VBtn>
      <p class="text-center mt-4 mb-0">
        ¿Te equivocaste de correo? <a href="#" class="text-primary" @click.prevent="sent = false">Cambiarlo</a>
      </p>
      <!-- Solo para la demostración: simula abrir el enlace recibido por correo -->
      <ZAlert color="info" variant="tonal" density="compact" class="mt-4">
        <span class="text-body-2">Demostración: <RouterLink :to="{ path: resetTo, query: { email } }" class="text-primary">abrir el enlace de ejemplo</RouterLink></span>
      </ZAlert>
    </div>

    <template v-else>
      <h4 class="text-h4 mb-1">¿Olvidaste tu contraseña? 🔒</h4>
      <p class="mb-5">Ingresa tu correo y te enviaremos las instrucciones para restablecerla</p>
      <VForm ref="form" @submit.prevent="send">
        <ZTextField v-model="email" label="Correo electrónico" type="email" autocomplete="email" autofocus :rules="[requiredValidator, emailValidator]" class="mb-5" />
        <VBtn type="submit" block :loading="loading">Enviar enlace</VBtn>
      </VForm>
    </template>

    <div class="d-flex justify-center mt-5">
      <RouterLink :to="loginTo" class="text-primary d-flex align-center ga-1">
        <VIcon icon="chevron-left" size="20" />Volver al inicio de sesión
      </RouterLink>
    </div>
  </div>
</template>
