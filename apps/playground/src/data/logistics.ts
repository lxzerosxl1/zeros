/** Datos de ejemplo del módulo de logística (Lima, Perú). */

export interface FleetEvent { title: string; person: string; date: string; color: string; icon: string }
export interface FleetVehicle {
  id: string
  location: string
  route: [number, number][]
  /** Avance inicial del recorrido (0–1). */
  progress: number
  events: FleetEvent[]
}

export const fleet: FleetVehicle[] = [
  {
    id: 'VOL-342808',
    location: 'Miraflores, Lima',
    route: [[-12.1219, -77.0300], [-12.1165, -77.0335], [-12.1100, -77.0350], [-12.1040, -77.0362], [-12.0975, -77.0365], [-12.0920, -77.0420]],
    progress: 0.62,
    events: [
      { title: 'Guía de envío creada', person: 'Lucía Rojas', date: '10 dic, 07:53', color: 'success', icon: 'circle-check' },
      { title: 'En reparto', person: 'Lucía Rojas', date: '12 dic, 08:02', color: 'success', icon: 'circle-check' },
      { title: 'Llegada estimada', person: 'Lucía Rojas', date: '12 dic, 11:18', color: 'primary', icon: 'map-pin' },
    ],
  },
  {
    id: 'VOL-954784',
    location: 'Barranco, Lima',
    route: [[-12.1490, -77.0210], [-12.1440, -77.0222], [-12.1380, -77.0225], [-12.1320, -77.0205], [-12.1260, -77.0190], [-12.1130, -77.0150]],
    progress: 0.35,
    events: [
      { title: 'Guía de envío creada', person: 'Mateo Díaz', date: '11 dic, 09:10', color: 'success', icon: 'circle-check' },
      { title: 'En reparto', person: 'Mateo Díaz', date: '12 dic, 09:40', color: 'success', icon: 'circle-check' },
      { title: 'Llegada estimada', person: 'Mateo Díaz', date: '12 dic, 13:05', color: 'primary', icon: 'map-pin' },
    ],
  },
  {
    id: 'VOL-342809',
    location: 'Cercado de Lima',
    route: [[-12.0464, -77.0428], [-12.0510, -77.0415], [-12.0560, -77.0400], [-12.0630, -77.0440], [-12.0700, -77.0480], [-12.0770, -77.0500]],
    progress: 0.18,
    events: [
      { title: 'Guía de envío creada', person: 'Valeria Mendoza', date: '12 dic, 06:45', color: 'success', icon: 'circle-check' },
      { title: 'En reparto', person: 'Valeria Mendoza', date: '12 dic, 10:20', color: 'success', icon: 'circle-check' },
      { title: 'Llegada estimada', person: 'Valeria Mendoza', date: '12 dic, 15:30', color: 'primary', icon: 'map-pin' },
    ],
  },
  {
    id: 'VOL-343908',
    location: 'San Borja, Lima',
    route: [[-12.1000, -76.9990], [-12.0975, -76.9920], [-12.0950, -76.9850], [-12.0900, -76.9780], [-12.0850, -76.9700], [-12.0790, -76.9500]],
    progress: 0.8,
    events: [
      { title: 'Guía de envío creada', person: 'Jorge Flores', date: '09 dic, 16:02', color: 'success', icon: 'circle-check' },
      { title: 'En reparto', person: 'Jorge Flores', date: '12 dic, 07:15', color: 'success', icon: 'circle-check' },
      { title: 'Llegada estimada', person: 'Jorge Flores', date: '12 dic, 09:50', color: 'primary', icon: 'map-pin' },
    ],
  },
]

/** Punto sobre la ruta para un avance 0–1 (interpolación lineal por distancia). */
export function pointAt(route: [number, number][], t: number): [number, number] {
  const seg = route.slice(1).map((p, i) => Math.hypot(p[0] - route[i]![0], p[1] - route[i]![1]))
  const total = seg.reduce((a, b) => a + b, 0)
  let d = Math.min(Math.max(t, 0), 1) * total
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i]! || i === seg.length - 1) {
      const k = seg[i] ? Math.min(d / seg[i]!, 1) : 0
      const a = route[i]!
      const b = route[i + 1]!
      return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]
    }
    d -= seg[i]!
  }
  return route[route.length - 1]!
}

export interface RouteVehicle {
  id: string
  start: string
  end: string
  warning: 'Sin alertas' | 'Falla de motor' | 'Temperatura alta' | 'Combustible bajo' | 'Retraso por tráfico'
  progress: number
}
const places = ['Callao', 'Miraflores', 'San Isidro', 'Surco', 'La Molina', 'Ate', 'Chorrillos', 'Los Olivos', 'Comas', 'San Miguel', 'Lurín', 'Pachacámac', 'Barranco', 'Lince', 'Breña']
const warnings: RouteVehicle['warning'][] = ['Sin alertas', 'Falla de motor', 'Temperatura alta', 'Combustible bajo', 'Retraso por tráfico']
export const warningColor: Record<RouteVehicle['warning'], string> = {
  'Sin alertas': 'success', 'Falla de motor': 'error', 'Temperatura alta': 'warning', 'Combustible bajo': 'info', 'Retraso por tráfico': 'secondary',
}
export const routeVehicles: RouteVehicle[] = Array.from({ length: 24 }, (_, i) => ({
  id: `VOL-${(342808 + i * 3719).toString().slice(0, 6)}`,
  start: `${places[i % places.length]}, Lima`,
  end: `${places[(i * 7 + 3) % places.length]}, Lima`,
  warning: warnings[(i * 3) % warnings.length]!,
  progress: (i * 37) % 100 || 12,
}))

export interface Shipment { sender: { name: string; address: string }; receiver: { name: string; address: string } }
export const ordersByStatus: Record<'nuevo' | 'preparando' | 'enviando', Shipment[]> = {
  nuevo: [
    { sender: { name: 'Lucía Rojas', address: 'Av. Larco 1150, Miraflores' }, receiver: { name: 'Mateo Díaz', address: 'Av. Javier Prado 2450, San Borja' } },
    { sender: { name: 'Sofía Ortiz', address: 'Jr. Unión 450, Cercado de Lima' }, receiver: { name: 'Luis Cruz', address: 'Av. La Marina 2000, San Miguel' } },
  ],
  preparando: [
    { sender: { name: 'Jorge Flores', address: 'Av. Benavides 3200, Surco' }, receiver: { name: 'Camila Ramírez', address: 'Av. Pardo 610, Miraflores' } },
    { sender: { name: 'Valeria Mendoza', address: 'Calle Las Begonias 415, San Isidro' }, receiver: { name: 'Andrés Torres', address: 'Av. Grau 320, Barranco' } },
  ],
  enviando: [
    { sender: { name: 'Mateo Díaz', address: 'Av. Arequipa 2500, Lince' }, receiver: { name: 'Lucía Rojas', address: 'Av. Primavera 880, Surco' } },
    { sender: { name: 'Luis Cruz', address: 'Av. Venezuela 1200, Breña' }, receiver: { name: 'Sofía Ortiz', address: 'Av. La Molina 1100, La Molina' } },
  ],
}
