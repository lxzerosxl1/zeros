<script setup lang="ts">
import { computed, ref } from 'vue'
import { employees, initialsOf, money, statusMeta } from '@/data/employees'

const page = ref(1)
const itemsPerPage = ref(5)
const pageCount = computed(() => Math.ceil(employees.length / itemsPerPage.value))
const headers = [
  { title: 'Nombre', key: 'fullName' },
  { title: 'Correo', key: 'email' },
  { title: 'Ingreso', key: 'startDate' },
  { title: 'Sueldo', key: 'salary' },
  { title: 'Estado', key: 'status' },
]
</script>

<template>
  <VDataTable v-model:page="page" :items-per-page="itemsPerPage" :headers="headers" :items="employees" class="text-no-wrap">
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

    <!-- Paginación propia en lugar del pie por defecto -->
    <template #bottom>
      <VDivider />
      <div class="d-flex align-center justify-space-between flex-wrap ga-4 pa-4">
        <ZSelect v-model="itemsPerPage" :items="[5, 10, 25, 50]" label="Filas por página" density="compact" style="max-inline-size: 150px;" @update:model-value="page = 1" />
        <VPagination v-model="page" :length="pageCount" :total-visible="5" />
      </div>
    </template>
  </VDataTable>
</template>
