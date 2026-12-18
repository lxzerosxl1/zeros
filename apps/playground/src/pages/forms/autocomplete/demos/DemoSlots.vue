<script setup lang="ts">
import { ref } from 'vue'

const friends = ref(['Andrea Gómez', 'Laura Pérez'])

const people = [
  { name: 'Andrea Gómez', group: 'Equipo 1', color: 'primary' },
  { name: 'Carlos Ruiz', group: 'Equipo 1', color: 'success' },
  { name: 'Diego Martínez', group: 'Equipo 1', color: 'warning' },
  { name: 'Sofía Herrera', group: 'Equipo 1', color: 'info' },
  { name: 'Laura Pérez', group: 'Equipo 2', color: 'error' },
  { name: 'Juan Torres', group: 'Equipo 2', color: 'secondary' },
  { name: 'Valentina Díaz', group: 'Equipo 2', color: 'primary' },
  { name: 'Mateo Rojas', group: 'Equipo 2', color: 'success' },
]

const initials = (name: string) => name.split(' ').map(n => n[0]).join('')
</script>

<template>
  <ZAutocomplete
    v-model="friends"
    chips
    closable-chips
    multiple
    :items="people"
    item-title="name"
    item-value="name"
    placeholder="Selecciona usuarios"
    label="Usuarios"
  >
    <template #chip="{ props, item }">
      <VChip v-bind="props" :text="item.name">
        <template #prepend>
          <VAvatar start :color="item.color" variant="tonal" size="22" class="text-caption">
            {{ initials(item.name) }}
          </VAvatar>
        </template>
      </VChip>
    </template>

    <template #item="{ props, item }">
      <VListItem v-bind="props" :title="item.name" :subtitle="item.group">
        <template #prepend>
          <VAvatar :color="item.color" variant="tonal" size="34" class="text-body-2">
            {{ initials(item.name) }}
          </VAvatar>
        </template>
      </VListItem>
    </template>
  </ZAutocomplete>
</template>
