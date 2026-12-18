<script setup lang="ts">
import { computed, ref } from 'vue'
import { initials, nextUserId, plans, roleMeta, roles, statusColor, statuses, users, type User } from '@/data/users'
import AddUserDrawer from './AddUserDrawer.vue'

const stats = computed(() => [
  { title: 'Usuarios', value: users.length.toLocaleString('es'), change: 29, subtitle: 'Total de usuarios', icon: 'users', color: 'primary' },
  { title: 'Usuarios de pago', value: users.filter(u => u.plan !== 'Básico').length.toLocaleString('es'), change: 18, subtitle: 'Análisis de la semana', icon: 'user-plus', color: 'error' },
  { title: 'Usuarios activos', value: users.filter(u => u.status === 'Activo').length.toLocaleString('es'), change: -14, subtitle: 'Análisis de la semana', icon: 'user-check', color: 'success' },
  { title: 'Usuarios pendientes', value: users.filter(u => u.status === 'Pendiente').length.toLocaleString('es'), change: 42, subtitle: 'Análisis de la semana', icon: 'user-search', color: 'warning' },
])

// Filtros
const role = ref<string | null>(null)
const plan = ref<string | null>(null)
const status = ref<string | null>(null)
const search = ref('')
const perPage = ref(10)
const selected = ref<number[]>([])

const filtered = computed(() =>
  users.filter(u =>
    (!role.value || u.role === role.value)
    && (!plan.value || u.plan === plan.value)
    && (!status.value || u.status === status.value),
  ),
)

const headers = [
  { title: 'Usuario', key: 'fullName' },
  { title: 'Rol', key: 'role' },
  { title: 'Plan', key: 'plan' },
  { title: 'Facturación', key: 'billing' },
  { title: 'Estado', key: 'status' },
  { title: 'Acciones', key: 'actions', sortable: false, align: 'center' as const },
]

// Acciones
const drawer = ref(false)
const toDelete = ref<User | null>(null)
const snackbar = ref({ show: false, text: '' })

function addUser(data: Omit<User, 'id'>) {
  users.unshift({ ...data, id: nextUserId() })
  snackbar.value = { show: true, text: `Se agregó a ${data.fullName}` }
}

function confirmDelete() {
  if (!toDelete.value) return
  const i = users.findIndex(u => u.id === toDelete.value!.id)
  if (i >= 0) users.splice(i, 1)
  selected.value = selected.value.filter(id => id !== toDelete.value!.id)
  snackbar.value = { show: true, text: `Se eliminó a ${toDelete.value.fullName}` }
  toDelete.value = null
}

// Exporta la lista filtrada a CSV
function exportCsv() {
  const cols: (keyof User)[] = ['id', 'fullName', 'username', 'email', 'role', 'plan', 'billing', 'status', 'country']
  const rows = [cols.join(','), ...filtered.value.map(u => cols.map(c => `"${String(u[c] ?? '').replace(/"/g, '""')}"`).join(','))]
  const blob = new Blob([`﻿${rows.join('\n')}`], { type: 'text/csv;charset=utf-8' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = 'usuarios.csv'
  a.click()
  URL.revokeObjectURL(a.href)
}
</script>

<template>
  <VRow>
    <VCol v-for="s in stats" :key="s.title" cols="12" sm="6" md="3">
      <ZStatIconRight v-bind="s" />
    </VCol>

    <VCol cols="12">
      <VCard>
        <VCardItem><VCardTitle>Filtros</VCardTitle></VCardItem>
        <VCardText>
          <VRow>
            <VCol cols="12" sm="4"><ZSelect v-model="role" label="Rol" :items="roles" clearable placeholder="Selecciona un rol" /></VCol>
            <VCol cols="12" sm="4"><ZSelect v-model="plan" label="Plan" :items="plans" clearable placeholder="Selecciona un plan" /></VCol>
            <VCol cols="12" sm="4"><ZSelect v-model="status" label="Estado" :items="statuses" clearable placeholder="Selecciona un estado" /></VCol>
          </VRow>
        </VCardText>

        <VDivider />

        <VCardText class="d-flex flex-wrap align-center ga-4">
          <ZSelect v-model="perPage" :items="[10, 25, 50, 100]" density="compact" style="max-inline-size: 90px;" />
          <VSpacer />
          <ZTextField v-model="search" placeholder="Buscar usuario" density="compact" prepend-inner-icon="search" clearable style="max-inline-size: 240px; min-inline-size: 180px;" />
          <VBtn variant="outlined" color="secondary" prepend-icon="download" @click="exportCsv">Exportar</VBtn>
          <VBtn prepend-icon="plus" @click="drawer = true">Agregar usuario</VBtn>
        </VCardText>

        <VDataTable
          v-model="selected"
          v-model:items-per-page="perPage"
          :headers="headers"
          :items="filtered"
          :search="search"
          item-value="id"
          show-select
          class="text-no-wrap z-users-table"
          hover
        >
          <template #item.fullName="{ item }">
            <div class="d-flex align-center ga-3 py-2">
              <VAvatar size="34" :image="item.avatar" :color="item.avatar ? undefined : roleMeta[item.role].color" variant="tonal" :text="item.avatar ? undefined : initials(item.fullName)" />
              <div>
                <RouterLink :to="`/apps/user/view/${item.id}`" class="text-high-emphasis font-weight-medium z-link">{{ item.fullName }}</RouterLink>
                <div class="text-body-2">{{ item.email }}</div>
              </div>
            </div>
          </template>
          <template #item.role="{ item }">
            <div class="d-flex align-center ga-2">
              <VIcon :icon="roleMeta[item.role].icon" :color="roleMeta[item.role].color" size="20" />
              <span class="text-high-emphasis">{{ item.role }}</span>
            </div>
          </template>
          <template #item.plan="{ item }">
            <span class="text-high-emphasis font-weight-medium">{{ item.plan }}</span>
          </template>
          <template #item.status="{ item }">
            <VChip size="small" variant="tonal" :color="statusColor[item.status]">{{ item.status }}</VChip>
          </template>
          <template #item.actions="{ item }">
            <div class="d-flex justify-center">
              <VBtn icon="trash" size="small" variant="text" color="default" aria-label="Eliminar" @click="toDelete = item" />
              <VBtn icon="eye" size="small" variant="text" color="default" aria-label="Ver" :to="`/apps/user/view/${item.id}`" />
              <ZMoreMenu :items="['Descargar', 'Editar']" />
            </div>
          </template>
          <template #no-data>
            <div class="pa-6 text-disabled">No hay usuarios con esos filtros</div>
          </template>
        </VDataTable>
      </VCard>
    </VCol>
  </VRow>

  <AddUserDrawer v-model="drawer" @submit="addUser" />

  <ZDialog :model-value="!!toDelete" title="Eliminar usuario" size="sm" @update:model-value="toDelete = null">
    ¿Seguro que deseas eliminar a <strong>{{ toDelete?.fullName }}</strong>? Esta acción no se puede deshacer.
    <template #actions="{ close }">
      <VBtn variant="outlined" color="secondary" @click="close">Cancelar</VBtn>
      <VBtn color="error" @click="confirmDelete">Eliminar</VBtn>
    </template>
  </ZDialog>

  <VSnackbar v-model="snackbar.show" :timeout="2500">{{ snackbar.text }}</VSnackbar>
</template>
