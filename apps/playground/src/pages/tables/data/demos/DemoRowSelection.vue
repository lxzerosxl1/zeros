<script setup lang="ts">
import { ref } from 'vue'
import { employees, initialsOf, money, statusMeta } from '@/data/employees'

const selected = ref<number[]>([])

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
  <p class="text-body-2 px-5 mb-2">Seleccionados: {{ selected.length ? selected.join(', ') : 'ninguno' }}</p>
  <VDataTable v-model="selected" :headers="headers" :items="employees" :items-per-page="5" show-select class="text-no-wrap">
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
