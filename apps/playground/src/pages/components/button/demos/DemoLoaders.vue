<script setup lang="ts">
import { ref } from 'vue'

type Key = 'terms' | 'upload' | 'slot' | 'icon' | 'only'
const loading = ref<Record<Key, boolean>>({ terms: false, upload: false, slot: false, icon: false, only: false })

// Simula una tarea que tarda 3 segundos
function load(key: Key) {
  loading.value[key] = true
  setTimeout(() => (loading.value[key] = false), 3000)
}
</script>

<template>
  <div class="z-space-x">
    <VBtn :loading="loading.terms" color="primary" @click="load('terms')">Aceptar términos</VBtn>

    <VBtn :loading="loading.upload" color="secondary" append-icon="cloud-upload" @click="load('upload')">Subir</VBtn>

    <VBtn :loading="loading.slot" color="success" @click="load('slot')">
      Slot de carga
      <template #loader>
        <span>Cargando...</span>
      </template>
    </VBtn>

    <VBtn :loading="loading.icon" color="info" @click="load('icon')">
      Ícono de carga
      <template #loader>
        <VIcon icon="refresh-cw" class="z-spin" />
      </template>
    </VBtn>

    <VBtn :loading="loading.only" color="warning" icon="cloud-upload" @click="load('only')" />
  </div>
</template>
