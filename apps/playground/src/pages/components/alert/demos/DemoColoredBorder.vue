<script setup lang="ts">
const items = [
  { color: 'primary', text: 'Tu reporte mensual está listo para descargar.' },
  { color: 'secondary', text: 'Hay una nueva versión de la documentación disponible.' },
  { color: 'success', text: 'El pago de la factura F-0231 fue confirmado.' },
  { color: 'info', text: 'Mañana habrá mantenimiento programado de 2:00 a 3:00 a. m.' },
  { color: 'warning', text: 'Tu plan vence en 5 días; renuévalo para no perder acceso.' },
  { color: 'error', text: 'No pudimos sincronizar 2 registros con el servidor.' },
]
</script>

<template>
  <div class="d-flex flex-column ga-4">
    <ZAlert v-for="i in items" :key="i.color" color="background" border="start" :border-color="i.color">
      {{ i.text }}
    </ZAlert>
  </div>
</template>
