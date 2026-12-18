<script setup lang="ts">
import { ref } from 'vue'

const initial = [
  { type: 'Novedades para ti', email: true, browser: true, app: true },
  { type: 'Actividad de la cuenta', email: true, browser: true, app: true },
  { type: 'Inicio de sesión desde un navegador nuevo', email: true, browser: true, app: false },
  { type: 'Se vinculó un dispositivo nuevo', email: true, browser: false, app: false },
]
const rows = ref(initial.map(r => ({ ...r })))
const when = ref('Solo cuando esté en línea')
const options = ['Solo cuando esté en línea', 'En cualquier momento', 'Solo en horario laboral', 'Nunca']
const snackbar = ref({ show: false, text: '' })
const permission = ref(typeof Notification !== 'undefined' ? Notification.permission : 'unsupported')

async function requestPermission() {
  if (typeof Notification === 'undefined') { snackbar.value = { show: true, text: 'Tu navegador no admite notificaciones' }; return }
  permission.value = await Notification.requestPermission()
}
function reset() { rows.value = initial.map(r => ({ ...r })); when.value = options[0]! }
</script>

<template>
  <VCard>
    <VCardItem>
      <VCardTitle>Notificaciones</VCardTitle>
      <VCardSubtitle>
        <template v-if="permission === 'granted'">El navegador ya tiene permiso para mostrarte notificaciones.</template>
        <template v-else-if="permission === 'denied'">Bloqueaste las notificaciones; puedes activarlas en la configuración del navegador.</template>
        <template v-else>Necesitamos permiso de tu navegador para mostrar notificaciones. <a href="#" class="z-link text-primary" @click.prevent="requestPermission">Solicitar permiso</a></template>
      </VCardSubtitle>
    </VCardItem>
    <VTable class="text-no-wrap">
      <thead>
        <tr><th>Tipo</th><th class="text-center">Correo</th><th class="text-center">Navegador</th><th class="text-center">App</th></tr>
      </thead>
      <tbody>
        <tr v-for="r in rows" :key="r.type">
          <td class="text-high-emphasis">{{ r.type }}</td>
          <td><ZCheckbox v-model="r.email" hide-details class="d-flex justify-center" /></td>
          <td><ZCheckbox v-model="r.browser" hide-details class="d-flex justify-center" /></td>
          <td><ZCheckbox v-model="r.app" hide-details class="d-flex justify-center" /></td>
        </tr>
      </tbody>
    </VTable>
    <VCardText>
      <h6 class="text-h6 mb-4">¿Cuándo debemos enviarte notificaciones?</h6>
      <VRow>
        <VCol cols="12" sm="6"><ZSelect v-model="when" :items="options" /></VCol>
      </VRow>
      <div class="d-flex flex-wrap ga-4 mt-6">
        <VBtn @click="snackbar = { show: true, text: 'Preferencias guardadas' }">Guardar cambios</VBtn>
        <VBtn variant="outlined" color="secondary" @click="reset">Restablecer</VBtn>
      </div>
    </VCardText>
  </VCard>
  <VSnackbar v-model="snackbar.show" :timeout="2500">{{ snackbar.text }}</VSnackbar>
</template>
