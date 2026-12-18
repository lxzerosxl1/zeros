<script setup lang="ts">
import { projects } from '@/data/profile'

const dayColor = (d: number) => (d <= 7 ? 'error' : d <= 30 ? 'warning' : 'success')
</script>

<template>
  <VRow>
    <VCol v-for="p in projects" :key="p.name" cols="12" md="6" lg="4">
      <VCard class="h-100">
        <VCardItem>
          <template #prepend>
            <VAvatar :color="p.color" variant="tonal" size="38" rounded><VIcon :icon="p.icon" size="22" /></VAvatar>
          </template>
          <VCardTitle>{{ p.name }}</VCardTitle>
          <VCardSubtitle><span class="font-weight-medium text-high-emphasis">Cliente:</span> {{ p.client }}</VCardSubtitle>
          <template #append><ZMoreMenu :items="['Renombrar proyecto', 'Ver detalles', 'Agregar a favoritos', 'Salir del proyecto']" /></template>
        </VCardItem>

        <VCardText>
          <div class="d-flex align-center justify-space-between flex-wrap ga-3 mb-4">
            <div class="pa-2 rounded z-soft-box z-project-budget">
              <div><span class="text-high-emphasis font-weight-medium">{{ p.spent }}</span> / {{ p.budget }}</div>
              <div class="text-body-2">Presupuesto total</div>
            </div>
            <div class="text-body-2 text-end">
              <div><span class="text-high-emphasis font-weight-medium">Inicio:</span> {{ p.start }}</div>
              <div><span class="text-high-emphasis font-weight-medium">Entrega:</span> {{ p.deadline }}</div>
            </div>
          </div>
          <p class="mb-0">{{ p.text }}</p>
        </VCardText>

        <VDivider />

        <VCardText>
          <div class="d-flex align-center justify-space-between mb-4">
            <span><span class="text-high-emphasis font-weight-medium">Horas:</span> {{ p.hours }}</span>
            <VChip size="small" variant="tonal" :color="dayColor(p.daysLeft)">{{ p.daysLeft }} días restantes</VChip>
          </div>
          <div class="d-flex justify-space-between text-body-2 mb-2">
            <span>Tareas: {{ p.tasks[0] }}/{{ p.tasks[1] }}</span>
            <span>{{ Math.round((p.tasks[0]! / p.tasks[1]!) * 100) }}% completado</span>
          </div>
          <VProgressLinear :model-value="(p.tasks[0]! / p.tasks[1]!) * 100" class="mb-4" />
          <div class="d-flex align-center">
            <ZAvatarGroup :items="p.team" :max="3" size="30" :tooltip="false" />
            <span class="text-body-2 ms-2">{{ p.team.length }} integrantes</span>
            <VSpacer />
            <span class="d-flex align-center ga-1"><VIcon icon="message-circle" size="20" />{{ p.comments }}</span>
          </div>
        </VCardText>
      </VCard>
    </VCol>
  </VRow>
</template>
