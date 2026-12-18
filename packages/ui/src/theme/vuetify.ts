import { createVuetify, type VuetifyOptions } from 'vuetify'
import { en, es } from 'vuetify/locale'
import { aliases, lucide } from '../icons/lucide'
import { colors, darkColors, darkOpacities, opacities } from './tokens'
import { readThemePreference } from '../composables/useZerosTheme'

/** Defaults globales: cada proyecto hereda el estilo de Zeros sin repetir props. */
const defaults: VuetifyOptions['defaults'] = {
  VTextField: { variant: 'outlined', density: 'comfortable', color: 'primary', hideDetails: 'auto' },
  VTextarea: { variant: 'outlined', density: 'comfortable', color: 'primary', hideDetails: 'auto' },
  VSelect: { variant: 'outlined', density: 'comfortable', color: 'primary', hideDetails: 'auto' },
  VFileInput: { variant: 'outlined', density: 'comfortable', color: 'primary', hideDetails: 'auto' },
  VAutocomplete: { variant: 'outlined', density: 'comfortable', color: 'primary', hideDetails: 'auto' },
  VCombobox: { variant: 'outlined', density: 'comfortable', color: 'primary', hideDetails: 'auto' },
  VOtpInput: { variant: 'outlined', length: 6, type: 'number' },
  VCheckbox: { density: 'comfortable', color: 'primary', hideDetails: 'auto' },
  VCheckboxBtn: { density: 'comfortable', color: 'primary' },
  VRadioGroup: { density: 'comfortable', color: 'primary', hideDetails: 'auto' },
  VRadio: { density: 'comfortable', color: 'primary' },
  VSwitch: { inset: true, color: 'primary', hideDetails: 'auto' },
  VProgressLinear: { rounded: true, height: 6, color: 'primary' },
  VPagination: { density: 'comfortable', variant: 'tonal', showFirstLastPage: true, activeColor: 'primary' },
  VSlider: { color: 'primary', hideDetails: 'auto', thumbSize: 22, trackSize: 6, step: 1 },
  VRangeSlider: { color: 'primary', hideDetails: 'auto', thumbSize: 22, trackSize: 6, step: 1 },
  VRating: { color: 'secondary', activeColor: 'warning', density: 'comfortable' },
  VCard: { elevation: 0 },
  VAlert: { density: 'comfortable' },
  VBtn: { color: 'primary', style: 'text-transform: none; letter-spacing: normal;' },
  VIcon: { size: 22 },
  VTooltip: { location: 'top' },
}

export function createZerosVuetify(options: VuetifyOptions = {}) {
  return createVuetify({
    defaults,
    icons: { defaultSet: 'lucide', aliases, sets: { lucide } },
    // Textos internos de Vuetify en español (paginación de tablas, "Sin datos", etc.)
    locale: { locale: 'es', fallback: 'en', messages: { es, en } },
    theme: {
      // Respeta la preferencia guardada (system / light / dark)
      defaultTheme: readThemePreference(),
      themes: {
        light: { dark: false, colors: { ...colors }, variables: { ...opacities } },
        dark: { dark: true, colors: { ...darkColors }, variables: { ...darkOpacities } },
      },
    },
    ...options,
  })
}
