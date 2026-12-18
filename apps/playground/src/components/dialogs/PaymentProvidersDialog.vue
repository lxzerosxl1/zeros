<script setup lang="ts">
/** Proveedores de pago (nombres inventados) y los medios que acepta cada uno. */
const open = defineModel<boolean>({ required: true })

type Kind = 'credito' | 'debito' | 'transferencia' | 'billetera' | 'efectivo' | 'qr'
const kinds: Record<Kind, { label: string; icon: string; color: string }> = {
  credito: { label: 'Crédito', icon: 'credit-card', color: 'primary' },
  debito: { label: 'Débito', icon: 'credit-card', color: 'info' },
  transferencia: { label: 'Transferencia', icon: 'landmark', color: 'success' },
  billetera: { label: 'Billetera', icon: 'wallet', color: 'warning' },
  efectivo: { label: 'Efectivo', icon: 'banknote', color: 'secondary' },
  qr: { label: 'QR', icon: 'qr-code', color: 'error' },
}
const providers: { name: string; accepts: Kind[] }[] = [
  { name: 'PagoSur', accepts: ['credito', 'debito', 'transferencia', 'billetera', 'qr'] },
  { name: 'Andes Pay', accepts: ['credito', 'debito', 'qr', 'billetera'] },
  { name: 'CobraYa', accepts: ['credito', 'efectivo', 'transferencia'] },
  { name: 'Kuntur Pagos', accepts: ['debito', 'transferencia', 'qr'] },
  { name: 'Pasarela Norte', accepts: ['credito', 'debito'] },
  { name: 'Tumi Checkout', accepts: ['credito', 'debito', 'billetera', 'efectivo', 'qr'] },
  { name: 'Lumen Pay', accepts: ['billetera', 'qr', 'transferencia'] },
  { name: 'Caja Rápida', accepts: ['efectivo', 'credito'] },
]
</script>

<template>
  <ZDialog v-model="open" size="lg" centered title="Proveedores de pago" subtitle="Pasarelas compatibles y los medios de pago que acepta cada una">
    <VTable class="z-providers" density="comfortable">
      <tbody>
        <tr v-for="p in providers" :key="p.name">
          <td class="text-high-emphasis font-weight-medium text-no-wrap">{{ p.name }}</td>
          <td>
            <div class="d-flex flex-wrap justify-end ga-2 py-2">
              <VChip v-for="k in p.accepts" :key="k" size="small" label variant="tonal" :color="kinds[k].color" :prepend-icon="kinds[k].icon">{{ kinds[k].label }}</VChip>
            </div>
          </td>
        </tr>
      </tbody>
    </VTable>
  </ZDialog>
</template>
