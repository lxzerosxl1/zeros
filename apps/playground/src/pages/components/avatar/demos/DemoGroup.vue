<script setup lang="ts">
import type { ZAvatarGroupItem } from '@zeros/ui'

const images = Object.values(
  import.meta.glob<string>('@/assets/images/avatars/*.svg', { eager: true, import: 'default' }),
)
const names = ['Ana Torres', 'Luis Ramírez', 'Jorge Díaz', 'Camila Rojas', 'Andrés Vega', 'Sofía Paredes', 'Mateo Ríos', 'Valeria Cruz', 'Diego Salas']

const team: ZAvatarGroupItem[] = names.map((title, i) => ({ title, image: images[i % images.length] }))
</script>

<template>
  <ZAvatarGroup :items="team" :max="6" />
</template>
