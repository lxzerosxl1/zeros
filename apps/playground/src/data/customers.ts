import { reactive } from 'vue'

const avatars = Object.values(import.meta.glob<string>('@/assets/images/avatars/*.svg', { eager: true, import: 'default' }))

/** Clientes de la tienda (se usan en pedidos y en el módulo de clientes). */
export interface Address { line1: string; line2: string; city: string; region: string; zip: string; country: string }
export interface Customer {
  id: number
  name: string
  email: string
  phone: string
  avatar?: string
  country: string
  address: Address
  status: 'Activo' | 'Inactivo' | 'Suspendido'
  joined: string
}
const base: [string, string, string, string, string, string][] = [
  ['Lucía Rojas', 'lucia@correo.pe', '+51 912 345 678', 'Perú', 'Av. Larco 1150', 'Lima'],
  ['Mateo Díaz', 'mateo@correo.co', '+57 310 555 0199', 'Colombia', 'Calle 85 #11-20', 'Bogotá'],
  ['Valeria Mendoza', 'valeria@correo.cl', '+56 9 8765 4321', 'Chile', 'Av. Providencia 1234', 'Santiago'],
  ['Jorge Flores', 'jorge@correo.pe', '+51 987 222 333', 'Perú', 'Jr. Unión 450', 'Lima'],
  ['Sofía Ortiz', 'sofia@correo.ar', '+54 11 4567 8901', 'Argentina', 'Av. Corrientes 1500', 'Buenos Aires'],
  ['Luis Cruz', 'luis@correo.pe', '+51 955 111 222', 'Perú', 'Av. La Marina 2000', 'Lima'],
  ['Camila Ramírez', 'camila@correo.mx', '+52 55 9876 5432', 'México', 'Av. Reforma 222', 'Ciudad de México'],
  ['Andrés Torres', 'andres@correo.pe', '+51 944 333 444', 'Perú', 'Av. Grau 320', 'Arequipa'],
  ['Daniela Vega', 'daniela@correo.ec', '+593 99 123 4567', 'Ecuador', 'Av. Amazonas 900', 'Quito'],
  ['Ricardo Salas', 'ricardo@correo.bo', '+591 7 123 4567', 'Bolivia', 'Av. Arce 2500', 'La Paz'],
  ['Paula Núñez', 'paula@correo.uy', '+598 99 123 456', 'Uruguay', 'Av. 18 de Julio 1300', 'Montevideo'],
  ['Tomás Herrera', 'tomas@correo.py', '+595 981 123 456', 'Paraguay', 'Av. Mcal. López 1500', 'Asunción'],
  ['Gabriela Ríos', 'gabriela@correo.pe', '+51 933 777 888', 'Perú', 'Av. Benavides 3200', 'Lima'],
  ['Martín Castro', 'martin@correo.co', '+57 315 222 3344', 'Colombia', 'Carrera 7 #45-10', 'Medellín'],
  ['Elena Paredes', 'elena@correo.mx', '+52 33 1234 5678', 'México', 'Av. Chapultepec 480', 'Guadalajara'],
  ['Diego Morales', 'diego@correo.cl', '+56 9 2345 6789', 'Chile', 'Av. Libertad 800', 'Viña del Mar'],
]
export const customers = reactive<Customer[]>(base.map(([name, email, phone, country, street, city], i) => ({
  id: 879861 + i * 1137,
  name,
  email,
  phone,
  avatar: i % 4 === 3 ? undefined : avatars[i % avatars.length],
  country,
  address: { line1: street, line2: i % 2 ? `Dpto. ${100 + i * 3}` : '', city, region: city, zip: String(15000 + i * 113), country },
  status: i % 7 === 5 ? 'Suspendido' : i % 5 === 4 ? 'Inactivo' : 'Activo',
  joined: new Date(Date.now() - (60 + i * 37) * 864e5).toISOString().slice(0, 10),
})))
export const customerOf = (id: number) => customers.find(c => c.id === id)
export const initials = (n: string) => n.split(' ').map(w => w[0]).slice(0, 2).join('')
