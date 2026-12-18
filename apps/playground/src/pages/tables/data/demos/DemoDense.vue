<script setup lang="ts">
import { employees } from '@/data/employees'

const headers = [
  { title: 'ID', key: 'id' },
  { title: 'Nombre', key: 'fullName' },
  { title: 'Correo', key: 'email' },
  { title: 'Ingreso', key: 'startDate' },
  { title: 'Experiencia', key: 'experience' },
  { title: 'Edad', key: 'age' },
]
</script>

<template>
  <VDataTable :headers="headers" :items="employees" :items-per-page="5" density="compact" class="text-no-wrap" />
</template>
