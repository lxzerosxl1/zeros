<script setup lang="ts">
import { computed, ref } from 'vue'
import { useZerosTheme, type ZThemePreference } from '../../composables/useZerosTheme'
import ZCustomizerPreview from './ZCustomizerPreview.vue'
import { primaryPresets, resetSettings, settingsChanged, useZerosSettings, type ZerosSettings } from '../../composables/useZerosSettings'

/**
 * Panel lateral derecho para personalizar la apariencia en vivo: color primario, modo,
 * skin, menú semioscuro, layout, ancho del contenido y dirección. Todo se recuerda.
 * Se abre con el botón de engranaje fijo en el borde derecho.
 */
const open = ref(false)
const s = useZerosSettings()
const { preference, setPreference } = useZerosTheme()

const changed = computed(() => settingsChanged() || preference.value !== 'light')
function reset() {
  resetSettings()
  setPreference('light')
}

const custom = ref(primaryPresets.includes(s.primary as typeof primaryPresets[number]) ? '#16A34A' : s.primary)
const isCustom = computed(() => !primaryPresets.includes(s.primary as typeof primaryPresets[number]))
const colorNames: Record<string, string> = { '#3D7BFD': 'Azul', '#0D9488': 'Verde azulado', '#7C5CFC': 'Violeta', '#E8590C': 'Naranja', '#DB2777': 'Rosa' }

const modes: { value: ZThemePreference; label: string; icon: string }[] = [
  { value: 'light', label: 'Claro', icon: 'sun' },
  { value: 'dark', label: 'Oscuro', icon: 'moon' },
  { value: 'system', label: 'Sistema', icon: 'monitor' },
]
type Opt<K extends keyof ZerosSettings> = { value: ZerosSettings[K]; label: string; preview: string }
const skins: Opt<'skin'>[] = [{ value: 'default', label: 'Normal', preview: 'default' }, { value: 'bordered', label: 'Con bordes', preview: 'bordered' }]
const layouts: Opt<'layout'>[] = [
  { value: 'vertical', label: 'Vertical', preview: 'vertical' },
  { value: 'collapsed', label: 'Contraído', preview: 'collapsed' },
  { value: 'horizontal', label: 'Horizontal', preview: 'horizontal' },
]
const contents: Opt<'content'>[] = [{ value: 'compact', label: 'Compacto', preview: 'compact' }, { value: 'wide', label: 'Ancho', preview: 'wide' }]
const directions: Opt<'direction'>[] = [{ value: 'ltr', label: 'Izquierda a derecha', preview: 'ltr' }, { value: 'rtl', label: 'Derecha a izquierda', preview: 'rtl' }]
</script>

<template>
  <VBtn
    icon="settings" color="primary" class="z-customizer__toggle" size="38" rounded="0"
    aria-label="Personalizar tema" @click="open = true"
  >
    <VIcon icon="settings" size="20" class="z-customizer__gear" />
  </VBtn>

  <VNavigationDrawer v-model="open" location="end" temporary width="380" class="z-customizer" :scrim="false" touchless>
    <div class="z-customizer__header">
      <div>
        <h6 class="text-h6">Personalizar tema</h6>
        <span class="text-body-2">Ajusta la apariencia y mírala en vivo</span>
      </div>
      <VSpacer />
      <VBadge :model-value="changed" dot color="error" offset-x="6" offset-y="6">
        <VBtn icon="rotate-ccw" variant="text" size="small" color="default" aria-label="Restablecer valores" :disabled="!changed" @click="reset" />
      </VBadge>
      <VBtn icon="x" variant="text" size="small" color="default" aria-label="Cerrar" @click="open = false" />
    </div>
    <VDivider />

    <div class="z-customizer__body">
      <VChip label size="small" color="primary" variant="tonal" class="mb-4">Tema</VChip>

      <h6 class="z-customizer__label">Color primario</h6>
      <div class="d-flex flex-wrap ga-3 mb-6">
        <button
          v-for="c in primaryPresets" :key="c" type="button" class="z-customizer__swatch" :class="{ 'is-active': s.primary === c }"
          :aria-label="`Color ${colorNames[c]}`" :aria-pressed="s.primary === c" @click="s.primary = c"
        >
          <span :style="{ background: c }" />
        </button>
        <VMenu :close-on-content-click="false" location="bottom end">
          <template #activator="{ props }">
            <button v-bind="props" type="button" class="z-customizer__swatch" :class="{ 'is-active': isCustom }" aria-label="Elegir otro color">
              <span v-if="isCustom" :style="{ background: s.primary }" />
              <VIcon v-else icon="palette" size="20" />
            </button>
          </template>
          <VCard>
            <VColorPicker v-model="custom" mode="hex" :modes="['hex']" hide-inputs elevation="0" @update:model-value="(v: string) => (s.primary = v.slice(0, 7))" />
          </VCard>
        </VMenu>
      </div>

      <h6 class="z-customizer__label">Modo</h6>
      <div class="z-customizer__grid mb-6">
        <button v-for="m in modes" :key="m.value" type="button" class="z-customizer__option" :aria-pressed="preference === m.value" @click="setPreference(m.value)">
          <span class="z-customizer__box z-customizer__box--icon" :class="{ 'is-active': preference === m.value }"><VIcon :icon="m.icon" size="24" /></span>
          <span class="text-body-2">{{ m.label }}</span>
        </button>
      </div>

      <h6 class="z-customizer__label">Skin</h6>
      <div class="z-customizer__grid mb-4">
        <button v-for="o in skins" :key="o.value" type="button" class="z-customizer__option" :aria-pressed="s.skin === o.value" @click="s.skin = o.value">
          <span class="z-customizer__box" :class="{ 'is-active': s.skin === o.value }"><ZCustomizerPreview :type="o.preview" /></span>
          <span class="text-body-2">{{ o.label }}</span>
        </button>
      </div>
      <div class="d-flex align-center justify-space-between mb-2">
        <span class="text-body-1 text-high-emphasis">Menú semioscuro</span>
        <VSwitch v-model="s.semiDark" hide-details density="compact" color="primary" class="flex-grow-0" :disabled="s.layout === 'horizontal' || preference === 'dark'" aria-label="Menú semioscuro" />
      </div>
      <p v-if="s.layout === 'horizontal'" class="text-caption mb-0">No aplica con el layout horizontal.</p>

      <VDivider class="my-6" />
      <VChip label size="small" color="primary" variant="tonal" class="mb-4">Layout</VChip>

      <h6 class="z-customizer__label">Menú</h6>
      <div class="z-customizer__grid mb-6">
        <button v-for="o in layouts" :key="o.value" type="button" class="z-customizer__option" :aria-pressed="s.layout === o.value" @click="s.layout = o.value">
          <span class="z-customizer__box" :class="{ 'is-active': s.layout === o.value }"><ZCustomizerPreview :type="o.preview" /></span>
          <span class="text-body-2">{{ o.label }}</span>
        </button>
      </div>

      <h6 class="z-customizer__label">Contenido</h6>
      <div class="z-customizer__grid mb-6">
        <button v-for="o in contents" :key="o.value" type="button" class="z-customizer__option" :aria-pressed="s.content === o.value" @click="s.content = o.value">
          <span class="z-customizer__box" :class="{ 'is-active': s.content === o.value }"><ZCustomizerPreview :type="o.preview" /></span>
          <span class="text-body-2">{{ o.label }}</span>
        </button>
      </div>

      <h6 class="z-customizer__label">Dirección</h6>
      <div class="z-customizer__grid">
        <button v-for="o in directions" :key="o.value" type="button" class="z-customizer__option" :aria-pressed="s.direction === o.value" @click="s.direction = o.value">
          <span class="z-customizer__box" :class="{ 'is-active': s.direction === o.value }"><ZCustomizerPreview :type="o.preview" /></span>
          <span class="text-body-2">{{ o.label }}</span>
        </button>
      </div>
    </div>
  </VNavigationDrawer>
</template>
