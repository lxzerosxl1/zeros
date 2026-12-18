<script setup lang="ts">
import { computed, ref } from 'vue'
import { type EChartsOption, useChartColors } from '@zeros/ui'
import { categoryMeta, courses, instructorOf, instructors } from '@/data/academy'
import character from '@/assets/images/cards/character-2.svg'

const c = useChartColors()

// ---- Bienvenida ----
const stats = [
  { title: 'Horas dedicadas', value: '34 h', icon: 'laptop', color: 'primary' },
  { title: 'Resultados de pruebas', value: '82 %', icon: 'lightbulb', color: 'info' },
  { title: 'Cursos completados', value: '14', icon: 'badge-check', color: 'warning' },
]
const timeSpending = computed<EChartsOption>(() => ({
  series: [{
    type: 'pie', radius: ['70%', '90%'], padAngle: 2, emphasis: { scale: false }, label: { show: true, position: 'center',
      formatter: () => '{a|231 h}\n{b|Total}', rich: { a: { fontSize: 18, fontWeight: 500, color: c.value.text, lineHeight: 26 }, b: { fontSize: 12, color: c.value.textMuted } } },
    data: [23, 35, 22, 20].map((v, i) => ({ value: v, itemStyle: { color: c.value.alpha(c.value.success, [1, 0.8, 0.6, 0.35][i]!) } })),
  }],
}))

// ---- Temas de interés ----
const topics = [
  { name: 'Diseño UI', pct: 35, color: 'primary' },
  { name: 'Diseño UX', pct: 20, color: 'info' },
  { name: 'Música', pct: 14, color: 'success' },
  { name: 'Animación', pct: 12, color: 'secondary' },
  { name: 'Vue', pct: 10, color: 'error' },
  { name: 'SEO', pct: 9, color: 'warning' },
]
const topicsChart = computed<EChartsOption>(() => {
  const colors = c.value as unknown as Record<string, string>
  return {
    grid: { left: 8, right: 16, top: 8, bottom: 24, containLabel: true },
    tooltip: { trigger: 'item', formatter: '{b}: {c}%' },
    xAxis: { type: 'value', max: 35, interval: 7, axisLabel: { formatter: '{value}%' } },
    yAxis: { type: 'category', data: [...topics].reverse().map((_, i) => String(i + 1)), splitLine: { show: false } },
    series: [{
      type: 'bar', barWidth: 22,
      data: [...topics].reverse().map(t => ({ value: t.pct, name: t.name, itemStyle: { color: colors[t.color], borderRadius: 6 } })),
      label: { show: true, position: 'insideLeft', formatter: '{b}', color: '#fff', fontWeight: 500, fontSize: 12 },
    }],
  }
})

// ---- Cursos destacados ----
const topCourses = [
  { title: 'Curso básico de videografía', views: '1,2k', icon: 'video', color: 'primary' },
  { title: 'Desarrollo frontend básico', views: '834', icon: 'code', color: 'info' },
  { title: 'Fundamentos de fotografía', views: '3,7k', icon: 'image', color: 'success' },
  { title: 'Diseño visual avanzado', views: '2,5k', icon: 'palette', color: 'warning' },
  { title: 'Tu primera clase de canto', views: '948', icon: 'eighth-note', color: 'error' },
]

// ---- Tareas ----
const assignments = [
  { title: 'Diseño de experiencia de usuario', tasks: 120, pct: 72, color: 'primary' },
  { title: 'Fundamentos básicos', tasks: 32, pct: 48, color: 'success' },
  { title: 'Componentes en React Native', tasks: 182, pct: 15, color: 'error' },
  { title: 'Teoría musical básica', tasks: 56, pct: 24, color: 'info' },
]

// ---- Cursos que estás tomando ----
const search = ref('')
const headers = [
  { title: 'Curso', key: 'title' },
  { title: 'Duración', key: 'hours' },
  { title: 'Avance', key: 'progress', sortable: true, width: 220 },
  { title: 'Estudiantes', key: 'reviews' },
]
const rows = computed(() => courses.map(co => ({ ...co, progress: Math.round((co.completed / co.lessons) * 100) })))
const catIcon: Record<string, string> = { web: 'code', ui: 'pen-tool', music: 'eighth-note', seo: 'chart-column', art: 'palette', photo: 'camera' }
</script>

<template>
  <VRow>
    <!-- Bienvenida + tiempo -->
    <VCol cols="12">
      <VCard>
        <VRow no-gutters>
          <VCol cols="12" md="8" class="pa-6">
            <h4 class="text-h4 mb-1">¡Hola de nuevo, <span class="text-primary">Pablo</span>! 👋</h4>
            <p class="text-body-1 mb-6" style="max-inline-size: 420px;">Tu avance de esta semana va excelente. ¡Sigue así y gana más puntos!</p>
            <div class="d-flex flex-wrap ga-8">
              <div v-for="s in stats" :key="s.title" class="d-flex align-center ga-3">
                <VAvatar rounded variant="tonal" :color="s.color" size="48"><VIcon :icon="s.icon" size="28" /></VAvatar>
                <div>
                  <p class="text-body-1 mb-0">{{ s.title }}</p>
                  <h4 class="text-h4" :class="`text-${s.color}`">{{ s.value }}</h4>
                </div>
              </div>
            </div>
          </VCol>
          <VCol cols="12" md="4" class="pa-6 z-col-divider d-flex align-center justify-space-between ga-4">
            <div>
              <h5 class="text-h5">Tiempo de estudio</h5>
              <p class="text-body-2 text-medium-emphasis mb-6">Reporte semanal</p>
              <h4 class="text-h4 mb-2">231 h 14 min</h4>
              <VChip color="success" size="small">+18,4 %</VChip>
            </div>
            <ZChart :option="timeSpending" :height="140" style="max-inline-size: 140px;" />
          </VCol>
        </VRow>
      </VCard>
    </VCol>

    <!-- Temas de interés -->
    <VCol cols="12" lg="8">
      <ZCard title="Temas que te interesan" :more="['Actualizar', 'Compartir']" class="h-100">
        <VCardText>
          <VRow>
            <VCol cols="12" sm="7"><ZChart :option="topicsChart" :height="280" /></VCol>
            <VCol cols="12" sm="5" class="d-flex align-center">
              <div class="z-topic-legend">
                <div v-for="t in topics" :key="t.name">
                  <span class="d-flex align-center ga-2 text-body-1"><VBadge dot inline :color="t.color" class="ma-0" />{{ t.name }}</span>
                  <h5 class="text-h5 ms-5">{{ t.pct }}%</h5>
                </div>
              </div>
            </VCol>
          </VRow>
        </VCardText>
      </ZCard>
    </VCol>

    <!-- Instructores -->
    <VCol cols="12" md="6" lg="4">
      <ZCard title="Instructores populares" :more="['Actualizar', 'Compartir']" class="h-100">
        <VTable density="comfortable" class="z-table-plain">
          <thead>
            <tr><th class="text-uppercase">Instructor</th><th class="text-uppercase text-end">Cursos</th></tr>
          </thead>
          <tbody>
            <tr v-for="i in instructors" :key="i.id">
              <td>
                <span class="d-flex align-center ga-3 py-2">
                  <VAvatar size="34"><VImg :src="i.avatar" eager /></VAvatar>
                  <span>
                    <span class="d-block text-high-emphasis font-weight-medium">{{ i.name }}</span>
                    <span class="d-block text-body-2 text-medium-emphasis">{{ i.role }}</span>
                  </span>
                </span>
              </td>
              <td class="text-end text-high-emphasis font-weight-medium">{{ i.courses }}</td>
            </tr>
          </tbody>
        </VTable>
      </ZCard>
    </VCol>

    <!-- Cursos destacados -->
    <VCol cols="12" md="6" lg="4">
      <ZCard title="Cursos destacados" :more="['Actualizar', 'Compartir']" class="h-100">
        <VCardText class="d-flex flex-column ga-5">
          <div v-for="t in topCourses" :key="t.title" class="d-flex align-center ga-3">
            <VAvatar rounded variant="tonal" :color="t.color" size="38"><VIcon :icon="t.icon" size="22" /></VAvatar>
            <span class="flex-grow-1 text-body-1 text-high-emphasis">{{ t.title }}</span>
            <VChip size="small" variant="tonal" color="secondary">{{ t.views }} vistas</VChip>
          </div>
        </VCardText>
      </ZCard>
    </VCol>

    <!-- Webinar -->
    <VCol cols="12" md="6" lg="4">
      <VCard class="h-100">
        <VCardText>
          <div class="z-webinar-art rounded-lg mb-5"><img :src="character" alt="" height="150"></div>
          <h5 class="text-h5 mb-2">Próximo webinar</h5>
          <p class="text-body-1 mb-5">Arquitectura frontend moderna con Vue y sistemas de diseño.</p>
          <div class="d-flex flex-wrap ga-6 mb-5">
            <div class="d-flex align-center ga-3">
              <VAvatar rounded variant="tonal" color="primary" size="38"><VIcon icon="calendar" size="22" /></VAvatar>
              <span><span class="d-block text-high-emphasis font-weight-medium">22 dic 2026</span><span class="text-body-2">Fecha</span></span>
            </div>
            <div class="d-flex align-center ga-3">
              <VAvatar rounded variant="tonal" color="primary" size="38"><VIcon icon="clock" size="22" /></VAvatar>
              <span><span class="d-block text-high-emphasis font-weight-medium">32 minutos</span><span class="text-body-2">Duración</span></span>
            </div>
          </div>
          <VBtn block>Unirme al evento</VBtn>
        </VCardText>
      </VCard>
    </VCol>

    <!-- Tareas -->
    <VCol cols="12" md="6" lg="4">
      <ZCard title="Avance de tareas" :more="['Actualizar', 'Compartir']" class="h-100">
        <VCardText class="d-flex flex-column ga-5">
          <div v-for="a in assignments" :key="a.title" class="d-flex align-center ga-3">
            <VProgressCircular :model-value="a.pct" :color="a.color" size="52" width="4" bg-color="rgba(var(--v-theme-on-surface), .08)">
              <span class="text-body-2 text-high-emphasis">{{ a.pct }}%</span>
            </VProgressCircular>
            <span class="flex-grow-1">
              <span class="d-block text-body-1 text-high-emphasis font-weight-medium">{{ a.title }}</span>
              <span class="text-body-2">{{ a.tasks }} tareas</span>
            </span>
            <VBtn icon variant="tonal" color="secondary" size="small" rounded="lg" :aria-label="`Ver ${a.title}`"><VIcon icon="chevron-right" size="20" /></VBtn>
          </div>
        </VCardText>
      </ZCard>
    </VCol>

    <!-- Cursos que estás tomando -->
    <VCol cols="12">
      <ZCard title="Cursos que estás tomando">
        <template #append>
          <ZTextField v-model="search" placeholder="Buscar curso" prepend-inner-icon="search" density="compact" hide-details style="inline-size: 240px;" />
        </template>
        <VDataTable :headers="headers" :items="rows" :search="search" :items-per-page="5" class="text-no-wrap">
          <template #[`item.title`]="{ item }">
            <span class="d-flex align-center ga-3 py-2">
              <VAvatar rounded variant="tonal" :color="categoryMeta(item.category).color" size="38"><VIcon :icon="catIcon[item.category]" size="22" /></VAvatar>
              <span>
                <RouterLink :to="`/apps/academy/course-details?id=${item.id}`" class="d-block text-high-emphasis font-weight-medium">{{ item.title }}</RouterLink>
                <span class="d-flex align-center ga-2 text-body-2">
                  <VAvatar size="20"><VImg :src="instructorOf(item.instructorId).avatar" eager /></VAvatar>{{ instructorOf(item.instructorId).name }}
                </span>
              </span>
            </span>
          </template>
          <template #[`item.hours`]="{ item }">{{ item.hours }} h</template>
          <template #[`item.progress`]="{ item }">
            <div class="d-flex align-center ga-3">
              <span class="text-high-emphasis" style="min-inline-size: 40px;">{{ item.progress }}%</span>
              <VProgressLinear :model-value="item.progress" color="primary" height="8" rounded class="flex-grow-1" />
              <span class="text-body-2">{{ item.completed }}/{{ item.lessons }}</span>
            </div>
          </template>
          <template #[`item.reviews`]="{ item }">
            <span class="d-flex align-center ga-4">
              <span class="d-flex align-center ga-1"><VIcon icon="users" size="18" color="primary" />{{ item.reviews.toLocaleString('es') }}</span>
              <span class="d-flex align-center ga-1"><VIcon icon="star" size="18" color="warning" class="z-filled" />{{ item.rating }}</span>
            </span>
          </template>
        </VDataTable>
      </ZCard>
    </VCol>
  </VRow>
</template>
