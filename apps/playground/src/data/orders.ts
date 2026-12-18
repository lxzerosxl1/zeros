import { reactive } from 'vue'
import { products } from './catalog'
import { customers } from './customers'

export type PaymentStatus = 'Pagado' | 'Pendiente' | 'Fallido' | 'Cancelado'
export type OrderStatus = 'Entregado' | 'En reparto' | 'Listo para recoger' | 'Despachado'
export const paymentColor: Record<PaymentStatus, string> = { Pagado: 'success', Pendiente: 'warning', Fallido: 'error', Cancelado: 'secondary' }
export const statusColor: Record<OrderStatus, string> = { 'Entregado': 'success', 'En reparto': 'primary', 'Listo para recoger': 'info', 'Despachado': 'warning' }

export interface OrderItem { productId: number; price: number; qty: number }
export interface Order {
  id: number
  date: string // ISO con hora
  customerId: number
  items: OrderItem[]
  discount: number
  shippingCost: number
  payment: PaymentStatus
  status: OrderStatus
  method: { type: 'card' | 'wallet' | 'cash'; last4?: string; label: string }
}

const payments: PaymentStatus[] = ['Pagado', 'Pagado', 'Pendiente', 'Pagado', 'Fallido', 'Cancelado', 'Pagado']
const statuses: OrderStatus[] = ['Entregado', 'En reparto', 'Listo para recoger', 'Despachado', 'Entregado']
const methods: Order['method'][] = [
  { type: 'card', last4: '2356', label: 'Tarjeta' },
  { type: 'wallet', label: 'Billetera digital' },
  { type: 'card', last4: '8813', label: 'Tarjeta' },
  { type: 'cash', label: 'Contra entrega' },
]
export const orders = reactive<Order[]>(Array.from({ length: 42 }, (_, i) => {
  const n = 1 + (i % 3)
  const items = Array.from({ length: n }, (_, k) => {
    const p = products[(i * 5 + k * 7) % products.length]!
    return { productId: p.id, price: p.price, qty: 1 + ((i + k) % 3) }
  })
  const d = new Date(Date.now() - (i * 1.7 + 3) * 864e5)
  d.setHours(8 + (i % 11), (i * 17) % 60, 0, 0)
  return {
    id: 9042 - i * 7,
    date: d.toISOString(),
    customerId: customers[(i * 3) % customers.length]!.id,
    items,
    discount: i % 5 === 0 ? 10 : 0,
    shippingCost: i % 3 === 0 ? 0 : 12,
    payment: payments[i % payments.length]!,
    status: statuses[i % statuses.length]!,
    method: methods[i % methods.length]!,
  }
}))

export function orderTotals(o: Order) {
  const subtotal = o.items.reduce((a, it) => a + it.price * it.qty, 0)
  const discount = (subtotal * o.discount) / 100
  const tax = (subtotal - discount) * 0.18
  return { subtotal, discount, tax, shipping: o.shippingCost, total: subtotal - discount + tax + o.shippingCost }
}
export const findOrder = (id: number) => orders.find(o => o.id === id)
