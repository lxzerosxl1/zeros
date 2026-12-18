<script setup lang="ts">
const items = [
  { color: 'primary', text: 'Tienes una nueva tarea asignada en el tablero.' },
  { color: 'secondary', text: 'El borrador se guardó hace 2 minutos.' },
  { color: 'success', text: 'Tu cuenta fue verificada correctamente.' },
  { color: 'info', text: 'Hay 4 personas editando este documento ahora.' },
  { color: 'warning', text: 'Tu contraseña vence la próxima semana.' },
  { color: 'error', text: 'No se pudo enviar el correo de confirmación.' },
]
</script>

<template>
  <div class="d-flex flex-column ga-4">
    <ZAlert v-for="i in items" :key="i.color" variant="tonal" :color="i.color">{{ i.text }}</ZAlert>
  </div>
</template>
