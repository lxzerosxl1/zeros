<script setup lang="ts">
const items = [
  { color: 'primary', text: 'Revisa la configuración de tu perfil antes de continuar.' },
  { color: 'secondary', text: 'Este proyecto se archivará automáticamente en 30 días.' },
  { color: 'success', text: 'Los cambios se guardaron sin problemas.' },
  { color: 'info', text: 'Puedes invitar hasta 5 personas a tu espacio de trabajo.' },
  { color: 'warning', text: 'El almacenamiento está al 85 % de su capacidad.' },
  { color: 'error', text: 'La conexión con la base de datos se perdió.' },
]
</script>

<template>
  <div class="d-flex flex-column ga-4">
    <ZAlert v-for="i in items" :key="i.color" variant="outlined" :color="i.color">{{ i.text }}</ZAlert>
  </div>
</template>
