<script setup lang="ts">
import { ref, watch } from 'vue'
import { emailValidator, requiredValidator } from '@zeros/ui'
import { countries, statuses, type User } from '@/data/users'

/** Editar los datos de un usuario. Trabaja sobre una copia y emite `save` solo si el formulario es válido. */
const open = defineModel<boolean>({ required: true })
const props = defineProps<{ user: User }>()
const emit = defineEmits<{ save: [user: User] }>()

const draft = ref<User>({ ...props.user })
const billing = ref(false)
const form = ref()
watch(open, v => { if (v) { draft.value = { ...props.user }; form.value?.resetValidation() } })

const languages = ['Español', 'Inglés', 'Portugués']
const phoneRule = (v: string) => !v || v.replace(/\D/g, '').length >= 7 || 'Teléfono no válido'

async function submit() {
  const { valid } = await form.value.validate()
  if (!valid) return
  emit('save', { ...draft.value })
  open.value = false
}
</script>

<template>
  <ZDialog v-model="open" size="lg" centered title="Editar información del usuario" subtitle="Los cambios en los datos del usuario quedan registrados en el historial de auditoría">
    <VForm ref="form" @submit.prevent="submit">
      <VRow>
        <VCol cols="12" sm="6"><ZTextField v-model="draft.fullName" label="Nombre completo" :rules="[requiredValidator]" /></VCol>
        <VCol cols="12" sm="6"><ZTextField v-model="draft.username" label="Usuario" prefix="@" :rules="[requiredValidator]" /></VCol>
        <VCol cols="12" sm="6"><ZTextField v-model="draft.email" label="Correo de facturación" :rules="[requiredValidator, emailValidator]" /></VCol>
        <VCol cols="12" sm="6"><ZSelect v-model="draft.status" label="Estado" :items="statuses" /></VCol>
        <VCol cols="12" sm="6"><ZTextField v-model="draft.taxId" label="ID tributario" /></VCol>
        <VCol cols="12" sm="6"><ZTextField v-model="draft.contact" label="Teléfono" type="tel" :rules="[phoneRule]" /></VCol>
        <VCol cols="12" sm="6"><ZSelect v-model="draft.language" label="Idioma" :items="languages" /></VCol>
        <VCol cols="12" sm="6"><ZSelect v-model="draft.country" label="País" :items="countries" /></VCol>
        <VCol cols="12"><ZSwitch v-model="billing" label="Usar también como dirección de facturación" hide-details /></VCol>
      </VRow>
    </VForm>
    <template #actions="{ close }">
      <VBtn @click="submit">Guardar</VBtn>
      <VBtn variant="outlined" color="secondary" @click="close">Cancelar</VBtn>
    </template>
  </ZDialog>
</template>
