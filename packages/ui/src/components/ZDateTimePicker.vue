<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useAttrs, watch } from 'vue'
import flatpickr from 'flatpickr'
import type { Instance } from 'flatpickr/dist/types/instance'
import type { Options } from 'flatpickr/dist/types/options'
import type { CustomLocale } from 'flatpickr/dist/types/locale'
// Versión ESM del idioma español (la de dist/l10n es UMD y falla en algunos bundlers); no trae tipos propios
// @ts-ignore
import { Spanish as SpanishEsm } from 'flatpickr/dist/esm/l10n/es.js'

import 'flatpickr/dist/flatpickr.css'

const Spanish = SpanishEsm as CustomLocale

// Calendario en español por defecto (se puede cambiar con config.locale)
flatpickr.localize(Spanish)

/**
 * Selector de fecha / hora de Zeros, basado en flatpickr (MIT).
 *   <ZDateTimePicker v-model="fecha" label="Fecha" />
 *   <ZDateTimePicker v-model="hora" :config="{ enableTime: true, noCalendar: true, dateFormat: 'H:i' }" />
 * `config` acepta cualquier opción de flatpickr (mode, enableTime, minDate, disable, inline, altInput, locale...).
 * El resto de atributos (label, placeholder, variant, density, rules...) van al campo de texto.
 */
defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<{ config?: Partial<Options> }>(), { config: () => ({}) })
const model = defineModel<string>({ default: '' })
const attrs = useAttrs()

const fieldRef = ref<{ $el: HTMLElement } | null>(null)
const inlineHost = ref<HTMLElement | null>(null)
const display = ref('')
let fp: Instance | null = null

const isInline = computed(() => !!props.config.inline)

// Formato en el que se guarda el valor del v-model
const valueFormat = computed(() => {
  const c = props.config
  if (c.dateFormat) return c.dateFormat
  if (c.enableTime) return c.noCalendar ? 'H:i' : 'Y-m-d H:i'
  return 'Y-m-d'
})

const arrow = (d: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`

function syncFromPicker(instance: Instance) {
  display.value = instance.input.value
  const { altInput } = props.config
  const value = altInput
    ? instance.selectedDates.map(d => instance.formatDate(d, valueFormat.value)).join(', ')
    : instance.input.value
  if (value !== model.value) model.value = value
}

function init() {
  const input = fieldRef.value?.$el.querySelector('input')
  if (!input) return
  const { altInput, altFormat, onChange, onValueUpdate, ...rest } = props.config
  const asArray = <T,>(h: T | T[] | undefined): T[] => (Array.isArray(h) ? h : h ? [h] : [])

  fp = flatpickr(input, {
    // Si el formato es de 24 h (H), el selector de hora también lo es
    time_24hr: /H/.test(valueFormat.value),
    ...rest,
    // Con altInput mostramos el formato "amigable" en el mismo campo y guardamos valueFormat en el modelo
    dateFormat: altInput ? (altFormat ?? 'F j, Y') : valueFormat.value,
    appendTo: isInline.value ? inlineHost.value ?? undefined : undefined,
    prevArrow: arrow('M15 18l-6-6 6-6'),
    nextArrow: arrow('M9 18l6-6-6-6'),
    onChange: [(_d, _s, instance) => syncFromPicker(instance), ...asArray(onChange)],
    // La hora cambia con flechas/teclado sin disparar onChange hasta cerrar
    onValueUpdate: [(_d, _s, instance) => syncFromPicker(instance), ...asArray(onValueUpdate)],
  }) as Instance

  if (model.value) {
    fp.setDate(model.value.split(/\s*,\s*|\s+to\s+/), false, valueFormat.value)
    display.value = fp.input.value
  }
}

onMounted(() => nextTick(init))
onBeforeUnmount(() => fp?.destroy())

// Cambios externos del v-model
watch(model, value => {
  if (!fp) return
  const current = props.config.altInput
    ? fp.selectedDates.map(d => fp!.formatDate(d, valueFormat.value)).join(', ')
    : fp.input.value
  if (value === current) return
  if (value) fp.setDate(value.split(/\s*,\s*|\s+to\s+/), false, valueFormat.value)
  else fp.clear(false)
  display.value = fp.input.value
})

// Si la configuración cambia de verdad (no solo un objeto nuevo con lo mismo), se reconstruye
const configKey = computed(() => JSON.stringify(props.config, (_k, v) => (typeof v === 'function' ? String(v) : v)))
watch(configKey, () => { fp?.destroy(); nextTick(init) })

function clear() {
  fp?.clear()
  display.value = ''
  model.value = ''
}
</script>

<template>
  <div class="z-date-time-picker" :class="{ 'z-date-time-picker--inline': isInline }">
    <VTextField
      ref="fieldRef"
      v-bind="attrs"
      :model-value="display"
      class="z-date-time-picker__field"
      @click:clear="clear"
    >
      <template v-for="(_, name) in $slots" #[name]="slotProps">
        <slot :name="name" v-bind="slotProps ?? {}" />
      </template>
    </VTextField>
    <div v-if="isInline" ref="inlineHost" class="z-date-time-picker__inline" />
  </div>
</template>
