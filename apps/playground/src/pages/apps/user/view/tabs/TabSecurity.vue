<script setup lang="ts">
import { ref } from 'vue'
import { confirmedValidator, passwordValidator, requiredValidator } from '@zeros/ui'

const show = ref({ new: false, confirm: false })
const password = ref('')
const confirm = ref('')
const saved = ref(false)
const form = ref()

async function save() {
  const { valid } = await form.value.validate()
  if (valid) { saved.value = true; password.value = ''; confirm.value = ''; form.value.resetValidation() }
}

const devices = [
  { browser: 'Chrome en Windows', icon: 'monitor', color: 'info', device: 'HP Spectre 360', location: 'Lima, Perú', activity: '10 jul 2026 20:07' },
  { browser: 'Chrome en iPhone', icon: 'smartphone', color: 'error', device: 'iPhone 15', location: 'Bogotá, Colombia', activity: '13 jul 2026 10:10' },
  { browser: 'Chrome en Android', icon: 'smartphone', color: 'success', device: 'Pixel 8', location: 'Santiago, Chile', activity: '14 jul 2026 15:15' },
  { browser: 'Safari en Mac', icon: 'laptop', color: 'secondary', device: 'MacBook Air', location: 'Quito, Ecuador', activity: '16 jul 2026 16:17' },
]
const deviceHeaders = [
  { title: 'Navegador', key: 'browser' },
  { title: 'Dispositivo', key: 'device' },
  { title: 'Ubicación', key: 'location' },
  { title: 'Última actividad', key: 'activity' },
]
</script>

<template>
  <VRow>
    <VCol cols="12">
      <VCard>
        <VCardItem><VCardTitle>Cambiar contraseña</VCardTitle></VCardItem>
        <VCardText>
          <ZAlert color="warning" variant="tonal" class="mb-5" title="Asegúrate de cumplir estos requisitos">
            Mínimo 8 caracteres, con mayúsculas, minúsculas y un número o símbolo.
          </ZAlert>
          <ZAlert v-if="saved" color="success" variant="tonal" closable class="mb-5" @click:close="saved = false">Contraseña actualizada.</ZAlert>
          <VForm ref="form" @submit.prevent="save">
            <VRow>
              <VCol cols="12" md="6">
                <ZTextField v-model="password" label="Nueva contraseña" :type="show.new ? 'text' : 'password'" :append-inner-icon="show.new ? 'eye-off' : 'eye'"
                  :rules="[requiredValidator, passwordValidator]" @click:append-inner="show.new = !show.new" />
              </VCol>
              <VCol cols="12" md="6">
                <ZTextField v-model="confirm" label="Confirmar contraseña" :type="show.confirm ? 'text' : 'password'" :append-inner-icon="show.confirm ? 'eye-off' : 'eye'"
                  :rules="[requiredValidator, confirmedValidator(() => password)]" @click:append-inner="show.confirm = !show.confirm" />
              </VCol>
              <VCol cols="12"><VBtn type="submit">Cambiar contraseña</VBtn></VCol>
            </VRow>
          </VForm>
        </VCardText>
      </VCard>
    </VCol>

    <VCol cols="12">
      <VCard>
        <VCardItem>
          <VCardTitle>Verificación en dos pasos</VCardTitle>
          <VCardSubtitle>Protege tu cuenta con un segundo factor de autenticación</VCardSubtitle>
        </VCardItem>
        <VCardText>
          <h6 class="text-h6 mb-2">SMS</h6>
          <div class="d-flex align-center ga-2">
            <ZTextField model-value="+51 987 654 321" readonly density="compact" />
            <VBtn icon="pencil" variant="outlined" color="secondary" rounded="lg" size="small" />
            <VBtn icon="trash" variant="outlined" color="error" rounded="lg" size="small" />
          </div>
          <p class="mt-4 mb-0">
            La verificación en dos pasos agrega una capa extra de seguridad: además de tu contraseña, pediremos
            un código enviado a tu teléfono.
          </p>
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
</template>
