/** Datos de ejemplo de la página Perfil de usuario (inventados). */
const avatars = Object.values(import.meta.glob<string>('@/assets/images/avatars/*.svg', { eager: true, import: 'default' }))
export const avatar = (i: number) => avatars[i % avatars.length]!
const group = (start: number, n: number) => Array.from({ length: n }, (_, i) => ({ image: avatar(start + i) }))

export const profileHeader = {
  name: 'Pablo Herrera',
  role: 'Diseñador UX',
  location: 'Lima, Perú',
  joined: 'Se unió en abril 2024',
  avatar: avatar(0),
}

export const about = [
  { icon: 'user', label: 'Nombre completo', value: 'Pablo Herrera' },
  { icon: 'check', label: 'Estado', value: 'Activo' },
  { icon: 'crown', label: 'Rol', value: 'Desarrollador' },
  { icon: 'flag', label: 'País', value: 'Perú' },
  { icon: 'languages', label: 'Idiomas', value: 'Español, inglés' },
]
export const contacts = [
  { icon: 'phone', label: 'Teléfono', value: '(51) 987 654 321' },
  { icon: 'message-circle', label: 'Chat', value: 'pablo.herrera' },
  { icon: 'mail', label: 'Correo', value: 'pablo@zeros.dev' },
]
export const aboutTeams = [
  { name: 'Desarrollo backend', members: 126 },
  { name: 'Desarrollo frontend', members: 98 },
]
export const overview = [
  { icon: 'check', label: 'Tareas completadas', value: '13,5 mil' },
  { icon: 'users', label: 'Conexiones', value: '897' },
  { icon: 'layout-grid', label: 'Proyectos completados', value: '146' },
]

export const timeline = [
  { color: 'primary', title: 'Se pagaron 12 facturas', time: 'hace 12 min', text: 'Se registró el pago de 12 facturas pendientes del cliente.', file: 'facturas.pdf' },
  { color: 'success', title: 'Reunión con el cliente', time: 'hace 45 min', text: 'Revisión del proyecto con el cliente a las 10:00 a. m.', person: { name: 'Lucía Rojas', role: 'Gerente de proyecto', avatar: avatar(3) } },
  { color: 'info', title: 'Nuevo proyecto creado', time: 'hace 2 días', text: 'Se agregaron 6 integrantes al equipo del proyecto.', team: group(1, 6) },
  { color: 'warning', title: 'Diseño aprobado', time: 'hace 5 días', text: 'El cliente aprobó la propuesta de diseño de la aplicación móvil.' },
]

export const connections = [
  { name: 'Ana Torres', count: 45, avatar: avatar(1), connected: false },
  { name: 'Mateo Díaz', count: 1320, avatar: avatar(2), connected: true },
  { name: 'Sofía Ortiz', count: 125, avatar: avatar(3), connected: true },
  { name: 'Jorge Flores', count: 456, avatar: avatar(4), connected: false },
  { name: 'Valeria Mendoza', count: 1200, avatar: avatar(5), connected: false },
]
export const teamsMini = [
  { name: 'Desarrollo frontend', members: 72, icon: 'code', color: 'primary', tag: 'Desarrollo' },
  { name: 'Soporte', members: 122, icon: 'message-square', color: 'error', tag: 'Soporte' },
  { name: 'Diseño de interfaz', members: 7, icon: 'palette', color: 'info', tag: 'Diseño' },
  { name: 'Desarrollo móvil', members: 289, icon: 'smartphone', color: 'success', tag: 'Desarrollo' },
  { name: 'Marketing digital', members: 24, icon: 'trending-up', color: 'warning', tag: 'Marketing' },
]

export interface ProjectRow { id: number; name: string; date: string; icon: string; color: string; leader: string; team: { image: string }[]; progress: number }
export const projectRows: ProjectRow[] = [
  { id: 1, name: 'Portal de clientes', date: '9 may 2026', icon: 'globe', color: 'primary', leader: 'Ana Torres', team: group(0, 4), progress: 78 },
  { id: 2, name: 'App de inventario', date: '17 ene 2026', icon: 'smartphone', color: 'success', leader: 'Mateo Díaz', team: group(2, 3), progress: 18 },
  { id: 3, name: 'Panel de reportes', date: '3 mar 2026', icon: 'chart-column', color: 'info', leader: 'Sofía Ortiz', team: group(4, 5), progress: 62 },
  { id: 4, name: 'Tienda en línea', date: '12 feb 2026', icon: 'shopping-cart', color: 'warning', leader: 'Jorge Flores', team: group(1, 2), progress: 8 },
  { id: 5, name: 'Migración a la nube', date: '28 jun 2026', icon: 'cloud', color: 'error', leader: 'Valeria Mendoza', team: group(3, 4), progress: 49 },
  { id: 6, name: 'Rediseño de marca', date: '15 ago 2026', icon: 'palette', color: 'secondary', leader: 'Luis Cruz', team: group(5, 3), progress: 92 },
  { id: 7, name: 'API de pagos', date: '2 oct 2026', icon: 'database', color: 'primary', leader: 'Camila Ramírez', team: group(6, 4), progress: 35 },
]

export const teams = [
  { name: 'Desarrollo frontend', icon: 'code', color: 'primary', text: 'Construimos interfaces rápidas y accesibles con Vue y TypeScript.', members: group(0, 7), tags: [['Vue', 'success'], ['TypeScript', 'info']] },
  { name: 'Diseño de producto', icon: 'palette', color: 'info', text: 'Investigación con usuarios, prototipos y sistemas de diseño.', members: group(2, 5), tags: [['UX', 'primary'], ['Prototipos', 'warning']] },
  { name: 'Infraestructura', icon: 'server', color: 'error', text: 'Servidores, despliegues continuos y monitoreo de servicios.', members: group(4, 9), tags: [['Nube', 'info'], ['Seguridad', 'error']] },
  { name: 'Desarrollo móvil', icon: 'smartphone', color: 'success', text: 'Aplicaciones móviles híbridas para clientes y operaciones.', members: group(1, 4), tags: [['Android', 'success'], ['iOS', 'secondary']] },
  { name: 'Datos y reportes', icon: 'chart-column', color: 'warning', text: 'Modelos de datos, tableros e indicadores para la gerencia.', members: group(3, 6), tags: [['SQL', 'warning'], ['Tableros', 'primary']] },
  { name: 'Soporte al cliente', icon: 'message-square', color: 'secondary', text: 'Atención de incidencias y acompañamiento a nuevos clientes.', members: group(5, 8), tags: [['Atención', 'info'], ['Capacitación', 'success']] },
]

export const projects = [
  { name: 'Portal de clientes', client: 'Inmobiliaria Andina', icon: 'globe', color: 'primary', budget: '$18,2 mil', spent: '$12,4 mil', start: '14/01/2026', deadline: '28/02/2026', text: 'Portal web para que los clientes revisen contratos, pagos y documentos.', hours: '380/500 h', daysLeft: 28, tasks: [290, 344], team: group(0, 5), comments: 15 },
  { name: 'App de inventario', client: 'Ferretería del Centro', icon: 'smartphone', color: 'success', budget: '$52,7 mil', spent: '$28,2 mil', start: '10/02/2026', deadline: '05/05/2026', text: 'Control de stock con lector de códigos y alertas de reposición.', hours: '98/135 h', daysLeft: 15, tasks: [12, 90], team: group(2, 3), comments: 236 },
  { name: 'Panel de reportes', client: 'Distribuidora Sur', icon: 'chart-column', color: 'info', budget: '$29,9 mil', spent: '$1,8 mil', start: '03/03/2026', deadline: '19/04/2026', text: 'Indicadores de ventas y cobranzas actualizados en tiempo real.', hours: '880/1200 h', daysLeft: 45, tasks: [180, 300], team: group(4, 6), comments: 98 },
  { name: 'Tienda en línea', client: 'Moda Nativa', icon: 'shopping-cart', color: 'warning', budget: '$9,8 mil', spent: '$7,1 mil', start: '22/04/2026', deadline: '30/06/2026', text: 'Catálogo, carrito y pagos para la venta de prendas por internet.', hours: '1,2 mil/1,6 mil h', daysLeft: 6, tasks: [20, 160], team: group(1, 4), comments: 43 },
  { name: 'Migración a la nube', client: 'Clínica San Martín', icon: 'cloud', color: 'error', budget: '$86,4 mil', spent: '$41,3 mil', start: '05/05/2026', deadline: '15/09/2026', text: 'Traslado de los servidores locales a una infraestructura en la nube.', hours: '540/900 h', daysLeft: 62, tasks: [98, 135], team: group(3, 7), comments: 120 },
  { name: 'Rediseño de marca', client: 'Café Altura', icon: 'palette', color: 'secondary', budget: '$6,5 mil', spent: '$5,9 mil', start: '01/07/2026', deadline: '20/08/2026', text: 'Nueva identidad visual, empaques y guía de estilo de la marca.', hours: '210/240 h', daysLeft: 3, tasks: [70, 76], team: group(5, 3), comments: 27 },
]

export const people = [
  { name: 'Ana Torres', role: 'Desarrolladora web', avatar: avatar(1), tags: [['Vue', 'primary'], ['Node', 'success']], stats: [18, 834, 129], connected: true },
  { name: 'Mateo Díaz', role: 'Diseñador UI', avatar: avatar(2), tags: [['Interfaces', 'info'], ['Prototipos', 'warning']], stats: [112, 23, 1200], connected: false },
  { name: 'Sofía Ortiz', role: 'Gerente de proyecto', avatar: avatar(3), tags: [['Scrum', 'secondary'], ['Gestión', 'error']], stats: [32, 1100, 345], connected: true },
  { name: 'Jorge Flores', role: 'Ingeniero de datos', avatar: avatar(4), tags: [['SQL', 'warning'], ['Python', 'info']], stats: [46, 270, 524], connected: false },
  { name: 'Valeria Mendoza', role: 'Analista QA', avatar: avatar(5), tags: [['Pruebas', 'success'], ['Automatización', 'primary']], stats: [24, 615, 98], connected: false },
  { name: 'Luis Cruz', role: 'Desarrollador móvil', avatar: avatar(6), tags: [['Android', 'success'], ['iOS', 'secondary']], stats: [57, 402, 870], connected: true },
]
