import { computed } from 'vue'
import { useTheme } from 'vuetify'

/** Convierte '#3D7BFD' + 0.16 → 'rgba(61, 123, 253, 0.16)'. También acepta 'rgb(...)'. */
export function alpha(color: string, a: number) {
  if (color.startsWith('#')) {
    const hex = color.length === 4 ? color.replace(/^#(.)(.)(.)$/, '#$1$1$2$2$3$3') : color
    const n = Number.parseInt(hex.slice(1, 7), 16)
    return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`
  }
  return color.replace(/rgba?\(([^)]+)\)/, (_, v: string) => `rgba(${v.split(',').slice(0, 3).join(',')}, ${a})`)
}

/** Colores del tema actual, listos para usar en gráficos. */
export function useChartColors() {
  const theme = useTheme()
  return computed(() => {
    const c = theme.current.value.colors as Record<string, string>
    const onSurface = c['on-surface'] ?? '#2A2F3A'
    return {
      primary: c.primary!,
      secondary: c.secondary!,
      success: c.success!,
      info: c.info!,
      warning: c.warning!,
      error: c.error!,
      surface: c.surface!,
      text: alpha(onSurface, 0.9),
      textMuted: alpha(onSurface, 0.4),
      border: alpha(onSurface, 0.12),
      alpha,
    }
  })
}
