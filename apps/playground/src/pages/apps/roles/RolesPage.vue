<script setup lang="ts">
import { computed, ref } from 'vue'
import character from '@/assets/images/cards/character-3.svg'
import { rolesList, type Role } from '@/data/roles'
import { initials, roleMeta, statusColor, users, type UserRole } from '@/data/users'
import RoleDialog from './RoleDialog.vue'

const avatars = Object.values(import.meta.glob<string>('@/assets/images/avatars/*.svg', { eager: true, import: 'default' }))
const groupFor = (r: Role) => Array.from({ length: r.users }, (_, i) => ({ image: avatars[(r.id + i) % avatars.length] }))

// Diálogo crear / editar
const dialog = ref(false)
const editing = ref<Role | null>(null)
function openRole(role: Role | null) {
  editing.value = role
  dialog.value = true
}
function saveRole(data: Pick<Role, 'name' | 'permissions'>) {
  if (editing.value) Object.assign(editing.value, data)
  else rolesList.push({ id: Math.max(...rolesList.map(r => r.id)) + 1, users: 0, ...data })
  snackbar.value = { show: true, text: editing.value ? 'Rol actualizado' : 'Rol creado' }
}
function duplicate(role: Role) {
  rolesList.push({ ...JSON.parse(JSON.stringify(role)), id: Math.max(...rolesList.map(r => r.id)) + 1, name: `${role.name} (copia)`, users: 0 })
  snackbar.value = { show: true, text: `Se duplicó el rol ${role.name}` }
}
const snackbar = ref({ show: false, text: '' })

// Tabla de usuarios con su rol
const search = ref('')
const roleFilter = ref<UserRole | null>(null)
const tableUsers = computed(() => users.filter(u => !roleFilter.value || u.role === roleFilter.value))
const headers = [
  { title: 'Usuario', key: 'fullName' },
  { title: 'Rol', key: 'role' },
  { title: 'Plan', key: 'plan' },
  { title: 'Estado', key: 'status' },
  { title: 'Acciones', key: 'actions', sortable: false, align: 'center' as const },
]
</script>

<template>
  <h4 class="text-h4 mb-1">Lista de roles</h4>
  <p class="mb-6">
    Un rol da acceso a menús y funciones predefinidas; según el rol asignado, cada persona puede acceder
    solo a lo que necesita.
  </p>

  <VRow>
    <VCol v-for="role in rolesList" :key="role.id" cols="12" sm="6" lg="4">
      <VCard class="h-100">
        <VCardText class="d-flex align-center pb-4">
          <span>Total {{ role.users }} usuarios</span>
          <VSpacer />
          <ZAvatarGroup :items="groupFor(role)" :max="4" size="38" :tooltip="false" />
        </VCardText>
        <VCardText class="d-flex align-end">
          <div>
            <h5 class="text-h5 mb-1">{{ role.name }}</h5>
            <a href="#" class="z-link text-primary text-body-1" @click.prevent="openRole(role)">Editar rol</a>
          </div>
          <VSpacer />
          <VBtn icon="copy" variant="text" size="small" color="default" aria-label="Duplicar rol" @click="duplicate(role)">
            <VIcon icon="copy" />
            <VTooltip activator="parent">Duplicar rol</VTooltip>
          </VBtn>
        </VCardText>
      </VCard>
    </VCol>

    <VCol cols="12" sm="6" lg="4">
      <VCard class="h-100 z-add-role">
        <VRow no-gutters class="h-100">
          <VCol cols="5" class="d-flex align-end justify-center">
            <img :src="character" alt="" class="z-add-role__img">
          </VCol>
          <VCol cols="7">
            <VCardText class="d-flex flex-column align-end justify-center h-100 text-end ga-3">
              <VBtn size="small" @click="openRole(null)">Agregar rol</VBtn>
              <span>Agrega un rol nuevo si aún no existe.</span>
            </VCardText>
          </VCol>
        </VRow>
      </VCard>
    </VCol>

    <VCol cols="12" class="mt-4">
      <h4 class="text-h4 mb-1">Usuarios y sus roles</h4>
      <p class="mb-0">Todas las cuentas de tu empresa con el rol que tienen asignado.</p>
    </VCol>

    <VCol cols="12">
      <VCard>
        <VCardText class="d-flex flex-wrap align-center ga-4">
          <ZTextField v-model="search" placeholder="Buscar usuario" density="compact" prepend-inner-icon="search" clearable style="max-inline-size: 260px;" />
          <VSpacer />
          <ZSelect v-model="roleFilter" :items="Object.keys(roleMeta)" placeholder="Filtrar por rol" density="compact" clearable style="max-inline-size: 220px; min-inline-size: 180px;" />
        </VCardText>
        <VDataTable :headers="headers" :items="tableUsers" :search="search" :items-per-page="10" class="text-no-wrap" hover>
          <template #item.fullName="{ item }">
            <div class="d-flex align-center ga-3 py-2">
              <VAvatar size="34" :image="item.avatar" :color="roleMeta[item.role].color" variant="tonal" :text="item.avatar ? undefined : initials(item.fullName)" />
              <div>
                <RouterLink :to="`/apps/user/view/${item.id}`" class="text-high-emphasis font-weight-medium z-link">{{ item.fullName }}</RouterLink>
                <div class="text-body-2">@{{ item.username }}</div>
              </div>
            </div>
          </template>
          <template #item.role="{ item }">
            <div class="d-flex align-center ga-2">
              <VIcon :icon="roleMeta[item.role].icon" :color="roleMeta[item.role].color" size="20" />
              <span class="text-high-emphasis">{{ item.role }}</span>
            </div>
          </template>
          <template #item.status="{ item }">
            <VChip size="small" variant="tonal" :color="statusColor[item.status]">{{ item.status }}</VChip>
          </template>
          <template #item.actions="{ item }">
            <VBtn icon="eye" size="small" variant="text" color="default" :to="`/apps/user/view/${item.id}`" aria-label="Ver" />
            <ZMoreMenu :items="['Editar', 'Suspender']" />
          </template>
        </VDataTable>
      </VCard>
    </VCol>
  </VRow>

  <RoleDialog v-model="dialog" :role="editing" @save="saveRole" />
  <VSnackbar v-model="snackbar.show" :timeout="2500">{{ snackbar.text }}</VSnackbar>
</template>
