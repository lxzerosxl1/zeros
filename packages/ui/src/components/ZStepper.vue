<script setup lang="ts">
/**
 * Indicador de pasos.
 *   <ZStepper v-model="step" :items="[{ title: 'Cuenta', subtitle: 'Datos de acceso' }, …]" />
 *
 * - `variant="numbers"` (por defecto): círculo + número + título/subtítulo, con líneas entre pasos.
 * - `variant="icons"`: ícono grande sobre el título, con flechas entre pasos (p. ej. checkout).
 * - `variant="tiles"`: ícono en un cuadro de color junto al título (ideal en vertical).
 * - `vertical`: apila los pasos (útil en una columna lateral). En pantallas pequeñas
 *   la variante `numbers` se vuelve vertical sola.
 * Con `clickable`, se puede volver a cualquier paso ya visitado (hasta `maxStep`).
 */
export interface ZStepperItem {
  title: string
  subtitle?: string
  icon?: string
}

const model = defineModel<number>({ default: 0 })
const props = withDefaults(defineProps<{
  items: ZStepperItem[]
  clickable?: boolean
  /** Último paso al que se puede saltar haciendo clic (por defecto, el actual). */
  maxStep?: number
  variant?: 'numbers' | 'icons' | 'tiles'
  vertical?: boolean
}>(), { clickable: true, variant: 'numbers', vertical: false })

const pad = (n: number) => String(n).padStart(2, '0')
const canGo = (i: number) => props.clickable && i <= (props.maxStep ?? model.value)
</script>

<template>
  <ol class="z-stepper" :class="[`z-stepper--${variant}`, { 'z-stepper--vertical': vertical }]">
    <template v-for="(s, i) in items" :key="s.title">
      <li
        class="z-stepper__step"
        :class="{ 'is-active': i === model, 'is-done': i < model, 'is-clickable': canGo(i) && i !== model }"
        :aria-current="i === model ? 'step' : undefined"
      >
        <button type="button" class="z-stepper__btn" :disabled="!canGo(i) || i === model" @click="model = i">
          <template v-if="variant === 'icons'">
            <VIcon :icon="s.icon ?? 'circle'" size="48" class="z-stepper__big-icon" />
            <span class="z-stepper__title">{{ s.title }}</span>
          </template>
          <template v-else-if="variant === 'tiles'">
            <VAvatar :color="i <= model ? 'primary' : 'secondary'" :variant="i === model ? 'flat' : 'tonal'" rounded size="38" class="z-stepper__tile">
              <VIcon :icon="i < model ? 'check' : (s.icon ?? 'circle')" size="20" />
            </VAvatar>
            <span class="z-stepper__text">
              <span class="z-stepper__title">{{ s.title }}</span>
              <span v-if="s.subtitle" class="z-stepper__subtitle">{{ s.subtitle }}</span>
            </span>
          </template>
          <template v-else>
            <span class="z-stepper__indicator">
              <VIcon v-if="i < model" icon="check" size="12" />
            </span>
            <span class="z-stepper__num">{{ pad(i + 1) }}</span>
            <span class="z-stepper__text">
              <span class="z-stepper__title">{{ s.title }}</span>
              <span v-if="s.subtitle" class="z-stepper__subtitle">{{ s.subtitle }}</span>
            </span>
          </template>
        </button>
      </li>
      <li v-if="i < items.length - 1" class="z-stepper__line" :class="{ 'is-done': i < model }" aria-hidden="true">
        <VIcon v-if="variant === 'icons'" icon="chevron-right" size="20" />
      </li>
    </template>
  </ol>
</template>
