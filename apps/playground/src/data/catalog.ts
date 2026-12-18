import { reactive } from 'vue'

/** Catálogo de ejemplo: categorías y productos de la tienda. */
export interface Category {
  id: number
  name: string
  slug: string
  description: string
  icon: string
  color: string
  parentId: number | null
  status: 'Publicado' | 'Programado' | 'Inactivo'
}
const slug = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
export const toSlug = slug

export const categories = reactive<Category[]>([
  { id: 1, name: 'Smartphones', description: 'Teléfonos de todas las gamas con los mejores precios.', icon: 'smartphone', color: 'primary' },
  { id: 2, name: 'Ropa y calzado', description: 'Prendas, zapatillas y accesorios de moda para toda la familia.', icon: 'shirt', color: 'error' },
  { id: 3, name: 'Hogar y cocina', description: 'Todo para equipar tu casa: menaje, electrodomésticos y más.', icon: 'house', color: 'warning' },
  { id: 4, name: 'Belleza y cuidado personal', description: 'Maquillaje, cuidado de la piel y productos de higiene.', icon: 'sparkles', color: 'secondary' },
  { id: 5, name: 'Libros', description: 'Novelas, negocios, tecnología y libros para niños.', icon: 'book-open', color: 'info' },
  { id: 6, name: 'Videojuegos', description: 'Consolas, juegos y accesorios para jugar en casa o en línea.', icon: 'gamepad-2', color: 'success' },
  { id: 7, name: 'Bebés', description: 'Coches, ropa y cuidado para los más pequeños.', icon: 'baby', color: 'warning' },
  { id: 8, name: 'Abarrotes', description: 'Productos de despensa a buen precio.', icon: 'shopping-basket', color: 'success' },
  { id: 9, name: 'Accesorios de cómputo', description: 'Teclados, mouse, monitores y más para tu escritorio.', icon: 'keyboard', color: 'primary' },
  { id: 10, name: 'Relojes deportivos', description: 'Controla tu actividad física y tus metas de salud.', icon: 'watch', color: 'error' },
  { id: 11, name: 'Audio', description: 'Audífonos, parlantes y equipos de sonido.', icon: 'headphones', color: 'info' },
  { id: 12, name: 'Cámaras', description: 'Cámaras y accesorios para foto y video.', icon: 'camera', color: 'secondary' },
].map(c => ({ ...c, slug: slug(c.name), parentId: null, status: 'Publicado' as const })))
export const categoryOf = (id: number) => categories.find(c => c.id === id)

export type ProductStatus = 'Publicado' | 'Programado' | 'Inactivo'
export interface Product {
  id: number
  name: string
  brand: string
  categoryId: number
  description: string
  sku: string
  barcode: string
  price: number
  discountPrice: number | null
  qty: number
  inStock: boolean
  status: ProductStatus
  tags: string[]
  images: string[]
}

const names: [string, string, number][] = [
  ['Smartphone Nova X', 'Nova', 1], ['Zapatillas Runner', 'Andes', 2], ['Licuadora Pro 600', 'Casa+', 3], ['Crema hidratante', 'Piel Sana', 4],
  ['El arte de programar', 'Editorial Sur', 5], ['Consola Arcade', 'Play Zeta', 6], ['Coche plegable', 'Bebé Feliz', 7], ['Café de altura 1 kg', 'Café Andino', 8],
  ['Teclado mecánico', 'TecLab', 9], ['Reloj Activo 2', 'Pulse', 10], ['Audífonos Pulse', 'Pulse', 11], ['Cámara Viajera', 'Lumen', 12],
  ['Smartphone Nova Lite', 'Nova', 1], ['Polera básica', 'Andes', 2], ['Sartén antiadherente', 'Casa+', 3], ['Protector solar', 'Piel Sana', 4],
  ['Cuentos para dormir', 'Editorial Sur', 5], ['Control inalámbrico', 'Play Zeta', 6], ['Pañales talla M', 'Bebé Feliz', 7], ['Quinua orgánica', 'Café Andino', 8],
  ['Mouse ergonómico', 'TecLab', 9], ['Banda deportiva', 'Pulse', 10], ['Parlante Eco', 'Pulse', 11], ['Trípode compacto', 'Lumen', 12],
  ['Monitor 27"', 'TecLab', 9], ['Casaca impermeable', 'Andes', 2], ['Hervidor eléctrico', 'Casa+', 3], ['Shampoo natural', 'Piel Sana', 4],
]
const statuses: ProductStatus[] = ['Publicado', 'Publicado', 'Programado', 'Inactivo', 'Publicado']
export const products = reactive<Product[]>(names.map(([name, brand, categoryId], i) => {
  const price = Math.round((15 + ((i * 137) % 900)) * 100) / 100
  const qty = (i * 53) % 900
  return {
    id: i + 1,
    name,
    brand,
    categoryId,
    description: '',
    sku: String(19472 + i * 1301).padStart(6, '0'),
    barcode: String(7750000000000 + i * 7919),
    price,
    discountPrice: i % 4 === 0 ? Math.round(price * 0.85 * 100) / 100 : null,
    qty,
    inStock: qty > 0 && i % 6 !== 5,
    status: statuses[i % statuses.length]!,
    tags: [],
    images: [],
  }
}))
let seq = products.length
export const nextProductId = () => ++seq
let catSeq = categories.length
export const nextCategoryId = () => ++catSeq
export const money = (n: number) => `$${n.toLocaleString('es', { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: 'always' } as unknown as Intl.NumberFormatOptions)}`
