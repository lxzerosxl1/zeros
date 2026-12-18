<script setup lang="ts">
const items = [
  'Café americano', 'Capuchino', 'Latte de vainilla', 'Mocaccino',
  'Té verde', 'Chocolate caliente', 'Jugo de naranja', 'Limonada con hierbabuena',
]
</script>

<template>
  <VList density="compact">
    <VListItem v-for="item in items" :key="item" :title="item" link />
  </VList>
</template>
