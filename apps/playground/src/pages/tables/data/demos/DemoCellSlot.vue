<script setup lang="ts">
import { employees, initialsOf, money, statusMeta } from '@/data/employees'

const headers = [
  { title: 'Nombre', key: 'fullName' },
  { title: 'Correo', key: 'email' },
  { title: 'Ingreso', key: 'startDate' },
  { title: 'Sueldo', key: 'salary' },
  { title: 'Edad', key: 'age' },
  { title: 'Estado', key: 'status' },
]
</script>

<template>
  <VDataTable :headers="headers" :items="employees" :items-per-page="5" class="text-no-wrap">
    <!-- Celda personalizada: avatar + nombre + puesto -->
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
  </VDataTable>
</template>
