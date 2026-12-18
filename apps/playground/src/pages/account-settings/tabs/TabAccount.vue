<script setup lang="ts">
import { ref } from 'vue'
import { emailValidator, requiredValidator } from '@zeros/ui'
import defaultAvatar from '@/assets/images/avatars/avatar-1.svg'

const initial = {
  firstName: 'Pablo', lastName: 'Herrera', email: 'pablo@zeros.dev', org: 'Zeros',
  phone: '+51 987 654 321', address: 'Av. Arequipa 1234, Lima', state: 'Lima', zip: '15046',
  countries: ['Perú'], languages: ['Español'], timezone: '(GMT-05:00) Lima, Bogotá, Quito', currency: 'PEN',
}
const form = ref({ ...initial, countries: [...initial.countries], languages: [...initial.languages] })
const formRef = ref()
const avatar = ref(defaultAvatar)
const fileInput = ref<HTMLInputElement>()
const avatarError = ref('')
const snackbar = ref({ show: false, text: '', color: 'success' })

const countries = ['Perú', 'Colombia', 'Chile', 'Argentina', 'Ecuador', 'México', 'Bolivia', 'Uruguay', 'España']
const languages = ['Español', 'Inglés', 'Portugués', 'Francés', 'Alemán', 'Quechua']
const timezones = [
  '(GMT-08:00) Hora del Pacífico', '(GMT-07:00) Hora de la Montaña', '(GMT-06:00) Ciudad de México',
  '(GMT-05:00) Lima, Bogotá, Quito', '(GMT-04:00) Santiago, La Paz, Caracas', '(GMT-03:00) Buenos Aires, Montevideo',
  '(GMT+00:00) Londres, Lisboa', '(GMT+01:00) Madrid, París',
]
const currencies = ['PEN', 'USD', 'EUR', 'COP', 'CLP', 'ARS', 'MXN']

function pickFile(e: Event) {
  const file = (e.target as HTMLInputElement).files?.[0]
  avatarError.value = ''
  if (!file) return
  if (!['image/jpeg', 'image/png', 'image/gif'].includes(file.type)) avatarError.value = 'Formato no permitido: usa JPG, GIF o PNG.'
  else if (file.size > 800 * 1024) avatarError.value = 'La imagen pesa más de 800 KB.'
  else avatar.value = URL.createObjectURL(file)
  ;(e.target as HTMLInputElement).value = ''
}
function resetAvatar() { avatar.value = defaultAvatar; avatarError.value = '' }

async function save() {
  const { valid } = await formRef.value.validate()
  if (valid) snackbar.value = { show: true, text: 'Cambios guardados', color: 'success' }
}
function resetForm() {
  form.value = { ...initial, countries: [...initial.countries], languages: [...initial.languages] }
  formRef.value.resetValidation()
}

// Desactivar cuenta
const confirmDeactivation = ref(false)
const deactivateDialog = ref(false)
function deactivate() {
  deactivateDialog.value = false
  confirmDeactivation.value = false
  snackbar.value = { show: true, text: 'Cuenta desactivada (demostración)', color: 'error' }
}
</script>

<template>
  <VRow>
    <VCol cols="12">
      <VCard>
        <VCardText class="d-flex flex-wrap align-center ga-6">
          <VAvatar :image="avatar" size="100" rounded="lg" />
          <div>
            <div class="d-flex flex-wrap ga-4 mb-4">
              <VBtn prepend-icon="upload" @click="fileInput?.click()">Subir foto nueva</VBtn>
              <input ref="fileInput" type="file" accept=".jpg,.jpeg,.png,.gif" hidden @change="pickFile">
              <VBtn variant="outlined" color="error" prepend-icon="rotate-ccw" @click="resetAvatar">Restablecer</VBtn>
            </div>
            <p class="mb-0" :class="{ 'text-error': avatarError }">{{ avatarError || 'Formatos JPG, GIF o PNG. Tamaño máximo de 800 KB.' }}</p>
          </div>
        </VCardText>

        <VCardText class="pt-2">
          <VForm ref="formRef" @submit.prevent="save">
            <VRow>
              <VCol cols="12" md="6"><ZTextField v-model="form.firstName" label="Nombre" :rules="[requiredValidator]" /></VCol>
              <VCol cols="12" md="6"><ZTextField v-model="form.lastName" label="Apellido" :rules="[requiredValidator]" /></VCol>
              <VCol cols="12" md="6"><ZTextField v-model="form.email" label="Correo electrónico" type="email" :rules="[requiredValidator, emailValidator]" /></VCol>
              <VCol cols="12" md="6"><ZTextField v-model="form.org" label="Organización" /></VCol>
              <VCol cols="12" md="6"><ZTextField v-model="form.phone" label="Teléfono" /></VCol>
              <VCol cols="12" md="6"><ZTextField v-model="form.address" label="Dirección" /></VCol>
              <VCol cols="12" md="6"><ZTextField v-model="form.state" label="Región o departamento" /></VCol>
              <VCol cols="12" md="6"><ZTextField v-model="form.zip" label="Código postal" /></VCol>
              <VCol cols="12" md="6"><ZSelect v-model="form.countries" :items="countries" label="País" multiple chips closable-chips /></VCol>
              <VCol cols="12" md="6"><ZSelect v-model="form.languages" :items="languages" label="Idioma" multiple chips closable-chips /></VCol>
              <VCol cols="12" md="6"><ZSelect v-model="form.timezone" :items="timezones" label="Zona horaria" /></VCol>
              <VCol cols="12" md="6"><ZSelect v-model="form.currency" :items="currencies" label="Moneda" /></VCol>
              <VCol cols="12" class="d-flex flex-wrap ga-4">
                <VBtn type="submit">Guardar cambios</VBtn>
                <VBtn variant="outlined" color="secondary" @click="resetForm">Restablecer</VBtn>
              </VCol>
            </VRow>
          </VForm>
        </VCardText>
      </VCard>
    </VCol>

    <VCol cols="12">
      <VCard>
        <VCardItem><VCardTitle>Eliminar cuenta</VCardTitle></VCardItem>
        <VCardText>
          <ZAlert color="warning" variant="tonal" title="¿Seguro que quieres eliminar tu cuenta?" class="mb-4">
            Una vez eliminada no hay vuelta atrás. Asegúrate antes de continuar.
          </ZAlert>
          <ZCheckbox v-model="confirmDeactivation" label="Confirmo la desactivación de mi cuenta" class="mb-4" hide-details />
          <VBtn color="error" :disabled="!confirmDeactivation" @click="deactivateDialog = true">Desactivar cuenta</VBtn>
        </VCardText>
      </VCard>
    </VCol>
  </VRow>

  <ZDialog v-model="deactivateDialog" size="sm">
    <div class="text-center">
      <VIcon icon="circle-exclamation-point" color="warning" size="72" class="mb-4" />
      <h5 class="text-h5 mb-2">¿Desactivar la cuenta?</h5>
      <p class="mb-0">Perderás el acceso a tus proyectos y datos asociados.</p>
    </div>
    <template #actions="{ close }">
      <div class="d-flex justify-center ga-4 w-100">
        <VBtn color="error" @click="deactivate">Sí, desactivar</VBtn>
        <VBtn variant="outlined" color="secondary" @click="close">Cancelar</VBtn>
      </div>
    </template>
  </ZDialog>

  <VSnackbar v-model="snackbar.show" :color="snackbar.color" :timeout="2500">{{ snackbar.text }}</VSnackbar>
</template>
