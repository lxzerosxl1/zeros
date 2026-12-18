<script setup lang="ts">
const avatars = Object.values(import.meta.glob<string>('@/assets/images/avatars/*.svg', { eager: true, import: 'default' }))
const team = avatars.slice(1, 4)
</script>

<template>
  <VTimeline side="end" align="start" density="compact" truncate-line="both" line-thickness="1" class="z-timeline z-timeline--outlined">
    <VTimelineItem dot-color="surface" size="x-small">
      <template #icon><span class="z-dot-ring text-primary" /></template>
      <div class="d-flex justify-space-between align-center flex-wrap ga-2 mb-1">
        <span class="text-h6">Se pagaron 12 facturas</span>
        <span class="text-body-2 text-disabled">hace 12 min</span>
      </div>
      <p class="mb-2">Se registró el pago de las facturas pendientes</p>
      <div class="d-inline-flex align-center ga-2 pa-2 rounded z-soft-box">
        <VIcon icon="file-text" color="error" size="20" /><span class="font-weight-medium text-high-emphasis">facturas.pdf</span>
      </div>
    </VTimelineItem>

    <VTimelineItem dot-color="surface" size="x-small">
      <template #icon><span class="z-dot-ring text-success" /></template>
      <div class="d-flex justify-space-between align-center flex-wrap ga-2 mb-1">
        <span class="text-h6">Reunión con el cliente</span>
        <span class="text-body-2 text-disabled">hace 45 min</span>
      </div>
      <p class="mb-2">Revisión del proyecto con Lucía a las 10:15 a. m.</p>
      <div class="d-flex align-center ga-3">
        <VAvatar :image="avatars[3]" size="32" />
        <div>
          <div class="text-high-emphasis font-weight-medium text-body-2">Lucía Rojas (cliente)</div>
          <div class="text-body-2">Gerente general de Café Altura</div>
        </div>
      </div>
    </VTimelineItem>

    <VTimelineItem dot-color="surface" size="x-small">
      <template #icon><span class="z-dot-ring text-info" /></template>
      <div class="d-flex justify-space-between align-center flex-wrap ga-2 mb-1">
        <span class="text-h6">Nuevo proyecto para un cliente</span>
        <span class="text-body-2 text-disabled">hace 2 días</span>
      </div>
      <p class="mb-2">6 integrantes en el proyecto</p>
      <ZAvatarGroup :items="[...team, ...avatars.slice(4, 7)].map(image => ({ image }))" :max="3" size="32" :tooltip="false" />
    </VTimelineItem>
  </VTimeline>
</template>
