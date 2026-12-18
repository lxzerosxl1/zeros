<script setup lang="ts">
import { ref } from 'vue'
import { about, aboutTeams, connections, contacts, overview, projectRows, teamsMini, timeline } from '@/data/profile'

const search = ref('')
const headers = [
  { title: 'Proyecto', key: 'name' },
  { title: 'Líder', key: 'leader' },
  { title: 'Equipo', key: 'team', sortable: false },
  { title: 'Progreso', key: 'progress' },
  { title: 'Acciones', key: 'actions', sortable: false, align: 'center' as const },
]
const conns = ref(connections.map(c => ({ ...c })))
</script>

<template>
  <VRow>
    <VCol cols="12" md="5" lg="4">
      <VCard class="mb-6">
        <VCardText>
          <div class="z-profile-section">Acerca de</div>
          <ul class="z-profile-list">
            <li v-for="a in about" :key="a.label"><VIcon :icon="a.icon" size="20" /><span class="font-weight-medium">{{ a.label }}:</span><span>{{ a.value }}</span></li>
          </ul>
          <div class="z-profile-section">Contactos</div>
          <ul class="z-profile-list">
            <li v-for="a in contacts" :key="a.label"><VIcon :icon="a.icon" size="20" /><span class="font-weight-medium">{{ a.label }}:</span><span>{{ a.value }}</span></li>
          </ul>
          <div class="z-profile-section">Equipos</div>
          <ul class="z-profile-list mb-0">
            <li v-for="t in aboutTeams" :key="t.name"><span class="font-weight-medium">{{ t.name }}</span><span>({{ t.members }} integrantes)</span></li>
          </ul>
        </VCardText>
      </VCard>
      <VCard>
        <VCardText>
          <div class="z-profile-section">Resumen</div>
          <ul class="z-profile-list mb-0">
            <li v-for="o in overview" :key="o.label"><VIcon :icon="o.icon" size="20" /><span class="font-weight-medium">{{ o.label }}:</span><span>{{ o.value }}</span></li>
          </ul>
        </VCardText>
      </VCard>
    </VCol>

    <VCol cols="12" md="7" lg="8">
      <VCard class="mb-6">
        <VCardItem>
          <template #prepend><VIcon icon="chart-column" size="24" class="me-1" /></template>
          <VCardTitle>Línea de actividad</VCardTitle>
          <template #append><ZMoreMenu :items="['Compartir línea', 'Sugerir ediciones', 'Reportar error']" /></template>
        </VCardItem>
        <VCardText>
          <VTimeline side="end" align="start" truncate-line="both" density="compact" line-thickness="1" class="z-timeline">
            <VTimelineItem v-for="t in timeline" :key="t.title" :dot-color="t.color" size="x-small">
              <div class="d-flex justify-space-between align-center flex-wrap ga-2 mb-2">
                <span class="text-h6">{{ t.title }}</span>
                <span class="text-body-2 text-disabled">{{ t.time }}</span>
              </div>
              <p class="mb-2">{{ t.text }}</p>
              <div v-if="t.file" class="d-inline-flex align-center ga-2 pa-2 rounded z-soft-box z-file-chip">
                <VIcon icon="file-text" color="error" size="20" /><span class="font-weight-medium text-high-emphasis">{{ t.file }}</span>
              </div>
              <div v-if="t.person" class="d-flex align-center ga-3">
                <VAvatar :image="t.person.avatar" size="32" />
                <div><div class="text-high-emphasis font-weight-medium">{{ t.person.name }}</div><div class="text-body-2">{{ t.person.role }}</div></div>
              </div>
              <ZAvatarGroup v-if="t.team" :items="t.team" :max="4" size="32" :tooltip="false" />
            </VTimelineItem>
          </VTimeline>
        </VCardText>
      </VCard>

      <VRow class="mb-0">
        <VCol cols="12" lg="6">
          <VCard class="h-100">
            <VCardItem>
              <VCardTitle>Conexiones</VCardTitle>
              <template #append><ZMoreMenu :items="['Compartir', 'Actualizar']" /></template>
            </VCardItem>
            <VCardText>
              <div v-for="c in conns" :key="c.name" class="d-flex align-center ga-3 mb-4">
                <VAvatar :image="c.avatar" size="38" />
                <div class="flex-grow-1">
                  <div class="text-high-emphasis font-weight-medium">{{ c.name }}</div>
                  <div class="text-body-2">{{ c.count }} conexiones</div>
                </div>
                <VBtn icon size="small" :variant="c.connected ? 'flat' : 'outlined'" :aria-label="c.connected ? 'Desconectar' : 'Conectar'" @click="c.connected = !c.connected">
                  <VIcon :icon="c.connected ? 'user-check' : 'user-plus'" size="18" />
                </VBtn>
              </div>
              <div class="text-center"><RouterLink to="/pages/user-profile/connections" class="z-link text-primary">Ver todas las conexiones</RouterLink></div>
            </VCardText>
          </VCard>
        </VCol>
        <VCol cols="12" lg="6">
          <VCard class="h-100">
            <VCardItem>
              <VCardTitle>Equipos</VCardTitle>
              <template #append><ZMoreMenu :items="['Compartir', 'Actualizar']" /></template>
            </VCardItem>
            <VCardText>
              <div v-for="t in teamsMini" :key="t.name" class="d-flex align-center ga-3 mb-4">
                <VAvatar :color="t.color" variant="tonal" size="38" rounded><VIcon :icon="t.icon" size="20" /></VAvatar>
                <div class="flex-grow-1">
                  <div class="text-high-emphasis font-weight-medium">{{ t.name }}</div>
                  <div class="text-body-2">{{ t.members }} integrantes</div>
                </div>
                <VChip size="small" variant="tonal" :color="t.color">{{ t.tag }}</VChip>
              </div>
              <div class="text-center"><RouterLink to="/pages/user-profile/teams" class="z-link text-primary">Ver todos los equipos</RouterLink></div>
            </VCardText>
          </VCard>
        </VCol>
      </VRow>

      <VCard class="mt-6">
        <VCardItem>
          <VCardTitle>Lista de proyectos</VCardTitle>
          <template #append>
            <ZTextField v-model="search" placeholder="Buscar proyecto" density="compact" prepend-inner-icon="search" clearable style="inline-size: 220px;" />
          </template>
        </VCardItem>
        <VDataTable :headers="headers" :items="projectRows" :search="search" :items-per-page="5" class="text-no-wrap">
          <template #item.name="{ item }">
            <div class="d-flex align-center ga-3 py-2">
              <VAvatar :color="item.color" variant="tonal" size="34" rounded><VIcon :icon="item.icon" size="18" /></VAvatar>
              <div><div class="text-high-emphasis font-weight-medium">{{ item.name }}</div><div class="text-body-2">{{ item.date }}</div></div>
            </div>
          </template>
          <template #item.team="{ item }">
            <ZAvatarGroup :items="item.team" :max="3" size="28" :tooltip="false" />
          </template>
          <template #item.progress="{ item }">
            <div class="d-flex align-center ga-3" style="min-inline-size: 140px;">
              <VProgressLinear :model-value="item.progress" :color="item.progress > 70 ? 'success' : item.progress > 30 ? 'primary' : 'error'" />
              <span class="text-high-emphasis">{{ item.progress }}%</span>
            </div>
          </template>
          <template #item.actions>
            <ZMoreMenu :items="['Detalles', 'Archivar', 'Eliminar']" />
          </template>
        </VDataTable>
      </VCard>
    </VCol>
  </VRow>
</template>
