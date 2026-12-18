<script setup lang="ts">
const images = Object.values(
  import.meta.glob<string>('@/assets/images/avatars/*.svg', { eager: true, import: 'default' }),
)

const headers = [
  { title: 'Usuario', key: 'name' },
  { title: 'Correo', key: 'email' },
  { title: 'Rol', key: 'role' },
  { title: 'Estado', key: 'status' },
]

const roles: Record<string, { icon: string; color: string }> = {
  Administrador: { icon: 'shield-check', color: 'error' },
  Editor: { icon: 'pencil', color: 'info' },
  Autor: { icon: 'pen-tool', color: 'warning' },
  Suscriptor: { icon: 'user', color: 'success' },
  Mantenimiento: { icon: 'wrench', color: 'primary' },
}
const statuses: Record<string, string> = { Activo: 'success', Pendiente: 'warning', Inactivo: 'secondary' }

const users = [
  { name: 'Ana Torres', user: 'anatorres', email: 'ana.torres@zeros.dev', role: 'Administrador', status: 'Activo' },
  { name: 'Luis Ramírez', user: 'lramirez', email: 'luis.ramirez@zeros.dev', role: 'Editor', status: 'Activo' },
  { name: 'Jorge Díaz', user: 'jdiaz', email: 'jorge.diaz@zeros.dev', role: 'Autor', status: 'Pendiente' },
  { name: 'Camila Rojas', user: 'camirojas', email: 'camila.rojas@zeros.dev', role: 'Suscriptor', status: 'Inactivo' },
  { name: 'Andrés Vega', user: 'avega', email: 'andres.vega@zeros.dev', role: 'Mantenimiento', status: 'Activo' },
  { name: 'Sofía Paredes', user: 'sparedes', email: 'sofia.paredes@zeros.dev', role: 'Editor', status: 'Pendiente' },
  { name: 'Mateo Ríos', user: 'mrios', email: 'mateo.rios@zeros.dev', role: 'Suscriptor', status: 'Activo' },
  { name: 'Valeria Cruz', user: 'vcruz', email: 'valeria.cruz@zeros.dev', role: 'Autor', status: 'Inactivo' },
].map((u, i) => ({ ...u, avatar: images[i % images.length] }))
</script>

<template>
  <VCard class="h-100">
    <VDataTable :headers="headers" :items="users" :items-per-page="5" class="crm-users text-no-wrap" hover>
      <template #item.name="{ item }">
        <div class="d-flex align-center ga-3 py-2">
          <VAvatar :image="item.avatar" size="34" />
          <div>
            <div class="text-high-emphasis font-weight-medium">{{ item.name }}</div>
            <div class="text-body-2">@{{ item.user }}</div>
          </div>
        </div>
      </template>
      <template #item.role="{ item }">
        <div class="d-flex align-center ga-2">
          <VIcon :icon="roles[item.role]!.icon" :color="roles[item.role]!.color" size="20" />
          <span class="text-high-emphasis">{{ item.role }}</span>
        </div>
      </template>
      <template #item.status="{ item }">
        <VChip size="small" variant="tonal" :color="statuses[item.status]">{{ item.status }}</VChip>
      </template>
    </VDataTable>
  </VCard>
</template>
