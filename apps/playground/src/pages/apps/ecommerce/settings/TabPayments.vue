<script setup lang="ts">
import { reactive, ref } from 'vue'

/** Proveedores de pago y métodos manuales. */
const provider = ref<string | null>(null)
const providers = ['Pasarela de tarjetas', 'Billetera digital', 'Transferencia bancaria en línea']
const methods = reactive([
  { name: 'Pasarela de tarjetas', status: 'Activo', fee: '2,99 %', isDefault: true },
])
const manual = reactive<string[]>([])
const manualOptions = ['Pago contra entrega', 'Depósito bancario', 'Pago en tienda']
const addingManual = ref(false)
const snackbar = defineModel<{ show: boolean; text: string }>('notify', { required: true })

function addProvider() {
  if (!provider.value || methods.some(m => m.name === provider.value)) return
  methods.push({ name: provider.value, status: 'Inactivo', fee: '3,49 %', isDefault: false })
  provider.value = null
}
function toggle(m: typeof methods[number]) {
  m.status = m.status === 'Activo' ? 'Inactivo' : 'Activo'
  snackbar.value = { show: true, text: `${m.name}: ${m.status.toLowerCase()}` }
}
</script>

<template>
  <div class="d-flex flex-column ga-6">
    <ZCard title="Proveedores de pago">
      <VCardText>
        <p class="text-body-1">Los proveedores te permiten aceptar pagos con la comisión que define cada uno. Se aplicará una comisión adicional a los nuevos pedidos al elegir un plan.</p>
        <div class="d-flex flex-wrap ga-3">
          <ZSelect v-model="provider" :items="providers" placeholder="Elige un proveedor" density="compact" hide-details style="max-inline-size: 320px;" />
          <VBtn variant="tonal" :disabled="!provider" @click="addProvider">Agregar proveedor</VBtn>
        </div>
      </VCardText>
    </ZCard>

    <ZCard title="Métodos de pago admitidos" subtitle="Métodos disponibles con los proveedores que configuraste.">
      <VCardText class="d-flex flex-column ga-4">
        <div v-for="m in methods" :key="m.name" class="z-bordered rounded pa-4">
          <div class="d-flex flex-wrap align-center justify-space-between ga-3 mb-4">
            <span class="d-flex align-center ga-3">
              <VAvatar rounded variant="tonal" color="primary"><VIcon icon="credit-card" /></VAvatar>
              <span class="text-body-1 text-high-emphasis font-weight-medium">{{ m.name }}</span>
              <VChip v-if="m.isDefault" size="small" color="primary">Predeterminado</VChip>
            </span>
            <VBtn variant="text" size="small" @click="toggle(m)">{{ m.status === 'Activo' ? 'Desactivar' : 'Activar' }}</VBtn>
          </div>
          <VRow density="compact">
            <VCol cols="12" sm="4"><p class="text-body-2 mb-0">Proveedor</p><p class="text-body-1 text-high-emphasis mb-0">{{ m.name }}</p></VCol>
            <VCol cols="12" sm="4"><p class="text-body-2 mb-0">Estado</p><VChip size="small" :color="m.status === 'Activo' ? 'success' : 'warning'">{{ m.status }}</VChip></VCol>
            <VCol cols="12" sm="4"><p class="text-body-2 mb-0">Comisión por transacción</p><p class="text-body-1 text-high-emphasis mb-0">{{ m.fee }}</p></VCol>
          </VRow>
        </div>
      </VCardText>
    </ZCard>

    <ZCard title="Métodos de pago manuales" subtitle="Pagos fuera de la tienda en línea: deberás aprobar el pedido antes de enviarlo.">
      <VCardText>
        <div v-if="manual.length" class="d-flex flex-wrap ga-2 mb-4">
          <VChip v-for="(m, i) in manual" :key="m" closable @click:close="manual.splice(i, 1)">{{ m }}</VChip>
        </div>
        <VMenu v-model="addingManual">
          <template #activator="{ props: menu }">
            <VBtn v-bind="menu" variant="tonal" prepend-icon="plus">Agregar método manual</VBtn>
          </template>
          <VList density="compact">
            <VListItem v-for="o in manualOptions" :key="o" :title="o" :disabled="manual.includes(o)" @click="manual.push(o)" />
          </VList>
        </VMenu>
      </VCardText>
    </ZCard>
  </div>
</template>
