<script setup lang="ts">
import { ref } from 'vue'

const tab = ref('profile')
const tabs = [
  { value: 'profile', title: 'Perfil', icon: 'user', text: 'Actualiza tu nombre, foto y datos de contacto. Estos datos son visibles para los miembros de tu equipo.' },
  { value: 'security', title: 'Seguridad', icon: 'lock', text: 'Cambia tu contraseña y activa la verificación en dos pasos para proteger tu cuenta.' },
  { value: 'devices', title: 'Dispositivos', icon: 'smartphone', text: 'Revisa los dispositivos donde iniciaste sesión y cierra los que ya no uses.' },
]
</script>

<template>
  <div class="d-flex ga-4">
    <VTabs v-model="tab" direction="vertical" class="z-tabs-pill">
      <VTab v-for="t in tabs" :key="t.value" :value="t.value" :prepend-icon="t.icon">{{ t.title }}</VTab>
    </VTabs>
    <VWindow v-model="tab" class="flex-grow-1">
      <VWindowItem v-for="t in tabs" :key="t.value" :value="t.value">
        <p>{{ t.text }}</p>
        <p class="mb-0">Los cambios se guardan automáticamente y se aplican en todos tus dispositivos.</p>
      </VWindowItem>
    </VWindow>
  </div>
</template>
