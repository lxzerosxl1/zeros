<script setup lang="ts">
const images = Object.values(
  import.meta.glob<string>('@/assets/images/avatars/*.svg', { eager: true, import: 'default' }),
)
const people = ['Chip', 'Ana Torres', 'Luis Ramírez', 'Camila Rojas']
</script>

<template>
  <div class="z-space-x">
    <VChip v-for="(name, i) in people" :key="name" pill>
      <VAvatar start :image="images[i]" />
      {{ name }}
    </VChip>
  </div>
</template>
