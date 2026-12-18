import { computed, reactive } from 'vue'

/** Estado compartido del checkout (demostración: vive en memoria). */
export interface CartItem {
  id: number
  name: string
  seller: string
  icon: string
  color: string
  price: number
  oldPrice: number
  rating: number
  inStock: boolean
  qty: number
}
export interface Address {
  id: number
  name: string
  tag: 'Casa' | 'Oficina' | 'Otro'
  street: string
  city: string
  phone: string
}
export interface Delivery { value: string; title: string; desc: string; price: number; days: number; icon: string }

export const deliveries: Delivery[] = [
  { value: 'standard', title: 'Estándar', desc: 'Recíbelo en 1 semana.', price: 0, days: 7, icon: 'truck' },
  { value: 'express', title: 'Exprés', desc: 'Recíbelo en 3 a 4 días.', price: 10, days: 4, icon: 'rocket' },
  { value: 'overnight', title: 'Al día siguiente', desc: 'Recíbelo en 1 día.', price: 15, days: 1, icon: 'crown' },
]

/** Cupones de prueba */
export const COUPONS: Record<string, number> = { ZEROS10: 0.1, BIENVENIDA: 0.05 }
export const GIFT_WRAP_PRICE = 2

const state = reactive({
  cart: [
    { id: 1, name: 'Parlante inteligente — Blanco', seller: 'Sonido Andino', icon: 'speaker', color: 'info', price: 299, oldPrice: 359, rating: 4, inStock: true, qty: 1 },
    { id: 2, name: 'Smartphone 128 GB — Negro', seller: 'TecnoMarket', icon: 'smartphone', color: 'primary', price: 899, oldPrice: 999, rating: 4, inStock: true, qty: 1 },
  ] as CartItem[],
  wishlist: [
    { id: 3, name: 'Audífonos inalámbricos', seller: 'Sonido Andino', icon: 'headphones', color: 'success', price: 149, oldPrice: 189, rating: 5, inStock: true, qty: 1 },
    { id: 4, name: 'Reloj deportivo', seller: 'Ruta Fit', icon: 'watch', color: 'warning', price: 199, oldPrice: 249, rating: 4, inStock: true, qty: 1 },
  ] as CartItem[],
  addresses: [
    { id: 1, name: 'Pablo Herrera (Principal)', tag: 'Casa', street: 'Av. Arequipa 1234, Miraflores', city: 'Lima, 15046', phone: '987 654 321' },
    { id: 2, name: 'Zeros S.A.C.', tag: 'Oficina', street: 'Calle Las Begonias 450, San Isidro', city: 'Lima, 15073', phone: '912 345 678' },
  ] as Address[],
  addressId: 1,
  delivery: 'standard',
  coupon: '',
  discountRate: 0,
  giftWrap: false,
  payment: 'card' as 'card' | 'cash' | 'gift',
  order: null as null | { number: string; placedAt: Date; email: string },
})

export function useCheckout() {
  const bagTotal = computed(() => state.cart.reduce((t, i) => t + i.price * i.qty, 0))
  const itemCount = computed(() => state.cart.reduce((t, i) => t + i.qty, 0))
  const discount = computed(() => Math.round(bagTotal.value * state.discountRate * 100) / 100)
  const delivery = computed(() => deliveries.find(d => d.value === state.delivery)!)
  const giftWrap = computed(() => (state.giftWrap ? GIFT_WRAP_PRICE : 0))
  const total = computed(() => bagTotal.value - discount.value + delivery.value.price + giftWrap.value)
  const address = computed(() => state.addresses.find(a => a.id === state.addressId))

  function applyCoupon(code: string): string | true {
    const rate = COUPONS[code.trim().toUpperCase()]
    if (!rate) return 'Cupón no válido'
    state.coupon = code.trim().toUpperCase()
    state.discountRate = rate
    return true
  }
  function removeCoupon() { state.coupon = ''; state.discountRate = 0 }
  function moveToWishlist(item: CartItem) {
    state.cart = state.cart.filter(i => i.id !== item.id)
    state.wishlist.push({ ...item, qty: 1 })
  }
  function moveToCart(item: CartItem) {
    state.wishlist = state.wishlist.filter(i => i.id !== item.id)
    state.cart.push({ ...item, qty: 1 })
  }
  function remove(item: CartItem) { state.cart = state.cart.filter(i => i.id !== item.id) }

  function deliveryDate(days: number) {
    const d = new Date()
    d.setDate(d.getDate() + days)
    return d.toLocaleDateString('es', { day: 'numeric', month: 'short', year: 'numeric' })
  }

  function placeOrder() {
    state.order = { number: String(Math.floor(1e9 + Math.random() * 9e9)), placedAt: new Date(), email: 'pablo@zeros.dev' }
  }
  function reset() {
    state.order = null
    removeCoupon()
    state.giftWrap = false
  }

  return { state, bagTotal, itemCount, discount, delivery, giftWrap, total, address, applyCoupon, removeCoupon, moveToWishlist, moveToCart, remove, deliveryDate, placeOrder, reset }
}

export const money = (n: number) => `$${n.toLocaleString('es', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
