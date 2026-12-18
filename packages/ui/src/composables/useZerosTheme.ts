import { computed } from 'vue'
import { useTheme } from 'vuetify'

export type ZThemePreference = 'system' | 'light' | 'dark'

const STORAGE_KEY = 'zeros-theme'

/** Lee la preferencia de tema guardada (por defecto 'light'). */
export function readThemePreference(): ZThemePreference {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    if (value === 'system' || value === 'light' || value === 'dark') return value
  } catch { /* sin localStorage (SSR, modo privado...) */ }
  return 'light'
}

/**
 * Tema de la aplicación con preferencia persistente.
 *   const { preference, setPreference, isDark } = useZerosTheme()
 * 'system' sigue la configuración del sistema operativo.
 */
export function useZerosTheme() {
  const theme = useTheme()

  const preference = computed<ZThemePreference>(() =>
    theme.isSystem.value ? 'system' : (theme.global.name.value === 'dark' ? 'dark' : 'light'),
  )
  const isDark = computed(() => theme.global.current.value.dark)

  function setPreference(value: ZThemePreference) {
    theme.change(value)
    try { localStorage.setItem(STORAGE_KEY, value) } catch { /* ignorar */ }
  }

  return { preference, isDark, setPreference }
}
