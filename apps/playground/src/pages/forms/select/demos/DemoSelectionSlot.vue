<script setup lang="ts">
import { ref } from 'vue'

const items = [
  { name: 'Andrea Gómez', color: 'primary' },
  { name: 'Carlos Ruiz', color: 'success' },
  { name: 'Diego Martínez', color: 'warning' },
  { name: 'Sofía Herrera', color: 'info' },
  { name: 'Laura Pérez', color: 'error' },
]

const value = ref(['Andrea Gómez'])

const initials = (name: string) => name.split(' ').map(n => n[0]).join('')
</script>

<template>
  <ZSelect
    v-model="value"
    :items="items"
    item-title="name"
    item-value="name"
    label="Usuarios"
    placeholder="Selecciona usuarios"
    multiple
    clearable
    clear-icon="x"
  >
    <template #selection="{ item }">
      <VChip>
        <template #prepend>
          <VAvatar start :color="item.color" variant="tonal" size="22" class="text-caption">
            {{ initials(item.name) }}
          </VAvatar>
        </template>
        <span>{{ item.name }}</span>
      </VChip>
    </template>
  </ZSelect>
</template>
