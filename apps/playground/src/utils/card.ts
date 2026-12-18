/** Utilidades de tarjeta de pago: formato mientras se escribe y validación (Luhn, vencimiento, CVV). */

/** "4242424242424242" → "4242 4242 4242 4242" (máx. 16 dígitos). */
export const formatCardNumber = (v: string) => v.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ')

/** "1228" → "12/28". */
export function formatExpiry(v: string) {
  const d = v.replace(/\D/g, '').slice(0, 4)
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d
}

/** Valida el número con el algoritmo de Luhn. */
export function cardNumberRule(v: string) {
  const d = (v ?? '').replace(/\D/g, '')
  if (d.length < 13) return 'Número incompleto'
  let sum = 0
  for (let i = 0; i < d.length; i++) {
    let n = Number(d[d.length - 1 - i])
    if (i % 2) { n *= 2; if (n > 9) n -= 9 }
    sum += n
  }
  return sum % 10 === 0 || 'El número de tarjeta no es válido'
}

/** Formato MM/AA y que no esté vencida. */
export function expiryRule(v: string) {
  const m = /^(\d{2})\/(\d{2})$/.exec(v ?? '')
  if (!m) return 'Usa el formato MM/AA'
  const month = Number(m[1]); const year = 2000 + Number(m[2])
  if (month < 1 || month > 12) return 'Mes inválido'
  const now = new Date()
  return year > now.getFullYear() || (year === now.getFullYear() && month >= now.getMonth() + 1) || 'La tarjeta está vencida'
}

export const cvvRule = (v: string) => /^\d{3,4}$/.test(v ?? '') || '3 o 4 dígitos'

/** Tipo de tarjeta por el primer dígito (genérico, sin marcas). */
export function cardKind(v: string) {
  const d = (v ?? '').replace(/\D/g, '')
  if (!d) return ''
  return ({ '3': 'Tarjeta corporativa', '4': 'Tarjeta de crédito', '5': 'Tarjeta de crédito', '6': 'Tarjeta de débito' } as Record<string, string>)[d[0]!] ?? 'Tarjeta'
}

export interface CardData { number: string; name: string; expiry: string; cvv: string; save: boolean }
export const emptyCard = (): CardData => ({ number: '', name: '', expiry: '', cvv: '', save: false })
