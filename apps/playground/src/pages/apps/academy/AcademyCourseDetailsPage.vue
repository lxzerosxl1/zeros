<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { type Lesson, categoryMeta, courseSections, courses, instructorOf } from '@/data/academy'

const route = useRoute()
const course = computed(() => courses.find(c => c.id === Number(route.query.id)) ?? courses[0]!)
const instructor = computed(() => instructorOf(course.value.instructorId))
const bookmarked = ref(false)
const snackbar = ref({ show: false, text: '' })

// ---- Contenido ----
const allLessons = computed(() => courseSections.flatMap(s => s.lessons))
const totalMin = computed(() => allLessons.value.reduce((a, l) => a + l.minutes, 0))
const doneCount = (ls: Lesson[]) => ls.filter(l => l.done).length
const sectionMin = (ls: Lesson[]) => ls.reduce((a, l) => a + l.minutes, 0)
const openPanels = ref<number[]>([0])

// ---- Reproductor simulado: avanza 30× más rápido que el tiempo real ----
const current = ref<Lesson>(allLessons.value.find(l => !l.done) ?? allLessons.value[0]!)
const playing = ref(false)
const elapsed = ref(0) // segundos de la clase
const duration = computed(() => current.value.minutes * 60)
const SPEED = 30
let timer = 0

function play(lesson?: Lesson) {
  if (lesson && lesson !== current.value) {
    current.value = lesson
    elapsed.value = 0
  }
  if (elapsed.value >= duration.value) elapsed.value = 0
  playing.value = true
  clearInterval(timer)
  timer = window.setInterval(() => {
    elapsed.value = Math.min(duration.value, elapsed.value + SPEED / 4)
    if (elapsed.value >= duration.value) finish()
  }, 250)
}
function pause() {
  playing.value = false
  clearInterval(timer)
}
function finish() {
  current.value.done = true
  pause()
  const i = allLessons.value.indexOf(current.value)
  const next = allLessons.value[i + 1]
  if (next) {
    snackbar.value = { show: true, text: `Clase completada. Siguiente: ${next.title}` }
    play(next)
  }
  else snackbar.value = { show: true, text: '¡Terminaste el curso! 🎉' }
}
function next() {
  const next = allLessons.value[allLessons.value.indexOf(current.value) + 1]
  if (next) play(next)
}
function seek(v: number) {
  elapsed.value = (v / 100) * duration.value
}
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`
onBeforeUnmount(() => clearInterval(timer))
watch(course, () => {
  pause()
  elapsed.value = 0
})

// Abre la sección de la clase actual
watch(current, (l) => {
  const i = courseSections.findIndex(s => s.lessons.includes(l))
  if (!openPanels.value.includes(i)) openPanels.value = [...openPanels.value, i]
})

function share() {
  navigator.clipboard?.writeText(window.location.href).catch(() => {})
  snackbar.value = { show: true, text: 'Enlace copiado al portapapeles' }
}
const numbers = computed(() => [
  { icon: 'check', label: 'Nivel', value: 'Todos los niveles' },
  { icon: 'users', label: 'Estudiantes', value: course.value.reviews.toLocaleString('es') },
  { icon: 'globe', label: 'Idioma', value: 'Español' },
  { icon: 'captions', label: 'Subtítulos', value: 'Sí' },
  { icon: 'list-video', label: 'Clases', value: allLessons.value.length },
  { icon: 'video', label: 'Video', value: `${(totalMin.value / 60).toFixed(1).replace('.', ',')} h en total` },
])
</script>

<template>
  <VRow>
    <VCol cols="12" lg="8">
      <VCard>
        <VCardItem>
          <VCardTitle class="text-wrap" style="hyphens: none;">{{ course.title }}</VCardTitle>
          <VCardSubtitle>Prof. {{ instructor.name }}</VCardSubtitle>
          <template #append>
            <div class="d-flex align-center ga-1">
              <VChip size="small" :color="categoryMeta(course.category).color" class="me-2">{{ categoryMeta(course.category).title }}</VChip>
              <VBtn icon variant="text" color="default" size="small" aria-label="Compartir" @click="share"><VIcon icon="share-2" size="20" /></VBtn>
              <VBtn icon variant="text" :color="bookmarked ? 'primary' : 'default'" size="small" :aria-label="bookmarked ? 'Quitar de guardados' : 'Guardar'" @click="bookmarked = !bookmarked">
                <VIcon icon="bookmark" size="20" :class="{ 'z-filled': bookmarked }" />
              </VBtn>
            </div>
          </template>
        </VCardItem>

        <VCardText>
          <!-- Reproductor -->
          <div class="z-player" :class="{ 'is-playing': playing }">
            <img :src="course.image" alt="" class="z-player__poster">
            <button v-if="!playing" type="button" class="z-player__big" :aria-label="`Reproducir ${current.title}`" @click="play()">
              <VIcon icon="play" size="34" />
            </button>
            <div class="z-player__bar">
              <VBtn icon variant="text" size="small" color="white" :aria-label="playing ? 'Pausar' : 'Reproducir'" @click="playing ? pause() : play()">
                <VIcon :icon="playing ? 'pause' : 'play'" size="20" />
              </VBtn>
              <VBtn icon variant="text" size="small" color="white" aria-label="Siguiente clase" @click="next"><VIcon icon="skip-forward" size="20" /></VBtn>
              <span class="z-player__time">{{ fmt(elapsed) }} / {{ fmt(duration) }}</span>
              <VSlider
                :model-value="(elapsed / duration) * 100"
                color="white"
                track-color="rgba(255,255,255,.35)"
                hide-details
                density="compact"
                thumb-size="12"
                class="flex-grow-1 mx-2"
                aria-label="Avance de la clase"
                @update:model-value="seek"
              />
              <span class="z-player__title text-truncate">{{ current.title }}</span>
            </div>
          </div>

          <h5 class="text-h5 mt-6 mb-2">Acerca de este curso</h5>
          <p class="text-body-1">{{ course.description }}</p>
          <VDivider class="my-6" />

          <h5 class="text-h5 mb-4">En números</h5>
          <div class="z-numbers">
            <div v-for="n in numbers" :key="n.label" class="d-flex align-center ga-2">
              <VIcon :icon="n.icon" size="18" />
              <span>{{ n.label }}:</span>
              <span class="text-high-emphasis">{{ n.value }}</span>
            </div>
          </div>
          <VDivider class="my-6" />

          <h5 class="text-h5 mb-2">Descripción</h5>
          <p class="text-body-1">
            Este curso te lleva paso a paso desde los conceptos básicos hasta proyectos completos. Cada módulo incluye ejercicios prácticos y
            ejemplos reales para que apliques lo aprendido desde el primer día.
          </p>
          <p class="text-body-1 mb-0">
            Al terminar tendrás un portafolio con tus propios trabajos y la confianza para seguir aprendiendo por tu cuenta.
          </p>
          <VDivider class="my-6" />

          <h5 class="text-h5 mb-4">Instructor</h5>
          <div class="d-flex align-center ga-3">
            <VAvatar size="44"><VImg :src="instructor.avatar" eager /></VAvatar>
            <div>
              <p class="text-body-1 text-high-emphasis font-weight-medium mb-0">{{ instructor.name }}</p>
              <p class="text-body-2 mb-0">{{ instructor.role }}</p>
            </div>
          </div>
        </VCardText>
      </VCard>
    </VCol>

    <!-- Contenido del curso -->
    <VCol cols="12" lg="4">
      <VCard class="z-course-content">
        <VCardItem>
          <VCardTitle>Contenido del curso</VCardTitle>
          <VCardSubtitle>{{ doneCount(allLessons) }} de {{ allLessons.length }} clases · {{ totalMin }} min</VCardSubtitle>
        </VCardItem>
        <VExpansionPanels v-model="openPanels" multiple variant="accordion">
          <VExpansionPanel v-for="(s, si) in courseSections" :key="s.title" :value="si" elevation="0">
            <VExpansionPanelTitle>
              <span>
                <span class="d-block text-body-1 font-weight-medium text-high-emphasis">{{ s.title }}</span>
                <span class="d-block text-body-2 text-medium-emphasis">{{ doneCount(s.lessons) }} / {{ s.lessons.length }} · {{ sectionMin(s.lessons) }} min</span>
              </span>
            </VExpansionPanelTitle>
            <VExpansionPanelText>
              <div v-for="l in s.lessons" :key="l.title" class="z-lesson" :class="{ 'is-current': l === current }">
                <VCheckboxBtn v-model="l.done" density="compact" :aria-label="`Marcar ${l.title} como vista`" />
                <button type="button" class="z-lesson__btn" @click="play(l)">
                  <span class="d-block text-body-1" :class="l === current ? 'text-primary font-weight-medium' : 'text-high-emphasis'">{{ l.title }}</span>
                  <span class="d-flex align-center ga-1 text-body-2 text-medium-emphasis">
                    <VIcon :icon="l === current && playing ? 'pause' : 'play'" size="14" />{{ l.minutes }} min
                  </span>
                </button>
              </div>
            </VExpansionPanelText>
          </VExpansionPanel>
        </VExpansionPanels>
      </VCard>
    </VCol>
  </VRow>
  <VSnackbar v-model="snackbar.show" :timeout="2500">{{ snackbar.text }}</VSnackbar>
</template>
