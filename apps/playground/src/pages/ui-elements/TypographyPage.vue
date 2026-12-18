<script setup lang="ts">
import { nextTick, onMounted, ref } from 'vue'

/**
 * Escala tipográfica de Zeros. Las medidas se leen del CSS real (getComputedStyle),
 * así que siempre coinciden con el tema aunque cambie.
 */
const headings = [1, 2, 3, 4, 5, 6].map(n => ({ cls: `text-h${n}`, label: `Encabezado ${n}`, tag: `h${n}` }))
const texts = [
  { cls: 'text-subtitle-1', sample: 'Diseña, construye y publica tus interfaces más rápido.' },
  { cls: 'text-subtitle-2', sample: 'Diseña, construye y publica tus interfaces más rápido.' },
  { cls: 'text-body-1', sample: 'Diseña, construye y publica tus interfaces más rápido.' },
  { cls: 'text-body-2', sample: 'Diseña, construye y publica tus interfaces más rápido.' },
  { cls: 'text-caption', sample: 'Diseña, construye y publica tus interfaces más rápido.' },
  { cls: 'text-overline', sample: 'Diseña, construye y publica tus interfaces más rápido.' },
]
const weights = [
  { cls: 'font-weight-light', label: 'Ligera · 300' },
  { cls: 'font-weight-regular', label: 'Normal · 400' },
  { cls: 'font-weight-medium', label: 'Media · 500' },
  { cls: 'font-weight-bold', label: 'Negrita · 700' },
]
const emphasis = [
  { cls: 'text-high-emphasis', label: 'Énfasis alto — títulos y datos importantes' },
  { cls: 'text-medium-emphasis', label: 'Énfasis medio — texto normal' },
  { cls: 'text-disabled', label: 'Deshabilitado — ayudas y texto inactivo' },
  { cls: 'text-primary', label: 'Color primario — enlaces y acciones' },
]

// Medidas reales: "font-size: 2.875rem / line-height: 4.25rem / font-weight: 500"
const specs = ref<Record<string, string>>({})
const root = ref<HTMLElement>()
const rem = (px: string) => `${+(parseFloat(px) / parseFloat(getComputedStyle(document.documentElement).fontSize)).toFixed(4)}rem`
onMounted(async () => {
  await nextTick()
  root.value?.querySelectorAll<HTMLElement>('[data-spec]').forEach(el => {
    const cs = getComputedStyle(el)
    specs.value[el.dataset.spec!] = `font-size: ${rem(cs.fontSize)} / line-height: ${rem(cs.lineHeight)} / font-weight: ${cs.fontWeight}`
  })
})
</script>

<template>
  <div ref="root">
    <VRow>
      <VCol cols="12">
        <VCard title="Encabezados">
          <VCardText class="d-flex flex-column ga-6">
            <div v-for="h in headings" :key="h.cls">
              <component :is="h.tag" :class="h.cls" :data-spec="h.cls">{{ h.label }}</component>
              <span class="text-body-2">{{ specs[h.cls] }} · <code>.{{ h.cls }}</code></span>
            </div>
          </VCardText>
        </VCard>
      </VCol>

      <VCol cols="12">
        <VCard title="Textos">
          <VCardText>
            <VRow v-for="t in texts" :key="t.cls" class="mb-2">
              <VCol cols="12" md="2"><span class="text-body-2" :class="{ 'text-uppercase': t.cls === 'text-overline' }">{{ t.cls }}</span></VCol>
              <VCol cols="12" md="10">
                <p :class="t.cls" :data-spec="t.cls" class="text-high-emphasis mb-1">{{ t.sample }}</p>
                <span class="text-body-2">{{ specs[t.cls] }}</span>
              </VCol>
            </VRow>
          </VCardText>
        </VCard>
      </VCol>

      <VCol cols="12" md="6">
        <VCard title="Grosor de letra" class="h-100">
          <VCardText class="d-flex flex-column ga-3">
            <div v-for="w in weights" :key="w.cls" class="d-flex align-center justify-space-between flex-wrap ga-2">
              <span class="text-h5" :class="w.cls">{{ w.label }}</span>
              <code class="text-body-2">.{{ w.cls }}</code>
            </div>
          </VCardText>
        </VCard>
      </VCol>
      <VCol cols="12" md="6">
        <VCard title="Énfasis y color" class="h-100">
          <VCardText class="d-flex flex-column ga-3">
            <div v-for="e in emphasis" :key="e.cls" class="d-flex align-center justify-space-between flex-wrap ga-2">
              <span class="text-body-1" :class="e.cls">{{ e.label }}</span>
              <code class="text-body-2">.{{ e.cls }}</code>
            </div>
          </VCardText>
        </VCard>
      </VCol>
    </VRow>
  </div>
</template>
