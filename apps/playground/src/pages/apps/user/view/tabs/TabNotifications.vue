<script setup lang="ts">
import { ref } from 'vue'

const rows = ref([
  { type: 'Nuevo para ti', email: true, browser: true, app: true },
  { type: 'Actividad de la cuenta', email: true, browser: true, app: false },
  { type: 'Un nuevo navegador inició sesión', email: true, browser: false, app: true },
  { type: 'Un nuevo dispositivo se vinculó', email: false, browser: true, app: false },
])
const saved = ref(false)
</script>

<template>
  <VCard>
    <VCardItem>
      <VCardTitle>Notificaciones</VCardTitle>
      <VCardSubtitle>Elige por qué medios quieres recibir cada tipo de aviso</VCardSubtitle>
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
    <VCardText class="d-flex flex-wrap align-center ga-4">
      <VBtn @click="saved = true">Guardar cambios</VBtn>
      <VBtn variant="outlined" color="secondary">Descartar</VBtn>
      <span v-if="saved" class="text-success text-body-2">Preferencias guardadas</span>
    </VCardText>
  </VCard>
</template>
