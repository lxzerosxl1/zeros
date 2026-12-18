/** Datos de ejemplo (inventados) para las páginas de gráficos. Son deterministas: el mismo día da el mismo valor. */

/** Número pseudoaleatorio estable entre 0 y 1 a partir de una semilla. */
export function rand(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280
  return x - Math.floor(x)
}
const dayKey = (d: Date) => Math.floor(d.getTime() / 86400000)

/** Valor entero estable para una serie en un día dado, entre min y max, con tendencia suave. */
export function dayValue(d: Date, serie: number, min: number, max: number) {
  const k = dayKey(d)
  const wave = (Math.sin(k / 2.3 + serie) + 1) / 2
  return Math.round(min + (max - min) * (wave * 0.6 + rand(k * 7 + serie * 131) * 0.4))
}

/** Días entre dos fechas (incluidas). */
export function daysBetween(from: Date, to: Date) {
  const out: Date[] = []
  const d = new Date(from)
  d.setHours(0, 0, 0, 0)
  while (d <= to && out.length < 400) { out.push(new Date(d)); d.setDate(d.getDate() + 1) }
  return out
}

/** Etiqueta corta del eje: "7/12". */
export const dayLabel = (d: Date) => `${d.getDate()}/${d.getMonth() + 1}`

/** Rango por defecto: los últimos `n` días hasta hoy, como texto para ZDateTimePicker (modo rango). */
export function lastDays(n: number) {
  const to = new Date()
  const from = new Date(); from.setDate(to.getDate() - (n - 1))
  const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  return `${iso(from)}, ${iso(to)}`
}

/** "2026-12-05, 2026-12-17" → [Date, Date] (si solo hay una fecha, el rango es ese día). */
export function parseRange(v: string): [Date, Date] | null {
  const m = v.match(/\d{4}-\d{2}-\d{2}/g)
  if (!m) return null
  const toDate = (s: string) => { const [y, mo, d] = s.split('-').map(Number); return new Date(y!, mo! - 1, d!) }
  return [toDate(m[0]!), toDate(m[1] ?? m[0]!)]
}

/** Puntos de dispersión estables por grupo, con un desplazamiento según el periodo (diario / mensual / anual). */
export function scatterPoints(group: number, period: number, count: number, xRange: [number, number], yRange: [number, number]) {
  return Array.from({ length: count }, (_, i) => {
    const s = group * 1000 + period * 97 + i
    return [
      +(xRange[0] + (xRange[1] - xRange[0]) * rand(s)).toFixed(1),
      Math.round(yRange[0] + (yRange[1] - yRange[0]) * rand(s + 0.5)),
    ]
  })
}
