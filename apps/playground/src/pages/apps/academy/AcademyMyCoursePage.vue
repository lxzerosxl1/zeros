<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { type Course, categories, categoryMeta, courses, instructorOf } from '@/data/academy'
import bulb from '@/assets/images/academy/bulb.svg'
import rocket from '@/assets/images/academy/rocket.svg'
import character1 from '@/assets/images/cards/character-1.svg'
import character3 from '@/assets/images/cards/character-3.svg'

const search = ref('')
const query = ref('')
const category = ref<string>('all')
const hideCompleted = ref(false)
const page = ref(1)
const perPage = 6

const pct = (c: Course) => Math.round((c.completed / c.lessons) * 100)
const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return courses.filter(c =>
    (category.value === 'all' || c.category === category.value)
    && (!hideCompleted.value || c.completed < c.lessons)
    && (!q || c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q)))
})
const pages = computed(() => Math.max(1, Math.ceil(filtered.value.length / perPage)))
const visible = computed(() => filtered.value.slice((page.value - 1) * perPage, page.value * perPage))
watch([query, category, hideCompleted], () => (page.value = 1))

const list = ref<HTMLElement>()
function doSearch() {
  query.value = search.value
  list.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
function restart(c: Course) {
  c.completed = 0
}
const categoryItems = [{ title: 'Todos los cursos', value: 'all' }, ...categories.map(c => ({ title: c.title, value: c.value }))]

const freeCourses = [
  { title: 'Tu primera clase de canto', text: 'Como cualquier disciplina artística, el canto también se puede aprender por tu cuenta.', id: 3, category: 'music' as const },
  { title: 'Guitarra para principiantes', text: 'Aprende acordes, ritmo y tus primeras canciones desde casa.', id: 9, category: 'music' as const },
]
const imageOf = (id: number) => courses.find(c => c.id === id)!.image
</script>

<template>
  <!-- Portada con buscador -->
  <VCard class="z-academy-hero mb-6">
    <img :src="bulb" alt="" class="z-academy-hero__bulb d-none d-md-block">
    <img :src="rocket" alt="" class="z-academy-hero__rocket d-none d-md-block">
    <VCardText class="text-center py-10 px-6">
      <h4 class="text-h4 mb-2" style="line-height: 1.4;">
        Educación, talento y oportunidades de carrera.<br>
        <span class="text-primary">Todo en un solo lugar.</span>
      </h4>
      <p class="text-body-1 mx-auto mb-6" style="max-inline-size: 560px;">
        Mejora tus habilidades con cursos y certificaciones en marketing, tecnología, programación y ciencia de datos.
      </p>
      <form class="d-flex justify-center ga-3 mx-auto" style="max-inline-size: 420px;" role="search" @submit.prevent="doSearch">
        <ZTextField v-model="search" placeholder="Busca tu curso" density="compact" hide-details aria-label="Buscar curso" />
        <VBtn type="submit" icon rounded="lg" size="40" aria-label="Buscar"><VIcon icon="search" size="20" /></VBtn>
      </form>
    </VCardText>
  </VCard>

  <!-- Mis cursos -->
  <div ref="list" style="scroll-margin-top: 80px;">
    <VCard class="mb-6">
      <VCardText>
        <div class="d-flex flex-wrap align-center justify-space-between ga-4 mb-6">
          <div>
            <h5 class="text-h5">Mis cursos</h5>
            <p class="text-body-1 mb-0">
              Tienes {{ courses.length }} cursos
              <template v-if="query"> · resultados para “{{ query }}” <a href="#" class="text-primary" @click.prevent="query = ''; search = ''">quitar</a></template>
            </p>
          </div>
          <div class="d-flex flex-wrap align-center ga-4">
            <ZSelect v-model="category" :items="categoryItems" density="compact" hide-details style="inline-size: 220px;" aria-label="Categoría" />
            <ZSwitch v-model="hideCompleted" label="Ocultar completados" hide-details />
          </div>
        </div>

        <VRow>
          <VCol v-if="!visible.length" cols="12" class="text-center py-10 text-medium-emphasis">No hay cursos que coincidan con los filtros.</VCol>
          <VCol v-for="c in visible" :key="c.id" cols="12" sm="6" lg="4">
            <VCard variant="outlined" class="z-course-card h-100">
              <RouterLink :to="`/apps/academy/course-details?id=${c.id}`" class="d-block pa-2 pb-0">
                <img :src="c.image" alt="" class="z-course-card__img">
              </RouterLink>
              <VCardText class="d-flex flex-column ga-3 flex-grow-1">
                <div class="d-flex align-center justify-space-between">
                  <VChip size="small" :color="categoryMeta(c.category).color">{{ categoryMeta(c.category).title }}</VChip>
                  <span class="d-flex align-center ga-1 text-body-2">
                    <span class="text-high-emphasis font-weight-medium">{{ c.rating }}</span>
                    <VIcon icon="star" size="16" color="warning" class="z-filled" />
                    ({{ c.reviews.toLocaleString('es') }})
                  </span>
                </div>
                <RouterLink :to="`/apps/academy/course-details?id=${c.id}`" class="text-h5 text-high-emphasis z-link-hover">{{ c.title }}</RouterLink>
                <p class="text-body-1 mb-0">{{ c.description }}</p>
                <p class="text-body-2 mb-0 d-flex align-center ga-2">
                  <VAvatar size="22"><VImg :src="instructorOf(c.instructorId).avatar" eager /></VAvatar>
                  {{ instructorOf(c.instructorId).name }}
                </p>
                <div class="mt-auto">
                  <p v-if="pct(c) === 100" class="d-flex align-center ga-1 text-success mb-2"><VIcon icon="circle-check" size="18" />Completado</p>
                  <p v-else class="d-flex align-center ga-1 text-body-2 mb-2"><VIcon icon="clock" size="16" />{{ c.hours }} h · {{ pct(c) }}% completado</p>
                  <VProgressLinear :model-value="pct(c)" :color="pct(c) === 100 ? 'success' : 'primary'" height="8" rounded class="mb-4" />
                  <div class="d-flex ga-3">
                    <VBtn variant="tonal" color="secondary" class="flex-grow-1" prepend-icon="rotate-ccw" :disabled="!c.completed" @click="restart(c)">Reiniciar</VBtn>
                    <VBtn variant="tonal" class="flex-grow-1" append-icon="chevron-right" :to="`/apps/academy/course-details?id=${c.id}`">{{ c.completed ? 'Continuar' : 'Empezar' }}</VBtn>
                  </div>
                </div>
              </VCardText>
            </VCard>
          </VCol>
        </VRow>
        <VPagination v-if="pages > 1" v-model="page" :length="pages" class="mt-6" density="comfortable" />
      </VCardText>
    </VCard>
  </div>

  <!-- Promociones -->
  <VRow class="mb-6">
    <VCol cols="12" md="6">
      <VCard class="z-academy-promo h-100" color="info" variant="tonal">
        <VCardText class="d-flex align-center justify-space-between ga-4 h-100">
          <div>
            <h5 class="text-h5 text-info mb-2">Obtén un certificado</h5>
            <p class="text-body-1 text-high-emphasis mb-4">Encuentra el programa de certificación profesional ideal para ti.</p>
            <VBtn color="info" size="small">Ver programas</VBtn>
          </div>
          <img :src="character1" alt="" class="z-academy-promo__img">
        </VCardText>
      </VCard>
    </VCol>
    <VCol cols="12" md="6">
      <VCard class="z-academy-promo h-100" color="error" variant="tonal">
        <VCardText class="d-flex align-center justify-space-between ga-4 h-100">
          <div>
            <h5 class="text-h5 text-error mb-2">Cursos mejor valorados</h5>
            <p class="text-body-1 text-high-emphasis mb-4">Inscríbete en los cursos más populares y mejor calificados.</p>
            <VBtn color="error" size="small" @click="category = 'all'; hideCompleted = false; list?.scrollIntoView({ behavior: 'smooth' })">Ver cursos</VBtn>
          </div>
          <img :src="character3" alt="" class="z-academy-promo__img">
        </VCardText>
      </VCard>
    </VCol>
  </VRow>

  <!-- Cursos gratuitos -->
  <VCard>
    <VCardText>
      <VRow>
        <VCol cols="12" md="4" class="d-flex flex-column align-center justify-center text-center pa-6">
          <VAvatar rounded variant="tonal" color="primary" size="52" class="mb-4"><VIcon icon="gift" size="28" /></VAvatar>
          <h4 class="text-h4 mb-2">Cursos gratis de hoy</h4>
          <p class="text-body-1 mb-6">Tenemos 284 cursos en línea gratuitos de los mejores tutores para que impulses tu carrera. ¡Aprende rápido y sin costo!</p>
          <VBtn>Ver cursos premium</VBtn>
        </VCol>
        <VCol v-for="f in freeCourses" :key="f.id" cols="12" sm="6" md="4">
          <VCard variant="outlined" class="h-100">
            <RouterLink :to="`/apps/academy/course-details?id=${f.id}`" class="z-course-play d-block pa-2 pb-0" :aria-label="`Ver ${f.title}`">
              <img :src="imageOf(f.id)" alt="" class="z-course-card__img">
              <span class="z-course-play__btn"><VIcon icon="play" size="26" /></span>
            </RouterLink>
            <VCardText>
              <h5 class="text-h5 mb-2">{{ f.title }}</h5>
              <p class="text-body-1 mb-0">{{ f.text }}</p>
            </VCardText>
          </VCard>
        </VCol>
      </VRow>
    </VCardText>
  </VCard>
</template>
