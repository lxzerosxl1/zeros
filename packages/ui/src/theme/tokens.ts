/**
 * Design tokens propios del framework.
 * Cambia aquí la identidad visual: todo el framework la toma de este archivo.
 */
export const colors = {
  primary: '#3D7BFD',
  secondary: '#6B7385',
  success: '#22B573',
  info: '#1FA9E6',
  warning: '#F5A524',
  error: '#EF4E4E',
  background: '#F6F7FA',
  surface: '#FFFFFF',
  'on-surface': '#2A2F3A',
  'on-background': '#2A2F3A',
} as const

/** Paleta del tema oscuro (mismos colores de acento, fondos propios). */
export const darkColors = {
  ...colors,
  secondary: '#8A92A6',
  background: '#23263A',
  surface: '#2D3148',
  'surface-variant': '#3A3F5C',
  'on-surface': '#E6E8F2',
  'on-background': '#E6E8F2',
} as const

export const opacities = {
  'border-color': '42, 47, 58',
  'border-opacity': 0.12,
  'high-emphasis-opacity': 0.9,
  'medium-emphasis-opacity': 0.7,
  'disabled-opacity': 0.4,
  'hover-opacity': 0.06,
  'focus-opacity': 0.1,
  'activated-opacity': 0.12,
} as const

export const darkOpacities = { ...opacities, 'border-color': '230, 232, 242' } as const

export const radius = {
  card: '10px',
  field: '8px',
  btn: '6px',
} as const
