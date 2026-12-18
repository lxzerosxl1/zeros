<script setup lang="ts">
import { ref } from 'vue'
import { departamentos } from '@/data/departamentos'

const selected = ref(['Antioquia'])
</script>

<template>
  <ZSelect
    v-model="selected"
    :items="departamentos"
    :menu-props="{ maxHeight: '400' }"
    label="Departamentos"
    multiple
    persistent-hint
    placeholder="Selecciona departamentos"
  />
</template>
