<script setup lang="ts">
import { ref, watch } from 'vue'
import { emailValidator, requiredValidator } from '@zeros/ui'
import { type Invoice, clientOf, company } from '@/data/invoices'

/** Panel lateral para enviar la factura por correo (demostración). */
const props = defineProps<{ invoice: Invoice }>()
const open = defineModel<boolean>({ default: false })
const emit = defineEmits<{ sent: [] }>()

const form = ref()
const data = ref({ from: company.email, to: '', subject: '', message: '' })
const loading = ref(false)

watch(open, o => {
  if (!o) return
  const c = clientOf(props.invoice)
  data.value = {
    from: company.email,
    to: c.email,
    subject: `Factura #${props.invoice.id} de ${company.name}`,
    message: `Hola ${c.name.split(' ')[0]}:\n\nTe enviamos la factura #${props.invoice.id}. ¡Gracias por tu confianza!\n\nSaludos,\n${props.invoice.salesperson}`,
  }
})

async function send() {
  const { valid } = await form.value.validate()
  if (!valid) return
  loading.value = true
  await new Promise(r => setTimeout(r, 700)) // simula el envío
  loading.value = false
  open.value = false
  emit('sent')
}
</script>

<template>
  <VNavigationDrawer v-model="open" location="end" temporary width="400" class="z-side-drawer">
    <div class="d-flex align-center justify-space-between pa-5">
      <h5 class="text-h5">Enviar factura</h5>
      <VBtn icon variant="text" size="small" color="default" aria-label="Cerrar" @click="open = false"><VIcon icon="x" /></VBtn>
    </div>
    <VDivider />
    <VForm ref="form" class="pa-5" @submit.prevent="send">
      <ZTextField v-model="data.from" label="De" class="mb-5" :rules="[requiredValidator, emailValidator]" />
      <ZTextField v-model="data.to" label="Para" class="mb-5" :rules="[requiredValidator, emailValidator]" />
      <ZTextField v-model="data.subject" label="Asunto" class="mb-5" :rules="[requiredValidator]" />
      <ZTextarea v-model="data.message" label="Mensaje" rows="8" class="mb-5" />
      <VChip color="primary" variant="tonal" prepend-icon="paperclip" class="mb-6">Factura adjunta (PDF)</VChip>
      <div class="d-flex ga-4">
        <VBtn type="submit" :loading="loading" prepend-icon="send">Enviar</VBtn>
        <VBtn color="secondary" variant="tonal" @click="open = false">Cancelar</VBtn>
      </div>
    </VForm>
  </VNavigationDrawer>
</template>
