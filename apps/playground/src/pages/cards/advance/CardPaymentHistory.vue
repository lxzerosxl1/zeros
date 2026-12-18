<script setup lang="ts">
const rows = [
  { last4: '4399', type: 'Crédito', date: '05/Ene', spend: '-$2.820', balance: '$10.450', color: 'primary' },
  { last4: '5545', type: 'Débito', date: '12/Feb', spend: '-$345', balance: '$8.709', color: 'error' },
  { last4: '9860', type: 'Cajero', date: '24/Feb', spend: '-$999', balance: '$25.900', color: 'info' },
  { last4: '4300', type: 'Crédito', date: '08/Mar', spend: '-$8.453', balance: '$9.233', color: 'primary' },
  { last4: '5545', type: 'Débito', date: '15/Abr', spend: '-$24', balance: '$500', color: 'error' },
  { last4: '4399', type: 'Crédito', date: '28/Abr', spend: '-$299', balance: '$1.380', color: 'primary' },
]
</script>

<template>
  <ZCard title="Historial de pagos" :more="['Últimos 28 días', 'Último mes', 'Último año']" class="h-100">
    <VTable class="text-no-wrap">
      <thead>
        <tr><th>Tarjeta</th><th>Fecha</th><th class="text-end">Gasto</th></tr>
      </thead>
      <tbody>
        <tr v-for="(r, i) in rows" :key="i">
          <td>
            <div class="d-flex align-center ga-3 py-2">
              <VAvatar rounded variant="tonal" :color="r.color" size="34"><VIcon icon="credit-card" size="18" /></VAvatar>
              <div>
                <div class="text-high-emphasis font-weight-medium">*{{ r.last4 }}</div>
                <div class="text-caption">{{ r.type }}</div>
              </div>
            </div>
          </td>
          <td>{{ r.date }}</td>
          <td class="text-end">
            <div class="text-high-emphasis font-weight-medium">{{ r.spend }}</div>
            <div class="text-caption">{{ r.balance }}</div>
          </td>
        </tr>
      </tbody>
    </VTable>
  </ZCard>
</template>
