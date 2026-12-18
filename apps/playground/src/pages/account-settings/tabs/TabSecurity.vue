<script setup lang="ts">
import { ref } from 'vue'
import { confirmedValidator, passwordValidator, requiredValidator } from '@zeros/ui'
import character from '@/assets/images/cards/character-2.svg'

// Cambiar contraseña
const pass = ref({ current: '', next: '', confirm: '' })
const show = ref({ current: false, next: false, confirm: false })
const passForm = ref()
const snackbar = ref({ show: false, text: '' })
const toast = (text: string) => (snackbar.value = { show: true, text })

async function savePassword() {
  const { valid } = await passForm.value.validate()
  if (!valid) return
  toast('Contraseña actualizada')
  resetPassword()
}
function resetPassword() {
  pass.value = { current: '', next: '', confirm: '' }
  passForm.value.resetValidation()
}
const requirements = [
  'Mínimo 8 caracteres; mientras más, mejor',
  'Al menos una letra minúscula',
  'Al menos un número, símbolo o espacio',
]

// Verificación en dos pasos
const twoFactor = ref(false)
const twoFactorDialog = ref(false)
const phone = ref('')
function enableTwoFactor() {
  if (!phone.value.trim()) return
  twoFactor.value = true
  twoFactorDialog.value = false
  toast('Verificación en dos pasos activada')
}

// Llaves de API
const keyTypes = ['Acceso total', 'Lectura y escritura', 'Solo lectura', 'Solo web']
const newKey = ref({ type: null as string | null, name: '' })
const keyForm = ref()
const keys = ref([
  { name: 'Llave del servidor 1', access: 'Acceso total', key: '4f1c9a2e-7b3d-4e8a-9c61-2d5b8f0a7e34', created: '28 abr 2026, 18:20 GMT-5' },
  { name: 'Llave del servidor 2', access: 'Solo lectura', key: '9b7e3d10-2c4f-4a6b-8e1d-5f0c3a9b2d77', created: '12 feb 2026, 10:30 GMT-5' },
  { name: 'Llave del servidor 3', access: 'Acceso total', key: 'd2a64c8f-91e5-4b37-a0f2-6c8e1b4d9a05', created: '28 dic 2025, 12:21 GMT-5' },
])
async function createKey() {
  const { valid } = await keyForm.value.validate()
  if (!valid) return
  const created = new Date().toLocaleString('es', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
  keys.value.unshift({ name: newKey.value.name, access: newKey.value.type!, key: crypto.randomUUID(), created })
  newKey.value = { type: null, name: '' }
  keyForm.value.resetValidation()
  toast('Llave creada')
}
async function copy(text: string) {
  try { await navigator.clipboard.writeText(text) } catch { /* sin permiso de portapapeles */ }
  toast('Llave copiada al portapapeles')
}
const accessColor = (a: string) => (a === 'Acceso total' ? 'primary' : a === 'Solo lectura' ? 'success' : 'warning')

// Dispositivos recientes
const devices = [
  { browser: 'Chrome en Windows', icon: 'monitor', color: 'info', device: 'Laptop HP', location: 'Lima, Perú', activity: '15 dic 2026, 18:20' },
  { browser: 'Chrome en iPhone', icon: 'smartphone', color: 'error', device: 'iPhone 15', location: 'Bogotá, Colombia', activity: '12 dic 2026, 10:20' },
  { browser: 'Chrome en Android', icon: 'smartphone', color: 'success', device: 'Pixel 8', location: 'Santiago, Chile', activity: '10 dic 2026, 04:20' },
  { browser: 'Safari en macOS', icon: 'laptop', color: 'secondary', device: 'MacBook Air', location: 'Quito, Ecuador', activity: '8 dic 2026, 18:20' },
  { browser: 'Firefox en Windows', icon: 'monitor', color: 'warning', device: 'PC de escritorio', location: 'Arequipa, Perú', activity: '5 dic 2026, 09:12' },
  { browser: 'Chrome en tablet', icon: 'tablet', color: 'primary', device: 'Galaxy Tab S9', location: 'Cusco, Perú', activity: '1 dic 2026, 16:45' },
]
const deviceHeaders = [
  { title: 'Navegador', key: 'browser' },
  { title: 'Dispositivo', key: 'device' },
  { title: 'Ubicación', key: 'location' },
  { title: 'Actividad reciente', key: 'activity' },
]
</script>

<template>
  <VRow>
    <VCol cols="12">
      <VCard>
        <VCardItem><VCardTitle>Cambiar contraseña</VCardTitle></VCardItem>
        <VCardText>
          <VForm ref="passForm" @submit.prevent="savePassword">
            <VRow>
              <VCol cols="12" md="6">
                <ZTextField v-model="pass.current" label="Contraseña actual" :type="show.current ? 'text' : 'password'" :append-inner-icon="show.current ? 'eye-off' : 'eye'"
                  :rules="[requiredValidator]" autocomplete="current-password" @click:append-inner="show.current = !show.current" />
              </VCol>
            </VRow>
            <VRow>
              <VCol cols="12" md="6">
                <ZTextField v-model="pass.next" label="Nueva contraseña" :type="show.next ? 'text' : 'password'" :append-inner-icon="show.next ? 'eye-off' : 'eye'"
                  :rules="[requiredValidator, passwordValidator]" autocomplete="new-password" @click:append-inner="show.next = !show.next" />
              </VCol>
              <VCol cols="12" md="6">
                <ZTextField v-model="pass.confirm" label="Confirmar nueva contraseña" :type="show.confirm ? 'text' : 'password'" :append-inner-icon="show.confirm ? 'eye-off' : 'eye'"
                  :rules="[requiredValidator, confirmedValidator(() => pass.next)]" autocomplete="new-password" @click:append-inner="show.confirm = !show.confirm" />
              </VCol>
            </VRow>
            <h6 class="text-h6 mt-6 mb-3">Requisitos de la contraseña:</h6>
            <ul class="z-req-list mb-6">
              <li v-for="r in requirements" :key="r">{{ r }}</li>
            </ul>
            <div class="d-flex flex-wrap ga-4">
              <VBtn type="submit">Guardar cambios</VBtn>
              <VBtn variant="outlined" color="secondary" @click="resetPassword">Restablecer</VBtn>
            </div>
          </VForm>
        </VCardText>
      </VCard>
    </VCol>

    <VCol cols="12">
      <VCard>
        <VCardItem><VCardTitle>Verificación en dos pasos</VCardTitle></VCardItem>
        <VCardText>
          <h6 class="text-h6 mb-3 d-flex align-center ga-2">
            <template v-if="twoFactor"><VIcon icon="shield-check" color="success" size="20" />La verificación en dos pasos está activa ({{ phone }}).</template>
            <template v-else>La verificación en dos pasos aún no está activa.</template>
          </h6>
          <p class="mb-6">
            Agrega una capa extra de seguridad: además de tu contraseña, te pediremos un código enviado a tu
            teléfono para iniciar sesión. <a href="#" class="z-link text-primary" @click.prevent>Más información.</a>
          </p>
          <VBtn v-if="!twoFactor" @click="twoFactorDialog = true">Activar verificación en dos pasos</VBtn>
          <VBtn v-else variant="outlined" color="error" @click="twoFactor = false; phone = ''">Desactivar</VBtn>
        </VCardText>
      </VCard>
    </VCol>

    <VCol cols="12">
      <VCard>
        <VRow no-gutters>
          <VCol cols="12" md="5" lg="6">
            <VCardItem><VCardTitle>Crear una llave de API</VCardTitle></VCardItem>
            <VCardText>
              <VForm ref="keyForm" @submit.prevent="createKey">
                <ZSelect v-model="newKey.type" :items="keyTypes" label="Tipo de llave" placeholder="Elige el tipo de llave" :rules="[requiredValidator]" class="mb-4" />
                <ZTextField v-model="newKey.name" label="Nombre de la llave" placeholder="Ej. Servidor de producción" :rules="[requiredValidator]" class="mb-4" />
                <VBtn type="submit" block>Crear llave</VBtn>
              </VForm>
            </VCardText>
          </VCol>
          <VCol cols="12" md="7" lg="6" class="d-flex align-end justify-center">
            <img :src="character" alt="" class="z-api-illustration">
          </VCol>
        </VRow>
      </VCard>
    </VCol>

    <VCol cols="12">
      <VCard>
        <VCardItem><VCardTitle>Lista de llaves de API y accesos</VCardTitle></VCardItem>
        <VCardText>
          <p class="mb-6">
            Una llave de API es una cadena cifrada que identifica a una aplicación. Sirve para acceder a datos públicos
            y para asociar las solicitudes a tu proyecto en cuotas y facturación.
          </p>
          <div class="d-flex flex-column ga-4">
            <div v-for="k in keys" :key="k.key" class="z-soft-box rounded pa-4">
              <div class="d-flex align-center ga-2 mb-2">
                <span class="text-h6">{{ k.name }}</span>
                <VChip size="small" variant="tonal" :color="accessColor(k.access)">{{ k.access }}</VChip>
              </div>
              <div class="d-flex align-center ga-2 mb-2">
                <span class="text-high-emphasis font-weight-medium z-mono">{{ k.key }}</span>
                <VBtn icon variant="text" size="x-small" color="default" aria-label="Copiar llave" @click="copy(k.key)"><VIcon icon="copy" size="18" /></VBtn>
              </div>
              <span class="text-body-2 text-disabled">Creada el {{ k.created }}</span>
            </div>
          </div>
        </VCardText>
      </VCard>
    </VCol>

    <VCol cols="12">
      <VCard>
        <VCardItem><VCardTitle>Dispositivos recientes</VCardTitle></VCardItem>
        <VDataTable :headers="deviceHeaders" :items="devices" hide-default-footer class="text-no-wrap">
          <template #item.browser="{ item }">
            <div class="d-flex align-center ga-3">
              <VIcon :icon="item.icon" :color="item.color" size="20" />
              <span class="text-high-emphasis">{{ item.browser }}</span>
            </div>
          </template>
        </VDataTable>
      </VCard>
    </VCol>
  </VRow>

  <ZDialog v-model="twoFactorDialog" title="Verificación en dos pasos" size="md">
    <h6 class="text-h6 mb-2">Verifica tu número de teléfono</h6>
    <p class="mb-4">Te enviaremos un código por SMS para confirmar que el número es tuyo.</p>
    <ZTextField v-model="phone" label="Número de teléfono" placeholder="+51 987 654 321" prepend-inner-icon="phone" />
    <template #actions="{ close }">
      <VBtn variant="outlined" color="secondary" @click="close">Cancelar</VBtn>
      <VBtn :disabled="!phone.trim()" @click="enableTwoFactor">Continuar</VBtn>
    </template>
  </ZDialog>

  <VSnackbar v-model="snackbar.show" :timeout="2500">{{ snackbar.text }}</VSnackbar>
</template>
