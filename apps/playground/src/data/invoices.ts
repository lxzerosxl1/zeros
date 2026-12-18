/** Datos de ejemplo de facturas (inventados) para las páginas de Apps → Invoice. */
import { reactive } from 'vue'

const avatars = Object.values(import.meta.glob<string>('@/assets/images/avatars/*.svg', { eager: true, import: 'default' }))

export const company = {
  name: 'Zeros S.A.C.',
  address: ['Av. Arequipa 1234, oficina 502', 'Miraflores, Lima 15046, Perú'],
  phones: '+51 987 654 321 · +51 1 234 5678',
  email: 'facturacion@zeros.dev',
  bank: { name: 'Banco Andino', country: 'Perú', iban: 'PE12 0011 0123 4567 8901', swift: 'BANDPEPL' },
}

export interface Client {
  id: number
  name: string
  company: string
  address: string
  country: string
  contact: string
  email: string
  avatar?: string
}

export const clients: Client[] = [
  { id: 1, name: 'Lucía Rojas', company: 'Café Altura', address: 'Jr. Unión 450, Cercado', country: 'Lima, Perú', contact: '+51 912 345 678', email: 'lucia@cafealtura.pe', avatar: avatars[3] },
  { id: 2, name: 'Mateo Díaz', company: 'TecnoMarket', address: 'Calle 85 #11-20', country: 'Bogotá, Colombia', contact: '+57 310 555 0199', email: 'mateo@tecnomarket.co', avatar: avatars[1] },
  { id: 3, name: 'Sofía Ortiz', company: 'Moda Nativa', address: 'Av. Providencia 1820', country: 'Santiago, Chile', contact: '+56 9 8765 4321', email: 'sofia@modanativa.cl' },
  { id: 4, name: 'Jorge Flores', company: 'Ferretería del Centro', address: 'Av. Ejército 310', country: 'Arequipa, Perú', contact: '+51 954 321 987', email: 'jorge@ferrecentro.pe', avatar: avatars[4] },
  { id: 5, name: 'Valeria Mendoza', company: 'Clínica San Martín', address: 'Av. Amazonas N34-120', country: 'Quito, Ecuador', contact: '+593 99 123 4567', email: 'valeria@clinicasm.ec', avatar: avatars[5] },
  { id: 6, name: 'Luis Cruz', company: 'Distribuidora Sur', address: 'Av. Corrientes 2450', country: 'Buenos Aires, Argentina', contact: '+54 11 5555 0101', email: 'luis@distsur.ar' },
  { id: 7, name: 'Camila Ramírez', company: 'Inmobiliaria Andina', address: 'Av. Reforma 222', country: 'Ciudad de México, México', contact: '+52 55 1234 5678', email: 'camila@inmoandina.mx', avatar: avatars[6] },
  { id: 8, name: 'Andrés Vega', company: 'Estudio Vega', address: 'Calle Real 145', country: 'Cusco, Perú', contact: '+51 984 111 222', email: 'andres@estudiovega.pe' },
]

/** Servicios que se pueden facturar (precio por hora sugerido). */
export const services = [
  { name: 'Personalización de app', cost: 32 },
  { name: 'Plantilla de diseño UI', cost: 22 },
  { name: 'Panel administrativo', cost: 28 },
  { name: 'Desarrollo web', cost: 35 },
  { name: 'Soporte mensual', cost: 18 },
  { name: 'Consultoría de software', cost: 45 },
]

export interface InvoiceItem {
  service: string
  description: string
  cost: number
  hours: number
  discount: number // %
}

export type InvoiceStatus = 'Pagada' | 'Enviada' | 'Borrador' | 'Vencida' | 'Pago parcial' | 'Descargada'
export const statusMeta: Record<InvoiceStatus, { icon: string; color: string }> = {
  'Pagada': { icon: 'circle-check', color: 'success' },
  'Enviada': { icon: 'send', color: 'secondary' },
  'Borrador': { icon: 'file-pen-line', color: 'primary' },
  'Vencida': { icon: 'circle-exclamation-point', color: 'error' },
  'Pago parcial': { icon: 'chart-pie', color: 'warning' },
  'Descargada': { icon: 'arrow-down-to-line', color: 'info' },
}

export interface Payment { amount: number; date: string; method: string; note: string }

export interface Invoice {
  id: number
  issuedDate: string // aaaa-mm-dd
  dueDate: string
  clientId: number
  items: InvoiceItem[]
  taxRate: number // %
  salesperson: string
  thanksNote: string
  note: string
  paymentMethod: string
  status: InvoiceStatus
  payments: Payment[]
}

// --- Cálculos ---
export const itemPrice = (i: InvoiceItem) => i.cost * i.hours
export const itemDiscount = (i: InvoiceItem) => (itemPrice(i) * i.discount) / 100
export function totals(inv: Pick<Invoice, 'items' | 'taxRate' | 'payments'>) {
  const subtotal = inv.items.reduce((t, i) => t + itemPrice(i), 0)
  const discount = inv.items.reduce((t, i) => t + itemDiscount(i), 0)
  const tax = ((subtotal - discount) * inv.taxRate) / 100
  const total = subtotal - discount + tax
  const paid = inv.payments.reduce((t, p) => t + p.amount, 0)
  return { subtotal, discount, tax, total, paid, balance: Math.max(0, total - paid) }
}
// `useGrouping: 'always'` separa miles también en números de 4 cifras (1.757,96)
export const money = (n: number) => `$${n.toLocaleString('es', { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: 'always' } as unknown as Intl.NumberFormatOptions)}`
export const fmtDate = (iso: string) => (iso ? new Date(`${iso}T00:00`).toLocaleDateString('es', { day: '2-digit', month: 'short', year: 'numeric' }) : '—')
export const clientOf = (inv: Invoice) => clients.find(c => c.id === inv.clientId)!

// --- Datos generados (deterministas) ---
let seed = 11
const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280)
const pick = <T,>(a: T[]) => a[Math.floor(rnd() * a.length)]!
const statuses: InvoiceStatus[] = ['Pagada', 'Enviada', 'Borrador', 'Vencida', 'Pago parcial', 'Descargada']
const iso = (d: Date) => d.toISOString().slice(0, 10)

function makeInvoice(n: number): Invoice {
  const issued = new Date(2026, Math.floor(rnd() * 12), 1 + Math.floor(rnd() * 27))
  const due = new Date(issued)
  due.setDate(due.getDate() + 15 + Math.floor(rnd() * 30))
  const items: InvoiceItem[] = Array.from({ length: 1 + Math.floor(rnd() * 3) }, () => {
    const s = pick(services)
    return { service: s.name, description: 'Trabajo según lo acordado en la propuesta.', cost: s.cost, hours: 5 + Math.floor(rnd() * 40), discount: rnd() > 0.7 ? 10 : 0 }
  })
  const status = pick(statuses)
  const base: Invoice = {
    id: 5001 + n, issuedDate: iso(issued), dueDate: iso(due), clientId: pick(clients).id, items, taxRate: 18,
    salesperson: 'Pablo Herrera', thanksNote: '¡Gracias por tu confianza!', note: 'Fue un gusto trabajar contigo. Esperamos volver a colaborar pronto.',
    paymentMethod: 'Transferencia bancaria', status, payments: [],
  }
  const { total } = totals(base)
  if (status === 'Pagada') base.payments = [{ amount: total, date: base.dueDate, method: 'Transferencia bancaria', note: '' }]
  if (status === 'Pago parcial') base.payments = [{ amount: Math.round(total * 0.4), date: base.issuedDate, method: 'Tarjeta', note: 'Adelanto' }]
  return base
}

export const invoices = reactive<Invoice[]>(Array.from({ length: 36 }, (_, i) => makeInvoice(i)))
export const nextInvoiceId = () => Math.max(5000, ...invoices.map(i => i.id)) + 1
export const findInvoice = (id: number) => invoices.find(i => i.id === id)
