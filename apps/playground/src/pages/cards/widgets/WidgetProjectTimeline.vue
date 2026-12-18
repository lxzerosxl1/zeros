<script setup lang="ts">
import { computed } from 'vue'
import { useChartColors, type EChartsOption } from '@zeros/ui'

const colors = useChartColors()
const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep']

// [persona, tarea, mes inicio (0-8), duración en meses, color]
const tasks: [string, string, number, number, string][] = [
  ['Catalina', 'Desarrollo de apps', 0.3, 3.3, 'primary'],
  ['Juana', 'Diseño UI', 1.3, 2.5, 'success'],
  ['Wilson', 'App iOS', 1.0, 2.8, 'secondary'],
  ['Blanca', 'Wireframes web', 0.5, 4.0, 'info'],
  ['Quintero', 'Prototipos', 3.0, 2.7, 'warning'],
]

const option = computed<EChartsOption>(() => {
  const c = colors.value as unknown as Record<string, string>
  return {
    grid: { left: 0, right: 8, top: 0, bottom: 24, containLabel: true },
    xAxis: { type: 'value', min: 0, max: 9, interval: 1, axisLabel: { formatter: (v: number) => months[v] ?? '' }, splitLine: { show: true, lineStyle: { type: 'dashed', color: c.border } } },
    yAxis: { type: 'category', inverse: true, data: tasks.map(t => t[0]), axisLabel: { color: c.text, fontSize: 13 } },
    series: [
      { type: 'bar', stack: 't', silent: true, itemStyle: { color: 'transparent' }, data: tasks.map(t => t[2]) },
      {
        type: 'bar', stack: 't', barWidth: 18,
        data: tasks.map(t => ({ value: t[3], name: t[1], itemStyle: { color: c[t[4]], borderRadius: 9 } })),
        label: { show: true, formatter: '{b}', color: '#fff', fontSize: 12, fontWeight: 500 },
      },
    ],
  }
})

const projects = [
  { title: 'App iOS', task: 'Tareas 840/2.5k', icon: 'smartphone', color: 'primary' },
  { title: 'App web', task: 'Tareas 99/1.42k', icon: 'sparkles', color: 'success' },
  { title: 'Kit UI', task: 'Tareas 120/350', icon: 'flask-conical', color: 'info' },
]
</script>

<template>
  <VCard class="h-100">
    <VRow no-gutters>
      <VCol cols="12" md="8" class="z-border-end">
        <VCardItem>
          <VCardTitle>Cronograma de proyectos</VCardTitle>
          <VCardSubtitle>840 tareas completadas</VCardSubtitle>
        </VCardItem>
        <VCardText><ZChart :option="option" :height="220" /></VCardText>
      </VCol>
      <VCol cols="12" md="4">
        <VCardItem>
          <VCardTitle>Proyectos</VCardTitle>
          <VCardSubtitle>3 proyectos en curso</VCardSubtitle>
          <template #append><ZMoreMenu :items="['Actualizar', 'Compartir']" /></template>
        </VCardItem>
        <VCardText>
          <VList class="z-card-list">
            <VListItem v-for="p in projects" :key="p.title">
              <template #prepend>
                <VAvatar rounded variant="tonal" :color="p.color" size="38"><VIcon :icon="p.icon" size="20" /></VAvatar>
              </template>
              <VListItemTitle>{{ p.title }}</VListItemTitle>
              <VListItemSubtitle class="text-body-2">{{ p.task }}</VListItemSubtitle>
            </VListItem>
          </VList>
        </VCardText>
      </VCol>
    </VRow>
  </VCard>
</template>
