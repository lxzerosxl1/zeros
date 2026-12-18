<script setup lang="ts">
import { ref } from 'vue'
import { departamentos } from '@/data/departamentos'

const isEditing = ref(false)
const selected = ref<string | null>(null)
</script>

<template>
  <ZAutocomplete
    v-model="selected"
    :hint="isEditing ? 'Haz clic en el ícono para guardar' : 'Haz clic en el ícono para editar'"
    placeholder="Selecciona tu departamento"
    :items="departamentos"
    :readonly="!isEditing"
    :label="`Departamento — ${isEditing ? 'Editable' : 'Solo lectura'}`"
    persistent-hint
    prepend-icon="building"
    :menu-props="{ maxHeight: '200px' }"
  >
    <template #append>
      <VSlideXReverseTransition mode="out-in">
        <VIcon
          :key="`icon-${isEditing}`"
          :color="isEditing ? 'success' : 'info'"
          :icon="isEditing ? 'check' : 'square-pen'"
          @click="isEditing = !isEditing"
        />
      </VSlideXReverseTransition>
    </template>
  </ZAutocomplete>
</template>
