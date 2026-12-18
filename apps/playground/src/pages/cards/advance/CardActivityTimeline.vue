<template>
  <ZCard title="Actividad reciente" class="h-100">
    <VCardText>
      <VTimeline side="end" align="start" density="compact" truncate-line="both" class="z-activity-timeline">
        <VTimelineItem dot-color="primary" size="x-small">
          <div class="d-flex justify-space-between flex-wrap ga-2 mb-1">
            <span class="text-high-emphasis">Se pagaron 12 facturas</span>
            <span class="text-caption text-disabled">hace 12 min</span>
          </div>
          <p class="text-body-2 mb-2">Las facturas fueron pagadas a la empresa</p>
          <div class="z-file-chip d-inline-flex align-center ga-2">
            <VIcon icon="file-text" color="error" size="20" />
            <span class="text-body-2 text-high-emphasis">facturas.pdf</span>
          </div>
        </VTimelineItem>

        <VTimelineItem dot-color="success" size="x-small">
          <div class="d-flex justify-space-between flex-wrap ga-2 mb-1">
            <span class="text-high-emphasis">Reunión con cliente</span>
            <span class="text-caption text-disabled">hace 45 min</span>
          </div>
          <p class="text-body-2 mb-2">Reunión del proyecto con Juan a las 10:15 a. m.</p>
          <div class="d-flex align-center ga-2">
            <VAvatar color="primary" variant="tonal" size="32" class="text-caption">LM</VAvatar>
            <div>
              <div class="text-body-2 text-high-emphasis">Laura Méndez (cliente)</div>
              <div class="text-caption">Gerente de Constructora Zeta</div>
            </div>
          </div>
        </VTimelineItem>

        <VTimelineItem dot-color="info" size="x-small">
          <div class="d-flex justify-space-between flex-wrap ga-2 mb-1">
            <span class="text-high-emphasis">Nuevo proyecto para un cliente</span>
            <span class="text-caption text-disabled">hace 2 días</span>
          </div>
          <p class="text-body-2 mb-2">6 miembros del equipo en el proyecto</p>
          <div class="z-avatar-group">
            <VAvatar v-for="(p, i) in [['AG', 'primary'], ['CR', 'success'], ['LP', 'warning']]" :key="i" :color="p[1]" variant="tonal" size="32" class="text-caption">{{ p[0] }}</VAvatar>
            <VAvatar size="32" color="secondary" variant="tonal" class="text-caption">+3</VAvatar>
          </div>
        </VTimelineItem>
      </VTimeline>
    </VCardText>
  </ZCard>
</template>

<style scoped>
.z-file-chip { padding: 4px 10px; border-radius: 6px; background: rgba(var(--v-theme-on-surface), .06); }
.z-activity-timeline :deep(.v-timeline-item__body) { inline-size: 100%; padding-block-end: 20px; }
</style>
