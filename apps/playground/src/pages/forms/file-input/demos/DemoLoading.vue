<script setup lang="ts">
import { ref, watch } from 'vue'

const file = ref<File | File[] | null>(null)
const loading = ref(true)

// La barra de carga se oculta al elegir un archivo
watch(file, value => {
  loading.value = !value || (Array.isArray(value) && !value.length)
})
</script>

<template>
  <ZFileInput
    v-model="file"
    :loading="loading"
    color="primary"
    label="File input"
  />
</template>
