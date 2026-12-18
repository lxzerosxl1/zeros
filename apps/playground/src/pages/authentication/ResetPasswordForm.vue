<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { confirmedValidator, requiredValidator } from '@zeros/ui'

/**
 * Formulario "Restablecer contraseña" compartido por v1 y v2 (demostración, sin servidor).
 * Lee `?email=` de la URL (el enlace que llega por correo) para mostrar la cuenta.
 */
withDefaults(defineProps<{ loginTo?: string }>(), { loginTo: '/pages/authentication/login-v1' })

const route = useRoute()
const email = computed(() => (typeof route.query.email === 'string' ? route.query.email : ''))

const form = ref()
const password = ref('')
const confirm = ref('')
const show = ref({ password: false, confirm: false })
const loading = ref(false)
const done = ref(false)

// Requisitos que se marcan en vivo mientras se escribe
const requirements = computed(() => [
  { label: 'Mínimo 8 caracteres', ok: password.value.length >= 8 },
  { label: 'Una letra minúscula y una mayúscula', ok: /[a-z]/.test(password.value) && /[A-Z]/.test(password.value) },
  { label: 'Un número, símbolo o espacio', ok: /[\d\W\s_]/.test(password.value) },
])
const meetsAll = (v: string) => (v.length >= 8 && /[a-z]/.test(v) && /[A-Z]/.test(v) && /[\d\W\s_]/.test(v)) || 'La contraseña no cumple los requisitos'

async function submit() {
  const { valid } = await form.value.validate()
  if (!valid) return
  loading.value = true
  await new Promise(r => setTimeout(r, 800)) // simula la llamada al servidor
  loading.value = false
  done.value = true
}
</script>

<template>
  <div>
    <!-- Contraseña cambiada -->
    <div v-if="done" class="text-center">
      <VAvatar color="success" variant="tonal" size="72" class="mb-4"><VIcon icon="shield-check" size="36" /></VAvatar>
      <h4 class="text-h4 mb-2">¡Contraseña actualizada! 🎉</h4>
      <p class="mb-6">Ya puedes iniciar sesión con tu nueva contraseña.</p>
      <VBtn block :to="loginTo">Ir a iniciar sesión</VBtn>
    </div>

    <template v-else>
      <h4 class="text-h4 mb-1">Restablecer contraseña 🔒</h4>
      <p class="mb-5">
        <template v-if="email">Crea una nueva contraseña para <strong class="text-high-emphasis">{{ email }}</strong></template>
        <template v-else>Tu nueva contraseña debe ser distinta de las que usaste antes</template>
      </p>

      <VForm ref="form" @submit.prevent="submit">
        <ZTextField
          v-model="password" label="Nueva contraseña" :type="show.password ? 'text' : 'password'" autocomplete="new-password" autofocus
          :append-inner-icon="show.password ? 'eye-off' : 'eye'" :rules="[requiredValidator, meetsAll]" class="mb-3"
          @click:append-inner="show.password = !show.password"
        />
        <ul class="z-check-list mb-5" aria-live="polite">
          <li v-for="r in requirements" :key="r.label" :class="{ 'is-ok': r.ok }">
            <VIcon :icon="r.ok ? 'circle-check' : 'circle'" size="16" />{{ r.label }}
          </li>
        </ul>
        <ZTextField
          v-model="confirm" label="Confirmar contraseña" :type="show.confirm ? 'text' : 'password'" autocomplete="new-password"
          :append-inner-icon="show.confirm ? 'eye-off' : 'eye'" :rules="[requiredValidator, confirmedValidator(() => password)]" class="mb-5"
          @click:append-inner="show.confirm = !show.confirm"
        />
        <VBtn type="submit" block :loading="loading">Guardar nueva contraseña</VBtn>
      </VForm>
    </template>

    <div class="d-flex justify-center mt-5">
      <RouterLink :to="loginTo" class="text-primary d-flex align-center ga-1">
        <VIcon icon="chevron-left" size="20" />Volver al inicio de sesión
      </RouterLink>
    </div>
  </div>
</template>
