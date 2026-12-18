<script setup lang="ts">
import { ref } from 'vue'

const connected = ref([
  { name: 'Calendario', desc: 'Sincroniza tus reuniones y recordatorios', icon: 'calendar', color: 'primary', on: true },
  { name: 'Almacenamiento en la nube', desc: 'Guarda y comparte archivos del proyecto', icon: 'cloud', color: 'info', on: false },
  { name: 'Repositorio de código', desc: 'Conecta tus repositorios y revisiones', icon: 'git-branch', color: 'secondary', on: true },
  { name: 'Chat del equipo', desc: 'Recibe avisos en los canales del equipo', icon: 'message-square', color: 'success', on: true },
  { name: 'Tablero de tareas', desc: 'Sincroniza tareas y responsables', icon: 'square-kanban', color: 'warning', on: false },
])

const social = ref([
  { name: 'Red profesional', user: '@pablo.dev', icon: 'briefcase', color: 'info', linked: true },
  { name: 'Red de fotos', user: null, icon: 'camera', color: 'error', linked: false },
  { name: 'Microblog', user: '@zeros_ui', icon: 'at-sign', color: 'primary', linked: true },
  { name: 'Portafolio', user: null, icon: 'palette', color: 'warning', linked: false },
])
</script>

<template>
  <VRow>
    <VCol cols="12">
      <VCard>
        <VCardItem>
          <VCardTitle>Cuentas conectadas</VCardTitle>
          <VCardSubtitle>Muestra contenido de tus cuentas conectadas</VCardSubtitle>
        </VCardItem>
        <VCardText class="d-flex flex-column ga-4">
          <div v-for="c in connected" :key="c.name" class="d-flex align-center ga-4">
            <VAvatar rounded size="38" variant="tonal" :color="c.color" :icon="c.icon" />
            <div class="flex-grow-1">
              <div class="text-high-emphasis font-weight-medium">{{ c.name }}</div>
              <div class="text-body-2">{{ c.desc }}</div>
            </div>
            <ZSwitch v-model="c.on" hide-details />
          </div>
        </VCardText>
      </VCard>
    </VCol>

    <VCol cols="12">
      <VCard>
        <VCardItem>
          <VCardTitle>Perfiles sociales</VCardTitle>
          <VCardSubtitle>Muestra contenido de tus perfiles públicos</VCardSubtitle>
        </VCardItem>
        <VCardText class="d-flex flex-column ga-4">
          <div v-for="s in social" :key="s.name" class="d-flex align-center ga-4">
            <VAvatar rounded size="38" variant="tonal" :color="s.color" :icon="s.icon" />
            <div class="flex-grow-1">
              <div class="text-high-emphasis font-weight-medium">{{ s.name }}</div>
              <div class="text-body-2">{{ s.linked ? s.user : 'Sin conectar' }}</div>
            </div>
            <VBtn
              :icon="s.linked ? 'trash' : 'link'"
              :color="s.linked ? 'error' : 'secondary'"
              variant="outlined"
              rounded="lg"
              size="small"
              :aria-label="s.linked ? 'Desconectar' : 'Conectar'"
              @click="s.linked = !s.linked; s.user = s.linked ? '@pablo' : null"
            />
          </div>
        </VCardText>
      </VCard>
    </VCol>
  </VRow>
</template>
