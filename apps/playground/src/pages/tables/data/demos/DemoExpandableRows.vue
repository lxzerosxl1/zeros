<script setup lang="ts">
import { ref } from 'vue'
import { employees, initialsOf, money, statusMeta } from '@/data/employees'

const expanded = ref<string[]>([])
const headers = [
  { title: '', key: 'data-table-expand' },
  { title: 'Nombre', key: 'fullName' },
  { title: 'Correo', key: 'email' },
  { title: 'Ingreso', key: 'startDate' },
  { title: 'Sueldo', key: 'salary' },
  { title: 'Estado', key: 'status' },
]
</script>

<template>
  <VDataTable v-model:expanded="expanded" :headers="headers" :items="employees" :items-per-page="5" item-value="id" expand-on-click class="text-no-wrap">
    <template #item.fullName="{ item }">
      <div class="d-flex align-center ga-3 py-1">
        <VAvatar size="34" color="primary" variant="tonal" :image="item.avatar" :text="item.avatar ? undefined : initialsOf(item.fullName)" />
        <div>
          <div class="text-high-emphasis font-weight-medium">{{ item.fullName }}</div>
          <div class="text-body-2">{{ item.post }}</div>
        </div>
      </div>
    </template>
    <template #item.salary="{ item }">{{ money(item.salary) }}</template>
    <template #item.status="{ item }">
      <VChip size="small" variant="tonal" :color="statusMeta[item.status].color">{{ statusMeta[item.status].text }}</VChip>
    </template>

    <!-- Contenido de la fila expandida -->
    <template #expanded-row="{ columns, item }">
      <tr class="z-expanded-row">
        <td :colspan="columns.length" class="py-3">
          <div class="d-flex flex-wrap ga-6 text-body-2">
            <span><strong class="text-high-emphasis">Ciudad:</strong> {{ item.city }}</span>
            <span><strong class="text-high-emphasis">Experiencia:</strong> {{ item.experience }}</span>
            <span><strong class="text-high-emphasis">Edad:</strong> {{ item.age }} años</span>
            <span><strong class="text-high-emphasis">ID:</strong> {{ item.id }}</span>
          </div>
        </td>
      </tr>
    </template>
  </VDataTable>
</template>
