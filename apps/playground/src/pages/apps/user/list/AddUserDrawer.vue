<script setup lang="ts">
import { ref } from 'vue'
import { emailValidator, requiredValidator } from '@zeros/ui'
import { countries, plans, roles, statuses, type User } from '@/data/users'

/** Panel lateral para registrar un usuario nuevo. */
const open = defineModel<boolean>({ default: false })
const emit = defineEmits<{ submit: [user: Omit<User, 'id'>] }>()

const form = ref()
const empty = () => ({ fullName: '', username: '', email: '', company: '', country: null as string | null, contact: '', role: null as string | null, plan: null as string | null, status: null as string | null })
const data = ref(empty())

async function submit() {
  const { valid } = await form.value.validate()
  if (!valid) return
  const d = data.value
  emit('submit', {
    fullName: d.fullName, username: d.username, email: d.email, company: d.company,
    country: d.country!, contact: d.contact, role: d.role as User['role'], plan: d.plan as User['plan'],
    billing: 'Automático', status: d.status as User['status'],
    language: 'Español', taxId: '—', tasksDone: 0, projectsDone: 0,
  })
  close()
}

function close() {
  open.value = false
  data.value = empty()
  form.value?.resetValidation()
}
</script>

<template>
  <VNavigationDrawer v-model="open" location="end" temporary width="400" class="z-side-drawer">
    <div class="d-flex align-center pa-5">
      <h5 class="text-h5">Agregar usuario</h5>
      <VSpacer />
      <VBtn icon="x" size="small" variant="text" color="default" aria-label="Cerrar" @click="close" />
    </div>
    <VDivider />

    <VForm ref="form" class="pa-5" @submit.prevent="submit">
      <div class="d-flex flex-column ga-5">
        <ZTextField v-model="data.fullName" label="Nombre completo" placeholder="Ana Torres" :rules="[requiredValidator]" />
        <ZTextField v-model="data.username" label="Usuario" placeholder="atorres" :rules="[requiredValidator]" />
        <ZTextField v-model="data.email" label="Correo" placeholder="ana@empresa.com" :rules="[requiredValidator, emailValidator]" />
        <ZTextField v-model="data.company" label="Empresa" placeholder="Andina Tech" :rules="[requiredValidator]" />
        <ZSelect v-model="data.country" label="País" :items="countries" :rules="[requiredValidator]" />
        <ZTextField v-model="data.contact" label="Teléfono" placeholder="+51 987 654 321" :rules="[requiredValidator]" />
        <ZSelect v-model="data.role" label="Rol" :items="roles" :rules="[requiredValidator]" />
        <ZSelect v-model="data.plan" label="Plan" :items="plans" :rules="[requiredValidator]" />
        <ZSelect v-model="data.status" label="Estado" :items="statuses" :rules="[requiredValidator]" />
        <div class="d-flex ga-4">
          <VBtn type="submit">Guardar</VBtn>
          <VBtn variant="outlined" color="error" @click="close">Cancelar</VBtn>
        </div>
      </div>
    </VForm>
  </VNavigationDrawer>
</template>
