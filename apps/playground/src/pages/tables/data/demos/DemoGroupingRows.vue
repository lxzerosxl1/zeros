<script setup lang="ts">
import { computed } from 'vue'
import { employees, money, statusMeta } from '@/data/employees'

// Se agrupa por el texto del estado
const items = computed(() => employees.slice(0, 24).map(e => ({ ...e, statusText: statusMeta[e.status].text })))
const groupBy = [{ key: 'statusText', order: 'asc' as const }]
const headers = [
  { title: 'Nombre', key: 'fullName' },
  { title: 'Correo', key: 'email' },
  { title: 'Ingreso', key: 'startDate' },
  { title: 'Sueldo', key: 'salary' },
  { title: 'Estado', key: 'statusText' },
]
</script>

<template>
  <VDataTable :headers="headers" :items="items" :group-by="groupBy" :items-per-page="10" class="text-no-wrap">
    <template #group-header="{ item, columns, toggleGroup, isGroupOpen }">
      <tr>
        <td :colspan="columns.length">
          <VBtn variant="text" size="small" color="default" :prepend-icon="isGroupOpen(item) ? 'chevron-down' : 'chevron-right'" @click="toggleGroup(item)">
            {{ item.value }} ({{ item.items.length }})
          </VBtn>
        </td>
      </tr>
    </template>
    <template #item.salary="{ item }">{{ money(item.salary) }}</template>
    <template #item.statusText="{ item }">
      <VChip size="small" variant="tonal" :color="statusMeta[item.status].color">{{ item.statusText }}</VChip>
    </template>
  </VDataTable>
</template>
