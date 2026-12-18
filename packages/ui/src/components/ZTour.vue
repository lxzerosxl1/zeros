<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'

/**
 * Recorrido guiado: resalta elementos de la página paso a paso.
 *   <ZTour v-model="open" :steps="[
 *     { target: '.z-navbar', title: 'Barra superior', text: 'Aquí buscas y cambias el tema.' },
 *     { title: '¡Listo!', text: 'Sin `target` la tarjeta aparece al centro.' },
 *   ]" @finish="..." />
 *
 * - `target`: selector CSS del elemento a resaltar. `placement`: 'bottom' (por defecto), 'top', 'left' o 'right'.
 * - Teclado: Esc cierra; ← y → cambian de paso.
 * Componente propio de Zeros (sin dependencias).
 */
export interface ZTourStep {
  target?: string
  title: string
  text: string
  placement?: 'top' | 'bottom' | 'left' | 'right'
}

const props = withDefaults(defineProps<{ steps: ZTourStep[]; padding?: number }>(), { padding: 6 })
const emit = defineEmits<{ finish: []; skip: [step: number] }>()
const open = defineModel<boolean>({ default: false })
const index = defineModel<number>('step', { default: 0 })

const card = ref<HTMLElement>()
const rect = ref<DOMRect | null>(null)
const pos = ref({ top: 0, left: 0 })
const step = computed(() => props.steps[index.value])
const isLast = computed(() => index.value === props.steps.length - 1)
const GAP = 14

function target() {
  return step.value?.target ? document.querySelector<HTMLElement>(step.value.target) : null
}

/** Mide el elemento y coloca la tarjeta a su lado, sin salirse de la pantalla. */
function measure() {
  const el = target()
  rect.value = el ? el.getBoundingClientRect() : null
  const c = card.value
  if (!c) return
  const cw = c.offsetWidth
  const ch = c.offsetHeight
  const vw = window.innerWidth
  const vh = window.innerHeight
  const r = rect.value
  if (!r) {
    pos.value = { top: (vh - ch) / 2, left: (vw - cw) / 2 }
    return
  }
  const p = props.padding
  const fits = {
    bottom: r.bottom + p + GAP + ch < vh,
    top: r.top - p - GAP - ch > 0,
    right: r.right + p + GAP + cw < vw,
    left: r.left - p - GAP - cw > 0,
  }
  const order = [step.value?.placement ?? 'bottom', 'bottom', 'top', 'right', 'left'] as const
  const place = order.find(o => fits[o]) ?? 'bottom'
  let top = 0
  let left = 0
  if (place === 'bottom' || place === 'top') {
    top = place === 'bottom' ? r.bottom + p + GAP : r.top - p - GAP - ch
    left = r.left + r.width / 2 - cw / 2
  }
  else {
    left = place === 'right' ? r.right + p + GAP : r.left - p - GAP - cw
    top = r.top + r.height / 2 - ch / 2
  }
  pos.value = {
    top: Math.min(Math.max(12, top), vh - ch - 12),
    left: Math.min(Math.max(12, left), vw - cw - 12),
  }
}

async function show() {
  await nextTick()
  const el = target()
  if (el) {
    const r = el.getBoundingClientRect()
    if (r.top < 80 || r.bottom > window.innerHeight - 80) el.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }
  measure()
  setTimeout(measure, 350) // tras el desplazamiento suave
}

let raf = 0
const onViewport = () => {
  cancelAnimationFrame(raf)
  raf = requestAnimationFrame(measure)
}
function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') skip()
  else if (e.key === 'ArrowRight') nextStep()
  else if (e.key === 'ArrowLeft') prevStep()
}

watch(open, o => {
  if (o) {
    if (index.value >= props.steps.length) index.value = 0
    window.addEventListener('scroll', onViewport, true)
    window.addEventListener('resize', onViewport)
    window.addEventListener('keydown', onKey)
    show()
  }
  else {
    window.removeEventListener('scroll', onViewport, true)
    window.removeEventListener('resize', onViewport)
    window.removeEventListener('keydown', onKey)
  }
}, { immediate: true })
watch(index, () => open.value && show())
onBeforeUnmount(() => (open.value = false))

function nextStep() {
  if (isLast.value) finish()
  else index.value++
}
function prevStep() {
  if (index.value > 0) index.value--
}
function finish() {
  open.value = false
  index.value = 0
  emit('finish')
}
function skip() {
  emit('skip', index.value)
  open.value = false
  index.value = 0
}

const spot = computed(() => {
  const r = rect.value
  const p = props.padding
  return r ? { top: `${r.top - p}px`, left: `${r.left - p}px`, width: `${r.width + p * 2}px`, height: `${r.height + p * 2}px` } : null
})
</script>

<template>
  <Teleport to="body">
    <VThemeProvider v-if="open && step" class="z-tour">
      <!-- Capa que bloquea la página; el "agujero" resalta el elemento -->
      <div class="z-tour__blocker" @click="skip" />
      <div v-if="spot" class="z-tour__spot" :style="spot" />
      <div v-else class="z-tour__dim" />

      <VCard class="z-tour__card" :style="{ top: `${pos.top}px`, left: `${pos.left}px` }" role="dialog" aria-modal="true" :aria-label="step.title" elevation="8">
        <div ref="card" class="z-tour__inner">
            <div class="d-flex align-center justify-space-between mb-2">
              <h6 class="text-h6">{{ step.title }}</h6>
              <VBtn icon variant="text" size="x-small" color="default" aria-label="Cerrar recorrido" @click="skip"><VIcon icon="x" size="18" /></VBtn>
            </div>
            <p class="mb-4">{{ step.text }}</p>
            <div class="d-flex align-center ga-2">
              <span class="text-body-2 text-disabled me-auto">{{ index + 1 }} de {{ steps.length }}</span>
              <VBtn v-if="index > 0" size="small" color="secondary" variant="tonal" @click="prevStep">Atrás</VBtn>
              <VBtn size="small" @click="nextStep">{{ isLast ? 'Finalizar' : 'Siguiente' }}</VBtn>
            </div>
          </div>
      </VCard>
    </VThemeProvider>
  </Teleport>
</template>
