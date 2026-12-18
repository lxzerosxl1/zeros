<script setup lang="ts">
const periods = ['Últimos 28 días', 'Último mes', 'Último año']

const items = [
  { title: 'Tarjeta de crédito', subtitle: 'Hosting en la nube', amount: -850, icon: 'credit-card', color: 'success' },
  { title: 'Transferencia', subtitle: 'Dinero recibido', amount: 34456, icon: 'landmark', color: 'primary' },
  { title: 'Tarjeta débito', subtitle: 'Suscripción de video', amount: -199, icon: 'credit-card', color: 'info' },
  { title: 'Billetera', subtitle: 'Restaurante', amount: -156, icon: 'wallet', color: 'error' },
  { title: 'Transferencia', subtitle: 'Reembolso', amount: 12872, icon: 'landmark', color: 'primary' },
  { title: 'Pasarela de pago', subtitle: 'Compra de reloj', amount: -299, icon: 'credit-card', color: 'warning' },
]

const money = (n: number) => `${n < 0 ? '-' : '+'}$${Math.abs(n).toLocaleString('es-CO')}`
</script>

<template>
  <ZCard title="Transacciones" :more="periods" class="h-100">
    <VCardText>
      <VList class="z-card-list">
        <VListItem v-for="(item, i) in items" :key="i">
          <template #prepend>
            <VAvatar rounded variant="tonal" :color="item.color" size="40">
              <VIcon :icon="item.icon" size="22" />
            </VAvatar>
          </template>
          <VListItemTitle>{{ item.title }}</VListItemTitle>
          <VListItemSubtitle>{{ item.subtitle }}</VListItemSubtitle>
          <template #append>
            <div class="d-flex align-center ga-2">
              <span class="font-weight-medium text-high-emphasis">{{ money(item.amount) }}</span>
              <VIcon :icon="item.amount > 0 ? 'chevron-up' : 'chevron-down'" :color="item.amount > 0 ? 'success' : 'error'" size="22" />
            </div>
          </template>
        </VListItem>
      </VList>
    </VCardText>
  </ZCard>
</template>
