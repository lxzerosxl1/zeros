import { reactive } from 'vue'

const avatars = Object.values(import.meta.glob<string>('@/assets/images/avatars/*.svg', { eager: true, import: 'default' }))

/** Productos de ejemplo (sin fotos: se muestran con un ícono de su categoría). */
export const products = [
  { id: 1, name: 'Smartphone Nova X', brand: 'Electrónica', icon: 'smartphone', color: 'primary' },
  { id: 2, name: 'Laptop Andes 14"', brand: 'Computadoras', icon: 'laptop', color: 'info' },
  { id: 3, name: 'Audífonos Pulse', brand: 'Accesorios', icon: 'headphones', color: 'success' },
  { id: 4, name: 'Reloj Activo 2', brand: 'Accesorios', icon: 'watch', color: 'warning' },
  { id: 5, name: 'Cámara Viajera', brand: 'Fotografía', icon: 'camera', color: 'error' },
  { id: 6, name: 'Consola Arcade', brand: 'Videojuegos', icon: 'gamepad-2', color: 'secondary' },
  { id: 7, name: 'Parlante Eco', brand: 'Audio', icon: 'speaker', color: 'info' },
  { id: 8, name: 'Televisor 50" Lumen', brand: 'Electrónica', icon: 'tv', color: 'primary' },
]

const people = [
  ['Lucía Rojas', 'lucia@correo.pe'], ['Mateo Díaz', 'mateo@correo.co'], ['Valeria Mendoza', 'valeria@correo.cl'], ['Jorge Flores', 'jorge@correo.pe'],
  ['Sofía Ortiz', 'sofia@correo.ar'], ['Luis Cruz', 'luis@correo.pe'], ['Camila Ramírez', 'camila@correo.mx'], ['Andrés Torres', 'andres@correo.pe'],
  ['Daniela Vega', 'daniela@correo.ec'], ['Ricardo Salas', 'ricardo@correo.bo'], ['Paula Núñez', 'paula@correo.uy'], ['Tomás Herrera', 'tomas@correo.py'],
] as const

const reviewTexts: [number, string, string][] = [
  [5, 'Excelente compra', 'Llegó antes de lo esperado y funciona perfecto. Lo recomiendo.'],
  [4, 'Muy buena calidad', 'Cumple lo que promete; solo el empaque podría mejorar.'],
  [5, 'Superó mis expectativas', 'La batería dura todo el día y la pantalla se ve increíble.'],
  [3, 'Está bien', 'Funciona, pero esperaba un poco más por el precio.'],
  [2, 'No me convenció', 'Tuve que cambiarlo una vez; el soporte respondió rápido.'],
  [5, 'Lo volvería a comprar', 'Ya es mi segundo pedido en la tienda. Todo impecable.'],
  [4, 'Buen precio', 'Relación calidad-precio muy buena. Envío rápido.'],
  [1, 'Llegó dañado', 'La caja vino golpeada y el producto con un rayón.'],
]

export interface Review {
  id: number
  productId: number
  reviewer: { name: string; email: string; avatar?: string }
  rating: number
  title: string
  text: string
  date: string
  status: 'Publicada' | 'Pendiente'
}
const day = (d: number) => new Date(Date.now() - d * 864e5).toISOString().slice(0, 10)
export const reviews = reactive<Review[]>(Array.from({ length: 28 }, (_, i) => {
  const [rating, title, text] = reviewTexts[i % reviewTexts.length]!
  const [name, email] = people[(i * 5) % people.length]!
  return {
    id: i + 1,
    productId: products[(i * 3) % products.length]!.id,
    reviewer: { name, email, avatar: i % 3 === 2 ? undefined : avatars[i % avatars.length] },
    rating,
    title,
    text,
    date: day(i * 2 + 1),
    status: i % 4 === 1 ? 'Pendiente' : 'Publicada',
  }
}))

export interface Referral {
  id: number
  user: { name: string; email: string; avatar?: string }
  referredId: number
  status: 'Pagado' | 'Pendiente' | 'Rechazado'
  value: number
  earning: number
}
const statuses: Referral['status'][] = ['Pagado', 'Pendiente', 'Pagado', 'Rechazado', 'Pagado', 'Pendiente']
export const referrals = reactive<Referral[]>(Array.from({ length: 22 }, (_, i) => {
  const [name, email] = people[(i * 7) % people.length]!
  const value = 400 + ((i * 937) % 4600)
  return {
    id: i + 1,
    user: { name, email, avatar: i % 4 === 3 ? undefined : avatars[(i + 2) % avatars.length] },
    referredId: 1000 + i * 37,
    status: statuses[i % statuses.length]!,
    value,
    earning: Math.round(value * 0.1),
  }
}))
