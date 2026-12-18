<script setup lang="ts">
import { computed, ref } from 'vue'
import { emailValidator, passwordValidator, requiredValidator } from '@zeros/ui'
import AuthAlternatives from './AuthAlternatives.vue'

/** Formulario de registro compartido por Register v1 y v2 (demostración, sin servidor). */
withDefaults(defineProps<{ loginTo?: string }>(), { loginTo: '/pages/authentication/login-v1' })

const form = ref()
const username = ref('')
const email = ref('')
const password = ref('')
const agree = ref(false)
const show = ref(false)
const loading = ref(false)
const done = ref(false)
const termsDialog = ref(false)

const usernameRule = (v: string) => /^[a-z0-9._-]{3,20}$/i.test(v) || 'De 3 a 20 caracteres: letras, números, punto, guion o guion bajo'
const agreeRule = (v: boolean) => v || 'Debes aceptar la política de privacidad y los términos'

// Indicador de fortaleza de la contraseña
const strength = computed(() => {
  const p = password.value
  let s = 0
  if (p.length >= 8) s++
  if (/[a-z]/.test(p) && /[A-Z]/.test(p)) s++
  if (/\d/.test(p)) s++
  if (/[^A-Za-z0-9]/.test(p)) s++
  return s
})
const strengthMeta = computed(() => [
  { label: 'Muy débil', color: 'error' },
  { label: 'Débil', color: 'error' },
  { label: 'Regular', color: 'warning' },
  { label: 'Buena', color: 'info' },
  { label: 'Fuerte', color: 'success' },
][strength.value]!)

async function submit() {
  const { valid } = await form.value.validate()
  if (!valid) return
  loading.value = true
  await new Promise(r => setTimeout(r, 800)) // simula la llamada al servidor
  loading.value = false
  done.value = true
}
function reset() {
  done.value = false
  username.value = email.value = password.value = ''
  agree.value = false
}
</script>

<template>
  <div>
    <!-- Cuenta creada -->
    <div v-if="done" class="text-center py-4">
      <VAvatar color="success" variant="tonal" size="72" class="mb-4"><VIcon icon="check" size="36" /></VAvatar>
      <h4 class="text-h4 mb-2">¡Cuenta creada! 🎉</h4>
      <p class="mb-6">Te enviamos un correo a <strong class="text-high-emphasis">{{ email }}</strong> para verificar tu cuenta.</p>
      <VBtn block :to="loginTo" class="mb-3">Ir a iniciar sesión</VBtn>
      <VBtn block variant="text" @click="reset">Registrar otra cuenta</VBtn>
    </div>

    <template v-else>
      <h4 class="text-h4 mb-1">La aventura comienza aquí 🚀</h4>
      <p class="mb-5">¡Haz que la gestión de tu aplicación sea fácil y divertida!</p>

      <VForm ref="form" @submit.prevent="submit">
        <ZTextField v-model="username" label="Usuario" autocomplete="username" autofocus :rules="[requiredValidator, usernameRule]" class="mb-5" />
        <ZTextField v-model="email" label="Correo electrónico" type="email" autocomplete="email" :rules="[requiredValidator, emailValidator]" class="mb-5" />
        <ZTextField
          v-model="password" label="Contraseña" :type="show ? 'text' : 'password'" autocomplete="new-password"
          :append-inner-icon="show ? 'eye-off' : 'eye'" :rules="[requiredValidator, passwordValidator]" @click:append-inner="show = !show"
        />
        <div v-if="password" class="d-flex align-center ga-3 mt-2">
          <div class="d-flex flex-grow-1 ga-1">
            <VProgressLinear v-for="n in 4" :key="n" :model-value="n <= strength ? 100 : 0" :color="strengthMeta.color" height="4" bg-color="on-surface" bg-opacity=".12" />
          </div>
          <span class="text-body-2" :class="`text-${strengthMeta.color}`">{{ strengthMeta.label }}</span>
        </div>

        <ZCheckbox v-model="agree" :rules="[agreeRule]" class="my-3">
          <template #label>
            <span>Acepto la <a href="#" class="text-primary" @click.prevent.stop="termsDialog = true">política de privacidad y los términos</a></span>
          </template>
        </ZCheckbox>

        <VBtn type="submit" block :loading="loading">Registrarme</VBtn>
      </VForm>

      <p class="text-center mt-5 mb-5">
        ¿Ya tienes una cuenta? <RouterLink :to="loginTo" class="text-primary">Inicia sesión</RouterLink>
      </p>

      <AuthAlternatives />
    </template>

    <ZDialog v-model="termsDialog" title="Política de privacidad y términos" size="md" scrollable>
      <p>Este es un texto de ejemplo. Aquí iría la política de privacidad y los términos de uso de tu aplicación.</p>
      <p>Explica qué datos se recogen, para qué se usan, cuánto tiempo se conservan y cómo el usuario puede ejercer sus derechos.</p>
      <p class="mb-0">Recomendamos que un profesional revise este texto antes de publicarlo.</p>
      <template #actions="{ close }">
        <VBtn variant="outlined" color="secondary" @click="close">Cerrar</VBtn>
        <VBtn @click="agree = true; close()">Acepto</VBtn>
      </template>
    </ZDialog>
  </div>
</template>
