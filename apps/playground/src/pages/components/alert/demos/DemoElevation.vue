<script setup lang="ts">
import { ref } from 'vue'

const elevation = ref(5)
</script>

<template>
  <ZSlider v-model="elevation" :min="0" :max="24" class="mb-4" />
  <ZAlert color="primary" :elevation="elevation">Soy una alerta con sombra (elevation {{ elevation }}).</ZAlert>
</template>
