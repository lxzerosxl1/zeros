<script setup lang="ts">
import CardActivityTimeline from '@/pages/cards/advance/CardActivityTimeline.vue'

const images = Object.values(import.meta.glob<string>('@/assets/images/avatars/*.svg', { eager: true, import: 'default' }))

const projects = [
  { name: 'Rediseño del sitio web', type: 'Aplicación web', icon: 'globe', color: 'primary', leader: 'Ana', team: [0, 1, 2], progress: 78 },
  { name: 'App de pedidos', type: 'Aplicación móvil', icon: 'smartphone', color: 'success', leader: 'Luis', team: [3, 4], progress: 18 },
  { name: 'Panel de reportes', type: 'Dashboard', icon: 'chart-pie', color: 'info', leader: 'Jorge', team: [5, 6, 7, 0], progress: 62 },
  { name: 'Guía de estilos', type: 'Diseño', icon: 'palette', color: 'warning', leader: 'Camila', team: [1, 2], progress: 8 },
  { name: 'Migración de datos', type: 'Backend', icon: 'database', color: 'error', leader: 'Andrés', team: [4, 5, 6], progress: 100 },
]
const projectHeaders = [
  { title: 'Proyecto', key: 'name' },
  { title: 'Líder', key: 'leader' },
  { title: 'Equipo', key: 'team', sortable: false },
  { title: 'Progreso', key: 'progress' },
]

const invoices = [
  { id: 5089, status: 'Pagada', total: 3077, date: '09 may 2026' },
  { id: 5041, status: 'Enviada', total: 2230, date: '19 nov 2026' },
  { id: 5027, status: 'Vencida', total: 2787, date: '25 sep 2026' },
  { id: 5024, status: 'Parcial', total: 5285, date: '28 jun 2026' },
  { id: 5020, status: 'Pagada', total: 5219, date: '06 ago 2026' },
]
const invoiceStatus: Record<string, { icon: string; color: string }> = {
  Pagada: { icon: 'circle-check', color: 'success' },
  Enviada: { icon: 'send', color: 'info' },
  Vencida: { icon: 'circle-exclamation-point', color: 'error' },
  Parcial: { icon: 'chart-pie', color: 'warning' },
}
const invoiceHeaders = [
  { title: '#', key: 'id' },
  { title: 'Estado', key: 'status' },
  { title: 'Total', key: 'total' },
  { title: 'Fecha de emisión', key: 'date' },
  { title: 'Acciones', key: 'actions', sortable: false },
]
</script>

<template>
  <VRow>
    <VCol cols="12">
      <VCard>
        <VCardItem><VCardTitle>Proyectos</VCardTitle></VCardItem>
        <VDataTable :headers="projectHeaders" :items="projects" :items-per-page="-1" hide-default-footer class="text-no-wrap">
          <template #item.name="{ item }">
            <div class="d-flex align-center ga-3 py-2">
              <VAvatar rounded size="34" variant="tonal" :color="item.color" :icon="item.icon" />
              <div>
                <div class="text-high-emphasis font-weight-medium">{{ item.name }}</div>
                <div class="text-body-2">{{ item.type }}</div>
              </div>
            </div>
          </template>
          <template #item.team="{ item }">
            <ZAvatarGroup :items="item.team.map(i => ({ image: images[i] }))" size="30" :tooltip="false" />
          </template>
          <template #item.progress="{ item }">
            <div class="d-flex align-center ga-3" style="min-inline-size: 140px;">
              <span class="text-body-2">{{ item.progress }}%</span>
              <VProgressLinear :model-value="item.progress" :color="item.progress === 100 ? 'success' : 'primary'" class="flex-grow-1" />
            </div>
          </template>
        </VDataTable>
      </VCard>
    </VCol>

    <VCol cols="12"><CardActivityTimeline /></VCol>

    <VCol cols="12">
      <VCard>
        <VCardItem>
          <VCardTitle>Facturas</VCardTitle>
          <template #append><VBtn size="small" variant="tonal" prepend-icon="download">Exportar</VBtn></template>
        </VCardItem>
        <VDataTable :headers="invoiceHeaders" :items="invoices" :items-per-page="-1" hide-default-footer class="text-no-wrap">
          <template #item.id="{ item }"><span class="text-primary">#{{ item.id }}</span></template>
          <template #item.status="{ item }">
            <VAvatar size="30" variant="tonal" :color="invoiceStatus[item.status]!.color">
              <VIcon :icon="invoiceStatus[item.status]!.icon" size="18" />
              <VTooltip activator="parent">{{ item.status }}</VTooltip>
            </VAvatar>
          </template>
          <template #item.total="{ item }">${{ item.total.toLocaleString('es-CO') }}</template>
          <template #item.actions>
            <VBtn icon="trash" size="small" variant="text" color="default" />
            <VBtn icon="eye" size="small" variant="text" color="default" />
            <ZMoreMenu :items="['Descargar', 'Duplicar']" />
          </template>
        </VDataTable>
      </VCard>
    </VCol>
  </VRow>
</template>
