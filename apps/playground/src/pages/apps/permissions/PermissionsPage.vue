<script setup lang="ts">
import { ref } from 'vue'
import { permissionColors, permissionsList, type Permission } from '@/data/roles'
import PermissionDialog from './PermissionDialog.vue'

const search = ref('')
const headers = [
  { title: 'Nombre', key: 'name' },
  { title: 'Asignado a', key: 'assignedTo', sortable: false },
  { title: 'Fecha de creación', key: 'createdAt' },
  { title: 'Acciones', key: 'actions', sortable: false, align: 'center' as const },
]

const dialog = ref(false)
const editing = ref<Permission | null>(null)
const toDelete = ref<Permission | null>(null)
const snackbar = ref({ show: false, text: '' })

function open(p: Permission | null) {
  editing.value = p
  dialog.value = true
}
function save({ name }: { name: string; core: boolean }) {
  if (editing.value) editing.value.name = name
  else {
    const now = new Date().toLocaleString('es', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' })
    permissionsList.unshift({ id: Math.max(0, ...permissionsList.map(p => p.id)) + 1, name, assignedTo: ['Administrador'], createdAt: now })
  }
  snackbar.value = { show: true, text: editing.value ? 'Permiso actualizado' : 'Permiso creado' }
}
function remove() {
  const i = permissionsList.findIndex(p => p.id === toDelete.value?.id)
  if (i >= 0) permissionsList.splice(i, 1)
  snackbar.value = { show: true, text: 'Permiso eliminado' }
  toDelete.value = null
}
</script>

<template>
  <h4 class="text-h4 mb-1">Lista de permisos</h4>
  <p class="mb-6">
    Cada categoría (Básico, Profesional y Empresa) incluye cuatro roles predefinidos: Administrador,
    Gerente, Usuarios y Usuario restringido.
  </p>

  <VCard>
    <VCardText class="d-flex flex-wrap align-center ga-4">
      <ZTextField v-model="search" placeholder="Buscar permiso" density="compact" prepend-inner-icon="search" clearable style="max-inline-size: 260px;" />
      <VSpacer />
      <VBtn prepend-icon="plus" @click="open(null)">Agregar permiso</VBtn>
    </VCardText>

    <VDataTable :headers="headers" :items="permissionsList" :search="search" :items-per-page="10" class="text-no-wrap" hover>
      <template #item.name="{ item }">
        <span class="text-high-emphasis">{{ item.name }}</span>
      </template>
      <template #item.assignedTo="{ item }">
        <div class="d-flex flex-wrap ga-2 py-2">
          <VChip v-for="r in item.assignedTo" :key="r" size="small" variant="tonal" :color="permissionColors[r] ?? 'secondary'">{{ r }}</VChip>
        </div>
      </template>
      <template #item.actions="{ item }">
        <VBtn icon="pencil" size="small" variant="text" color="default" aria-label="Editar" @click="open(item)" />
        <ZMoreMenu :items="[{ title: 'Eliminar', value: 'delete' }]" @select="toDelete = item" />
      </template>
    </VDataTable>
  </VCard>

  <PermissionDialog v-model="dialog" :permission="editing" @save="save" />

  <ZDialog :model-value="!!toDelete" title="Eliminar permiso" size="sm" @update:model-value="toDelete = null">
    ¿Seguro que deseas eliminar el permiso <strong>{{ toDelete?.name }}</strong>?
    <template #actions="{ close }">
      <VBtn variant="outlined" color="secondary" @click="close">Cancelar</VBtn>
      <VBtn color="error" @click="remove">Eliminar</VBtn>
    </template>
  </ZDialog>

  <VSnackbar v-model="snackbar.show" :timeout="2500">{{ snackbar.text }}</VSnackbar>
</template>
