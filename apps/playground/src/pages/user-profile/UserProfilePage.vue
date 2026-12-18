<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import banner from '@/assets/images/pages/profile-banner.svg'
import { profileHeader as p } from '@/data/profile'
import ProfileTab from './tabs/ProfileTab.vue'
import TeamsTab from './tabs/TeamsTab.vue'
import ProjectsTab from './tabs/ProjectsTab.vue'
import ConnectionsTab from './tabs/ConnectionsTab.vue'

const route = useRoute()
const tabs = [
  { value: 'profile', title: 'Perfil', icon: 'user-check' },
  { value: 'teams', title: 'Equipos', icon: 'users' },
  { value: 'projects', title: 'Proyectos', icon: 'layout-grid' },
  { value: 'connections', title: 'Conexiones', icon: 'link' },
]
const tab = computed(() => String(route.params.tab ?? 'profile'))
const connected = ref(true)
</script>

<template>
  <VCard class="mb-6 z-profile-header">
    <VImg :src="banner" height="250" cover class="z-profile-header__banner" />
    <VCardText class="d-flex flex-column flex-sm-row align-center align-sm-end ga-5 z-profile-header__body">
      <VAvatar :image="p.avatar" size="120" rounded="lg" class="z-profile-header__avatar" />
      <div class="flex-grow-1 d-flex flex-column flex-md-row align-center align-md-end ga-4 w-100">
        <div class="text-center text-sm-start">
          <h4 class="text-h4 mb-2">{{ p.name }}</h4>
          <div class="d-flex flex-wrap justify-center justify-sm-start ga-4">
            <span class="d-flex align-center ga-2"><VIcon icon="pen-tool" size="20" />{{ p.role }}</span>
            <span class="d-flex align-center ga-2"><VIcon icon="map-pin" size="20" />{{ p.location }}</span>
            <span class="d-flex align-center ga-2"><VIcon icon="calendar" size="20" />{{ p.joined }}</span>
          </div>
        </div>
        <VSpacer />
        <VBtn :prepend-icon="connected ? 'user-check' : 'user-plus'" :variant="connected ? 'flat' : 'outlined'" @click="connected = !connected">
          {{ connected ? 'Conectado' : 'Conectar' }}
        </VBtn>
      </div>
    </VCardText>
  </VCard>

  <VTabs :model-value="tab" class="z-tabs-pill mb-6" show-arrows>
    <VTab v-for="t in tabs" :key="t.value" :value="t.value" :prepend-icon="t.icon" :to="`/pages/user-profile/${t.value}`">
      {{ t.title }}
    </VTab>
  </VTabs>

  <VWindow :model-value="tab" class="z-window-visible" :touch="false">
    <VWindowItem value="profile"><ProfileTab /></VWindowItem>
    <VWindowItem value="teams"><TeamsTab /></VWindowItem>
    <VWindowItem value="projects"><ProjectsTab /></VWindowItem>
    <VWindowItem value="connections"><ConnectionsTab /></VWindowItem>
  </VWindow>
</template>
