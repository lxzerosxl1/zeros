<script setup lang="ts">
import { ref } from 'vue'
import { initials, roleMeta, statusColor, type User } from '@/data/users'
import EditUserDialog from '@/components/dialogs/EditUserDialog.vue'

const props = defineProps<{ user: User }>()

const kFormat = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(2)}k` : String(n))

// Editar (el diálogo trabaja sobre una copia)
const editOpen = ref(false)
const openEdit = () => (editOpen.value = true)

// Suspender
const suspendOpen = ref(false)
function suspend() {
  props.user.status = 'Inactivo'
  suspendOpen.value = false
}
</script>

<template>
  <VCard>
    <VCardText class="text-center pt-10">
      <VAvatar rounded size="120" :image="user.avatar" color="primary" variant="tonal" :text="user.avatar ? undefined : initials(user.fullName)" class="text-h3 mb-4" />
      <h5 class="text-h5 mb-2">{{ user.fullName }}</h5>
      <VChip size="small" :color="roleMeta[user.role].color" variant="tonal">{{ user.role }}</VChip>
    </VCardText>

    <VCardText class="d-flex justify-center flex-wrap ga-6">
      <div class="d-flex align-center ga-3">
        <VAvatar rounded size="40" color="primary" variant="tonal" icon="check" />
        <div class="text-start">
          <h5 class="text-h5">{{ kFormat(user.tasksDone) }}</h5>
          <span class="text-body-2">Tareas hechas</span>
        </div>
      </div>
      <div class="d-flex align-center ga-3">
        <VAvatar rounded size="40" color="primary" variant="tonal" icon="briefcase" />
        <div class="text-start">
          <h5 class="text-h5">{{ kFormat(user.projectsDone) }}</h5>
          <span class="text-body-2">Proyectos</span>
        </div>
      </div>
    </VCardText>

    <VCardText>
      <h6 class="text-h6 mb-3">Detalles</h6>
      <VDivider class="mb-4" />
      <VList class="py-0 z-detail-list">
        <VListItem><span class="text-high-emphasis font-weight-medium">Usuario:</span> @{{ user.username }}</VListItem>
        <VListItem><span class="text-high-emphasis font-weight-medium">Correo:</span> {{ user.email }}</VListItem>
        <VListItem>
          <span class="text-high-emphasis font-weight-medium">Estado:</span>
          <VChip size="small" variant="tonal" :color="statusColor[user.status]" class="ms-1">{{ user.status }}</VChip>
        </VListItem>
        <VListItem><span class="text-high-emphasis font-weight-medium">Rol:</span> {{ user.role }}</VListItem>
        <VListItem><span class="text-high-emphasis font-weight-medium">ID tributario:</span> {{ user.taxId }}</VListItem>
        <VListItem><span class="text-high-emphasis font-weight-medium">Teléfono:</span> {{ user.contact }}</VListItem>
        <VListItem><span class="text-high-emphasis font-weight-medium">Idioma:</span> {{ user.language }}</VListItem>
        <VListItem><span class="text-high-emphasis font-weight-medium">País:</span> {{ user.country }}</VListItem>
      </VList>
    </VCardText>

    <VCardText class="d-flex justify-center ga-4">
      <VBtn @click="openEdit">Editar</VBtn>
      <VBtn variant="outlined" color="error" :disabled="user.status === 'Inactivo'" @click="suspendOpen = true">Suspender</VBtn>
    </VCardText>
  </VCard>

  <EditUserDialog v-model="editOpen" :user="user" @save="u => Object.assign(user, u)" />

  <ZDialog v-model="suspendOpen" size="sm" :closable="false">
    <div class="text-center py-2">
      <VIcon icon="circle-exclamation-point" size="72" color="warning" class="mb-4" />
      <h5 class="text-h5 mb-2">¿Suspender a {{ user.fullName }}?</h5>
      <p class="mb-0">El usuario no podrá iniciar sesión hasta que lo vuelvas a activar.</p>
    </div>
    <template #actions="{ close }">
      <div class="d-flex justify-center ga-4 w-100">
        <VBtn color="error" @click="suspend">Sí, suspender</VBtn>
        <VBtn variant="outlined" color="secondary" @click="close">Cancelar</VBtn>
      </div>
    </template>
  </ZDialog>
</template>
