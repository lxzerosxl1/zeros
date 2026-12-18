<script setup lang="ts">
import { ref } from 'vue'

// Servicios genéricos (sin logos de marcas)
const connected = ref([
  { name: 'Calendario', desc: 'Calendario y contactos', icon: 'calendar', color: 'primary', on: true },
  { name: 'Chat del equipo', desc: 'Comunicación', icon: 'message-square', color: 'success', on: false },
  { name: 'Repositorio de código', desc: 'Administra tus repositorios', icon: 'git-branch', color: 'secondary', on: true },
  { name: 'Correo masivo', desc: 'Servicio de email marketing', icon: 'mail', color: 'warning', on: true },
  { name: 'Tablero de tareas', desc: 'Gestión de tareas', icon: 'square-kanban', color: 'error', on: false },
])
const social = ref([
  { name: 'Red social', user: null as string | null, icon: 'users', color: 'info' },
  { name: 'Microblog', user: '@zeros_ui' as string | null, icon: 'at-sign', color: 'primary' },
  { name: 'Red profesional', user: '@pablo.dev' as string | null, icon: 'briefcase', color: 'info' },
  { name: 'Red de fotos', user: null as string | null, icon: 'camera', color: 'error' },
  { name: 'Portafolio de diseño', user: null as string | null, icon: 'palette', color: 'warning' },
])
const toggle = (s: { user: string | null }) => (s.user = s.user ? null : '@pablo.herrera')
</script>

<template>
  <VCard>
    <VRow no-gutters>
      <VCol cols="12" md="6">
        <VCardItem>
          <VCardTitle>Cuentas conectadas</VCardTitle>
          <VCardSubtitle>Muestra en tu sitio el contenido de tus cuentas conectadas</VCardSubtitle>
        </VCardItem>
        <VCardText class="d-flex flex-column ga-4">
          <div v-for="c in connected" :key="c.name" class="d-flex align-center ga-4">
            <VAvatar rounded size="38" variant="tonal" :color="c.color"><VIcon :icon="c.icon" size="22" /></VAvatar>
            <div class="flex-grow-1">
              <div class="text-high-emphasis font-weight-medium">{{ c.name }}</div>
              <div class="text-body-2">{{ c.desc }}</div>
            </div>
            <ZSwitch v-model="c.on" hide-details :aria-label="`Conectar ${c.name}`" />
          </div>
        </VCardText>
      </VCol>
      <VCol cols="12" md="6">
        <VCardItem>
          <VCardTitle>Cuentas sociales</VCardTitle>
          <VCardSubtitle>Muestra en tu sitio el contenido de tus redes sociales</VCardSubtitle>
        </VCardItem>
        <VCardText class="d-flex flex-column ga-4">
          <div v-for="s in social" :key="s.name" class="d-flex align-center ga-4">
            <VAvatar rounded size="38" variant="tonal" :color="s.color"><VIcon :icon="s.icon" size="22" /></VAvatar>
            <div class="flex-grow-1">
              <div class="text-high-emphasis font-weight-medium">{{ s.name }}</div>
              <a v-if="s.user" href="#" class="z-link text-primary text-body-2" @click.prevent>{{ s.user }}</a>
              <div v-else class="text-body-2">Sin conectar</div>
            </div>
            <VBtn icon variant="outlined" size="small" rounded="lg" :color="s.user ? 'error' : 'secondary'" :aria-label="s.user ? 'Desconectar' : 'Conectar'" @click="toggle(s)">
              <VIcon :icon="s.user ? 'trash' : 'link'" size="18" />
            </VBtn>
          </div>
        </VCardText>
      </VCol>
    </VRow>
  </VCard>
</template>
