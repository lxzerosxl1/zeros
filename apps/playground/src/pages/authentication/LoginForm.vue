<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { emailValidator, requiredValidator } from '@zeros/ui'
import AuthAlternatives from './AuthAlternatives.vue'

/**
 * Formulario de inicio de sesión compartido por Login v1 y v2.
 * Es una demostración: acepta las credenciales de prueba y redirige al dashboard.
 */
const DEMO = { email: 'admin@zeros.dev', password: 'admin123' }

withDefaults(defineProps<{ registerTo?: string; forgotTo?: string }>(), {
  registerTo: '/pages/authentication/register-v1',
  forgotTo: '/pages/authentication/forgot-password-v1',
})

const router = useRouter()
const form = ref()
const email = ref('')
const password = ref('')
const remember = ref(false)
const show = ref(false)
const loading = ref(false)
const error = ref('')


async function submit() {
  error.value = ''
  const { valid } = await form.value.validate()
  if (!valid) return
  loading.value = true
  await new Promise(r => setTimeout(r, 700)) // simula la llamada al servidor
  loading.value = false
  if (email.value.trim().toLowerCase() === DEMO.email && password.value === DEMO.password) router.push('/dashboards/crm')
  else error.value = 'Correo o contraseña incorrectos.'
}
</script>

<template>
  <div>
    <h4 class="text-h4 mb-1">¡Bienvenido a Zeros! 👋🏻</h4>
    <p class="mb-5">Inicia sesión en tu cuenta y comienza la aventura</p>

    <ZAlert color="primary" variant="tonal" density="compact" class="mb-5">
      <span class="text-body-2">Correo: <strong>{{ DEMO.email }}</strong> · Contraseña: <strong>{{ DEMO.password }}</strong></span>
    </ZAlert>
    <ZAlert v-if="error" color="error" variant="tonal" density="compact" closable class="mb-5" @click:close="error = ''">{{ error }}</ZAlert>

    <VForm ref="form" @submit.prevent="submit">
      <ZTextField v-model="email" label="Correo electrónico" type="email" autocomplete="username" autofocus :rules="[requiredValidator, emailValidator]" class="mb-5" />
      <ZTextField
        v-model="password" label="Contraseña" :type="show ? 'text' : 'password'" autocomplete="current-password"
        :append-inner-icon="show ? 'eye-off' : 'eye'" :rules="[requiredValidator]" @click:append-inner="show = !show"
      />
      <div class="d-flex align-center justify-space-between flex-wrap ga-2 my-4">
        <ZCheckbox v-model="remember" label="Recordarme" hide-details />
        <RouterLink :to="forgotTo" class="text-primary">¿Olvidaste tu contraseña?</RouterLink>
      </div>
      <VBtn type="submit" block :loading="loading">Iniciar sesión</VBtn>
    </VForm>

    <p class="text-center mt-5 mb-5">
      ¿Eres nuevo en la plataforma? <RouterLink :to="registerTo" class="text-primary">Crea una cuenta</RouterLink>
    </p>

    <AuthAlternatives />
  </div>
</template>
