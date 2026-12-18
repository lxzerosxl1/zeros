/** 100 empleados de ejemplo (inventados) para las demos de tablas. */
const avatars = Object.values(import.meta.glob<string>('@/assets/images/avatars/*.svg', { eager: true, import: 'default' }))

export interface Employee {
  id: number
  fullName: string
  post: string
  email: string
  city: string
  startDate: string // dd/mm/aaaa
  salary: number
  age: number
  experience: string
  status: 1 | 2 | 3 | 4 | 5
  avatar?: string
}

export const statusMeta: Record<Employee['status'], { text: string; color: string }> = {
  1: { text: 'Activo', color: 'primary' },
  2: { text: 'Profesional', color: 'success' },
  3: { text: 'Rechazado', color: 'error' },
  4: { text: 'Renunció', color: 'warning' },
  5: { text: 'Postulante', color: 'info' },
}

const first = ['Ana', 'Luis', 'Jorge', 'Camila', 'Andrés', 'Sofía', 'Mateo', 'Valeria', 'Diego', 'Lucía', 'Pedro', 'Daniela', 'Tomás', 'Isabel', 'Martín', 'Carla', 'Felipe', 'Gabriela', 'Hugo', 'Elena']
const last = ['Torres', 'Ramírez', 'Díaz', 'Rojas', 'Vega', 'Paredes', 'Ríos', 'Cruz', 'Salas', 'Mendoza', 'Castro', 'Herrera', 'Navarro', 'Guzmán', 'Flores']
const posts = ['Asistente de RR. HH.', 'Ingeniera de software', 'Especialista ambiental', 'Representante de ventas', 'Operario', 'Analista contable', 'Diseñador gráfico', 'Jefa de proyectos', 'Soporte técnico', 'Abogado corporativo']
const cities = ['Lima', 'Arequipa', 'Cusco', 'Bogotá', 'Medellín', 'Quito', 'Santiago', 'Guadalajara']

// Generador determinista: los datos son siempre los mismos
let seed = 7
const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280)
const pick = <T,>(a: T[]) => a[Math.floor(rnd() * a.length)]!

const strip = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

export const employees: Employee[] = Array.from({ length: 100 }, (_, i) => {
  const f = pick(first)
  const l = pick(last)
  const years = Math.floor(rnd() * 12)
  const d = new Date(2014 + Math.floor(rnd() * 12), Math.floor(rnd() * 12), 1 + Math.floor(rnd() * 28))
  return {
    id: i + 1,
    fullName: `${f} ${l}`,
    post: pick(posts),
    email: `${strip(f)}.${strip(l)}${i + 1}@correo.dev`,
    city: pick(cities),
    startDate: d.toLocaleDateString('es', { day: '2-digit', month: '2-digit', year: 'numeric' }),
    salary: Math.round((1800 + rnd() * 6200) * 100) / 100,
    age: 21 + Math.floor(rnd() * 40),
    experience: years === 1 ? '1 año' : `${years} años`,
    status: (1 + Math.floor(rnd() * 5)) as Employee['status'],
    avatar: rnd() > 0.45 ? pick(avatars) : undefined,
  }
})

export const initialsOf = (name: string) => name.split(' ').map(p => p[0]).join('').slice(0, 2).toUpperCase()
export const money = (n: number) => `$${n.toLocaleString('es', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
