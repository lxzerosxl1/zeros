<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref } from 'vue'
import { useRouter } from 'vue-router'

/**
 * Verificación en dos pasos compartida por v1 y v2 (demostración, sin servidor).
 * El código se valida solo al completar los 6 dígitos; también acepta pegarlo.
 */
const DEMO_CODE = '123456'
const RESEND_SECONDS = 30

withDefaults(defineProps<{ phone?: string }>(), { phone: '••••••1234' })

const router = useRouter()
const code = ref('')
const loading = ref(false)
const error = ref('')
const success = ref(false)
const countdown = ref(0)
const otpEl = ref()
const resent = ref(false)
/** VOtpInput usa un único input real; se enfoca después de que se vuelva a habilitar. */
function focusOtp() {
  setTimeout(() => (otpEl.value?.$el.querySelector('.v-otp-input__input') as HTMLInputElement | null)?.focus(), 50)
}
let timer: ReturnType<typeof setInterval> | undefined

async function verify() {
  error.value = ''
  if (code.value.length < 6) {
    error.value = 'Ingresa los 6 dígitos del código.'
    focusOtp()
    return
  }
  loading.value = true
  await new Promise(r => setTimeout(r, 700)) // simula la verificación
  loading.value = false
  if (code.value === DEMO_CODE) {
    success.value = true
    setTimeout(() => router.push('/dashboards/crm'), 900)
  }
  else {
    error.value = 'El código no es correcto. Inténtalo de nuevo.'
    code.value = ''
    await nextTick()
    focusOtp() // vuelve al primer dígito
  }
}

function resend() {
  resent.value = true
  countdown.value = RESEND_SECONDS
  clearInterval(timer)
  timer = setInterval(() => {
    countdown.value--
    if (countdown.value <= 0) clearInterval(timer)
  }, 1000)
}
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <div>
    <h4 class="text-h4 mb-1">Verificación en dos pasos 💬</h4>
    <p class="mb-1">Enviamos un código de verificación a tu celular. Ingrésalo en los campos de abajo.</p>
    <p class="text-high-emphasis font-weight-medium mb-5">{{ phone }}</p>

    <ZAlert color="primary" variant="tonal" density="compact" class="mb-5">
      <span class="text-body-2">Código de prueba: <strong>{{ DEMO_CODE }}</strong></span>
    </ZAlert>

    <VForm @submit.prevent="verify">
      <p class="text-high-emphasis mb-2" id="z-otp-label">Escribe tu código de seguridad de 6 dígitos</p>
      <VOtpInput
        ref="otpEl" v-model="code" class="z-otp mb-1" autofocus :error="!!error" :disabled="loading || success"
        aria-labelledby="z-otp-label" @finish="verify" @update:model-value="error = ''"
      />
      <p v-if="error" class="text-error text-body-2 mb-0" role="alert">{{ error }}</p>
      <p v-else-if="success" class="text-success text-body-2 mb-0" role="status">¡Código verificado! Entrando…</p>

      <VBtn type="submit" block :loading="loading" :disabled="success" class="mt-5">Verificar mi cuenta</VBtn>
    </VForm>

    <p class="text-center mt-5 mb-0">
      ¿No recibiste el código?
      <span v-if="countdown > 0" class="text-disabled">Reenviar en {{ countdown }} s</span>
      <a v-else href="#" class="text-primary" @click.prevent="resend">Reenviar</a>
    </p>
    <p v-if="resent && countdown > 0" class="text-center text-body-2 text-success mt-1 mb-0">Te enviamos un nuevo código.</p>
  </div>
</template>
