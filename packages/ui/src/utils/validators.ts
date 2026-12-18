/**
 * Validadores reutilizables para la prop `rules` de los campos.
 * Devuelven true si es válido o el mensaje de error.
 */
type Value = unknown

const isEmpty = (v: Value) =>
  v === null || v === undefined || v === '' || (Array.isArray(v) && v.length === 0)

export const requiredValidator = (v: Value) =>
  (!isEmpty(v) && !(typeof v === 'string' && !v.trim())) || 'Este campo es obligatorio'

export const emailValidator = (v: Value) =>
  isEmpty(v) || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v)) || 'El correo no es válido'

export const minLengthValidator = (min: number) => (v: Value) =>
  isEmpty(v) || String(v).length >= min || `Mínimo ${min} caracteres`

export const maxLengthValidator = (max: number) => (v: Value) =>
  isEmpty(v) || String(v).length <= max || `Máximo ${max} caracteres`

export const passwordValidator = (v: Value) =>
  isEmpty(v) ||
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(String(v)) ||
  'Debe tener 8+ caracteres, una mayúscula, una minúscula y un número'

export const confirmedValidator = (target: () => Value) => (v: Value) =>
  v === target() || 'Los valores no coinciden'

export const betweenValidator = (min: number, max: number) => (v: Value) =>
  isEmpty(v) || (!Number.isNaN(Number(v)) && Number(v) >= min && Number(v) <= max) || `Ingresa un número entre ${min} y ${max}`

export const integerValidator = (v: Value) =>
  isEmpty(v) || /^-?\d+$/.test(String(v)) || 'Solo se permiten números enteros'

export const regexValidator = (pattern: RegExp, message = 'El formato no es válido') => (v: Value) =>
  isEmpty(v) || pattern.test(String(v)) || message

export const alphaValidator = (v: Value) =>
  isEmpty(v) || /^[\p{L}\s]+$/u.test(String(v)) || 'Solo se permiten letras'

export const alphaDashValidator = (v: Value) =>
  isEmpty(v) || /^[\p{L}\d_-]+$/u.test(String(v)) || 'Solo letras, números, guiones y guiones bajos'

export const lengthValidator = (length: number) => (v: Value) =>
  isEmpty(v) || String(v).length === length || `Debe tener exactamente ${length} caracteres`

export const urlValidator = (v: Value) => {
  if (isEmpty(v)) return true
  try {
    const u = new URL(String(v))
    return ['http:', 'https:'].includes(u.protocol) || 'El enlace no es válido'
  }
  catch { return 'El enlace no es válido' }
}
