<script setup lang="ts">
import { reactive, watch } from 'vue'
import { requiredValidator } from '@zeros/ui'
import type { Address } from '@/data/customers'

/** Diálogo para editar una dirección (envío o facturación). */
const open = defineModel<boolean>({ required: true })
const props = defineProps<{ title: string; address: Address }>()
const emit = defineEmits<{ save: [a: Address] }>()
const draft = reactive<Address>({ ...props.address })
watch(open, v => v && Object.assign(draft, props.address))
const countries = ['Perú', 'Colombia', 'México', 'Chile', 'Argentina', 'Ecuador', 'Bolivia', 'Uruguay', 'Paraguay']
function save() {
  if (!draft.line1.trim() || !draft.city.trim()) return
  emit('save', { ...draft })
  open.value = false
}
</script>

<template>
  <ZDialog v-model="open" :title="title" size="md">
    <VForm @submit.prevent="save">
      <VRow>
        <VCol cols="12"><ZTextField v-model="draft.line1" label="Dirección" :rules="[requiredValidator]" /></VCol>
        <VCol cols="12"><ZTextField v-model="draft.line2" label="Departamento, oficina, referencia" /></VCol>
        <VCol cols="12" sm="6"><ZTextField v-model="draft.city" label="Ciudad" :rules="[requiredValidator]" /></VCol>
        <VCol cols="12" sm="6"><ZTextField v-model="draft.region" label="Región" /></VCol>
        <VCol cols="12" sm="6"><ZTextField v-model="draft.zip" label="Código postal" /></VCol>
        <VCol cols="12" sm="6"><ZSelect v-model="draft.country" :items="countries" label="País" /></VCol>
      </VRow>
    </VForm>
    <template #actions>
      <VBtn variant="tonal" color="secondary" @click="open = false">Cancelar</VBtn>
      <VBtn @click="save">Guardar</VBtn>
    </template>
  </ZDialog>
</template>
