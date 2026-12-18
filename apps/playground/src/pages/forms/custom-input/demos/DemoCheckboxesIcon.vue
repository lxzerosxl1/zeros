<script setup lang="ts">
import { ref } from 'vue'
import type { ZChoiceItem } from '@zeros/ui'

const items: ZChoiceItem[] = [
  { value: 'backup', title: 'Respaldo', desc: 'Respalda todos los archivos del proyecto.', icon: 'server' },
  { value: 'encrypt', title: 'Cifrado', desc: 'Convierte tus datos en texto cifrado.', icon: 'shield' },
  { value: 'site-lock', title: 'Bloqueo', desc: 'Herramienta para proteger tu sitio web.', icon: 'lock' },
]

const selected = ref(['backup'])
</script>

<template>
  <ZCustomCheckboxes v-model="selected" :items="items" :grid="{ cols: 12, sm: 4 }" />
</template>
