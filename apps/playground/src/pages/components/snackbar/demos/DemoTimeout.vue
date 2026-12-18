<script setup lang="ts">
import { ref } from 'vue'

const show = ref(false)
</script>

<template>
  <VBtn @click="show = true">Abrir snackbar</VBtn>
  <VSnackbar v-model="show" :timeout="2000">Me cierro solo en 2 segundos.</VSnackbar>
</template>
