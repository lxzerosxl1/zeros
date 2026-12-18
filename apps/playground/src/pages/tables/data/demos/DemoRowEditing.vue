<script setup lang="ts">
import { ref } from 'vue'
import { emailValidator, requiredValidator } from '@zeros/ui'
import { type Employee, employees, initialsOf, money, statusMeta } from '@/data/employees'

// Copia local para poder editar/eliminar sin tocar los datos de las otras demos
const rows = ref<Employee[]>(employees.slice(0, 20).map(e => ({ ...e })))
const headers = [
  { title: 'Nombre', key: 'fullName' },
  { title: 'Correo', key: 'email' },
  { title: 'Sueldo', key: 'salary' },
  { title: 'Edad', key: 'age' },
  { title: 'Estado', key: 'status' },
  { title: 'Acciones', key: 'actions', sortable: false, align: 'center' as const },
]
const statusItems = Object.entries(statusMeta).map(([value, s]) => ({ value: Number(value), title: s.text }))

const editDialog = ref(false)
const deleteDialog = ref(false)
const formRef = ref()
const draft = ref<Employee | null>(null)
const toDelete = ref<Employee | null>(null)

function edit(item: Employee) {
  draft.value = { ...item }
  editDialog.value = true
}
async function save() {
  const { valid } = await formRef.value.validate()
  if (!valid || !draft.value) return
  const i = rows.value.findIndex(r => r.id === draft.value!.id)
  rows.value[i] = { ...draft.value, salary: Number(draft.value.salary), age: Number(draft.value.age) }
  editDialog.value = false
}
function askDelete(item: Employee) {
  toDelete.value = item
  deleteDialog.value = true
}
function confirmDelete() {
  rows.value = rows.value.filter(r => r.id !== toDelete.value?.id)
  deleteDialog.value = false
}
</script>

<template>
  <VDataTable :headers="headers" :items="rows" :items-per-page="5" class="text-no-wrap">
    <template #item.fullName="{ item }">
      <div class="d-flex align-center ga-3 py-1">
        <VAvatar size="34" color="primary" variant="tonal" :image="item.avatar" :text="item.avatar ? undefined : initialsOf(item.fullName)" />
        <div>
          <div class="text-high-emphasis font-weight-medium">{{ item.fullName }}</div>
          <div class="text-body-2">{{ item.post }}</div>
        </div>
      </div>
    </template>
    <template #item.salary="{ item }">{{ money(item.salary) }}</template>
    <template #item.status="{ item }">
      <VChip size="small" variant="tonal" :color="statusMeta[item.status].color">{{ statusMeta[item.status].text }}</VChip>
    </template>
    <template #item.actions="{ item }">
      <VBtn icon variant="text" size="small" color="default" aria-label="Editar" @click="edit(item)"><VIcon icon="pencil" size="20" /></VBtn>
      <VBtn icon variant="text" size="small" color="default" aria-label="Eliminar" @click="askDelete(item)"><VIcon icon="trash" size="20" /></VBtn>
    </template>
  </VDataTable>

  <ZDialog v-model="editDialog" title="Editar empleado" size="md">
    <VForm v-if="draft" ref="formRef" @submit.prevent="save">
      <VRow>
        <VCol cols="12" sm="6"><ZTextField v-model="draft.fullName" label="Nombre" :rules="[requiredValidator]" /></VCol>
        <VCol cols="12" sm="6"><ZTextField v-model="draft.post" label="Puesto" :rules="[requiredValidator]" /></VCol>
        <VCol cols="12"><ZTextField v-model="draft.email" label="Correo" :rules="[requiredValidator, emailValidator]" /></VCol>
        <VCol cols="12" sm="4"><ZTextField v-model="draft.salary" label="Sueldo" type="number" prefix="$" :rules="[requiredValidator]" /></VCol>
        <VCol cols="12" sm="3"><ZTextField v-model="draft.age" label="Edad" type="number" :rules="[requiredValidator]" /></VCol>
        <VCol cols="12" sm="5"><ZSelect v-model="draft.status" :items="statusItems" label="Estado" /></VCol>
      </VRow>
    </VForm>
    <template #actions="{ close }">
      <VBtn variant="outlined" color="secondary" @click="close">Cancelar</VBtn>
      <VBtn @click="save">Guardar</VBtn>
    </template>
  </ZDialog>

  <ZDialog v-model="deleteDialog" title="Eliminar empleado" size="sm">
    ¿Seguro que deseas eliminar a <strong>{{ toDelete?.fullName }}</strong>?
    <template #actions="{ close }">
      <VBtn variant="outlined" color="secondary" @click="close">Cancelar</VBtn>
      <VBtn color="error" @click="confirmDelete">Eliminar</VBtn>
    </template>
  </ZDialog>
</template>
