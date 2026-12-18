<script setup lang="ts">
import { ref } from 'vue'

const hobbies = ref(['Programar', 'Videojuegos', 'Dormir'])
const items = ['Programar', 'Diseñar', 'Fotografía', 'Videojuegos', 'Leer', 'Dormir']
</script>

<template>
  <VCombobox
    v-model="hobbies"
    :items="items"
    label="Tus pasatiempos favoritos"
    prepend-icon="list-filter"
    multiple
    chips
    closable-chips
  />
</template>
