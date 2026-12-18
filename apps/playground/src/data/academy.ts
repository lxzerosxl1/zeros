import { reactive } from 'vue'

const avatars = Object.values(import.meta.glob<string>('@/assets/images/avatars/*.svg', { eager: true, import: 'default' }))
const covers = import.meta.glob<string>('@/assets/images/academy/cover-*.svg', { eager: true, import: 'default' })
const cover = (name: string) => Object.entries(covers).find(([k]) => k.includes(`cover-${name}.`))![1]

export const categories = [
  { value: 'web', title: 'Desarrollo web', color: 'primary' },
  { value: 'ui', title: 'UI/UX', color: 'secondary' },
  { value: 'music', title: 'Música', color: 'warning' },
  { value: 'seo', title: 'SEO', color: 'success' },
  { value: 'art', title: 'Arte', color: 'error' },
  { value: 'photo', title: 'Fotografía', color: 'info' },
] as const
export type CourseCategory = typeof categories[number]['value']
export const categoryMeta = (v: CourseCategory) => categories.find(c => c.value === v)!

export const instructors = [
  { id: 1, name: 'Lucía Rojas', role: 'Diseño UI/UX', avatar: avatars[0], courses: 33 },
  { id: 2, name: 'Mateo Díaz', role: 'Desarrollo web', avatar: avatars[1], courses: 52 },
  { id: 3, name: 'Valeria Mendoza', role: 'Marketing digital', avatar: avatars[2], courses: 12 },
  { id: 4, name: 'Jorge Flores', role: 'Música', avatar: avatars[3], courses: 8 },
]

export interface Course {
  id: number
  title: string
  category: CourseCategory
  instructorId: number
  description: string
  rating: number
  reviews: number
  hours: number
  lessons: number
  completed: number
  image: string
}

export const courses = reactive<Course[]>([
  { id: 1, title: 'Fundamentos de diseño UI/UX', category: 'ui', instructorId: 1, description: 'Aprende a diseñar interfaces claras: jerarquía visual, color, tipografía y prototipos.', rating: 4.8, reviews: 1240, hours: 19, lessons: 50, completed: 25, image: cover('ui') },
  { id: 2, title: 'Vue 3 desde cero', category: 'web', instructorId: 2, description: 'Componentes, reactividad, Composition API y buenas prácticas para proyectos reales.', rating: 4.9, reviews: 2310, hours: 24, lessons: 60, completed: 60, image: cover('web') },
  { id: 3, title: 'Tu primera clase de canto', category: 'music', instructorId: 4, description: 'Respiración, afinación y ejercicios diarios para cantar con seguridad.', rating: 4.5, reviews: 640, hours: 8, lessons: 20, completed: 4, image: cover('music') },
  { id: 4, title: 'SEO para tiendas en línea', category: 'seo', instructorId: 3, description: 'Mejora el posicionamiento de tu tienda con palabras clave, contenido y métricas.', rating: 4.6, reviews: 980, hours: 12, lessons: 36, completed: 30, image: cover('seo') },
  { id: 5, title: 'Pintura digital para principiantes', category: 'art', instructorId: 1, description: 'Pinceles, capas y luz: crea tus primeras ilustraciones digitales.', rating: 4.7, reviews: 530, hours: 15, lessons: 42, completed: 0, image: cover('art') },
  { id: 6, title: 'Fotografía con tu celular', category: 'photo', instructorId: 3, description: 'Composición, luz natural y edición rápida para fotos que destacan.', rating: 4.4, reviews: 870, hours: 6, lessons: 18, completed: 18, image: cover('photo') },
  { id: 7, title: 'TypeScript práctico', category: 'web', instructorId: 2, description: 'Tipos, genéricos y patrones para escribir código más seguro.', rating: 4.8, reviews: 1500, hours: 14, lessons: 40, completed: 12, image: cover('web') },
  { id: 8, title: 'Sistemas de diseño', category: 'ui', instructorId: 1, description: 'Crea y mantén un sistema de diseño con componentes reutilizables.', rating: 4.9, reviews: 760, hours: 10, lessons: 28, completed: 9, image: cover('ui') },
  { id: 9, title: 'Guitarra para principiantes', category: 'music', instructorId: 4, description: 'Acordes básicos, ritmo y tus primeras canciones completas.', rating: 4.6, reviews: 1120, hours: 11, lessons: 32, completed: 0, image: cover('music') },
  { id: 10, title: 'Analítica web con métricas clave', category: 'seo', instructorId: 3, description: 'Interpreta visitas, conversiones y embudos para tomar mejores decisiones.', rating: 4.3, reviews: 410, hours: 9, lessons: 24, completed: 20, image: cover('seo') },
])
export const instructorOf = (id: number) => instructors.find(i => i.id === id)!

/** Contenido del curso de la página de detalle. */
export interface Lesson { title: string; minutes: number; done: boolean }
export interface Section { title: string; lessons: Lesson[] }
export const courseSections = reactive<Section[]>([
  { title: 'Primeros pasos', lessons: [
    { title: 'Bienvenida al curso', minutes: 2, done: true },
    { title: '¿Qué es el diseño UI/UX?', minutes: 5, done: true },
    { title: 'Herramientas que usaremos', minutes: 4, done: true },
    { title: 'Tu primer boceto', minutes: 6, done: false },
  ] },
  { title: 'Principios visuales', lessons: [
    { title: 'Jerarquía visual', minutes: 8, done: false },
    { title: 'Color y contraste', minutes: 10, done: false },
    { title: 'Tipografía legible', minutes: 7, done: false },
  ] },
  { title: 'Experiencia de usuario', lessons: [
    { title: 'Investigación con usuarios', minutes: 12, done: false },
    { title: 'Flujos y arquitectura de información', minutes: 9, done: false },
    { title: 'Pruebas de usabilidad', minutes: 11, done: false },
  ] },
  { title: 'Prototipos', lessons: [
    { title: 'Prototipos de baja fidelidad', minutes: 6, done: false },
    { title: 'Prototipos interactivos', minutes: 14, done: false },
    { title: 'Presentar tu trabajo', minutes: 5, done: false },
  ] },
])
