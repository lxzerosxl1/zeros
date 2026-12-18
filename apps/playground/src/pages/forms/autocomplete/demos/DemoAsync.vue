<script setup lang="ts">
import { ref, watch } from 'vue'
import { departamentos } from '@/data/departamentos'

const loading = ref(false)
const search = ref<string>()
const select = ref<string | null>(null)
const items = ref(departamentos)

// Simula una consulta al servidor
const querySelections = (query: string) => {
  loading.value = true
  setTimeout(() => {
    items.value = departamentos.filter(d => d.toLowerCase().includes(query.toLowerCase()))
    loading.value = false
  }, 500)
}

watch(search, query => {
  if (query && query !== select.value) querySelections(query)
})
</script>

<template>
  <ZAutocomplete
    v-model="select"
    v-model:search="search"
    :loading="loading"
    :items="items"
    placeholder="Busca un departamento"
    label="¿De qué departamento eres?"
    variant="underlined"
    :menu-props="{ maxHeight: '200px' }"
  />
</template>
