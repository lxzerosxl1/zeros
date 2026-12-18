<script setup lang="ts">
import { ref, watch } from 'vue'
import { requiredValidator } from '@zeros/ui'
import { type Invoice, money, totals } from '@/data/invoices'

/** Panel lateral para registrar un pago de la factura. */
const props = defineProps<{ invoice: Invoice }>()
const open = defineModel<boolean>({ default: false })
const emit = defineEmits<{ added: [] }>()

const methods = ['Transferencia bancaria', 'Tarjeta', 'Efectivo', 'Billetera digital', 'Cheque']
const form = ref()
const data = ref({ amount: 0, date: '', method: 'Transferencia bancaria', note: '' })

watch(open, o => {
  if (o) data.value = { amount: Math.round(totals(props.invoice).balance * 100) / 100, date: new Date().toISOString().slice(0, 10), method: 'Transferencia bancaria', note: '' }
})
const maxRule = (v: number) => (Number(v) > 0 && Number(v) <= totals(props.invoice).balance + 0.001) || `Debe ser entre $0,01 y ${money(totals(props.invoice).balance)}`

async function save() {
  const { valid } = await form.value.validate()
  if (!valid) return
  const inv = props.invoice
  inv.payments.push({ ...data.value, amount: Number(data.value.amount) })
  inv.status = totals(inv).balance <= 0.001 ? 'Pagada' : 'Pago parcial'
  open.value = false
  emit('added')
}
</script>

<template>
  <VNavigationDrawer v-model="open" location="end" temporary width="400" class="z-side-drawer">
    <div class="d-flex align-center justify-space-between pa-5">
      <h5 class="text-h5">Registrar pago</h5>
      <VBtn icon variant="text" size="small" color="default" aria-label="Cerrar" @click="open = false"><VIcon icon="x" /></VBtn>
    </div>
    <VDivider />
    <VForm ref="form" class="pa-5" @submit.prevent="save">
      <div class="z-soft-box rounded pa-3 mb-5 d-flex justify-space-between">
        <span>Saldo pendiente</span><span class="text-high-emphasis font-weight-medium">{{ money(totals(invoice).balance) }}</span>
      </div>
      <ZTextField v-model.number="data.amount" label="Monto" type="number" prefix="$" class="mb-5" :rules="[requiredValidator, maxRule]" />
      <ZTextField v-model="data.date" label="Fecha de pago" type="date" class="mb-5" :rules="[requiredValidator]" />
      <ZSelect v-model="data.method" :items="methods" label="Método de pago" class="mb-5" />
      <ZTextarea v-model="data.note" label="Nota interna" rows="3" class="mb-6" />
      <div class="d-flex ga-4">
        <VBtn type="submit">Guardar</VBtn>
        <VBtn color="secondary" variant="tonal" @click="open = false">Cancelar</VBtn>
      </div>
    </VForm>
  </VNavigationDrawer>
</template>
