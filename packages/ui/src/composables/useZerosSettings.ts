import { reactive, watch } from 'vue'
import type { ThemeInstance } from 'vuetify'

/**
 * Ajustes de apariencia de Zeros (los que cambia el Theme Customizer). Se guardan en localStorage.
 *   const settings = useZerosSettings()
 *   settings.layout = 'horizontal'
 * El modo claro/oscuro/sistema se maneja aparte con useZerosTheme().
 */
export type ZLayoutMode = 'vertical' | 'collapsed' | 'horizontal'
export interface ZerosSettings {
  /** Color primario (hex). */
  primary: string
  /** 'bordered' quita las sombras y usa bordes. */
  skin: 'default' | 'bordered'
  /** Menú lateral oscuro aunque el tema sea claro. */
  semiDark: boolean
  layout: ZLayoutMode
  /** 'compact' limita el ancho del contenido; 'wide' usa todo el ancho. */
  content: 'compact' | 'wide'
  direction: 'ltr' | 'rtl'
}

/** Colores primarios predefinidos del customizer. */
export const primaryPresets = ['#3D7BFD', '#0D9488', '#7C5CFC', '#E8590C', '#DB2777'] as const

export const defaultSettings: Readonly<ZerosSettings> = {
  primary: primaryPresets[0],
  skin: 'default',
  semiDark: false,
  layout: 'vertical',
  content: 'compact',
  direction: 'ltr',
}

const STORAGE_KEY = 'zeros-settings'

function read(): ZerosSettings {
  const base = { ...defaultSettings }
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null') as Partial<ZerosSettings> | null
    if (saved) return { ...base, ...saved }
    // Compatibilidad: preferencia antigua del menú contraído
    if (localStorage.getItem('zeros-nav-collapsed') === '1') base.layout = 'collapsed'
  } catch { /* sin localStorage */ }
  return base
}

const state = reactive<ZerosSettings>(read())
watch(state, v => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(v)) } catch { /* ignorar */ } }, { deep: true })

export function useZerosSettings() {
  return state
}

/** ¿Algún ajuste distinto del valor por defecto? (para mostrar el punto en "Restablecer"). */
export const settingsChanged = () => (Object.keys(defaultSettings) as (keyof ZerosSettings)[]).some(k => state[k] !== defaultSettings[k])

export function resetSettings() {
  Object.assign(state, defaultSettings)
}

/** "#3D7BFD" → "#2F68E0" (más oscuro) para estados hover/activos. */
function darken(hex: string, amount = 0.12) {
  const n = Number.parseInt(hex.slice(1), 16)
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(v => Math.round(v * (1 - amount)))
  return `#${c.map(v => v.toString(16).padStart(2, '0')).join('')}`
}

/**
 * Aplica los ajustes globales a Vuetify y al documento: color primario en ambos temas
 * y dirección (RTL). Lo llama createZeros() al instalarse.
 */
export function applyZerosSettings(theme: ThemeInstance, rtl: { value: Record<string, boolean> }, locale: () => string) {
  watch(() => state.primary, color => {
    if (!/^#[0-9a-f]{6}$/i.test(color)) return
    for (const name of ['light', 'dark']) {
      const t = theme.themes.value[name]
      if (t) { t.colors.primary = color; t.colors['primary-darken-1'] = darken(color) }
    }
  }, { immediate: true })

  watch(() => state.direction, dir => {
    rtl.value = { ...rtl.value, [locale()]: dir === 'rtl' }
    if (typeof document !== 'undefined') document.documentElement.dir = dir
  }, { immediate: true })
}
