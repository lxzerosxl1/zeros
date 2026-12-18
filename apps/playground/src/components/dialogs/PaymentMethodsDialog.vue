<script setup lang="ts">
/** Medios de pago aceptados (genéricos, sin logotipos de marcas). */
const open = defineModel<boolean>({ required: true })

const methods = [
  { title: 'Tarjeta de crédito', type: 'Tarjeta', icon: 'credit-card', color: 'primary' },
  { title: 'Tarjeta de débito', type: 'Tarjeta', icon: 'credit-card', color: 'info' },
  { title: 'Transferencia bancaria', type: 'Banco', icon: 'landmark', color: 'success' },
  { title: 'Billetera digital', type: 'Celular', icon: 'wallet', color: 'warning' },
  { title: 'Pago con código QR', type: 'Celular', icon: 'qr-code', color: 'error' },
  { title: 'Pago en efectivo', type: 'Agentes', icon: 'banknote', color: 'secondary' },
]
</script>

<template>
  <ZDialog v-model="open" size="sm" centered title="Medios de pago" subtitle="Formas de pago aceptadas">
    <VList class="py-0">
      <template v-for="(m, i) in methods" :key="m.title">
        <VListItem class="px-0 py-3">
          <template #prepend><VAvatar rounded size="38" :color="m.color" variant="tonal"><VIcon :icon="m.icon" size="20" /></VAvatar></template>
          <VListItemTitle class="text-high-emphasis">{{ m.title }}</VListItemTitle>
          <template #append><span class="text-body-2">{{ m.type }}</span></template>
        </VListItem>
        <VDivider v-if="i < methods.length - 1" />
      </template>
    </VList>
  </ZDialog>
</template>
