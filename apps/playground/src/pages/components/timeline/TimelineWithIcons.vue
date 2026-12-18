<script setup lang="ts">
import { useDisplay } from 'vuetify'

const { smAndDown } = useDisplay()
const avatars = Object.values(import.meta.glob<string>('@/assets/images/avatars/*.svg', { eager: true, import: 'default' }))

const album = [
  { icon: 'mountain', color: 'success' },
  { icon: 'sun', color: 'warning' },
  { icon: 'leaf', color: 'info' },
  { icon: 'camera', color: 'primary' },
]
const projects = [
  { name: 'Portal de clientes', stack: 'Vue, TypeScript y Vuetify', amount: '$24.895,65', value: 80, color: 'primary', icon: 'code' },
  { name: 'App de inventario', stack: 'Diseño y prototipos', amount: '$8.650,20', value: 55, color: 'info', icon: 'layers' },
  { name: 'Tienda en línea', stack: 'HTML y Node', amount: '$12.450,80', value: 70, color: 'secondary', icon: 'sparkles' },
]
</script>

<template>
  <!-- En pantallas pequeñas todo va a un solo lado -->
  <VTimeline :side="smAndDown ? 'end' : undefined" align="start" line-thickness="1" truncate-line="both" class="z-timeline-icons" :class="{ 'z-timeline-icons--single': smAndDown }">
    <!-- 1. Documento -->
    <VTimelineItem dot-color="surface" size="small">
      <template #icon><VAvatar color="error" variant="tonal" size="30"><VIcon icon="file-text" size="18" /></VAvatar></template>
      <template #opposite><span class="text-body-2 text-disabled">hace 2 meses</span></template>
      <VCard>
        <VCardItem><VCardTitle class="text-wrap">Subiste un PDF al proyecto Zeros</VCardTitle><VCardSubtitle class="d-md-none">hace 2 meses</VCardSubtitle></VCardItem>
        <VCardText>
          <p>Es el documento que reúne los detalles clave del proyecto y lo necesario para implementarlo con éxito: alcance, cronograma, riesgos y responsables.</p>
          <div class="d-inline-flex align-center ga-2 pa-2 rounded z-soft-box">
            <VIcon icon="file-text" color="error" size="20" /><span class="font-weight-medium text-high-emphasis">documentacion.pdf</span>
          </div>
        </VCardText>
      </VCard>
    </VTimelineItem>

    <!-- 2. Álbum -->
    <VTimelineItem dot-color="surface" size="small">
      <template #icon><VAvatar color="success" variant="tonal" size="30"><VIcon icon="image" size="18" /></VAvatar></template>
      <template #opposite><span class="text-body-2 text-disabled">hace 24 días</span></template>
      <VCard>
        <VCardItem><VCardTitle class="text-wrap">Ana agregó 4 imágenes al álbum del equipo</VCardTitle><VCardSubtitle class="d-md-none">hace 24 días</VCardSubtitle></VCardItem>
        <VCardText>
          <p>Fotos de la salida de integración del equipo en el valle.</p>
          <div class="d-flex flex-wrap ga-3">
            <VAvatar v-for="a in album" :key="a.icon" :color="a.color" variant="tonal" rounded="lg" size="64"><VIcon :icon="a.icon" size="28" /></VAvatar>
          </div>
        </VCardText>
      </VCard>
    </VTimelineItem>

    <!-- 3. Reseña -->
    <VTimelineItem dot-color="surface" size="small">
      <template #icon><VAvatar color="warning" variant="tonal" size="30"><VIcon icon="star" size="18" /></VAvatar></template>
      <template #opposite><span class="text-body-2 text-disabled">hace 6 días</span></template>
      <VCard>
        <VCardItem><VCardTitle class="text-wrap">Lucía escribió una reseña de Zeros</VCardTitle><VCardSubtitle class="d-md-none">hace 6 días</VCardSubtitle></VCardItem>
        <VCardText>
          <div class="d-flex align-center ga-3 mb-3">
            <VAvatar :image="avatars[3]" size="38" />
            <div>
              <div class="text-high-emphasis font-weight-medium">Lucía Rojas</div>
              <div class="text-body-2">Gerente general de Café Altura</div>
            </div>
          </div>
          <div class="d-flex align-center justify-space-between flex-wrap ga-2 mb-3">
            <VRating :model-value="5" readonly density="compact" color="warning" size="24" />
            <VChip size="small" color="success" variant="tonal" prepend-icon="badge-check">Compra verificada</VChip>
          </div>
          <p class="mb-0">
            Me encanta lo fácil que es armar pantallas nuevas y que todo se vea consistente. El equipo respondió
            rápido mis consultas y las actualizaciones siempre suman. ¡Lo recomiendo totalmente!
          </p>
        </VCardText>
      </VCard>
    </VTimelineItem>

    <!-- 4. Reporte de ingresos -->
    <VTimelineItem dot-color="surface" size="small">
      <template #icon><VAvatar color="info" variant="tonal" size="30"><VIcon icon="chart-column" size="18" /></VAvatar></template>
      <template #opposite><span class="text-body-2 text-disabled">hace 2 días</span></template>
      <VCard>
        <VCardItem><VCardTitle class="text-wrap">Mateo compartió un reporte de ingresos</VCardTitle><VCardSubtitle class="d-md-none">hace 2 días</VCardSubtitle></VCardItem>
        <VCardText>
          <div class="d-flex align-center ga-2"><h4 class="text-h4">$45.996</h4><span class="text-success d-flex align-center text-body-2"><VIcon icon="trending-up" size="16" class="me-1" />10 %</span></div>
          <p class="text-body-2 mb-4">Frente a $41.815 del año pasado</p>
          <div v-for="p in projects" :key="p.name" class="d-flex align-center ga-3 mb-3">
            <VAvatar :color="p.color" variant="tonal" rounded size="38"><VIcon :icon="p.icon" size="20" /></VAvatar>
            <div class="flex-grow-1">
              <div class="text-high-emphasis font-weight-medium">{{ p.name }}</div>
              <div class="text-body-2">{{ p.stack }}</div>
            </div>
            <div style="min-inline-size: 110px;" class="text-end">
              <div class="text-high-emphasis font-weight-medium mb-1">{{ p.amount }}</div>
              <VProgressLinear :model-value="p.value" :color="p.color" height="4" />
            </div>
          </div>
        </VCardText>
      </VCard>
    </VTimelineItem>

    <!-- 5. Avance del proyecto -->
    <VTimelineItem dot-color="surface" size="small">
      <template #icon><VAvatar color="primary" variant="tonal" size="30"><VIcon icon="folder" size="18" /></VAvatar></template>
      <template #opposite><span class="text-body-2 text-disabled">hace 2 días</span></template>
      <VCard>
        <VCardItem><VCardTitle class="text-wrap">Jorge compartió el avance del proyecto</VCardTitle><VCardSubtitle class="d-md-none">hace 2 días</VCardSubtitle></VCardItem>
        <VCardText>
          <p>La estructura y el proceso se definen en la organización del proyecto, pensando en los objetivos de la empresa y, por lo tanto, en los del proyecto.</p>
          <div class="d-flex align-center ga-3">
            <div class="d-inline-flex align-center ga-2 pa-2 rounded z-soft-box">
              <VIcon icon="file-spreadsheet" color="success" size="20" /><span class="font-weight-medium text-high-emphasis">avance.xlsx</span>
            </div>
            <VProgressLinear :model-value="34" color="primary" height="6" class="flex-grow-1" />
            <span class="text-high-emphasis text-no-wrap">34 %</span>
          </div>
        </VCardText>
      </VCard>
    </VTimelineItem>
  </VTimeline>
</template>
