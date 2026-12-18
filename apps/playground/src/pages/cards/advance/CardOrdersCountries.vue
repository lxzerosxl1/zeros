<script setup lang="ts">
import { ref } from 'vue'

const tab = ref('new')
const orders: Record<string, { sender: [string, string]; receiver: [string, string] }[]> = {
  new: [
    { sender: ['Marta Ulloa', 'Cra 7 #101-20, Bogotá'], receiver: ['Bruno Salazar', 'Cl 10 #43-15, Medellín'] },
    { sender: ['Verónica Herrera', 'Av 6N #28-40, Cali'], receiver: ['Helena Jaramillo', 'Cra 43 #80-12, Barranquilla'] },
  ],
  preparing: [
    { sender: ['Tomás Pardo', 'Cl 26 #68-35, Bogotá'], receiver: ['Lucía Ortiz', 'Cra 27 #36-14, Bucaramanga'] },
  ],
  shipping: [
    { sender: ['Daniel Rueda', 'Cl 5 #3-21, Popayán'], receiver: ['Sara Montes', 'Cra 2 #8-90, Cartagena'] },
    { sender: ['Iván Peña', 'Av 30 #12-08, Pereira'], receiver: ['Clara Vélez', 'Cl 19 #6-55, Manizales'] },
  ],
}
</script>

<template>
  <ZCard title="Pedidos por ciudad" subtitle="62 envíos en curso" :more="['Actualizar', 'Compartir', 'Eliminar']" class="h-100">
    <VTabs v-model="tab" grow color="primary" class="z-tabs-bordered">
      <VTab value="new">Nuevos</VTab>
      <VTab value="preparing">Preparando</VTab>
      <VTab value="shipping">Enviando</VTab>
    </VTabs>
    <VCardText class="pt-5">
      <VWindow v-model="tab">
        <VWindowItem v-for="(list, key) in orders" :key="key" :value="key">
          <div v-for="(o, i) in list" :key="i">
            <VTimeline side="end" align="start" density="compact" truncate-line="both" class="z-order-timeline">
              <VTimelineItem dot-color="transparent" size="x-small">
                <template #icon><VIcon icon="circle-check" color="success" size="20" /></template>
                <div class="text-caption text-success text-uppercase">Remitente</div>
                <div class="text-high-emphasis font-weight-medium">{{ o.sender[0] }}</div>
                <div class="text-caption">{{ o.sender[1] }}</div>
              </VTimelineItem>
              <VTimelineItem dot-color="transparent" size="x-small">
                <template #icon><VIcon icon="map-pin" color="primary" size="20" /></template>
                <div class="text-caption text-primary text-uppercase">Destinatario</div>
                <div class="text-high-emphasis font-weight-medium">{{ o.receiver[0] }}</div>
                <div class="text-caption">{{ o.receiver[1] }}</div>
              </VTimelineItem>
            </VTimeline>
            <VDivider v-if="i < list.length - 1" class="my-4" />
          </div>
        </VWindowItem>
      </VWindow>
    </VCardText>
  </ZCard>
</template>

<style scoped>
.z-tabs-bordered { border-block-end: 1px solid rgba(var(--v-theme-on-surface), .12); }
.z-order-timeline :deep(.v-timeline-divider__before),
.z-order-timeline :deep(.v-timeline-divider__after) { background: none; border-inline-start: 1px dashed rgba(var(--v-theme-on-surface), .22); }
.z-order-timeline :deep(.v-timeline-item__body) { padding-block-end: 12px; }
</style>
